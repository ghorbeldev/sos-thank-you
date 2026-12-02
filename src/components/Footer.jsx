import { Info } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { LangSwitch } from './LangSwitch';

export function Footer() {
  const { copy } = useI18n();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-block">
            <div className="footer-brand">
              <span className="footer-emblem">
                <img
                  src="/logo-sos-white.png"
                  alt=""
                  width="40"
                  height="33"
                  aria-hidden="true"
                />
              </span>
              <div>
                <strong>{copy.footer.brandName}</strong>
                <span>{copy.footer.brandSub}</span>
              </div>
            </div>
            <p className="footer-note">{copy.footer.note}</p>
          </div>

          <nav className="footer-nav" aria-label={copy.header.navLabel}>
            <h4>{copy.footer.navTitle}</h4>
            {copy.footer.nav.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="footer-disclaimer-wrap">
            <h4>{copy.footer.disclaimerTitle}</h4>
            <div className="disclaimer">
              <Info size={18} aria-hidden="true" />
              <p>{copy.footer.disclaimer}</p>
            </div>
            <p className="footer-legal">{copy.footer.legal}</p>
            <div className="footer-lang">
              <LangSwitch full />
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          {copy.footer.bottom.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
