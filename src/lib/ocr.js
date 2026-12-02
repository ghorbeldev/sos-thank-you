import { createWorker } from 'tesseract.js';

const MAX_DIMENSION = 1800;
const MIN_DIMENSION = 900;
const MAX_FILE_BYTES = 15 * 1024 * 1024;
const MAX_DONATION_LINE = 100;

function normalize(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function tokenToNumber(raw) {
  const cleaned = raw.replace(/\s/g, '').replace(/[^\d.,]/g, '');
  if (!cleaned) return null;

  // Le dinar tunisien utilise 3 décimales (millimes) : « 1,000 DT » = 1 DT.
  if (/[.,]\d{3}$/.test(cleaned)) {
    const [integerPart, decimalPart] = cleaned.split(/[.,](?=\d{3}$)/);
    const value = Number(integerPart) + Number(decimalPart) / 1000;
    return Number.isFinite(value) ? value : null;
  }
  if (/[.,]\d{1,2}$/.test(cleaned)) {
    const value = Number(cleaned.replace(',', '.'));
    return Number.isFinite(value) ? value : null;
  }
  const value = Number(cleaned.replace(/[.,]/g, ''));
  return Number.isFinite(value) ? value : null;
}

const AMOUNT_PATTERN =
  /(?:\d{1,3}(?:[ \u00A0\u202F]\d{3})+|\d+)(?:[.,]\d{1,3})?/g;

function extractAmount(line) {
  const matches = [...line.matchAll(AMOUNT_PATTERN)];
  const candidates = [];

  for (const match of matches) {
    const raw = match[0];
    const compact = raw.replace(/\s/g, '');
    let value = tokenToNumber(raw);
    if (value == null) continue;

    // Un entier de 4 chiffres et plus sur une ligne de don est presque toujours
    // un montant dont l'OCR a perdu le séparateur : « 1000 » = 1,000 DT.
    if (!/[.,]/.test(compact) && compact.length >= 4) value /= 1000;

    if (!(value >= 1) || value > MAX_DONATION_LINE) continue;

    const after = line.slice(match.index + raw.length, match.index + raw.length + 8);
    const before = line.slice(Math.max(0, match.index - 3), match.index);
    const nearCurrency = /dt|dinar/i.test(after) || /dt|dinar/i.test(before);
    // Les colonnes monétaires tunisiennes s'écrivent avec 3 décimales ;
    // les quantités n'en ont pas.
    const decimals = /[.,](\d{1,3})$/.exec(compact)?.[1].length || 0;
    candidates.push({ value, nearCurrency, decimals });
  }

  if (!candidates.length) return null;
  const withCurrency = candidates.filter((candidate) => candidate.nearCurrency);
  const pool = withCurrency.length ? withCurrency : candidates;
  const bestDecimals = Math.max(...pool.map((candidate) => candidate.decimals));
  const refined = pool.filter((candidate) => candidate.decimals === bestDecimals);
  return refined[refined.length - 1].value;
}

function lastMoneyValue(line) {
  const matches = [...line.matchAll(AMOUNT_PATTERN)];
  let value = null;
  for (const match of matches) {
    const parsed = tokenToNumber(match[0]);
    if (parsed == null || parsed < 1 || parsed > 100000) continue;
    value = parsed;
  }
  return value;
}

function keywordScore(line) {
  const text = normalize(line);
  const hasSos = /sos|505|5o5/.test(text);
  const hasVoluntary = /v[o0]l[o0]nt|benev/.test(text);
  const hasDon = /\bd[o0]ns?\b/.test(text);

  if (hasVoluntary && hasSos) return 0.97;
  if (hasVoluntary && hasDon) return 0.88;
  if (hasVoluntary) return 0.82;
  if (hasDon && hasSos) return 0.8;
  if (hasSos && /dt|dinar/.test(text)) return 0.62;
  if (hasDon && /dt|dinar/.test(text)) return 0.58;
  if (hasDon) return 0.52;
  return 0;
}

const TOTAL_LINE = /total|net\s*[aà]\s*payer|montant\s*[aà]\s*payer/i;

export function parseDonationAmount(rawText) {
  const lines = String(rawText || '')
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  let total = 0;
  let found = 0;
  let confidence = 0;
  let receiptTotal = null;

  lines.forEach((line, index) => {
    const score = keywordScore(line);
    if (!score) {
      if (receiptTotal == null && TOTAL_LINE.test(line)) {
        receiptTotal = lastMoneyValue(line);
      }
      return;
    }

    let amount = extractAmount(line);
    let lineConfidence = score;

    if (amount == null) {
      // Parfois le montant se trouve sur la ligne suivante, séparée par l'OCR.
      const nextLine = lines[index + 1] || '';
      const nextLooksLikeAmount =
        /\d/.test(nextLine) && !/total|net|payer|achat|tva|rendu/i.test(normalize(nextLine));
      if (nextLooksLikeAmount) {
        amount = extractAmount(nextLine);
        if (amount != null) lineConfidence = Math.max(0.55, lineConfidence - 0.12);
      }
    }

    if (amount == null) return;
    total += amount;
    found += 1;
    confidence = Math.max(confidence, lineConfidence);
  });

  if (!found) return { amount: null, confidence: 0, lines: 0 };

  // Cumuler plusieurs lignes de don ne peut jamais dépasser le total du ticket.
  if (receiptTotal != null && total > receiptTotal + 0.001) {
    return { amount: null, confidence: 0, lines: found };
  }

  return { amount: Math.round(total * 1000) / 1000, confidence, lines: found };
}

const TICKET_RE = /ticket\s*(?:no\.?|n[o°]?|num(?:[eé]ro)?|#)?\s*[:.]?\s*(\d{3,10})/i;
const DATE_RE = /\b(\d{2})\s*[\/.\-]\s*(\d{2})\s*[\/.\-]\s*(\d{4})\b/;
const TIME_RE = /\b(\d{1,2})\s*[:hH]\s*(\d{2})(?:\s*[:hH]\s*(\d{2}))?\b/;
const STORE_RE = /(?:magasin|mag\.|store|boutique|pdv|point\s*de\s*vente)\s*[:.]?\s*(?:n[o°]?\s*)?(\d{2,8})/i;

export function buildReceiptKeys(rawText) {
  const text = String(rawText || '');
  if (!text.trim()) return [];

  const ticket = text.match(TICKET_RE)?.[1] || '';
  const date = text.match(DATE_RE);
  const time = text.match(TIME_RE);
  const store = text.match(STORE_RE)?.[1] || '';

  const dateKey = date ? `${date[1]}/${date[2]}/${date[3]}` : '';
  const timeKey = time ? `${time[1]}:${time[2]}:${time[3] || '00'}` : '';

  let total = null;
  for (const line of text.split('\n')) {
    if (!TOTAL_LINE.test(line)) continue;
    const value = lastMoneyValue(line);
    if (value != null) total = value;
  }

  // Un ticket est identifié par ses champs imprimés, jamais par l'image.
  // Plusieurs clés : si l'OCR perd un champ sur une nouvelle photo du même
  // ticket, une autre clé fait encore correspondre.
  const keys = new Set();
  const extra = store || (total != null ? total.toFixed(3) : '');
  if (ticket && dateKey && extra) keys.add(`ticket|${ticket}|${dateKey}|${extra}`);
  if (ticket && timeKey && extra) keys.add(`ticket|${ticket}|${timeKey}|${extra}`);
  if (dateKey && timeKey && total != null) {
    keys.add(`time|${dateKey}|${timeKey}|${total.toFixed(3)}`);
  }
  return [...keys];
}

export function validateReceiptFile(file) {
  if (!file) return 'noFile';
  if (!file.type.startsWith('image/')) return 'notImage';
  if (file.size > MAX_FILE_BYTES) return 'tooLarge';
  return null;
}

async function preprocessImage(file) {
  const bitmap = await createImageBitmap(file);
  const longestSide = Math.max(bitmap.width, bitmap.height);
  let scale = 1;
  if (longestSide > MAX_DIMENSION) scale = MAX_DIMENSION / longestSide;
  else if (longestSide < MIN_DIMENSION) scale = Math.min(1.6, MIN_DIMENSION / longestSide);

  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close?.();
  return canvas;
}

export async function scanReceipt(file, onProgress) {
  const report = (stage, progress) => onProgress?.(stage, progress);

  report('Préparation de votre ticket…', 0.04);
  const canvas = await preprocessImage(file);

  report('Chargement du lecteur OCR…', 0.1);
  let worker;
  try {
    worker = await createWorker('fra', 1, {
      logger: (message) => {
        const status = message.status;
        if (status === 'recognizing text') {
          report('Lecture de votre ticket…', 0.36 + (message.progress || 0) * 0.56);
        } else if (status === 'loading language traineddata') {
          report('Chargement du dictionnaire français…', 0.18);
        } else if (status === 'initializing tesseract') {
          report('Initialisation du moteur OCR…', 0.13);
        } else if (status === 'initializing api') {
          report('Préparation de la lecture…', 0.27);
        } else if (status === 'loading tesseract core') {
          report('Chargement du lecteur OCR…', 0.09);
        }
      },
    });

    const { data } = await worker.recognize(canvas);
    report('Vérification de la ligne « Don volontaire SOS »…', 0.96);
    const parsed = parseDonationAmount(data.text);
    return { ...parsed, receiptKeys: buildReceiptKeys(data.text) };
  } finally {
    await worker?.terminate?.();
    canvas.width = 0;
    canvas.height = 0;
  }
}
