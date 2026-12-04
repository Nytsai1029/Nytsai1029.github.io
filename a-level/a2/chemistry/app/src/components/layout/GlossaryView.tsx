import React, { useMemo, useState } from 'react';
import { Bookmark, X } from 'lucide-react';
import { useGlossary } from '../../context/GlossaryContext';
import { useI18n } from '../../context/I18nContext';
import { useStorage } from '../../context/StorageContext';
import { MathFormula } from '../common/MathFormula';
import { RichText } from '../common/RichText';

interface GlossaryViewProps {
  navigate: (hash: string) => void;
}

export const GlossaryView: React.FC<GlossaryViewProps> = ({ navigate }) => {
  const { allTerms } = useGlossary();
  const { t, pick } = useI18n();
  const { isBookmarked, toggleBookmark } = useStorage();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | '13' | '14' | '15' | 'bookmarked'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allTerms.filter((term) => {
      if (filter === 'bookmarked' && !isBookmarked(term.id)) return false;
      if ((filter === '13' || filter === '14' || filter === '15') && term.chapter !== filter) return false;
      if (!q) return true;
      return (
        term.en.toLowerCase().includes(q) ||
        term.zh.toLowerCase().includes(q) ||
        (term.symbol?.toLowerCase().includes(q) ?? false) ||
        term.definition.zh.toLowerCase().includes(q) ||
        term.definition.en.toLowerCase().includes(q)
      );
    });
  }, [allTerms, filter, query, isBookmarked]);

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
        <div className="search-wrap">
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
        </div>
        <div className="lab-preset-row">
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
              className={`lab-pill${filter === val ? ' is-active' : ''}`}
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
        <div style={{ padding: '40px 0', color: 'var(--ink-muted)', textAlign: 'center' }}>
          {t('glossary.empty')}
        </div>
      ) : (
        <div className="glossary-grid">
          {filtered.map((term) => {
            const saved = isBookmarked(term.id);
            return (
              <article key={term.id} className="glossary-card">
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
                    className={`exam-mini-btn${saved ? ' is-active' : ''}`}
                    aria-pressed={saved}
                    onClick={() => toggleBookmark(term.id)}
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
          })}
        </div>
      )}
    </div>
  );
};
