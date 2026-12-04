import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronUp, FileSpreadsheet } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import type { ChapterData, SectionBlock } from '../../types/chemistry';
import { useI18n } from '../../context/I18nContext';
import { useStorage } from '../../context/StorageContext';
import { RichText } from '../common/RichText';
import { MathFormula } from '../common/MathFormula';
import { DefinitionCard } from '../common/DefinitionCard';
import { Callout, CausalFlow, CompareGrid, ConceptTable } from '../common/ConceptBlocks';
import { ConceptDiagram } from '../common/ConceptDiagrams';
import { WorkedExample } from '../common/WorkedExample';
import { MiniCheckpoint } from '../common/MiniCheckpoint';
import { LabHost } from '../labs/LabHost';
import { ExamPaperView } from '../exam/ExamPaperView';

gsap.registerPlugin(useGSAP);

interface ChapterViewProps {
  chapter: ChapterData;
  navigate: (hash: string) => void;
}

const RAIL_BAR_BASE_HEIGHT = 28;

// Isolated ScrollSpy + sticky TOC rail so scrolling across section boundaries
// NEVER triggers a React re-render of the heavy article body or past-paper exam.
const ChapterRail: React.FC<{
  chapter: ChapterData;
  completedSections: Record<string, boolean>;
  doneCount: number;
  onScrollTo: (id: string) => void;
}> = React.memo(({ chapter, completedSections, doneCount, onScrollTo }) => {
  const { t, pick } = useI18n();
  const [activeId, setActiveId] = useState<string>(chapter.sections[0]?.id ?? 'past-paper');
  const railListRef = useRef<HTMLUListElement | null>(null);
  const railBarRef = useRef<HTMLSpanElement | null>(null);
  const railReadyRef = useRef(false);

  useEffect(() => {
    setActiveId(chapter.sections[0]?.id ?? 'past-paper');
    railReadyRef.current = false;
  }, [chapter.id, chapter.sections]);

  useEffect(() => {
    const ids = [...chapter.sections.map((s) => s.id), 'past-paper'];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.02 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [chapter.id, chapter.sections]);

  // GPU-composited y + scaleY glide (zero layout-triggering height animation)
  useLayoutEffect(() => {
    const listEl = railListRef.current;
    const barEl = railBarRef.current;
    if (!listEl || !barEl) return;

    const activeBtn = listEl.querySelector<HTMLButtonElement>('.rail-item-btn.is-active');
    if (!activeBtn) {
      gsap.set(barEl, { opacity: 0 });
      return;
    }

    const y = activeBtn.offsetTop + 4;
    const scaleY = Math.max(18, activeBtn.offsetHeight - 8) / RAIL_BAR_BASE_HEIGHT;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!railReadyRef.current || reduce) {
      gsap.set(barEl, { y, scaleY, opacity: 1 });
      railReadyRef.current = true;
    } else {
      gsap.to(barEl, {
        y,
        scaleY,
        opacity: 1,
        duration: 0.28,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  }, [activeId, chapter.id]);

  return (
    <aside className="chapter-rail" aria-label={t('chapter.outline')}>
      <div className="rail-label">
        <span>{t('chapter.outline')}</span>
        <span>
          {doneCount}/{chapter.sections.length}
        </span>
      </div>
      <div className="rail-list-wrap">
        <span ref={railBarRef} className="rail-active-bar" aria-hidden="true" />
        <ul ref={railListRef} className="rail-list">
          {chapter.sections.map((sec) => {
            const isDone = !!completedSections[`${chapter.id}:${sec.id}`];
            return (
              <li key={sec.id}>
                <button
                  type="button"
                  className={`rail-item-btn${activeId === sec.id ? ' is-active' : ''}`}
                  aria-current={activeId === sec.id ? 'location' : undefined}
                  onClick={() => onScrollTo(sec.id)}
                >
                  <span className="rail-code">{sec.code}</span>
                  <span>{pick(sec.title)}</span>
                  <span className="rail-check">{isDone ? <Check size={13} aria-hidden="true" /> : null}</span>
                </button>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              className={`rail-item-btn${activeId === 'past-paper' ? ' is-active' : ''}`}
              aria-current={activeId === 'past-paper' ? 'location' : undefined}
              onClick={() => onScrollTo('past-paper')}
            >
              <span className="rail-code">P4</span>
              <span>{t('chapter.pastPaperNav')}</span>
              <span className="rail-check" style={{ color: 'var(--accent)' }}>
                <FileSpreadsheet size={13} aria-hidden="true" />
              </span>
            </button>
          </li>
        </ul>
      </div>
    </aside>
  );
});

const StudySectionItem: React.FC<{
  section: ChapterData['sections'][number];
  sectionKey: string;
  isDone: boolean;
  onToggleDone: (sectionKey: string) => void;
}> = React.memo(({ section, sectionKey, isDone, onToggleDone }) => {
  const { t, pick } = useI18n();

  const renderBlock = (block: SectionBlock, idx: number) => {
    switch (block.type) {
      case 'prose':
        return (
          <div key={idx} className="prose-block">
            {block.heading && (
              <h3>
                <RichText text={pick(block.heading)} />
              </h3>
            )}
            {block.paragraphs.map((p, pi) => (
              <p key={pi}>
                <RichText text={pick(p)} />
              </p>
            ))}
            {block.bullets && block.bullets.length > 0 && (
              <ul className="scannable-list">
                {block.bullets.map((b, bi) => (
                  <li key={bi}>
                    <RichText text={pick(b)} />
                  </li>
                ))}
              </ul>
            )}
            {block.takeaway && (
              <div className="prose-takeaway">
                <RichText text={pick(block.takeaway)} />
              </div>
            )}
          </div>
        );
      case 'compare':
        return <CompareGrid key={idx} data={block} />;
      case 'flow':
        return <CausalFlow key={idx} data={block} />;
      case 'diagram':
        return (
          <ConceptDiagram
            key={`${block.diagramId}-${idx}`}
            diagramId={block.diagramId}
            caption={block.caption ? pick(block.caption) : undefined}
          />
        );
      case 'definition':
        return <DefinitionCard key={block.id} data={block} />;
      case 'callout':
        return <Callout key={idx} data={block} />;
      case 'table':
        return <ConceptTable key={idx} data={block} />;
      case 'worked-example':
        return <WorkedExample key={block.id} data={block} />;
      case 'checkpoint':
        return <MiniCheckpoint key={block.id} data={block} />;
      case 'lab':
        return (
          <LabHost
            key={`${block.labId}-${idx}`}
            labId={block.labId}
            caption={block.caption ? pick(block.caption) : undefined}
          />
        );
      case 'formula-band':
        return (
          <div key={idx} className="formula-band">
            {block.items.map((item, fi) => (
              <div key={fi} className="formula-tile">
                <span className="formula-tile-label">
                  <RichText text={pick(item.label)} interactiveTerms={false} />
                </span>
                <div className="formula-tile-math">
                  <MathFormula tex={item.tex} />
                </div>
                {item.units && (
                  <span className="formula-tile-units">
                    <RichText text={item.units} interactiveTerms={false} />
                  </span>
                )}
                {item.note && (
                  <span className="formula-tile-note">
                    <RichText text={pick(item.note)} />
                  </span>
                )}
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id={section.id} className="study-section">
      <div className="study-section-head">
        <div>
          <div className="study-section-code">
            <span>{section.code}</span>
            <span className="syllabus-meta">· {t('chapter.estMin', { n: section.estimatedMinutes })}</span>
            {section.syllabusRefs.length > 0 && (
              <span className="syllabus-meta">· {section.syllabusRefs.join(', ')}</span>
            )}
          </div>
          <h2>
            <RichText text={pick(section.title)} interactiveTerms={false} />
          </h2>
          <p className="study-section-summary">
            <RichText text={pick(section.summary)} />
          </p>
        </div>
        <button
          type="button"
          className={`complete-toggle-btn${isDone ? ' is-done' : ''}`}
          aria-pressed={isDone}
          onClick={() => onToggleDone(sectionKey)}
        >
          <Check size={13} aria-hidden="true" />
          <span>{isDone ? t('chapter.done') : t('chapter.markDone')}</span>
        </button>
      </div>

      <div className="section-blocks">
        {section.blocks.map((block, bIdx) => renderBlock(block, bIdx))}
      </div>
    </section>
  );
});

export const ChapterView: React.FC<ChapterViewProps> = ({ chapter, navigate }) => {
  const { t, pick } = useI18n();
  const { completedSections, toggleSectionComplete } = useStorage();
  const [objectivesOpen, setObjectivesOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setObjectivesOpen(false);
  }, [chapter.id]);

  // Reading progress bar: cached maxScroll + rAF throttle avoids scrollHeight reflow per scroll event
  useEffect(() => {
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    let rafId = 0;

    const updateBar = () => {
      rafId = 0;
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const refreshBounds = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (!rafId) rafId = requestAnimationFrame(updateBar);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateBar);
    };

    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(refreshBounds) : null;
    ro?.observe(document.documentElement);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', refreshBounds, { passive: true });
    updateBar();

    return () => {
      ro?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', refreshBounds);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [chapter.id]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.chapter-entrance', {
          y: 14,
          opacity: 0,
          duration: 0.36,
          stagger: 0.045,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });
    },
    { scope: containerRef, dependencies: [chapter.id], revertOnUpdate: true }
  );

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const doneCount = chapter.sections.filter((s) => completedSections[`${chapter.id}:${s.id}`]).length;

  return (
    <div ref={containerRef} data-accent={chapter.accent}>
      <div className="reading-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="reading-progress-fill" />
      </div>

      <div className="page-shell">
        <header className="chapter-header">
          <div className="chapter-breadcrumb chapter-entrance">
            <button type="button" onClick={() => navigate('#/')}>
              {t('chapter.backHome')}
            </button>
            <span>/</span>
            <span>{chapter.numberLabel}</span>
            <span>·</span>
            <span>{chapter.cieTopic}</span>
          </div>

          <div className="chapter-title-row chapter-entrance">
            <div>
              <h1>{pick(chapter.title)}</h1>
              <div className="chapter-header-sub">{chapter.englishSubtitle}</div>
            </div>
            <div className="mono" style={{ fontSize: '12.5px', color: 'var(--ink-muted)' }}>
              {doneCount}/{chapter.sections.length} {t('chapter.done')}
            </div>
          </div>

          <p className="chapter-header-lead chapter-entrance">
            <RichText text={pick(chapter.overview)} />
          </p>

          <div className="objectives-drawer chapter-entrance">
            <button
              type="button"
              className="objectives-toggle"
              aria-expanded={objectivesOpen}
              onClick={() => setObjectivesOpen((o) => !o)}
            >
              <span>{t('chapter.objectives', { n: chapter.syllabusObjectives.length })}</span>
              {objectivesOpen ? <ChevronUp size={14} aria-hidden="true" /> : <ChevronDown size={14} aria-hidden="true" />}
            </button>
            {objectivesOpen && (
              <ul className="objectives-list">
                {chapter.syllabusObjectives.map((obj, idx) => (
                  <li key={idx}>
                    <RichText text={pick(obj)} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </header>

        <div className="chapter-layout">
          <ChapterRail
            chapter={chapter}
            completedSections={completedSections}
            doneCount={doneCount}
            onScrollTo={scrollToId}
          />

          <div className="chapter-article">
            {chapter.sections.map((sec) => {
              const secKey = `${chapter.id}:${sec.id}`;
              return (
                <StudySectionItem
                  key={sec.id}
                  section={sec}
                  sectionKey={secKey}
                  isDone={!!completedSections[secKey]}
                  onToggleDone={toggleSectionComplete}
                />
              );
            })}

            <ExamPaperView chapter={chapter} />
          </div>
        </div>
      </div>
    </div>
  );
};
