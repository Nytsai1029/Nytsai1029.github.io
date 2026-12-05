import React, { useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, Search, X } from 'lucide-react';
import gsap from 'gsap';
import { LiquidGlass } from '@sohumsuthar/liquid-glass';
import { useGlossaryActions } from '../../context/GlossaryContext';
import { useI18n } from '../../context/I18nContext';
import { useBookmarksStorage } from '../../context/StorageContext';
import type { GlossaryTerm } from '../../types/chemistry';
import { MathFormula } from '../common/MathFormula';
import { RichText } from '../common/RichText';
import { animateLiquidSelector, bindLiquidPress, observeLiquidContainer } from '../common/liquidSelector';

interface GlossaryViewProps {
  navigate: (hash: string) => void;
}

const GlossaryCard: React.FC<{
  term: GlossaryTerm;
  saved: boolean;
  onToggleBookmark: (id: string) => void;
}> = React.memo(({ term, saved, onToggleBookmark }) => {
  const { t, pick } = useI18n();
  const bookmarkBtnRef = useRef<HTMLButtonElement | null>(null);

  const handleBookmarkClick = () => {
    onToggleBookmark(term.id);
    const btn = bookmarkBtnRef.current;
    if (btn && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.killTweensOf(btn);
      gsap.fromTo(
        btn,
        { scale: 0.9, transition: 'none' },
        { scale: 1, duration: 0.24, ease: 'back.out(1.4)', clearProps: 'transform,transition' }
      );
    }
  };

  return (
    <article className="glossary-card">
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
          ref={bookmarkBtnRef}
          type="button"
          className={`exam-mini-btn${saved ? ' is-active' : ''}`}
          aria-pressed={saved}
          onClick={handleBookmarkClick}
          title={saved ? t('term.bookmarked') : t('term.bookmark')}
          aria-label={saved ? `${t('term.bookmarked')}: ${term.en}` : `${t('term.bookmark')}: ${term.en}`}
        >
          <Bookmark size={12} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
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
    </article>
  );
});

export const GlossaryView: React.FC<GlossaryViewProps> = ({ navigate }) => {
  const { allTerms } = useGlossaryActions();
  const { t, lang } = useI18n();
  const { isBookmarked, toggleBookmark } = useBookmarksStorage();
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [filter, setFilter] = useState<'all' | '13' | '14' | '15' | 'bookmarked'>('all');
  const segRef = useRef<HTMLDivElement | null>(null);
  const segIndicatorRef = useRef<HTMLSpanElement | null>(null);
  const segReadyRef = useRef(false);
  const segPrevXRef = useRef<number | null>(null);
  const segPrevLangRef = useRef(lang);

  useEffect(() => {
    const groupEl = segRef.current;
    const indEl = segIndicatorRef.current;
    if (!groupEl || !indEl) return;

    const unbindPress = bindLiquidPress(groupEl, indEl);
    const unobserve = observeLiquidContainer(groupEl, () => {
      const activeBtn = groupEl.querySelector<HTMLButtonElement>('.segmented-btn.is-active');
      if (!activeBtn) return;
      const x = activeBtn.offsetLeft;
      const y = activeBtn.offsetTop;
      const width = activeBtn.offsetWidth;
      const height = activeBtn.offsetHeight;
      segPrevXRef.current = x;
      animateLiquidSelector(
        indEl,
        { x, y, width, height },
        { axis: 'x', distance: 0, direction: 1, immediate: true }
      );
    });

    return () => {
      unbindPress();
      unobserve();
      gsap.killTweensOf(indEl);
    };
  }, []);

  useLayoutEffect(() => {
    const groupEl = segRef.current;
    const indEl = segIndicatorRef.current;
    if (!groupEl || !indEl) return;

    const langChanged = segPrevLangRef.current !== lang;
    segPrevLangRef.current = lang;

    const activeBtn = groupEl.querySelector<HTMLButtonElement>('.segmented-btn.is-active');
    if (!activeBtn) {
      gsap.set(indEl, { opacity: 0 });
      segPrevXRef.current = null;
      return;
    }

    const x = activeBtn.offsetLeft;
    const y = activeBtn.offsetTop;
    const width = activeBtn.offsetWidth;
    const height = activeBtn.offsetHeight;
    const prevX = segPrevXRef.current;
    const delta = prevX !== null ? x - prevX : 0;
    segPrevXRef.current = x;

    animateLiquidSelector(
      indEl,
      { x, y, width, height },
      {
        axis: 'x',
        distance: Math.abs(delta),
        direction: delta >= 0 ? 1 : -1,
        immediate: !segReadyRef.current || prevX === null || langChanged,
      }
    );
    segReadyRef.current = true;
  }, [filter, lang]);

  // Pre-build lowercase search haystacks once when glossary loads
  const indexedTerms = useMemo(
    () =>
      allTerms.map((term) => ({
        term,
        haystack: `${term.en}\0${term.zh}\0${term.symbol ?? ''}\0${term.definition.zh}\0${term.definition.en}`.toLowerCase(),
      })),
    [allTerms]
  );

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    const out: GlossaryTerm[] = [];
    for (const item of indexedTerms) {
      const { term, haystack } = item;
      if (filter === 'bookmarked' && !isBookmarked(term.id)) continue;
      if ((filter === '13' || filter === '14' || filter === '15') && term.chapter !== filter) continue;
      if (q && !haystack.includes(q)) continue;
      out.push(term);
    }
    return out;
  }, [indexedTerms, filter, deferredQuery, isBookmarked]);

  return (
    <div className="page-shell">
      <header className="chapter-header">
        <div className="chapter-breadcrumb">
          <button type="button" onClick={() => navigate('#/')}>
            {t('chapter.backHome')}
          </button>
          <span>/</span>
          <span>{t('nav.glossary')}</span>
        </div>
        <h1>{t('glossary.title')}</h1>
        <p className="chapter-header-lead" style={{ marginTop: 10, marginBottom: 0 }}>
          {t('glossary.lead')}
        </p>
      </header>

      <div className="glossary-controls">
        <LiquidGlass
          interactive
          variant="clear"
          className="search-glass"
          contentClassName="search-wrap"
        >
          <Search size={15} className="search-icon" aria-hidden="true" />
          <input
            type="search"
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('glossary.search')}
            aria-label={t('glossary.search')}
          />
          {query.length > 0 && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setQuery('')}
              aria-label={t('glossary.clearSearch')}
              title={t('glossary.clearSearch')}
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </LiquidGlass>
        <div
          ref={segRef}
          className="segmented-control has-indicator"
          role="group"
          aria-label={t('glossary.title')}
        >
          <span ref={segIndicatorRef} className="segmented-indicator" aria-hidden="true" />
          {(
            [
              ['all', t('glossary.all')],
              ['13', 'CH.13'],
              ['14', 'CH.14'],
              ['15', 'CH.15'],
              ['bookmarked', t('glossary.bookmarkedOnly')],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              aria-pressed={filter === val}
              className={`segmented-btn${filter === val ? ' is-active' : ''}`}
              onClick={() => setFilter(val)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        className="mono"
        style={{ fontSize: '12px', color: 'var(--ink-muted)', marginBottom: 14 }}
      >
        {t('glossary.matchCount', { shown: filtered.length, total: allTerms.length })}
      </div>

      {filtered.length === 0 ? (
        <div className="glossary-empty">
          <p>{t('glossary.empty')}</p>
          {(query.length > 0 || filter !== 'all') && (
            <button
              type="button"
              className="btn"
              onClick={() => {
                setQuery('');
                setFilter('all');
              }}
            >
              {t('glossary.resetFilters')}
            </button>
          )}
        </div>
      ) : (
        <div className="glossary-grid">
          {filtered.map((term) => (
            <GlossaryCard
              key={term.id}
              term={term}
              saved={isBookmarked(term.id)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      )}
    </div>
  );
};
