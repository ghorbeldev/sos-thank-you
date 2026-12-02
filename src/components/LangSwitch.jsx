import { useI18n } from '../lib/i18n';

export function LangSwitch({ full = false }) {
  const { lang, setLang, copy, options } = useI18n();

  return (
    <div
      className={`lang-switch ${full ? 'lang-switch--full' : ''}`}
      role="group"
      aria-label={copy.header.langLabel}
    >
      {options.map((option) => (
        <button
          key={option.code}
          type="button"
          className="lang-option"
          aria-pressed={lang === option.code}
          aria-label={option.label}
          title={option.label}
          onClick={() => setLang(option.code)}
        >
          {full ? option.label : option.short}
        </button>
      ))}
    </div>
  );
}
