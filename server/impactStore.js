import { createHash } from 'node:crypto';

const REST_URL = (
  process.env.UPSTASH_REDIS_REST_URL ||
  process.env.KV_REST_API_URL ||
  ''
).replace(/\/$/, '');
const REST_TOKEN =
  process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';

export const hasPersistentStore = Boolean(REST_URL && REST_TOKEN);

const KEY_TOTAL = 'merci:total:millimes';
const KEY_SCANS = 'merci:scans:extra';
const RECEIPT_TTL = 60 * 60 * 24 * 180;
const RATE_TTL = 60 * 60;

const LIMITS = {
  photo: { perClient: 30, perIp: 60 },
  manual: { perClient: 6, perIp: 12 },
  demo: { perClient: 20, perIp: 60 },
};

const memory = {
  total: 0,
  scans: 0,
  receipts: new Map(),
  rates: new Map(),
};

async function redis(commands) {
  const response = await fetch(`${REST_URL}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${REST_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
    cache: 'no-store',
  });
  if (!response.ok) {
    throw new Error(`Redis ${response.status}`);
  }
  const payload = await response.json();
  return payload.map((entry) => {
    if (entry.error) throw new Error(entry.error);
    return entry.result;
  });
}

function hashIp(ip) {
  return createHash('sha256').update(String(ip || 'unknown')).digest('hex').slice(0, 20);
}

function rateHit(key, limit) {
  const now = Date.now();
  const current = memory.rates.get(key);
  if (!current || current.expires <= now) {
    memory.rates.set(key, { count: 1, expires: now + RATE_TTL * 1000 });
    return false;
  }
  current.count += 1;
  return current.count > limit;
}

function pruneMemory() {
  const now = Date.now();
  if (memory.receipts.size > 4000) {
    for (const [key, expires] of memory.receipts) {
      if (expires <= now) memory.receipts.delete(key);
    }
  }
  if (memory.rates.size > 4000) {
    for (const [key, entry] of memory.rates) {
      if (entry.expires <= now) memory.rates.delete(key);
    }
  }
}

async function checkLimit(scope, value, limit) {
  const key = `merci:rl:${scope}:${value}`;
  if (hasPersistentStore) {
    const [count] = await redis([
      ['INCR', key],
      ['EXPIRE', key, RATE_TTL],
    ]);
    return Number(count) > limit;
  }
  return rateHit(key, limit);
}

async function isDuplicate(hashes) {
  const keys = hashes.map((hash) => `merci:receipt:${hash}`);
  if (hasPersistentStore) {
    // Toutes les clés d'un même ticket sont mémorisées : une nouvelle photo
    // du ticket matchera même si l'OCR perd un des champs imprimés.
    const results = await redis(
      keys.map((key) => ['SET', key, '1', 'EX', RECEIPT_TTL, 'NX']),
    );
    return results.some((result) => result === null);
  }
  pruneMemory();
  const now = Date.now();
  let seen = false;
  for (const key of keys) {
    const known = memory.receipts.get(key);
    if (known && known > now) seen = true;
  }
  for (const key of keys) {
    memory.receipts.set(key, now + RECEIPT_TTL * 1000);
  }
  return seen;
}

async function record(amountMillimes) {
  if (hasPersistentStore) {
    const [total, scans] = await redis([
      ['INCRBY', KEY_TOTAL, amountMillimes],
      ['INCR', KEY_SCANS],
    ]);
    return { added: Number(total) / 1000, scans: Number(scans) };
  }
  memory.total += amountMillimes;
  memory.scans += 1;
  return { added: memory.total / 1000, scans: memory.scans };
}

export async function getImpact() {
  if (hasPersistentStore) {
    const [total, scans] = await redis([
      ['GET', KEY_TOTAL],
      ['GET', KEY_SCANS],
    ]);
    return {
      added: Number(total || 0) / 1000,
      scans: Number(scans || 0),
      persistent: true,
    };
  }
  return { added: memory.total / 1000, scans: memory.scans, persistent: false };
}

export async function submitScan({ amount, hashes = [], source, clientId, ip }) {
  const limits = LIMITS[source] || LIMITS.photo;
  const clientKey = String(clientId).slice(0, 64);
  const ipKey = hashIp(ip);

  if (await checkLimit('client', `${source}:${clientKey}`, limits.perClient)) {
    return { status: 'rateLimited' };
  }
  if (await checkLimit('ip', `${source}:${ipKey}`, limits.perIp)) {
    return { status: 'rateLimited' };
  }

  if (source === 'photo') {
    if (await isDuplicate(hashes)) return { status: 'duplicate' };
  }

  const amountMillimes = Math.round(amount * 1000);
  const totals = await record(amountMillimes);
  return { status: 'ok', ...totals, persistent: hasPersistentStore };
}
