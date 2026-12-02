import { DEFAULT_LANGUAGE, SITE } from './content';

const formatter = new Intl.NumberFormat('fr-TN', {
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export function formatNumber(value) {
  return formatter.format(value);
}

export function formatDT(value, lang = DEFAULT_LANGUAGE) {
  const suffix = lang === 'ar' ? 'د.ت' : 'DT';
  return `${formatter.format(value)} ${suffix}`;
}

function normalizeDigits(raw) {
  return raw
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)));
}

export function parseManualAmount(raw) {
  if (typeof raw !== 'string') return NaN;
  const cleaned = normalizeDigits(raw)
    .replace(/[٫،]/g, '.')
    .replace(/\s/g, '')
    .replace(/[^\d.,]/g, '');
  if (!/^\d+([.,]\d{1,3})?$/.test(cleaned)) return NaN;
  return Math.round(Number(cleaned.replace(',', '.')) * 1000) / 1000;
}

export function getImpactTier(amount, lang = DEFAULT_LANGUAGE) {
  const tiers = SITE[lang]?.tiers || SITE[DEFAULT_LANGUAGE].tiers;
  const id = amount >= 10 ? 'bus' : amount >= 5 ? 'kit' : 'pens';
  const tier = tiers[id];
  return {
    id,
    label: tier.label,
    message: tier.message.replace('{amount}', formatDT(amount, lang)),
  };
}
