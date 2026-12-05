import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Bookmark, X } from 'lucide-react';
import gsap from 'gsap';
import { useActivePopover, useGlossaryActions } from '../../context/GlossaryContext';
import { useBookmarksStorage } from '../../context/StorageContext';
import { useI18n } from '../../context/I18nContext';
import { MathFormula } from './MathFormula';
import { RichText } from './RichText';

function computePopoverPosition(rect: DOMRect, estimatedHeight: number): { top: number; left: number; placement: 'below' | 'above' } {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const pw = Math.min(376, vw - 24);
  const ph = estimatedHeight || 220;

  let left = rect.left + rect.width / 2 - pw / 2;
  left = Math.max(12, Math.min(left, vw - pw - 12));

  const spaceBelow = vh - rect.bottom;
  const placement: 'below' | 'above' = spaceBelow < ph + 20 && rect.top > ph + 20 ? 'above' : 'below';
  const top =
    placement === 'below'
      ? Math.max(12, Math.min(rect.bottom + 10, vh - ph - 12))
      : Math.max(12, rect.top - ph - 10);
  return { top, left, placement };
}

export const TermPopover: React.FC = React.memo(() => {
  const activePopover = useActivePopover();
  const { closeTerm } = useGlossaryActions();
  const { isBookmarked, toggleBookmark } = useBookmarksStorage();
  const { t, pick } = useI18n();
  const popRef = useRef<HTMLDivElement | null>(null);
  const bookmarkBtnRef = useRef<HTMLButtonElement | null>(null);
  const bookmarkIconRef = useRef<HTMLSpanElement | null>(null);
  const [pos, setPos] = useState<{ top: number; left: number; placement: 'below' | 'above' } | null>(null);

  const computePos = useCallback((rect: DOMRect, el: HTMLDivElement) => {
    return computePopoverPosition(rect, el.offsetHeight || 220);
  }, []);

  useEffect(() => {
    if (!activePopover) {
      setPos(null);
      return;
    }
    let raf = 0;
    const startScrollY = window.scrollY;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeTerm(true);
        return;
      }
      if (e.key === 'Tab' && popRef.current) {
        const focusables = popRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === popRef.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const onScroll = () => {
      if (Math.abs(window.scrollY - startScrollY) > 28) {
        const hadFocus = Boolean(popRef.current && popRef.current.contains(document.activeElement));
        closeTerm(hadFocus);
      }
    };

    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const { anchorEl } = activePopover;
        if (!anchorEl.isConnected || !popRef.current) {
          closeTerm(false);
          return;
        }
        const r = anchorEl.getBoundingClientRect();
        if (r.bottom < 56 || r.top > window.innerHeight - 12) {
          closeTerm(false);
          return;
        }
        setPos(computePos(r, popRef.current));
      });
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [activePopover, closeTerm, computePos]);

  // Animate directly on the backdrop-filter element itself (no ancestor transform/opacity
  // wrapper) and keep the GPU layer promoted so backdrop-filter never flashes transparent.
  useLayoutEffect(() => {
    if (!activePopover || !popRef.current) return;
    const el = popRef.current;
    const liveRect = activePopover.anchorEl.isConnected
      ? activePopover.anchorEl.getBoundingClientRect()
      : activePopover.rect;
    const nextPos = computePos(liveRect, el);
    setPos(nextPos);
    el.focus({ preventScroll: true });

    gsap.killTweensOf(el);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      // Rapid opacity lock + elastic scale directly on the backdrop-filter element
      // keeps the glass surface visibly frosted from Frame 1 with zero transparent blink.
      gsap.fromTo(
        el,
        { opacity: 0.68 },
        { opacity: 1, duration: 0.09, ease: 'power2.out', clearProps: 'opacity' }
      );
      gsap.fromTo(
        el,
        { y: nextPos.placement === 'below' ? -6 : 6, scale: 0.93, force3D: true },
        {
          y: 0,
          scale: 1,
          force3D: true,
          duration: 0.26,
          ease: 'back.out(1.32)',
        }
      );
    }
    return () => {
      gsap.killTweensOf(el);
    };
  }, [activePopover, computePos]);

  useEffect(() => {
    return () => {
      if (bookmarkBtnRef.current) gsap.killTweensOf(bookmarkBtnRef.current);
      if (bookmarkIconRef.current) gsap.killTweensOf(bookmarkIconRef.current);
    };
  }, []);

  if (!activePopover) return null;
  const { term } = activePopover;
  const saved = isBookmarked(term.id);
  const resolvedPos = pos ?? computePopoverPosition(activePopover.rect, 220);

  const handleToggleBookmark = () => {
    toggleBookmark(term.id);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const btn = bookmarkBtnRef.current;
    const icon = bookmarkIconRef.current;
    if (btn) {
      gsap.killTweensOf(btn);
      gsap.fromTo(
        btn,
        { scale: 0.92, transition: 'none' },
        { scale: 1, duration: 0.24, ease: 'back.out(1.4)', clearProps: 'transform,transition' }
      );
    }
    if (icon) {
      gsap.killTweensOf(icon);
      gsap.fromTo(
        icon,
        { scale: 1.24 },
        { scale: 1, duration: 0.22, ease: 'back.out(1.6)', clearProps: 'transform' }
      );
    }
  };

  return (
    <>
      <div className="term-popover-backdrop" onClick={() => closeTerm(false)} aria-hidden="true" />
      <div
        ref={popRef}
        id="chem-term-popover"
        className="liquid-glass lg-regular term-popover"
        role="dialog"
        aria-modal="true"
        aria-label={term.en}
        tabIndex={-1}
        style={{
          top: resolvedPos.top,
          left: resolvedPos.left,
          transformOrigin: resolvedPos.placement === 'above' ? 'bottom center' : 'top center',
        }}
      >
        <div className="liquid-glass-shine" aria-hidden="true" />
        <div className="liquid-glass-content term-popover-inner">
          <div className="term-popover-head">
            <div>
              <div className="term-popover-en">
                {term.en}
                {term.symbol && (
                  <span className="term-popover-sym">
                    <MathFormula tex={term.symbol} />
                  </span>
                )}
              </div>
              <div className="term-popover-zh">{term.zh}</div>
            </div>
            <button
              type="button"
              className="icon-btn"
              onClick={() => closeTerm(true)}
              title={t('term.close')}
              aria-label={t('term.close')}
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>

          <p className="term-popover-body">
            <RichText text={pick(term.definition)} />
          </p>

          {term.examCue && (
            <div className="term-popover-cue">
              <strong>{t('term.examCue')} · </strong>
              <RichText text={pick(term.examCue)} />
            </div>
          )}

          <div className="term-popover-foot">
            <span className="mono">
              {term.chapter === 'core' ? t('term.coreRef') : t('term.chapterRef', { ch: term.chapter })}
            </span>
            <button
              ref={bookmarkBtnRef}
              type="button"
              className={`exam-mini-btn${saved ? ' is-active' : ''}`}
              aria-pressed={saved}
              onClick={handleToggleBookmark}
            >
              <span
                ref={bookmarkIconRef}
                style={{ display: 'inline-flex', alignItems: 'center' }}
                aria-hidden="true"
              >
                <Bookmark size={12} fill={saved ? 'currentColor' : 'none'} />
              </span>
              <span>{saved ? t('term.bookmarked') : t('term.bookmark')}</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
});
