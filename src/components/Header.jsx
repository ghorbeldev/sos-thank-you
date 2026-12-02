import { CheckCircle2, Download } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { LangSwitch } from './LangSwitch';

const DESKTOP_LOGO = {
  ar: { src: '/logo-sosve-ar.png', width: 500, height: 209 },
  fr: { src: '/logo-sos.png', width: 168, height: 52 },
};

export function Header({ onInstall, installed }) {
  const { lang, copy } = useI18n();
  const desktopLogo = DESKTOP_LOGO[lang] || DESKTOP_LOGO.fr;

  return (
    <>
      <div className="ribbon">
        <span className="container">{copy.header.ribbon}</span>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#accueil" aria-label={copy.header.homeLabel}>
            <span className="brand-plate">
              <img
                className={`brand-logo brand-logo--desktop brand-logo--${lang}`}
                src={desktopLogo.src}
                alt=""
                width={desktopLogo.width}
                height={desktopLogo.height}
                aria-hidden="true"
              />
              <img
                className="brand-logo brand-logo--mobile"
                src="/logo-sos-emblem.png"
                alt=""
                width="952"
                height="768"
                aria-hidden="true"
              />
            </span>
            <span className="brand-text">
              <strong>{copy.header.brandName}</strong>
              <span>{copy.header.brandSub}</span>
            </span>
          </a>

          <nav className="nav" aria-label={copy.header.navLabel}>
            {copy.header.nav.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <LangSwitch />
            {installed ? (
              <span className="installed-chip">
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{copy.header.installed}</span>
              </span>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-install"
                onClick={onInstall}
                aria-label={copy.header.install}
                title={copy.header.install}
              >
                <Download size={17} aria-hidden="true" />
                <span>{copy.header.install}</span>
              </button>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
