import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Bus,
  Camera,
  CheckCircle2,
  Download,
  Heart,
  ImagePlus,
  Info,
  Loader2,
  Lock,
  PenLine,
  RotateCcw,
  ScanLine,
  Share2,
  ShieldCheck,
  Sparkles,
  Ticket,
  X,
} from 'lucide-react';
import { formatDT, getImpactTier, parseManualAmount } from '../lib/format';
import { useI18n } from '../lib/i18n';
import { hashReceipt, hashText, hasSeenReceipt, rememberReceipt } from '../lib/live';
import { scanReceipt, validateReceiptFile } from '../lib/ocr';
import { downloadCard, renderImpactCard, shareCard } from '../lib/canvasCard';

const DEMO_AMOUNTS = [1, 5, 15];
const HEARTS = Array.from({ length: 15 }, (_, index) => ({
  left: `${(index * 7.1 + 4) % 96}%`,
  delay: `${(index % 8) * 0.32}s`,
  size: 11 + (index % 5) * 5,
  duration: `${4.2 + (index % 6) * 0.45}s`,
}));

function DemoScanReceipt({ receipt }) {
  return (
    <div className="scan-demo-receipt" aria-hidden="true">
      <span className="scan-demo-title">{receipt.merchant}</span>
      <span className="scan-demo-line wide" />
      <span className="scan-demo-line" />
      <span className="scan-demo-line short" />
      <div className="scan-demo-don">
        <span>{receipt.line}</span>
        <strong>{receipt.amount}</strong>
      </div>
      <span className="scan-demo-line wide" />
      <span className="scan-demo-line short" />
    </div>
  );
}

function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {HEARTS.map((heart, index) => (
        <Heart
          key={index}
          fill="currentColor"
          strokeWidth={1}
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            width: heart.size,
            height: heart.size,
          }}
        />
      ))}
    </div>
  );
}

function ThanksPanel({ thanks, total, onReset, onToast }) {
  const { lang, copy } = useI18n();
  const canvasRef = useRef(null);
  const [cardReady, setCardReady] = useState(false);
  const tier = getImpactTier(thanks.amount, lang);
  const TierIcon = tier.id === 'bus' ? Bus : tier.id === 'kit' ? BookOpen : PenLine;

  useEffect(() => {
    document.body.classList.add('is-thanks');
    return () => document.body.classList.remove('is-thanks');
  }, []);

  useEffect(() => {
    let cancelled = false;
    setCardReady(false);
    const render = async () => {
      try {
        await renderImpactCard(canvasRef.current, {
          amount: thanks.amount,
          tier,
          lang,
        });
      } catch {
        // La carte reste visible même si le rendu échoue.
      } finally {
        if (!cancelled) setCardReady(true);
      }
    };
    render();
    return () => {
      cancelled = true;
    };
  }, [thanks.amount, tier.label, tier.message, lang]);

  function handleDownload() {
    downloadCard(canvasRef.current, thanks.amount);
    onToast(copy.thanks.toasts.downloaded);
  }

  async function handleShare() {
    const result = await shareCard(canvasRef.current, thanks.amount, tier.message, {
      copy,
      lang,
    });
    if (result === 'shared') onToast(copy.thanks.toasts.shared);
    else if (result === 'downloaded') onToast(copy.thanks.toasts.shareFallback);
  }

  return (
    <div className="thanks-panel">
      <Confetti />

      <div className="thanks-inner">
        <article className="paper-ticket" aria-labelledby="thanks-title">
          <span className="paper-ticket-punch" aria-hidden="true" />
          <div className="paper-ticket-top">
            <span className="paper-ticket-campaign">{copy.thanks.ticket.campaign}</span>
          </div>

          <div className="paper-ticket-body">
            <span className="paper-ticket-brand">{copy.thanks.ticket.brand}</span>
            <h3 id="thanks-title">{copy.thanks.ticket.title}</h3>
            <p className="paper-ticket-message">{tier.message}</p>
            <p className="paper-ticket-support">{copy.thanks.ticket.message}</p>

            <div className="paper-ticket-stub">
              <div className="paper-ticket-amount">
                <span>{copy.thanks.ticket.amountLabel}</span>
                <strong>{formatDT(thanks.amount, lang)}</strong>
              </div>
              <div className="paper-ticket-departure">
                <span>{copy.thanks.ticket.departureLabel}</span>
                <b>{copy.thanks.ticket.departure}</b>
              </div>
              <div className="paper-ticket-destination">
                <span>{copy.thanks.ticket.destinationLabel}</span>
                <b>{copy.thanks.ticket.destination}</b>
              </div>
            </div>

            <div className="paper-ticket-chips">
              <span className="paper-chip">
                <TierIcon size={14} aria-hidden="true" />
                {tier.label}
              </span>
              <span className="paper-chip">
                {thanks.mode === 'photo' ? (
                  <>
                    <ShieldCheck size={14} aria-hidden="true" />
                    {copy.thanks.photoNotStored}
                  </>
                ) : (
                  <>
                    <Ticket size={14} aria-hidden="true" />
                    {copy.thanks.demoData}
                  </>
                )}
              </span>
            </div>

            <p className="paper-ticket-tagline">{copy.thanks.ticket.tagline}</p>

            <div className="paper-ticket-foot">
              <span>{copy.thanks.ticket.signature}</span>
              <span>{copy.thanks.collectiveTotal.replace('{total}', formatDT(total, lang))}</span>
            </div>

            <span className="paper-ticket-stamp">
              <span className="paper-ticket-stamp-fr" dir="ltr" lang="fr">
                {copy.thanks.stamp.fr}
              </span>
              <span className="paper-ticket-stamp-ar" dir="rtl" lang="ar">
                {copy.thanks.stamp.ar}
              </span>
            </span>
          </div>

          <span className="paper-ticket-sweep" aria-hidden="true" />
        </article>

        <div className="thanks-card">
          <div className="thanks-card-frame">
            <span className="badge badge-demo thanks-card-badge">{copy.thanks.demoData}</span>
            <canvas
              ref={canvasRef}
              role="img"
              aria-label={copy.thanks.cardAria.replace('{amount}', formatDT(thanks.amount, lang))}
            />
            {!cardReady && (
              <div className="canvas-loading">
                <Loader2 className="spin" size={20} aria-hidden="true" />
                {copy.thanks.cardLoading}
              </div>
            )}
          </div>
          <p className="thanks-card-title">{copy.thanks.cardTitle}</p>
          <div className="thanks-card-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleDownload}
              disabled={!cardReady}
            >
              <Download size={16} aria-hidden="true" />
              {copy.thanks.download}
            </button>
            <button
              type="button"
              className="btn btn-white btn-sm"
              onClick={handleShare}
              disabled={!cardReady}
            >
              <Share2 size={16} aria-hidden="true" />
              {copy.thanks.share}
            </button>
          </div>
          <p className="thanks-card-note">{copy.thanks.cardNote}</p>
        </div>
      </div>

      <div className="thanks-actions">
        <button type="button" className="btn btn-primary" onClick={onReset}>
          <RotateCcw size={17} aria-hidden="true" />
          {copy.thanks.scanAgain}
        </button>
        <a className="btn btn-outline-white" href="#impact">
          {copy.thanks.viewCounter}
        </a>
      </div>
    </div>
  );
}

export function Scanner({ total, onCommit, onToast }) {
  const { lang, copy } = useI18n();
  const [view, setView] = useState('idle');
  const [scanMode, setScanMode] = useState('demo');
  const [progress, setProgress] = useState(0);
  const [stageKey, setStageKey] = useState('');
  const [previewUrl, setPreviewUrl] = useState(null);
  const [manualValue, setManualValue] = useState('');
  const [detectedAmount, setDetectedAmount] = useState(null);
  const [confirmNoteKey, setConfirmNoteKey] = useState('');
  const [errorKey, setErrorKey] = useState('');
  const [dragging, setDragging] = useState(false);
  const [thanks, setThanks] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const sectionRef = useRef(null);
  const galleryRef = useRef(null);
  const cameraRef = useRef(null);
  const previewRef = useRef(null);
  const pendingHash = useRef(null);
  const pendingFileHash = useRef(null);
  const runId = useRef(0);
  const frameRef = useRef(0);
  const scrollTimer = useRef(0);

  const error = errorKey ? copy.scanner.errors[errorKey] : '';
  const confirmNote = confirmNoteKey ? copy.scanner.notes[confirmNoteKey] : '';
  const stage = stageKey ? copy.scanner.stages[stageKey] : '';

  useEffect(
    () => () => {
      runId.current += 1;
      cancelAnimationFrame(frameRef.current);
      clearTimeout(scrollTimer.current);
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    },
    [],
  );

  function cancelActive() {
    runId.current += 1;
    cancelAnimationFrame(frameRef.current);
    clearTimeout(scrollTimer.current);
  }

  function setPreview(url) {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    previewRef.current = url;
    setPreviewUrl(url);
  }

  function releasePreview() {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    previewRef.current = null;
    setPreviewUrl(null);
  }

  async function finishScan(amount, mode, run, hashes = [], keepView = true) {
    if (run !== runId.current) return;
    setSubmitting(true);
    setErrorKey('');
    if (keepView) {
      setProgress(1);
      setStageKey('saving');
      setView('scanning');
    }

    const result = await onCommit(amount, { mode, hashes });

    if (run !== runId.current) {
      setSubmitting(false);
      return;
    }
    setSubmitting(false);

    if (mode === 'photo' && result.status !== 'rateLimited' && pendingFileHash.current) {
      rememberReceipt(pendingFileHash.current);
    }

    if (result.status === 'duplicate' || result.status === 'rateLimited') {
      releasePreview();
      setProgress(0);
      setStageKey('');
      setErrorKey(result.status);
      if (keepView) {
        setView('idle');
        scrollTimer.current = setTimeout(() => {
          sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
      return;
    }

    releasePreview();
    setThanks({ amount, mode });
    setView('thanks');
    scrollTimer.current = setTimeout(() => {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }

  function startDemo(amount) {
    cancelActive();
    releasePreview();
    pendingHash.current = null;
    pendingFileHash.current = null;
    const run = ++runId.current;
    setErrorKey('');
    setConfirmNoteKey('');
    setDetectedAmount(null);
    setScanMode('demo');
    setProgress(0);
    setStageKey('demoStart');
    setView('scanning');

    const startedAt = performance.now();
    const duration = 800;

    const tick = (now) => {
      if (run !== runId.current) return;
      const ratio = Math.min(1, (now - startedAt) / duration);
      setProgress(ratio);
      setStageKey(
        ratio < 0.4 ? 'demoRead' : ratio < 0.8 ? 'demoCalc' : 'demoCard',
      );
      if (ratio < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        finishScan(amount, 'demo', run);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
  }

  async function handleFile(file) {
    const validation = validateReceiptFile(file);
    if (validation) {
      setErrorKey(validation);
      return;
    }

    cancelActive();
    releasePreview();
    const run = ++runId.current;
    setErrorKey('');
    setConfirmNoteKey('');
    setDetectedAmount(null);
    setScanMode('photo');
    setProgress(0.02);
    setStageKey('prep');
    setView('scanning');
    pendingHash.current = null;
    pendingFileHash.current = null;

    setPreview(URL.createObjectURL(file));

    let fileHash = null;
    try {
      fileHash = await hashReceipt(file);
      if (run !== runId.current) return;
      if (hasSeenReceipt(fileHash)) {
        releasePreview();
        setProgress(0);
        setStageKey('');
        setErrorKey('duplicate');
        setView('idle');
        return;
      }
    } catch {
      fileHash = null;
    }
    pendingFileHash.current = fileHash;
    pendingHash.current = fileHash ? [fileHash] : [];

    try {
      const result = await scanReceipt(file, (nextStage, nextProgress) => {
        if (run !== runId.current) return;
        setStageKey(nextStage);
        setProgress(nextProgress);
      });

      if (run !== runId.current) return;

      // Empreintes du ticket imprimé (n° ticket, date, heure, total) : une
      // simple nouvelle photo du même ticket produit les mêmes empreintes.
      let ticketHashes = [];
      if (result.receiptKeys?.length) {
        try {
          ticketHashes = await Promise.all(result.receiptKeys.map((key) => hashText(key)));
        } catch {
          ticketHashes = [];
        }
        if (run !== runId.current) return;
        if (ticketHashes.some((value) => hasSeenReceipt(value))) {
          releasePreview();
          setProgress(0);
          setStageKey('');
          setErrorKey('duplicate');
          setView('idle');
          return;
        }
      }
      pendingHash.current = ticketHashes.length ? ticketHashes : pendingHash.current;

      if (result.amount != null && result.confidence >= 0.75) {
        finishScan(result.amount, 'photo', run, pendingHash.current);
        return;
      }

      releasePreview();
      setDetectedAmount(result.amount);
      setManualValue(result.amount != null ? String(result.amount).replace('.', ',') : '');
      setConfirmNoteKey(result.amount != null ? 'detected' : 'uncertain');
      setView('confirm');
    } catch {
      if (run !== runId.current) return;
      releasePreview();
      setDetectedAmount(null);
      setManualValue('');
      setConfirmNoteKey('failed');
      setView('confirm');
    }
  }

  function handleInput(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) handleFile(file);
  }

  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);
    if (view !== 'idle') return;
    const file = event.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }

  function handleCancel() {
    cancelActive();
    releasePreview();
    pendingHash.current = null;
    pendingFileHash.current = null;
    setSubmitting(false);
    setView('idle');
    setProgress(0);
    setStageKey('');
    setErrorKey('');
    setConfirmNoteKey('');
    setDetectedAmount(null);
    setManualValue('');
  }

  function startManual() {
    cancelActive();
    releasePreview();
    pendingHash.current = null;
    pendingFileHash.current = null;
    setScanMode('manual');
    setErrorKey('');
    setDetectedAmount(null);
    setManualValue('');
    setConfirmNoteKey('manual');
    setView('confirm');
  }

  function submitManual(event) {
    event?.preventDefault();
    if (submitting) return;
    const value = parseManualAmount(manualValue);
    if (!Number.isFinite(value) || value < 1) {
      setErrorKey('min');
      return;
    }
    if (value > 100000) {
      setErrorKey('max');
      return;
    }
    setErrorKey('');
    cancelActive();
    const run = ++runId.current;
    finishScan(
      value,
      scanMode,
      run,
      scanMode === 'photo' ? pendingHash.current : [],
      false,
    );
  }

  function resetScanner() {
    cancelActive();
    releasePreview();
    pendingHash.current = null;
    pendingFileHash.current = null;
    setSubmitting(false);
    setView('idle');
    setThanks(null);
    setProgress(0);
    setStageKey('');
    setErrorKey('');
    setConfirmNoteKey('');
    setDetectedAmount(null);
    setManualValue('');
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <section id="scanner" className="section scanner-section" ref={sectionRef}>
      <div className="container">
        <div className="section-head center light reveal">
          <h2>{copy.scanner.title}</h2>
          <p>{copy.scanner.description}</p>
          <span className="badge badge-on-navy">
            <Sparkles size={12} aria-hidden="true" />
            {copy.scanner.demoBadge}
          </span>
        </div>

        <div className="scanner-shell reveal">
          {view === 'thanks' && thanks ? (
            <ThanksPanel thanks={thanks} total={total} onReset={resetScanner} onToast={onToast} />
          ) : (
            <div className="scanner-card">
              <div className="scanner-card-head">
                <div className="scanner-card-title">
                  <span className="scanner-tile">
                    <ScanLine size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{copy.scanner.cardTitle}</h3>
                    <p>{copy.scanner.cardSub}</p>
                  </div>
                </div>
                <span className="badge badge-demo">
                  <Info size={12} aria-hidden="true" />
                  {copy.scanner.demoChip}
                </span>
              </div>

              {view === 'idle' && (
                <>
                  <div
                    className={`dropzone ${dragging ? 'is-drag' : ''}`}
                    onDragOver={(event) => {
                      event.preventDefault();
                      setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={handleDrop}
                  >
                    <span className="drop-icon">
                      <ImagePlus size={26} aria-hidden="true" />
                    </span>
                    <h4>{copy.scanner.dropTitle}</h4>
                    <p>{copy.scanner.dropMeta}</p>
                    <div className="upload-actions">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => galleryRef.current?.click()}
                      >
                        <ImagePlus size={18} aria-hidden="true" />
                        {copy.scanner.choose}
                      </button>
                      <button
                        type="button"
                        className="btn btn-white"
                        onClick={() => cameraRef.current?.click()}
                      >
                        <Camera size={18} aria-hidden="true" />
                        {copy.scanner.camera}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <p className="inline-message" role="alert">
                      <Info size={15} aria-hidden="true" />
                      {error}
                    </p>
                  )}

                  <div className="demo-block">
                    <div className="demo-head">
                      <h4>{copy.scanner.demoTitle}</h4>
                    </div>
                    <p className="demo-hint">{copy.scanner.demoHint}</p>
                    <div className="demo-grid">
                      {DEMO_AMOUNTS.map((amount) => (
                        <button
                          type="button"
                          className="demo-btn"
                          key={amount}
                          onClick={() => startDemo(amount)}
                        >
                          <Ticket size={16} aria-hidden="true" />
                          {copy.scanner.demoButton.replace('{amount}', amount)}
                        </button>
                      ))}
                    </div>
                    <div className="manual-row">
                      <span>{copy.scanner.manualQuestion}</span>
                      <button type="button" className="btn btn-white btn-sm" onClick={startManual}>
                        {copy.scanner.manualButton}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {view === 'scanning' && (
                <div className="scan-progress-wrap">
                  <div className="scan-preview">
                    {previewUrl ? (
                      <img src={previewUrl} alt={copy.scanner.previewAlt} />
                    ) : (
                      <DemoScanReceipt receipt={copy.scanner.demoReceipt} />
                    )}
                    <span className="scanline" aria-hidden="true" />
                  </div>
                  <div className="scan-body">
                    <div className="scan-status">
                      <Loader2 className="spin" size={18} aria-hidden="true" />
                      <span>{stage}</span>
                    </div>
                    <div
                      className="scan-progress"
                      role="progressbar"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-valuenow={Math.round(progress * 100)}
                      aria-label={copy.scanner.scanningAria}
                    >
                      <span style={{ width: `${Math.max(4, progress * 100)}%` }} />
                    </div>
                    <div className="scan-percent">{Math.round(progress * 100)} %</div>
                    <p className="scan-note">
                      <Lock size={14} aria-hidden="true" />
                      {copy.scanner.scanNote}
                    </p>
                    <button
                      type="button"
                      className="btn btn-white btn-sm"
                      onClick={handleCancel}
                      disabled={submitting}
                    >
                      <X size={15} aria-hidden="true" />
                      {copy.scanner.cancel}
                    </button>
                  </div>
                </div>
              )}

              {view === 'confirm' && (
                <form className="confirm-box" onSubmit={submitManual}>
                  <span className="confirm-icon">
                    <Ticket size={24} aria-hidden="true" />
                  </span>
                  <h3>{copy.scanner.confirmTitle}</h3>
                  <p className="confirm-note">{confirmNote}</p>

                  {detectedAmount != null && (
                    <p className="detected">
                      {copy.scanner.confirmDetected.replace(
                        '{amount}',
                        formatDT(detectedAmount, lang),
                      )}
                    </p>
                  )}

                  <label className="field-label" htmlFor="manual-amount">
                    {copy.scanner.amountLabel}
                  </label>
                  <div className={`amount-field ${error ? 'has-error' : ''}`}>
                    <input
                      id="manual-amount"
                      inputMode="decimal"
                      autoComplete="off"
                      value={manualValue}
                      onChange={(event) => {
                        setManualValue(event.target.value);
                        setErrorKey('');
                      }}
                      placeholder={copy.scanner.amountPlaceholder}
                      aria-describedby={error ? 'amount-error' : undefined}
                    />
                    <span>{lang === 'ar' ? 'د.ت' : 'DT'}</span>
                  </div>

                  <div className="quick-amounts" aria-label={copy.scanner.quickLabel}>
                    {DEMO_AMOUNTS.map((amount) => (
                      <button
                        type="button"
                        key={amount}
                        className={`chip-btn ${manualValue === String(amount) ? 'is-active' : ''}`}
                        onClick={() => {
                          setManualValue(String(amount));
                          setErrorKey('');
                        }}
                      >
                        {formatDT(amount, lang)}
                      </button>
                    ))}
                  </div>

                  {error && (
                    <p className="inline-message" id="amount-error" role="alert">
                      <Info size={15} aria-hidden="true" />
                      {error}
                    </p>
                  )}

                  <div className="confirm-actions">
                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                      {submitting ? (
                        <Loader2 className="spin" size={17} aria-hidden="true" />
                      ) : (
                        <CheckCircle2 size={17} aria-hidden="true" />
                      )}
                      {submitting ? copy.scanner.verifying : copy.scanner.confirmCta}
                    </button>
                    <button
                      type="button"
                      className="btn btn-white"
                      onClick={handleCancel}
                      disabled={submitting}
                    >
                      {copy.scanner.cancel}
                    </button>
                  </div>
                  <p className="confirm-privacy">
                    <Lock size={13} aria-hidden="true" />
                    {copy.scanner.confirmPrivacy}
                  </p>
                </form>
              )}
            </div>
          )}
        </div>

        <p className="scanner-footnote">
          <Lock size={14} aria-hidden="true" />
          {copy.scanner.footnote}
        </p>
      </div>

      <input
        ref={galleryRef}
        type="file"
        accept="image/*"
        className="visually-hidden"
        onChange={handleInput}
        tabIndex={-1}
      />
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="visually-hidden"
        onChange={handleInput}
        tabIndex={-1}
      />
    </section>
  );
}
