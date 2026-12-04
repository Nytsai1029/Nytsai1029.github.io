import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Bookmark, X } from 'lucide-react';
import gsap from 'gsap';
import { LiquidGlass } from '@sohumsuthar/liquid-glass';
import { useActivePopover, useGlossaryActions } from '../../context/GlossaryContext';
import { useStorage } from '../../context/StorageContext';
import { useI18n } from '../../context/I18nContext';
import { MathFormula } from './MathFormula';
import { RichText } from './RichText';

export const TermPopover: React.FC = React.memo(() => {
  const activePopover = useActivePopover();
  const { closeTerm } = useGlossaryActions();
  const { isBookmarked, toggleBookmark } = useStorage();
  const { t, pick } = useI18n();
  const popRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState<{ top: number; left: number; placement: 'below' | 'above' }>({
    top: 0,
    left: 0,
    placement: 'below',
  });

  const computePos = useCallback((rect: DOMRect, el: HTMLDivElement) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pw = Math.min(360, vw - 24);
    const ph = el.offsetHeight || 220;

    let left = rect.left + rect.width / 2 - pw / 2;
    left = Math.max(12, Math.min(left, vw - pw - 12));

    const spaceBelow = vh - rect.bottom;
    const placement: 'below' | 'above' = spaceBelow < ph + 20 && rect.top > ph + 20 ? 'above' : 'below';
    const top = placement === 'below' ? Math.min(rect.bottom + 10, vh - ph - 12) : Math.max(12, rect.top - ph - 10);
    return { top, left, placement };
  }, []);

  useEffect(() => {
    if (!activePopover) return;
    let raf = 0;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeTerm(true);
      }
    };

    const updateOrClose = () => {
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
    window.addEventListener('scroll', updateOrClose, { passive: true });
    window.addEventListener('resize', updateOrClose, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', updateOrClose);
      window.removeEventListener('resize', updateOrClose);
    };
  }, [activePopover, closeTerm, computePos]);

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
      gsap.fromTo(
        el,
        { opacity: 0, y: nextPos.placement === 'below' ? -6 : 6, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.2,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  }, [activePopover, computePos]);

  if (!activePopover) return null;
  const { term } = activePopover;
  const saved = isBookmarked(term.id);

  return (
    <>
      <div className="term-popover-backdrop" onClick={() => closeTerm(false)} aria-hidden="true" />
      <div
        ref={popRef}
        className="term-popover-wrap"
        role="dialog"
        aria-label={term.en}
        tabIndex={-1}
        style={{
          top: pos.top,
          left: pos.left,
          transformOrigin: pos.placement === 'above' ? 'bottom center' : 'top center',
        }}
      >
        <LiquidGlass
          macro
          variant="clear"
          className="term-popover"
          contentClassName="term-popover-inner"
        >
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
            type="button"
            className={`exam-mini-btn${saved ? ' is-active' : ''}`}
            aria-pressed={saved}
            onClick={() => toggleBookmark(term.id)}
          >
            <Bookmark size={12} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
            <span>{saved ? t('term.bookmarked') : t('term.bookmark')}</span>
          </button>
        </div>
        </LiquidGlass>
      </div>
    </>
  );
});
