const CLIENT_KEY = 'merci-sos-client-v1';
const USED_KEY = 'merci-sos-used-receipts-v1';
const USED_LIMIT = 200;

function randomId() {
  if (globalThis.crypto?.randomUUID) return crypto.randomUUID();
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function getClientId() {
  try {
    const stored = window.localStorage.getItem(CLIENT_KEY);
    if (stored && /^[A-Za-z0-9_-]{8,64}$/.test(stored)) return stored;
    const next = randomId();
    window.localStorage.setItem(CLIENT_KEY, next);
    return next;
  } catch {
    return randomId();
  }
}

function fnv1a(bytes, offset) {
  let hash = offset;
  for (let index = 0; index < bytes.length; index += 1) {
    hash ^= bytes[index];
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
}

async function digestHex(bytes) {
  if (globalThis.crypto?.subtle) {
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), (byte) =>
      byte.toString(16).padStart(2, '0'),
    ).join('');
  }
  return (
    fnv1a(bytes, 0x811c9dc5) +
    fnv1a(bytes, 0x01000193) +
    fnv1a(bytes, 0xdeadbeef) +
    fnv1a(bytes, 0x9e3779b9)
  );
}

export async function hashReceipt(file) {
  return digestHex(new Uint8Array(await file.arrayBuffer()));
}

export async function hashText(value) {
  return digestHex(new TextEncoder().encode(String(value || '')));
}

export function hasSeenReceipt(hash) {
  if (!hash) return false;
  try {
    const raw = window.localStorage.getItem(USED_KEY);
    if (!raw) return false;
    const list = JSON.parse(raw);
    return Array.isArray(list) && list.includes(hash);
  } catch {
    return false;
  }
}

export function rememberReceipt(hash) {
  if (!hash) return;
  try {
    const raw = window.localStorage.getItem(USED_KEY);
    const parsed = JSON.parse(raw || '[]');
    const list = Array.isArray(parsed) ? parsed : [];
    if (!list.includes(hash)) list.push(hash);
    window.localStorage.setItem(USED_KEY, JSON.stringify(list.slice(-USED_LIMIT)));
  } catch {
    // Stockage indisponible : le serveur reste la référence.
  }
}

function timeoutSignal(ms) {
  if (AbortSignal.timeout) return AbortSignal.timeout(ms);
  const controller = new AbortController();
  setTimeout(() => controller.abort(), ms);
  return controller.signal;
}

export async function fetchImpact(signal) {
  try {
    const response = await fetch('/api/impact', {
      cache: 'no-store',
      signal: signal || timeoutSignal(6000),
    });
    if (!response.ok) return null;
    const data = await response.json();
    if (!Number.isFinite(data?.added) || !Number.isFinite(data?.scans)) return null;
    return data;
  } catch {
    return null;
  }
}

export async function submitImpact({ amount, source, hashes = [] }) {
  try {
    const response = await fetch('/api/scan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount,
        source,
        hashes: source === 'photo' ? hashes : undefined,
        clientId: getClientId(),
      }),
      signal: timeoutSignal(12000),
    });

    if (response.status === 409) return { status: 'duplicate' };
    if (response.status === 429) return { status: 'rateLimited' };
    if (!response.ok) return { status: 'offline' };

    const data = await response.json();
    if (!Number.isFinite(data?.added) || !Number.isFinite(data?.scans)) {
      return { status: 'offline' };
    }
    return { status: 'ok', added: data.added, scans: data.scans, persistent: data.persistent };
  } catch {
    return { status: 'offline' };
  }
}
