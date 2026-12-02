import { submitScan } from '../server/impactStore.js';

const SOURCES = new Set(['photo', 'manual', 'demo']);
const CLIENT_ID = /^[A-Za-z0-9_-]{8,64}$/;
const SHA256 = /^[a-f0-9]{32,64}$/;

async function readJson(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 10000) throw new Error('tooLarge');
  }
  return raw ? JSON.parse(raw) : {};
}

function clientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded) return forwarded.split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Allow', 'POST');
    res.end(JSON.stringify({ error: 'methodNotAllowed' }));
    return;
  }

  let body;
  try {
    body = await readJson(req);
  } catch {
    res.statusCode = 400;
    res.end(JSON.stringify({ error: 'invalidBody' }));
    return;
  }

  const amount = Number(body.amount);
  const source = body.source;
  const clientId = String(body.clientId || '');
  const rawHashes = Array.isArray(body.hashes) ? body.hashes : [body.hash];
  const hashes = rawHashes
    .map((value) => String(value || '').toLowerCase())
    .filter(Boolean);

  if (!Number.isFinite(amount) || amount < 1 || amount > 100000) {
    res.statusCode = 400;
    res.end(JSON.stringify({ error: 'invalidAmount' }));
    return;
  }
  if (!SOURCES.has(source)) {
    res.statusCode = 400;
    res.end(JSON.stringify({ error: 'invalidSource' }));
    return;
  }
  if (!CLIENT_ID.test(clientId)) {
    res.statusCode = 400;
    res.end(JSON.stringify({ error: 'invalidClient' }));
    return;
  }
  if (
    source === 'photo' &&
    (hashes.length === 0 || hashes.length > 4 || hashes.some((value) => !SHA256.test(value)))
  ) {
    res.statusCode = 400;
    res.end(JSON.stringify({ error: 'invalidHash' }));
    return;
  }

  try {
    const result = await submitScan({
      amount,
      hashes,
      source,
      clientId,
      ip: clientIp(req),
    });

    if (result.status === 'duplicate') {
      res.statusCode = 409;
      res.end(JSON.stringify({ error: 'duplicateReceipt' }));
      return;
    }
    if (result.status === 'rateLimited') {
      res.statusCode = 429;
      res.end(JSON.stringify({ error: 'rateLimited' }));
      return;
    }

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        added: result.added,
        scans: result.scans,
        persistent: result.persistent,
      }),
    );
  } catch {
    res.statusCode = 503;
    res.end(JSON.stringify({ error: 'storeUnavailable' }));
  }
}
