import { getImpact } from '../server/impactStore.js';

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET');
    res.end(JSON.stringify({ error: 'methodNotAllowed' }));
    return;
  }
  try {
    const impact = await getImpact();
    res.statusCode = 200;
    res.end(JSON.stringify(impact));
  } catch {
    res.statusCode = 503;
    res.end(JSON.stringify({ error: 'storeUnavailable' }));
  }
}
