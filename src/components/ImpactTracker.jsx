import { useEffect, useId, useRef, useState } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  Info,
  Lock,
  RefreshCw,
  Sparkles,
  Ticket,
  TrendingUp,
  Users,
} from 'lucide-react';
import { DEMO_TOTAL_TARGET } from '../lib/content';
import { formatDT, formatNumber } from '../lib/format';
import { useI18n } from '../lib/i18n';
import { DataIcon } from './DataIcon';

const MOSAIC_COLS = 28;
const MOSAIC_ROWS = 15;

const ROOF_SPANS = [
  [12, 15],
  [10, 17],
  [8, 19],
  [6, 21],
  [4, 23],
];

const MOSAIC_CELLS = (() => {
  const shape = [];
  for (let row = 0; row < 5; row += 1) {
    const [start, end] = ROOF_SPANS[row];
    for (let col = start; col <= end; col += 1) shape.push({ row, col });
  }
  for (let row = 5; row < 14; row += 1) {
    for (let col = 4; col <= 23; col += 1) {
      const isDoor = row >= 10 && col >= 12 && col <= 15;
      const isWindow =
        (row === 6 || row === 7) &&
        ((col >= 6 && col <= 8) ||
          (col >= 10 && col <= 11) ||
          (col >= 16 && col <= 17) ||
          (col >= 19 && col <= 21));
      if (!isDoor && !isWindow) shape.push({ row, col });
    }
  }
  for (let col = 2; col <= 25; col += 1) shape.push({ row: 14, col });

  const keys = new Set(shape.map((cell) => `${cell.row}-${cell.col}`));
  const boundary = [];
  const interior = [];
  shape.forEach((cell) => {
    const isEdge =
      !keys.has(`${cell.row - 1}-${cell.col}`) ||
      !keys.has(`${cell.row + 1}-${cell.col}`) ||
      !keys.has(`${cell.row}-${cell.col - 1}`) ||
      !keys.has(`${cell.row}-${cell.col + 1}`);
    if (isEdge) boundary.push(cell);
    else interior.push(cell);
  });

  return [...boundary, ...interior];
})();

function useAnimatedNumber(value, duration = 1100) {
  const [display, setDisplay] = useState(value);
  const previous = useRef(value);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      previous.current = value;
      setDisplay(value);
      return undefined;
    }

    const from = previous.current;
    if (from === value) {
      setDisplay(value);
      return undefined;
    }

    let frame = 0;
    const startedAt = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(from + (value - from) * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
      else previous.current = value;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);

  return display;
}

function SchoolMosaic({ revealCount, pulseIndex, ariaLabel }) {
  const id = useId().replace(/:/g, '');
  const gradientA = `${id}-mosaic-a`;
  const gradientB = `${id}-mosaic-b`;
  const glow = `${id}-mosaic-glow`;

  return (
    <svg
      className="mosaic-svg"
      viewBox={`0 0 ${MOSAIC_COLS} ${MOSAIC_ROWS}`}
      role="img"
      aria-label={ariaLabel}
    >
      <defs>
        <linearGradient id={gradientA} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00AEEF" />
          <stop offset="100%" stopColor="#7CDDFF" />
        </linearGradient>
        <linearGradient id={gradientB} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0077CC" />
          <stop offset="100%" stopColor="#38C6FA" />
        </linearGradient>
        <radialGradient id={glow} cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor="rgba(0,174,239,0.32)" />
          <stop offset="100%" stopColor="rgba(0,174,239,0)" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width={MOSAIC_COLS} height={MOSAIC_ROWS} fill={`url(#${glow})`} />

      {MOSAIC_CELLS.map((cell, index) => {
        const on = index < revealCount;
        const tone = (cell.row + cell.col) % 3 === 0 ? 'tone-b' : 'tone-a';
        const isNew = on && index === pulseIndex;
        return (
          <rect
            key={`${cell.row}-${cell.col}`}
            className={`mosaic-cell ${on ? 'is-on' : ''} ${tone} ${
              isNew ? 'is-new' : ''
            }`}
            x={cell.col + 0.07}
            y={cell.row + 0.07}
            width={0.86}
            height={0.86}
            rx={0.16}
            style={{
              '--cell-delay': `${Math.min(900, index * 3)}ms`,
              '--on-fill': `url(#${tone === 'tone-b' ? gradientB : gradientA})`,
            }}
          />
        );
      })}
    </svg>
  );
}

export function ImpactTracker({
  total,
  scans,
  online = true,
  syncing = false,
  onRefresh,
  joinSignal = 0,
}) {
  const { lang, copy } = useI18n();
  const impact = copy.impact;
  const displayedTotal = useAnimatedNumber(total);
  const pct = Math.min(100, (total / DEMO_TOTAL_TARGET) * 100);
  const roundedPct = Math.round(pct);
  const revealCount = Math.round((pct / 100) * MOSAIC_CELLS.length);
  const unlockedCount = impact.milestones.filter(
    (milestone) => total >= milestone.threshold,
  ).length;

  const [pulseIndex, setPulseIndex] = useState(-1);
  const [joined, setJoined] = useState(false);
  const [fresh, setFresh] = useState([]);
  const [surge, setSurge] = useState(false);
  const previousUnlocked = useRef(unlockedCount);
  const previousTotal = useRef(total);

  useEffect(() => {
    if (total <= previousTotal.current) {
      previousTotal.current = total;
      return undefined;
    }
    previousTotal.current = total;
    setSurge(true);
    const timer = setTimeout(() => setSurge(false), 1000);
    return () => clearTimeout(timer);
  }, [total]);

  useEffect(() => {
    if (!joinSignal) return undefined;
    setPulseIndex(Math.max(0, Math.min(revealCount - 1, MOSAIC_CELLS.length - 1)));
    setJoined(true);
    const pulseTimer = setTimeout(() => setPulseIndex(-1), 2200);
    const joinTimer = setTimeout(() => setJoined(false), 6500);
    return () => {
      clearTimeout(pulseTimer);
      clearTimeout(joinTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [joinSignal]);

  useEffect(() => {
    if (unlockedCount > previousUnlocked.current) {
      setFresh(
        impact.milestones
          .filter((milestone) => total >= milestone.threshold)
          .map((milestone) => milestone.id),
      );
      const timer = setTimeout(() => setFresh([]), 2600);
      previousUnlocked.current = unlockedCount;
      return () => clearTimeout(timer);
    }
    previousUnlocked.current = unlockedCount;
    return undefined;
  }, [unlockedCount, total, impact.milestones]);

  const pinPosition = Math.min(94, Math.max(6, pct));

  return (
    <section id="impact" className="section impact-section">
      <div className="container">
        <div className="section-head split reveal">
          <div>
            <h2>{impact.title}</h2>
            <p>{impact.description}</p>
          </div>
        </div>

        <div className="impact-card reveal">
          <div className="impact-top">
            <div>
              <span className="impact-label">
                {impact.totalLabel}
                <span className="badge badge-demo">{impact.demoBadge}</span>
                {online && (
                  <span className="impact-live">
                    <span className="impact-live-dot" aria-hidden="true" />
                    {impact.live}
                  </span>
                )}
              </span>
              <div className="impact-total">
                {formatNumber(Math.round(displayedTotal))}
                <small>{lang === 'ar' ? 'د.ت' : 'DT'}</small>
              </div>
            </div>
            <div className="impact-goal">
              <span>{impact.goalLabel}</span>
              <strong>{formatDT(DEMO_TOTAL_TARGET, lang)}</strong>
              <span className="impact-pct">
                <TrendingUp size={11} aria-hidden="true" />
                {impact.pctOfGoal.replace('{pct}', formatNumber(roundedPct))}
              </span>
            </div>
          </div>

          <div className="progress-topline">
            <span
              className={`progress-pin ${surge ? 'is-pulsing' : ''}`}
              style={{ insetInlineStart: `${pinPosition}%` }}
            >
              {formatNumber(roundedPct)}%
            </span>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-valuemin="0"
            aria-valuemax={DEMO_TOTAL_TARGET}
            aria-valuenow={Math.round(total)}
            aria-label={impact.progressAria}
          >
            <div
              className={`progress-fill ${surge ? 'is-pulsing' : ''}`}
              style={{ width: `${Math.max(1, pct)}%` }}
            />
            {surge && (
              <span
                className="progress-burst"
                style={{ insetInlineStart: `${Math.max(1, pct)}%` }}
                aria-hidden="true"
              />
            )}
            {impact.milestones
              .filter((milestone) => milestone.threshold < DEMO_TOTAL_TARGET)
              .map((milestone, index) => (
                <span
                  key={milestone.id}
                  className={`progress-tick ${
                    total >= milestone.threshold ? 'is-reached' : ''
                  }`}
                  style={{
                    insetInlineStart: `${(milestone.threshold / DEMO_TOTAL_TARGET) * 100}%`,
                    '--tick-delay': `${index * 120}ms`,
                  }}
                  aria-hidden="true"
                />
              ))}
          </div>
          <div className="progress-scale">
            <span>{formatDT(0, lang)}</span>
            <span>{formatDT(DEMO_TOTAL_TARGET, lang)}</span>
          </div>

          <div className="impact-meta">
            <span>
              <Users size={15} aria-hidden="true" />
              {impact.participants.replace('{n}', formatNumber(scans))}
            </span>
            <span>
              <BadgeCheck size={15} aria-hidden="true" />
              {impact.unlocked
                .replace('{n}', formatNumber(unlockedCount))
                .replace('{total}', formatNumber(impact.milestones.length))}
            </span>
            <button
              type="button"
              className="btn btn-white btn-sm reset-btn"
              onClick={onRefresh}
              disabled={syncing}
            >
              <RefreshCw
                size={14}
                className={syncing ? 'spin' : ''}
                aria-hidden="true"
              />
              {impact.refresh}
            </button>
          </div>
        </div>

        <div className="mosaic-card reveal">
          <div className="mosaic-head">
            <div>
              <h3>{impact.mosaicTitle}</h3>
              <p>{impact.mosaicSub}</p>
            </div>
            <span className="mosaic-pct">{formatNumber(roundedPct)}%</span>
          </div>

          <div className="mosaic-stage">
            <SchoolMosaic
              revealCount={revealCount}
              pulseIndex={pulseIndex}
              ariaLabel={impact.mosaicAria.replace('{pct}', formatNumber(roundedPct))}
            />
            <span
              className={`mosaic-shine ${joined ? 'is-active' : ''}`}
              aria-hidden="true"
            />
            <div className={`mosaic-sparks ${joined ? 'is-active' : ''}`} aria-hidden="true">
              {Array.from({ length: 6 }, (_, index) => (
                <Sparkles key={index} size={14} />
              ))}
            </div>
            <div className={`mosaic-join ${joined ? 'is-visible' : ''}`} aria-live="polite">
              <span className="mosaic-join-title">
                <Sparkles size={15} aria-hidden="true" />
                {impact.joinMessage}
              </span>
              <span className="mosaic-join-note">{impact.joinNote}</span>
            </div>
          </div>

          <div className="mosaic-foot">
            <span className="mosaic-caption">{impact.progressCaption}</span>
            <span className="mosaic-demo">{impact.demoNote}</span>
          </div>
        </div>

        <div className="milestones">
          {impact.milestones.map((milestone, index) => {
            const unlocked = total >= milestone.threshold;
            const milestonePct = Math.min(100, (total / milestone.threshold) * 100);
            return (
              <article
                className={`milestone reveal ${unlocked ? 'unlocked' : 'locked'} ${
                  fresh.includes(milestone.id) ? 'is-fresh' : ''
                }`}
                key={milestone.id}
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <div className="ms-top">
                  <span className="ms-icon">
                    <DataIcon name={milestone.icon} size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="ms-title">{milestone.title}</h3>
                    <span className="ms-threshold">
                      {impact.milestoneThreshold.replace(
                        '{amount}',
                        formatDT(milestone.threshold, lang),
                      )}
                    </span>
                  </div>
                  <span className="ms-badge" aria-hidden="true">
                    {unlocked ? <CheckCircle2 size={14} /> : <Lock size={13} />}
                  </span>
                </div>
                <p className="ms-desc">{milestone.description}</p>
                <div className="ms-bar" aria-hidden="true">
                  <span style={{ width: `${milestonePct}%` }} />
                  <i style={{ insetInlineStart: `${Math.min(97, milestonePct)}%` }} />
                </div>
                <div className="ms-state">
                  {unlocked ? (
                    <>
                      <CheckCircle2 size={15} aria-hidden="true" />
                      {impact.unlockedLabel}
                    </>
                  ) : (
                    <>
                      <Lock size={14} aria-hidden="true" />
                      {impact.milestonePct.replace(
                        '{pct}',
                        formatNumber(Math.round(milestonePct)),
                      )}
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="honesty-note">
          <Info size={17} aria-hidden="true" />
          <span>{impact.honesty}</span>
        </p>

        <div className="impact-cta reveal">
          <span>
            <Ticket size={18} aria-hidden="true" />
            {impact.cta}
          </span>
          <a className="btn btn-primary" href="#scanner">
            {impact.ctaButton}
          </a>
        </div>
      </div>
    </section>
  );
}
