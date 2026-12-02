import { useCallback, useEffect } from 'react';

const NAV_BLOCK_SELECTOR = [
  'input',
  'textarea',
  'select',
  'button',
  'a',
  '[contenteditable]:not([contenteditable="false"])',
  '[role="textbox"]',
  '[role="button"]',
  '[role="slider"]',
].join(', ');

export function useSceneNavigation({ disabled = false, onNavigate } = {}) {
  const advance = useCallback(
    (direction = 1) => {
      const sections = Array.from(document.querySelectorAll('main > section[id]'));
      if (!sections.length) return false;

      const header = document.querySelector('.site-header');
      const anchor = (header ? header.getBoundingClientRect().bottom : 0) + 16;
      const scrollY = window.scrollY;

      let current = 0;
      sections.forEach((section, index) => {
        const top = section.getBoundingClientRect().top + scrollY;
        if (top - anchor <= scrollY) current = index;
      });

      const next = Math.max(0, Math.min(sections.length - 1, current + direction));
      const behavior =
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

      if (next === current) {
        const edge =
          direction > 0
            ? document.documentElement.scrollHeight
            : 0;
        window.scrollTo({ top: edge, behavior });
      } else {
        sections[next].scrollIntoView({ behavior, block: 'start' });
      }
      onNavigate?.(direction);
      return true;
    },
    [onNavigate],
  );

  useEffect(() => {
    if (disabled) return undefined;

    const handleKey = (event) => {
      if (event.defaultPrevented || event.repeat) return;
      if (event.key !== ' ' && event.code !== 'Space') return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;

      const target = event.target;
      if (target instanceof Element && target.closest(NAV_BLOCK_SELECTOR)) return;
      if (document.body.style.overflow === 'hidden') return;

      event.preventDefault();
      advance(event.shiftKey ? -1 : 1);
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [advance, disabled]);

  return advance;
}

export function useRevealOnScroll(dependency) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal').forEach((element) => element.classList.add('in-view'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [dependency]);
}

export function useDialogLock(open, onClose) {
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);
}
