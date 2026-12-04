import React, { Suspense, lazy, useMemo, useRef } from 'react';
import { ArrowRight, ArrowUpRight, FlaskConical } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  CHAPTER_LEDGER_LIST,
  CHAPTER_LEDGER_META,
  CHAPTER_MANIFEST,
  isChapterId,
  preloadChapter,
} from '../../data/chapterRegistry';
import { useI18n } from '../../context/I18nContext';
import { useStorage } from '../../context/StorageContext';
import { RichText } from '../common/RichText';
import { HeroOrbitalVisual } from './HeroOrbitalVisual';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SettingsPanel = lazy(() =>
  import('./SettingsPanel').then((m) => ({ default: m.SettingsPanel }))
);

interface HomeViewProps {
  navigate: (hash: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ navigate }) => {
  const { t, pick } = useI18n();
  const { storageAllowed, completedSections, examCheckedPoints, bookmarks } = useStorage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRectsRef = useRef<WeakMap<HTMLAnchorElement, DOMRect>>(new WeakMap());

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from('.anim-hero', {
          y: 14,
          opacity: 0,
          duration: 0.36,
          stagger: 0.045,
          clearProps: 'transform,opacity',
        })
          .from('.anim-rule', { scaleX: 0, duration: 0.34, clearProps: 'transform' }, '-=0.22')
          .from(
            '.anim-card',
            {
              y: 14,
              opacity: 0,
              duration: 0.34,
              stagger: 0.05,
              clearProps: 'transform,opacity',
            },
            '-=0.22'
          );

        gsap.utils.toArray<HTMLElement>('.anim-scroll-group').forEach((el) => {
          gsap.from(el, {
            y: 16,
            opacity: 0,
            duration: 0.45,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });
      });
    },
    { scope: containerRef }
  );

  const { totalSections, doneSections, totalExamMarks, earnedExamMarks } = useMemo(() => {
    let secTotal = 0;
    let secDone = 0;
    let markTotal = 0;
    let markEarned = 0;
    const checkedKeys = Object.keys(examCheckedPoints);

    for (const ch of CHAPTER_LEDGER_LIST) {
      secTotal += ch.sectionIds.length;
      for (const sid of ch.sectionIds) {
        if (completedSections[`${ch.id}:${sid}`]) secDone += 1;
      }
      markTotal += ch.totalMarks;
      if (checkedKeys.length > 0) {
        for (const part of ch.examPartCaps) {
          let count = 0;
          for (const k of checkedKeys) {
            if (examCheckedPoints[k] && k.startsWith(part.prefix)) count += 1;
          }
          markEarned += Math.min(count, part.max);
        }
      }
    }
    return {
      totalSections: secTotal,
      doneSections: secDone,
      totalExamMarks: markTotal,
      earnedExamMarks: markEarned,
    };
  }, [completedSections, examCheckedPoints]);

  const activeEntries = useMemo(
    () => CHAPTER_MANIFEST.filter((c) => c.status === 'available'),
    []
  );
  const plannedEntries = useMemo(
    () => CHAPTER_MANIFEST.filter((c) => c.status === 'planned'),
    []
  );

  const handleCardPointerEnter = (e: React.PointerEvent<HTMLAnchorElement>, id: string) => {
    cardRectsRef.current.set(e.currentTarget, e.currentTarget.getBoundingClientRect());
    if (isChapterId(id)) preloadChapter(id);
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = cardRectsRef.current.get(e.currentTarget) ?? e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    cardRectsRef.current.delete(e.currentTarget);
  };

  return (
    <div ref={containerRef} className="page-shell">
      <section className="home-hero">
        <div>
          <div className="hero-eyebrow anim-hero">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>{t('hero.eyebrow')}</span>
          </div>
          <h1 className="anim-hero">{t('hero.title')}</h1>
          <p className="home-hero-lead anim-hero">{t('hero.lead')}</p>

          <div className="hero-cta-row anim-hero">
            <button
              type="button"
              className="btn btn-primary"
              onMouseEnter={() => preloadChapter('13')}
              onClick={() => navigate('#/chapter/13')}
            >
              <span>{t('hero.ctaPrimary')}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => navigate('#/labs')}
            >
              <FlaskConical size={14} aria-hidden="true" />
              <span>{t('hero.ctaSecondary')}</span>
            </button>
          </div>

          <div className="hero-ledger anim-hero" aria-label={t('stats.title')}>
            <div className="hero-ledger-item">
              <span className="hero-ledger-val">
                {doneSections}/{totalSections}
              </span>
              <span className="hero-ledger-label">{t('stats.sections')}</span>
            </div>
            <div className="hero-ledger-item">
              <span className="hero-ledger-val">
                {earnedExamMarks}/{totalExamMarks}
              </span>
              <span className="hero-ledger-label">{t('stats.examMarks')}</span>
            </div>
            <div className="hero-ledger-item">
              <span className="hero-ledger-val">{bookmarks.length}</span>
              <span className="hero-ledger-label">{t('stats.bookmarks')}</span>
            </div>
            <span className={`storage-status-dot${storageAllowed ? ' is-on' : ''}`}>
              {storageAllowed ? t('stats.storageOn') : t('stats.storageOff')}
            </span>
          </div>
        </div>

        <HeroOrbitalVisual />
      </section>

      <div className="hairline-rule anim-rule" aria-hidden="true" />

      <section className="home-section" aria-labelledby="active-chapters-heading">
        <div className="section-header-row">
          <div>
            <div className="section-kicker">{t('home.activeKicker')}</div>
            <h2 id="active-chapters-heading" className="section-title">
              {t('home.activeTitle')}
            </h2>
          </div>
        </div>

        <div className="chapter-grid">
          {activeEntries.map((entry) => {
            const meta = isChapterId(entry.id) ? CHAPTER_LEDGER_META[entry.id] : undefined;
            const secTotal = meta?.sectionIds.length ?? 0;
            const secDone = meta
              ? meta.sectionIds.filter((sid) => completedSections[`${meta.id}:${sid}`]).length
              : 0;
            const pct = secTotal > 0 ? Math.round((secDone / secTotal) * 100) : 0;

            return (
              <a
                key={entry.id}
                href={`#/chapter/${entry.id}`}
                className="chapter-card anim-card"
                data-accent={entry.accent}
                onPointerEnter={(e) => handleCardPointerEnter(e, entry.id)}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
                onFocus={() => {
                  if (isChapterId(entry.id)) preloadChapter(entry.id);
                }}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate(`#/chapter/${entry.id}`);
                  }
                }}
              >
                <div className="chapter-card-top">
                  <span className="chapter-num">{entry.numberLabel}</span>
                  <span className="chapter-cie">{entry.cieTopic}</span>
                </div>
                <h3 className="chapter-card-title">{pick(entry.title)}</h3>
                <div className="chapter-card-en">{entry.englishSubtitle}</div>
                <p className="chapter-card-summary">
                  <RichText text={pick(entry.summary)} interactiveTerms={false} />
                </p>

                <div className="chapter-card-meta-line">
                  {t('home.sectionsCount', { n: entry.sectionCount ?? 0 })} ·{' '}
                  {t('home.labsCount', { n: entry.labCount ?? 0 })} ·{' '}
                  {t('home.paperMarks', { n: entry.pastPaperMarks ?? 0 })}
                </div>

                <div className="chapter-progress-bar" aria-hidden="true">
                  <div className="chapter-progress-fill" style={{ transform: `scaleX(${pct / 100})` }} />
                </div>

                <div className="chapter-card-foot">
                  <span className="mono">{t('home.completedPct', { pct })}</span>
                  <span className="chapter-card-cta">
                    <span>{secDone > 0 ? t('home.continueStudy') : t('home.startStudy')}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section className="home-section anim-scroll-group" aria-labelledby="planned-chapters-heading">
        <div className="section-header-row">
          <div>
            <div className="section-kicker">{t('home.plannedKicker')}</div>
            <h2 id="planned-chapters-heading" className="section-title">
              {t('home.plannedTitle')}
            </h2>
          </div>
        </div>

        <div className="planned-list">
          {plannedEntries.map((entry) => (
            <div key={entry.id} className="planned-row" aria-disabled="true">
              <span className="planned-row-code">
                {entry.numberLabel} · {entry.cieTopic}
              </span>
              <span className="planned-row-title">{pick(entry.title)}</span>
              <span className="planned-row-desc">{pick(entry.summary)}</span>
              <span className="planned-row-tag">{t('home.plannedBadge')}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section anim-scroll-group" aria-labelledby="home-settings-heading">
        <div className="section-header-row">
          <div>
            <div className="section-kicker">{t('home.settingsKicker')}</div>
            <h2 id="home-settings-heading" className="section-title">
              {t('home.settingsTitle')}
            </h2>
          </div>
        </div>
        <Suspense fallback={<div className="settings-list" style={{ minHeight: 220 }} />}>
          <SettingsPanel />
        </Suspense>
      </section>
    </div>
  );
};
