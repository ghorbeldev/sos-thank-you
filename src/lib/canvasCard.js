import { formatDT } from './format';

const WIDTH = 1080;
const HEIGHT = 1350;
const CENTER = WIDTH / 2;

const LOGOS = {
  ar: '/logo-sosve-ar.png',
  fr: '/logo-sos-alt.png',
};

const logoCache = new Map();

function loadLogo(lang) {
  const src = LOGOS[lang] || LOGOS.fr;
  if (!logoCache.has(src)) {
    logoCache.set(
      src,
      new Promise((resolve) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => resolve(null);
        image.src = src;
      }),
    );
  }
  return logoCache.get(src);
}

async function ensureFonts() {
  if (!document.fonts) return;
  await Promise.all([
    document.fonts.load('900 96px Cairo'),
    document.fonts.load('900 46px Cairo'),
    document.fonts.load('800 42px Cairo'),
    document.fonts.load('700 34px Cairo'),
    document.fonts.load('600 34px Cairo'),
    document.fonts.load('600 30px Cairo'),
    document.fonts.load('400 22px Cairo'),
    document.fonts.load('700 26px Quicksand'),
    document.fonts.load('600 26px Quicksand'),
  ]).catch(() => undefined);
  await document.fonts.ready.catch(() => undefined);
}

function roundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function heartPath(ctx, cx, cy, size) {
  const top = cy - size * 0.32;
  ctx.beginPath();
  ctx.moveTo(cx, cy + size * 0.46);
  ctx.bezierCurveTo(cx + size * 0.86, cy - size * 0.02, cx + size * 0.58, top - size * 0.5, cx, top);
  ctx.bezierCurveTo(cx - size * 0.58, top - size * 0.5, cx - size * 0.86, cy - size * 0.02, cx, cy + size * 0.46);
  ctx.closePath();
}

function wrapLines(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawPill(ctx, text, centerX, top, options = {}) {
  const {
    font = '700 26px Quicksand',
    background = '#E6F8FE',
    color = '#0E0868',
    height = 54,
    padding = 30,
  } = options;
  ctx.save();
  ctx.font = font;
  const width = ctx.measureText(text).width + padding * 2;
  roundedRect(ctx, centerX - width / 2, top, width, height, height / 2);
  ctx.fillStyle = background;
  ctx.fill();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, centerX, top + height / 2 + 1);
  ctx.restore();
}

export async function renderImpactCard(canvas, { amount, tier, lang = 'ar' }) {
  if (!canvas) return;
  await ensureFonts();
  const logo = await loadLogo(lang);

  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  const background = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  background.addColorStop(0, '#F8FAFC');
  background.addColorStop(0.55, '#F5FAFE');
  background.addColorStop(1, '#FDF4F6');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const glowCyan = ctx.createRadialGradient(940, 220, 10, 940, 220, 420);
  glowCyan.addColorStop(0, 'rgba(0,174,239,0.16)');
  glowCyan.addColorStop(1, 'rgba(0,174,239,0)');
  ctx.fillStyle = glowCyan;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const glowRose = ctx.createRadialGradient(140, 1180, 10, 140, 1180, 380);
  glowRose.addColorStop(0, 'rgba(200,42,69,0.10)');
  glowRose.addColorStop(1, 'rgba(200,42,69,0)');
  ctx.fillStyle = glowRose;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.fillStyle = '#00AEEF';
  ctx.fillRect(0, 0, WIDTH, 180);

  ctx.save();
  ctx.shadowColor = 'rgba(14,8,104,0.18)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 10;
  roundedRect(ctx, 330, 32, 420, 116, 26);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  if (logo) {
    const maxWidth = lang === 'ar' ? 330 : 366;
    const maxHeight = lang === 'ar' ? 84 : 64;
    const ratio = logo.width / logo.height;
    let targetHeight = maxHeight;
    let targetWidth = ratio * targetHeight;
    if (targetWidth > maxWidth) {
      targetWidth = maxWidth;
      targetHeight = targetWidth / ratio;
    }
    ctx.drawImage(logo, CENTER - targetWidth / 2, 32 + (116 - targetHeight) / 2, targetWidth, targetHeight);
  } else {
    ctx.fillStyle = '#0E0868';
    ctx.font = '800 30px Cairo';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText("SOS VILLAGES D'ENFANTS TUNISIE", CENTER, 90);
  }

  ctx.save();
  ctx.shadowColor = 'rgba(14,8,104,0.12)';
  ctx.shadowBlur = 50;
  ctx.shadowOffsetY = 24;
  roundedRect(ctx, 70, 216, 940, 906, 44);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.fillStyle = 'rgba(200,42,69,0.055)';
  heartPath(ctx, 166, 306, 96);
  ctx.fill();
  heartPath(ctx, 930, 1040, 64);
  ctx.fill();
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  ctx.font = '700 26px Quicksand';
  ctx.fillStyle = '#0077CC';
  ctx.fillText(copyEyebrow(lang), CENTER, 302);

  ctx.save();
  ctx.shadowColor = 'rgba(200,42,69,0.35)';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 16;
  heartPath(ctx, CENTER, 420, 144);
  ctx.fillStyle = '#C82A45';
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(502, 386, 19, 12, -0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.font = '900 92px Cairo';
  ctx.fillStyle = '#232323';
  ctx.fillText(thanksWord(lang), CENTER, 632);

  drawPill(ctx, tier.label, CENTER, 664, {
    background: '#E6F8FE',
    color: '#0E0868',
    font: '700 26px Cairo',
    height: 54,
    padding: 32,
  });

  ctx.textAlign = 'center';
  ctx.font = '600 30px Cairo';
  ctx.fillStyle = '#4B5563';
  ctx.fillText(donorPrefix(lang), CENTER, 792);

  ctx.font = '900 46px Cairo';
  ctx.fillStyle = '#0077CC';
  ctx.fillText(formatDT(amount, lang), CENTER, 842);

  ctx.font = '600 33px Cairo';
  ctx.fillStyle = '#374151';
  const lines = wrapLines(ctx, tier.message, 760);
  const messageStart = 902;
  lines.forEach((line, index) => {
    ctx.fillText(line, CENTER, messageStart + index * 46);
  });

  const signatureY = Math.max(1018, messageStart + lines.length * 46 + 34);
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 9]);
  ctx.beginPath();
  ctx.moveTo(300, signatureY);
  ctx.lineTo(780, signatureY);
  ctx.stroke();
  ctx.setLineDash([]);

  if (signatureY + 52 < 1096) {
    ctx.font = '700 27px Cairo';
    ctx.fillStyle = '#0E0868';
    ctx.fillText(signature(lang), CENTER, signatureY + 48);
  }

  drawPill(ctx, demoLabel(lang), CENTER, 1172, {
    background: '#EEF2F7',
    color: '#0E0868',
    font: '700 23px Quicksand',
    height: 46,
    padding: 26,
  });

  ctx.textAlign = 'center';
  ctx.font = '400 22px Cairo';
  ctx.fillStyle = '#64748B';
  const disclaimerLines = wrapLines(ctx, disclaimer(lang), 860);
  disclaimerLines.forEach((line, index) => {
    ctx.fillText(line, CENTER, 1252 + index * 30);
  });

  ctx.font = '600 19px Quicksand';
  ctx.fillStyle = '#64748B';
  const footer = footerText(lang, formatDT(amount, lang));
  ctx.fillText(footer, CENTER, 1320);
}

function copyEyebrow(lang) {
  return lang === 'ar' ? 'بطاقة أثرك' : "VOTRE CARTE D'IMPACT";
}

function thanksWord(lang) {
  return lang === 'ar' ? 'شكرًا' : 'MERCI';
}

function donorPrefix(lang) {
  return lang === 'ar' ? 'تبرعك' : 'Votre don de';
}

function signature(lang) {
  return lang === 'ar' ? 'كل لفتة تُحسب.' : 'Chaque geste compte.';
}

function demoLabel(lang) {
  return lang === 'ar' ? 'بيانات تجريبية' : 'Données démo';
}

function disclaimer(lang) {
  return lang === 'ar'
    ? 'نموذج أولي للهاكاثون — هذا ليس الموقع الرسمي لقرى SOS للأطفال تونس.'
    : "Prototype de hackathon — Ceci n'est pas le site officiel de SOS Villages d'Enfants Tunisie.";
}

function footerText(lang, amount) {
  const brand = lang === 'ar' ? 'شكرًا SOS' : 'Merci SOS';
  return `${brand} · Code for a Cause · ${amount}`;
}

function canvasToBlob(canvas) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 0.96);
  });
}

export function downloadCard(canvas, amount) {
  if (!canvas) return;
  const link = document.createElement('a');
  link.download = `merci-sos-${String(amount).replace('.', ',')}DT.png`;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export async function shareCard(canvas, amount, message, { copy, lang = 'ar' } = {}) {
  if (!canvas) return 'unsupported';
  const blob = await canvasToBlob(canvas);
  if (!blob) {
    downloadCard(canvas, amount);
    return 'downloaded';
  }

  const file = new File([blob], `merci-sos-${amount}DT.png`, { type: 'image/png' });
  const shareTitle = copy?.canvas?.shareTitle || 'Merci SOS';
  const shareTemplate =
    copy?.canvas?.shareText ||
    'Mon don de {amount} a du cœur. {message} — Prototype Merci SOS (données démo).';
  const shareData = {
    files: [file],
    title: shareTitle,
    text: shareTemplate
      .replace('{amount}', formatDT(amount, lang))
      .replace('{message}', message),
  };

  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share(shareData);
      return 'shared';
    } catch (error) {
      if (error?.name === 'AbortError') return 'cancelled';
    }
  }

  downloadCard(canvas, amount);
  return 'downloaded';
}
