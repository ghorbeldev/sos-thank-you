import { useEffect, useRef, useState } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  Flag,
  Info,
  Lock,
  RefreshCw,
  Ticket,
  TrendingUp,
  Users,
} from 'lucide-react';
import { DEMO_TOTAL_TARGET } from '../lib/content';
import { formatDT, formatNumber } from '../lib/format';
import { useI18n } from '../lib/i18n';
import { DataIcon } from './DataIcon';
import { LivingMosaic } from './LivingMosaic';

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
  const unlockedCount = impact.milestones.filter(
    (milestone) => total >= milestone.threshold,
  ).length;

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
    setJoined(true);
    const joinTimer = setTimeout(() => setJoined(false), 6500);
    return () => clearTimeout(joinTimer);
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
          <div className="progress-route">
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
              <span
                className="progress-head"
                style={{ insetInlineStart: `${Math.max(1, pct)}%` }}
                aria-hidden="true"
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
            <span className="progress-flag" aria-hidden="true">
              <Flag size={12} />
            </span>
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

          <LivingMosaic
            progress={pct / 100}
            ariaLabel={impact.mosaicAria.replace('{pct}', formatNumber(roundedPct))}
            joined={joined}
            joinMessage={impact.joinMessage}
            joinNote={impact.joinNote}
            hotspots={impact.mosaicHotspots}
          />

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
