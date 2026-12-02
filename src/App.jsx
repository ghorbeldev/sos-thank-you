import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Steps } from './components/Steps';
import { Scanner } from './components/Scanner';
import { ImpactTracker } from './components/ImpactTracker';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { ChatDrawer } from './components/ChatDrawer';
import { InstallModal } from './components/InstallModal';
import { Toast } from './components/Toast';
import { ScrollProgress } from './components/ScrollProgress';
import { useRevealOnScroll, useSceneNavigation } from './lib/hooks';
import { DEMO_BASE_SCANS, DEMO_BASE_TOTAL } from './lib/content';
import { formatDT } from './lib/format';
import { useI18n } from './lib/i18n';
import {
  fetchImpact,
  hasSeenReceipt,
  rememberReceipt,
  submitImpact,
} from './lib/live';

function detectIOS() {
  return (
    /iphone|ipad|ipod/i.test(window.navigator.userAgent) ||
    (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1)
  );
}

function detectStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

export default function App() {
  const { lang, copy } = useI18n();
  const [impact, setImpact] = useState({ added: 0, scans: 0, online: false });
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [installOpen, setInstallOpen] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [joinSignal, setJoinSignal] = useState(0);
  const [showSpaceHint, setShowSpaceHint] = useState(true);
  const toastTimer = useRef(0);

  useRevealOnScroll(lang);

  const hideSpaceHint = useCallback(() => setShowSpaceHint(false), []);
  const advanceScene = useSceneNavigation({
    disabled: chatOpen || installOpen,
    onNavigate: hideSpaceHint,
  });

  useEffect(() => {
    if (!showSpaceHint) return undefined;
    const timer = setTimeout(() => setShowSpaceHint(false), 12000);
    return () => clearTimeout(timer);
  }, [showSpaceHint]);

  const total = DEMO_BASE_TOTAL + impact.added;
  const scans = DEMO_BASE_SCANS + impact.scans;

  const showToast = useCallback((message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 4400);
  }, []);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  useEffect(() => {
    setToast(null);
  }, [lang]);

  const applyImpact = useCallback((data) => {
    setImpact({
      added: data.added,
      scans: data.scans,
      online: true,
    });
  }, []);

  const loadImpact = useCallback(
    async ({ silent = true } = {}) => {
      if (!silent) setSyncing(true);
      const data = await fetchImpact();
      if (data) applyImpact(data);
      if (!silent) setSyncing(false);
    },
    [applyImpact],
  );

  useEffect(() => {
    loadImpact();
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') loadImpact();
    }, 20000);
    const onVisible = () => {
      if (document.visibilityState === 'visible') loadImpact();
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', onVisible);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', onVisible);
    };
  }, [loadImpact]);

  useEffect(() => {
    setIsIOS(detectIOS());
    setInstalled(detectStandalone());

    const handlePrompt = (event) => {
      event.preventDefault();
      setDeferredPrompt(event);
    };
    const handleInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
      showToast(copy.toast.installed);
    };
    const media = window.matchMedia('(display-mode: standalone)');
    const handleDisplayMode = () => setInstalled(detectStandalone());

    window.addEventListener('beforeinstallprompt', handlePrompt);
    window.addEventListener('appinstalled', handleInstalled);
    media.addEventListener?.('change', handleDisplayMode);

    return () => {
      window.removeEventListener('beforeinstallprompt', handlePrompt);
      window.removeEventListener('appinstalled', handleInstalled);
      media.removeEventListener?.('change', handleDisplayMode);
    };
  }, [showToast, copy]);

  const handleInstall = useCallback(async () => {
    if (installed) return;
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        showToast(copy.toast.installStarted);
      }
      setDeferredPrompt(null);
      return;
    }
    setInstallOpen(true);
  }, [deferredPrompt, installed, showToast, copy]);

  const handleCommit = useCallback(
    async (amount, { mode = 'demo', hashes = [] } = {}) => {
      const list = (Array.isArray(hashes) ? hashes : []).filter(Boolean);
      if (list.some((value) => hasSeenReceipt(value))) return { status: 'duplicate' };

      const result = await submitImpact({ amount, source: mode, hashes: list });

      if (result.status === 'ok') {
        applyImpact(result);
        list.forEach(rememberReceipt);
        setJoinSignal((value) => value + 1);
        showToast(copy.toast.added.replace('{amount}', formatDT(amount, lang)));
        return { status: 'ok' };
      }

      if (result.status === 'duplicate') {
        list.forEach(rememberReceipt);
        return { status: 'duplicate' };
      }

      if (result.status === 'rateLimited') {
        return { status: 'rateLimited' };
      }

      setImpact((previous) => ({
        added: previous.added + amount,
        scans: previous.scans + 1,
        online: false,
      }));
      list.forEach(rememberReceipt);
      setJoinSignal((value) => value + 1);
      showToast(copy.toast.offline);
      return { status: 'offline' };
    },
    [applyImpact, showToast, copy, lang],
  );

  const handleRefresh = useCallback(() => {
    loadImpact({ silent: false });
  }, [loadImpact]);

  const openChat = useCallback(() => setChatOpen(true), []);
  const closeChat = useCallback(() => setChatOpen(false), []);
  const closeInstall = useCallback(() => setInstallOpen(false), []);

  return (
    <div className="app">
      <ScrollProgress />
      <a className="skip-link" href="#scanner">
        {copy.skipLink}
      </a>
      {showSpaceHint && (
        <button
          type="button"
          className="space-hint"
          onClick={() => advanceScene(1)}
          aria-label={copy.spaceHint.aria}
        >
          <span className="space-hint-key" aria-hidden="true">
            {copy.spaceHint.key}
          </span>
          <span>{copy.spaceHint.label}</span>
        </button>
      )}
      <Header onInstall={handleInstall} installed={installed} />

      <main>
        <Hero />
        <Steps />
        <Scanner total={total} onCommit={handleCommit} onToast={showToast} />
        <ImpactTracker
          total={total}
          scans={scans}
          online={impact.online}
          syncing={syncing}
          onRefresh={handleRefresh}
          joinSignal={joinSignal}
        />
        <About />
      </main>

      <Footer />

      <ChatDrawer open={chatOpen} onOpen={openChat} onClose={closeChat} />
      <InstallModal open={installOpen} onClose={closeInstall} isIOS={isIOS} />
      <Toast message={toast} />
    </div>
  );
}
