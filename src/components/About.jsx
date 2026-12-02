import { ExternalLink, HeartHandshake } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { DataIcon } from './DataIcon';

const ABOUT_LOGO = {
  ar: { src: '/logo-sosve-ar.png', width: 500, height: 209 },
  fr: { src: '/logo-sos-alt.png', width: 200, height: 43 },
};

export function About() {
  const { lang, copy } = useI18n();
  const logo = ABOUT_LOGO[lang] || ABOUT_LOGO.fr;

  return (
    <section id="apropos" className="section about-section">
      <div className="container">
        <div className="about-card reveal">
          <div className="about-main">
            <div className="about-plate">
              <img
                className={`about-logo about-logo--${lang}`}
                src={logo.src}
                alt={copy.header.brandName}
                width={logo.width}
                height={logo.height}
              />
            </div>

            <span className="eyebrow">
              <HeartHandshake size={14} aria-hidden="true" />
              {copy.about.eyebrow}
            </span>
            <h2>{copy.about.title}</h2>
            <p>{copy.about.p1}</p>
            <p>{copy.about.p2}</p>

            <div className="about-actions">
              <a
                className="btn btn-primary"
                href="https://www.sosve.tn/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.about.cta}
                <ExternalLink size={16} aria-hidden="true" />
              </a>
              <a className="btn btn-white" href="#operation">
                {copy.about.secondary}
              </a>
            </div>

            <p className="about-source">{copy.about.source}</p>
          </div>

          <div className="about-side">
            {copy.about.facts.map((fact) => (
              <div className="fact" key={fact.title}>
                <span className="fact-icon">
                  <DataIcon name={fact.icon} size={19} aria-hidden="true" />
                </span>
                <div>
                  <b>{fact.title}</b>
                  <span>{fact.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
