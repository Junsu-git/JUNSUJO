import { useCallback, useEffect, useRef, useState } from 'react';

export interface ChapterDef {
  id: string;
  num: string;
  label: string;
}

function easeOutQuint(t: number): number {
  return 1 - Math.pow(1 - t, 5);
}

export function useChapterSnap(chapters: readonly ChapterDef[]) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [enteredIds, setEnteredIds] = useState<Set<string>>(() => new Set([chapters[0]?.id ?? '']));
  const [scrollProgress, setScrollProgress] = useState(0);

  const activeRef = useRef(0);
  const lockUntilRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef<number | null>(null);

  const cancelAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const getNavHeight = () => {
    const raw = getComputedStyle(document.documentElement).getPropertyValue('--nav-height').trim();
    const parsed = parseFloat(raw);
    return Number.isFinite(parsed) ? parsed : 66;
  };

  const scrollToChapter = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(chapters.length - 1, index));
      const target = chapters[clamped];
      if (!target) return;

      const el = document.getElementById(target.id);
      if (!el) return;

      const navH = getNavHeight();
      const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navH);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      activeRef.current = clamped;
      setActiveIndex(clamped);
      setEnteredIds((prev) => {
        if (prev.has(target.id)) return prev;
        const next = new Set(prev);
        next.add(target.id);
        return next;
      });

      cancelAnimation();

      if (reduced || Math.abs(targetY - window.scrollY) < 4) {
        window.scrollTo({ top: targetY, behavior: 'auto' });
        return;
      }

      const startY = window.scrollY;
      const distance = targetY - startY;
      const duration = 640;
      const startTime = performance.now();
      lockUntilRef.current = startTime + duration + 160;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        const eased = easeOutQuint(t);
        window.scrollTo({ top: startY + distance * eased, behavior: 'auto' });
        if (t < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
        }
      };

      rafRef.current = requestAnimationFrame(step);
    },
    [chapters, cancelAnimation]
  );

  // Track visible & entered chapters + top progress bar
  useEffect(() => {
    const updateOnScroll = () => {
      const navH = getNavHeight();
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));

      // Determine active chapter by closest section covering upper-middle viewport
      const probeY = navH + window.innerHeight * 0.34;
      let currentIdx = activeRef.current;

      chapters.forEach((ch, idx) => {
        const el = document.getElementById(ch.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > navH + 40) {
          currentIdx = idx;
        }
        // Mark entered once top crosses 82% of viewport height
        if (rect.top <= window.innerHeight * 0.84) {
          setEnteredIds((prev) => {
            if (prev.has(ch.id)) return prev;
            const next = new Set(prev);
            next.add(ch.id);
            return next;
          });
        }
      });

      if (currentIdx !== activeRef.current) {
        activeRef.current = currentIdx;
        setActiveIndex(currentIdx);
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
    };
  }, [chapters]);

  // Smart Desktop Wheel & Keyboard Full-Page Chapter Snap
  useEffect(() => {
    const isSnapEligible = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      if (window.innerWidth < 1024 || window.innerHeight < 660) return false;
      if (!window.matchMedia('(pointer: fine)').matches) return false;
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (!isSnapEligible()) return;
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (Math.abs(e.deltaY) < 4) return;

      // Ignore wheel inside modals or scrollable inputs
      const target = e.target as HTMLElement | null;
      if (target?.closest('.modal-backdrop, [role="dialog"]')) return;

      const now = performance.now();
      if (now < lockUntilRef.current) {
        e.preventDefault();
        return;
      }

      const idx = activeRef.current;
      const currentChapter = chapters[idx];
      if (!currentChapter) return;
      const el = document.getElementById(currentChapter.id);
      if (!el) return;

      const navH = getNavHeight();
      const rect = el.getBoundingClientRect();
      const goingDown = e.deltaY > 0;
      const goingUp = e.deltaY < 0;

      // For sections taller than 1 viewport, allow natural inner scroll until hitting boundary
      const edgeTolerance = 28;
      if (goingDown && rect.bottom > window.innerHeight + edgeTolerance) {
        wheelAccumRef.current = 0;
        return;
      }
      if (goingUp && rect.top < navH - edgeTolerance) {
        wheelAccumRef.current = 0;
        return;
      }

      const nextIdx = goingDown ? idx + 1 : idx - 1;
      if (nextIdx < 0 || nextIdx >= chapters.length) {
        // Allow scrolling down naturally into footer after the final chapter
        wheelAccumRef.current = 0;
        return;
      }

      // Prevent jitter from tiny accidental trackpad touches; require modest intentional delta
      e.preventDefault();
      wheelAccumRef.current += e.deltaY;
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 140);

      if (Math.abs(wheelAccumRef.current) >= 24) {
        wheelAccumRef.current = 0;
        scrollToChapter(nextIdx);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!isSnapEligible()) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if ((e.target as HTMLElement | null)?.closest('[role="tablist"]')) return;

      if (e.key === 'PageDown') {
        if (activeRef.current < chapters.length - 1) {
          e.preventDefault();
          scrollToChapter(activeRef.current + 1);
        }
      } else if (e.key === 'PageUp') {
        if (activeRef.current > 0) {
          e.preventDefault();
          scrollToChapter(activeRef.current - 1);
        }
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimation();
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [chapters, scrollToChapter, cancelAnimation]);

  return {
    activeIndex,
    enteredIds,
    scrollProgress,
    scrollToChapter
  };
}
