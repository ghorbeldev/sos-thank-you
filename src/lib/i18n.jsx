import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_OPTIONS,
  LANGUAGE_STORAGE_KEY,
  getSiteCopy,
} from './content';

const I18nContext = createContext(null);

function readStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (LANGUAGE_OPTIONS.some((option) => option.code === stored)) return stored;
  } catch {
    // Stockage indisponible : la langue par défaut reste active.
  }
  return DEFAULT_LANGUAGE;
}

function directionFor(lang) {
  return LANGUAGE_OPTIONS.find((option) => option.code === lang)?.dir || 'rtl';
}

function setMeta(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute('content', value);
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(readStoredLanguage);
  const langRef = useRef(lang);
  const switchTimer = useRef(0);
  langRef.current = lang;

  const dir = directionFor(lang);
  const copy = getSiteCopy(lang);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    document.title = copy.meta.title;
    setMeta('meta[name="description"]', copy.meta.description);
    setMeta('meta[property="og:title"]', copy.meta.title);
    setMeta('meta[property="og:description"]', copy.meta.description);
    setMeta('meta[property="og:locale"]', copy.meta.ogLocale);
  }, [lang, dir, copy]);

  useEffect(() => () => clearTimeout(switchTimer.current), []);

  const setLang = useCallback((next) => {
    if (!LANGUAGE_OPTIONS.some((option) => option.code === next)) return;
    if (next === langRef.current) return;

    clearTimeout(switchTimer.current);
    const root = document.documentElement;
    root.classList.add('lang-switching');

    switchTimer.current = window.setTimeout(() => {
      setLangState(next);
      try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
      } catch {
        // La langue reste active pour cette session.
      }
      requestAnimationFrame(() => {
        requestAnimationFrame(() => root.classList.remove('lang-switching'));
      });
    }, 150);
  }, []);

  const value = useMemo(
    () => ({
      lang,
      dir,
      isRTL: dir === 'rtl',
      copy,
      options: LANGUAGE_OPTIONS,
      setLang,
    }),
    [lang, dir, copy, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used inside I18nProvider');
  return context;
}
