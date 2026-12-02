import { ArrowRight, Heart, Lock, ScanLine, ShieldCheck, Sparkles } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { JourneyLandscape } from './JourneyLandscape';

export function Hero() {
  const { copy } = useI18n();

  return (
    <>
      <section id="accueil" className="journey-hero">
        <div className="journey-hero-bg" aria-hidden="true" />
        <div className="container journey-hero-inner">
          <div className="journey-copy">
            <div className="hero-kicker-row">
              <span className="hero-kicker">
                <span className="kicker-dot" />
                {copy.hero.kicker}
              </span>
              <span className="badge badge-rose">
                <Heart size={13} fill="currentColor" aria-hidden="true" />
                {copy.hero.badge}
              </span>
            </div>

            <h1>
              <span className="journey-title-lead">{copy.hero.titleLead}</span>{' '}
              <span className="journey-title-accent">
                {copy.hero.titleAccent}
                <Heart className="journey-title-heart" fill="currentColor" aria-hidden="true" />
              </span>
            </h1>

            <p className="journey-lead">{copy.hero.lead}</p>

            <div className="journey-actions">
              <a className="btn btn-primary btn-lg" href="#scanner">
                <ScanLine size={19} aria-hidden="true" />
                {copy.hero.primary}
              </a>
              <a className="journey-link" href="#impact">
                {copy.hero.secondary}
                <ArrowRight className="rtl-flip" size={18} aria-hidden="true" />
              </a>
            </div>

            <ul className="journey-trust" aria-label={copy.hero.trust.join(' · ')}>
              {copy.hero.trust.map((item, index) => {
                const Icon = [ShieldCheck, Lock, Sparkles][index] || Sparkles;
                return (
                  <li key={item}>
                    <Icon size={16} aria-hidden="true" />
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="journey-strip">
          <JourneyLandscape label={copy.hero.journeyAria} />
          <div className="container journey-labels" aria-hidden="true">
            <span>{copy.hero.journeyStart}</span>
            <span>{copy.hero.journeyEnd}</span>
          </div>
        </div>
      </section>

      <section className="stats" aria-label={copy.hero.statsNote}>
        <div className="container">
          <div className="stats-grid">
            {copy.stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          <p className="stats-note">{copy.hero.statsNote}</p>
        </div>
      </section>
    </>
  );
}
