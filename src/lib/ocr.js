import { createWorker } from 'tesseract.js';

const MAX_DIMENSION = 1800;
const MIN_DIMENSION = 900;
const MAX_FILE_BYTES = 15 * 1024 * 1024;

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

const AMOUNT_PATTERN = /\d{1,3}(?:[ \u00A0\u202F]\d{3})*(?:[.,]\d{1,3})?|\d+(?:[.,]\d{1,3})?/g;

function extractAmount(line) {
  const matches = [...line.matchAll(AMOUNT_PATTERN)];
  const candidates = [];

  for (const match of matches) {
    const raw = match[0];
    const value = tokenToNumber(raw);
    if (value == null || value < 1 || value > 1000) continue;

    const after = line.slice(match.index + raw.length, match.index + raw.length + 8);
    const before = line.slice(Math.max(0, match.index - 3), match.index);
    const nearCurrency = /dt|dinar/i.test(after) || /dt|dinar/i.test(before);
    candidates.push({ value, nearCurrency });
  }

  if (!candidates.length) return null;
  const withCurrency = candidates.filter((candidate) => candidate.nearCurrency);
  const pool = withCurrency.length ? withCurrency : candidates;
  return pool[pool.length - 1].value;
}

function keywordScore(line) {
  const text = normalize(line);
  const hasSos = /sos|505|5o5/.test(text);
  const hasVoluntary = /volontaire|volontalre|volontaire/.test(text);
  const hasDon = /\bdon\b|\bdons\b/.test(text);

  if (hasVoluntary && hasSos) return 0.97;
  if (hasVoluntary && hasDon) return 0.88;
  if (hasVoluntary) return 0.82;
  if (hasDon && hasSos) return 0.8;
  if (hasSos && /dt|dinar/.test(text)) return 0.62;
  if (hasDon && /dt|dinar/.test(text)) return 0.58;
  if (hasDon) return 0.52;
  return 0;
}

export function parseDonationAmount(rawText) {
  const lines = String(rawText || '')
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  let best = null;

  lines.forEach((line, index) => {
    const score = keywordScore(line);
    if (!score) return;

    let amount = extractAmount(line);
    let confidence = score;

    if (amount == null) {
      // Parfois le montant se trouve sur la ligne suivante, séparée par l'OCR.
      const nextLine = lines[index + 1] || '';
      const nextLooksLikeAmount =
        /\d/.test(nextLine) && !/total|net|payer|achat|tva|rendu/i.test(normalize(nextLine));
      if (nextLooksLikeAmount) {
        amount = extractAmount(nextLine);
        if (amount != null) confidence = Math.max(0.55, confidence - 0.12);
      }
    }

    if (amount == null) return;
    if (!best || confidence > best.confidence) {
      best = { amount, confidence };
    }
  });

  if (best) return best;
  return { amount: null, confidence: 0 };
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
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close?.();

  const imageData = context.getImageData(0, 0, width, height);
  const pixels = imageData.data;
  const contrast = 1.35;
  const intercept = 128 * (1 - contrast);

  for (let i = 0; i < pixels.length; i += 4) {
    const grey = 0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2];
    const value = Math.max(0, Math.min(255, grey * contrast + intercept));
    pixels[i] = value;
    pixels[i + 1] = value;
    pixels[i + 2] = value;
  }

  context.putImageData(imageData, 0, 0);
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
    return parsed;
  } finally {
    await worker?.terminate?.();
    canvas.width = 0;
    canvas.height = 0;
  }
}
