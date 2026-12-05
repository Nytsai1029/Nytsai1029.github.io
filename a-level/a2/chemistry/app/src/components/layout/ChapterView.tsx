import React, { startTransition, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, Check, ChevronDown, FileSpreadsheet } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { LiquidGlass } from '@sohumsuthar/liquid-glass';
import type { ChapterData, SectionBlock } from '../../types/chemistry';
import { CHAPTER_MANIFEST, isChapterId, preloadChapter } from '../../data/chapterRegistry';
import { useI18n } from '../../context/I18nContext';
import { useProgressStorage } from '../../context/StorageContext';
import { RichText } from '../common/RichText';
import { MathFormula } from '../common/MathFormula';
import { animateLiquidSelector, bindLiquidPress, observeLiquidContainer } from '../common/liquidSelector';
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

// Isolated deterministic ScrollSpy + sticky TOC rail so scrolling across section
// boundaries NEVER triggers a React re-render of the heavy article body or exam.
const ChapterRail: React.FC<{
  chapter: ChapterData;
  completedSections: Record<string, boolean>;
  doneCount: number;
  isFullyMounted: boolean;
  onEnsureAllMounted: () => void;
}> = React.memo(({ chapter, completedSections, doneCount, isFullyMounted, onEnsureAllMounted }) => {
  const { t, pick, lang } = useI18n();
  const [activeId, setActiveId] = useState<string>(chapter.sections[0]?.id ?? 'past-paper');
  const railWrapRef = useRef<HTMLDivElement | null>(null);
  const railListRef = useRef<HTMLUListElement | null>(null);
  const railBarRef = useRef<HTMLSpanElement | null>(null);
  const railReadyRef = useRef(false);
  const prevYRef = useRef<number | null>(null);
  const lastChapterIdRef = useRef(chapter.id);
  const lastLangRef = useRef(lang);
  const scrollLockRef = useRef<{ until: number; targetTop: number } | null>(null);
  const lockTimerRef = useRef<number | null>(null);
  const sectionOffsetsRef = useRef<{ id: string; top: number }[]>([]);
  const docHeightRef = useRef<number>(0);
  const pendingScrollIdRef = useRef<string | null>(null);

  const sectionIds = useMemo(
    () => [...chapter.sections.map((s) => s.id), 'past-paper'],
    [chapter.sections]
  );

  // Measure section document offsets ONLY when layout/chapter/language changes (0 DOM reads on scroll)
  const refreshOffsets = useCallback(() => {
    const sy = window.scrollY;
    const next: { id: string; top: number }[] = [];
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) next.push({ id, top: Math.round(el.getBoundingClientRect().top + sy) });
    }
    sectionOffsetsRef.current = next;
    docHeightRef.current = document.documentElement.scrollHeight;
  }, [sectionIds]);

  const computeActiveId = useCallback(() => {
    const offsets = sectionOffsetsRef.current;
    if (!offsets.length) return sectionIds[0] ?? 'past-paper';
    const sy = window.scrollY;
    const atBottom = window.innerHeight + sy >= docHeightRef.current - 48;
    if (atBottom && offsets[offsets.length - 1]?.id === 'past-paper') {
      return 'past-paper';
    }
    const activationY = sy + (window.innerWidth <= 960 ? 156 : 128);
    let current = offsets[0].id;
    for (let i = 0; i < offsets.length; i += 1) {
      if (offsets[i].top <= activationY) {
        current = offsets[i].id;
      } else {
        break;
      }
    }
    return current;
  }, [sectionIds]);

  useEffect(() => {
    setActiveId(chapter.sections[0]?.id ?? 'past-paper');
    railReadyRef.current = false;
    prevYRef.current = null;
    scrollLockRef.current = null;
    if (lockTimerRef.current !== null) {
      window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = null;
    }
  }, [chapter.id, chapter.sections]);

  useEffect(() => {
    let rafId = 0;

    const clearLock = () => {
      scrollLockRef.current = null;
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
        lockTimerRef.current = null;
      }
    };

    const syncActive = () => {
      rafId = 0;
      const lock = scrollLockRef.current;
      if (lock) {
        if (
          performance.now() < lock.until &&
          Math.abs(window.scrollY - lock.targetTop) > 8
        ) {
          return;
        }
        clearLock();
      }
      const next = computeActiveId();
      setActiveId((prev) => (prev === next ? prev : next));
    };

    const scheduleSync = () => {
      if (!rafId) rafId = requestAnimationFrame(syncActive);
    };

    const onManualInput = () => {
      if (scrollLockRef.current) {
        clearLock();
        scheduleSync();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'PageDown' ||
        e.key === 'PageUp' ||
        e.key === 'ArrowDown' ||
        e.key === 'ArrowUp' ||
        e.key === 'Home' ||
        e.key === 'End' ||
        e.key === ' '
      ) {
        onManualInput();
      }
    };

    const onScrollEnd = () => {
      if (scrollLockRef.current) {
        clearLock();
        scheduleSync();
      }
    };

    let measureRaf = 0;
    const scheduleRefresh = () => {
      if (measureRaf) return;
      measureRaf = requestAnimationFrame(() => {
        measureRaf = 0;
        refreshOffsets();
        scheduleSync();
      });
    };

    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleRefresh) : null;
    ro?.observe(document.documentElement);

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleRefresh, { passive: true });
    window.addEventListener('wheel', onManualInput, { passive: true });
    window.addEventListener('touchstart', onManualInput, { passive: true });
    window.addEventListener('keydown', onKeyDown, { passive: true });
    window.addEventListener('scrollend', onScrollEnd, { passive: true });
    refreshOffsets();
    scheduleSync();

    return () => {
      ro?.disconnect();
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleRefresh);
      window.removeEventListener('wheel', onManualInput);
      window.removeEventListener('touchstart', onManualInput);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scrollend', onScrollEnd);
      if (rafId) cancelAnimationFrame(rafId);
      if (measureRaf) cancelAnimationFrame(measureRaf);
      clearLock();
    };
  }, [computeActiveId, refreshOffsets, lang]);

  const scrollToSectionNow = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      const targetOffset = window.innerWidth <= 960 ? 144 : 92;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const targetTop = Math.min(
        maxScroll,
        Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - targetOffset))
      );
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
        lockTimerRef.current = null;
      }
      if (!reduceMotion) {
        scrollLockRef.current = {
          until: performance.now() + 950,
          targetTop,
        };
        lockTimerRef.current = window.setTimeout(() => {
          scrollLockRef.current = null;
          lockTimerRef.current = null;
          const settled = computeActiveId();
          setActiveId((prev) => (prev === settled ? prev : settled));
        }, 960);
      } else {
        scrollLockRef.current = null;
      }
      window.scrollTo({
        top: targetTop,
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
    },
    [computeActiveId]
  );

  // If the user clicked a lower section before progressive streaming finished, flush & land cleanly
  useLayoutEffect(() => {
    if (!isFullyMounted || !pendingScrollIdRef.current) return;
    const targetId = pendingScrollIdRef.current;
    pendingScrollIdRef.current = null;
    refreshOffsets();
    scrollToSectionNow(targetId);
  }, [isFullyMounted, refreshOffsets, scrollToSectionNow]);

  const handleSelectSection = useCallback(
    (id: string) => {
      setActiveId(id);
      if (!isFullyMounted && id !== chapter.sections[0]?.id) {
        pendingScrollIdRef.current = id;
        onEnsureAllMounted();
        return;
      }
      scrollToSectionNow(id);
    },
    [isFullyMounted, chapter.sections, onEnsureAllMounted, scrollToSectionNow]
  );

  const measureRailOffsetTop = useCallback((btn: HTMLElement): number => {
    const wrapEl = railWrapRef.current;
    let top = 0;
    let node: HTMLElement | null = btn;
    while (node && node !== wrapEl) {
      top += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }
    return top;
  }, []);

  // Mount-only press swell & container-resize observer (never kills in-flight rail glides)
  useEffect(() => {
    const listEl = railListRef.current;
    const barEl = railBarRef.current;
    if (!listEl || !barEl) return;

    const unbindPress = bindLiquidPress(listEl, barEl);
    const unobserve = observeLiquidContainer(listEl, () => {
      if (window.innerWidth <= 960) return;
      const activeBtn = listEl.querySelector<HTMLButtonElement>('.rail-item-btn.is-active');
      if (!activeBtn) return;
      const y = measureRailOffsetTop(activeBtn);
      const height = Math.max(30, activeBtn.offsetHeight);
      prevYRef.current = y;
      animateLiquidSelector(
        barEl,
        { y, height },
        { axis: 'y', distance: 0, direction: 1, immediate: true }
      );
    });

    return () => {
      unbindPress();
      unobserve();
      gsap.killTweensOf(barEl);
    };
  }, [measureRailOffsetTop]);

  // Explicit y + height with elastic liquid swell preserves crisp border-radius on
  // multi-line wrapped labels and glides smoothly as active section changes.
  useLayoutEffect(() => {
    const listEl = railListRef.current;
    const barEl = railBarRef.current;
    if (!listEl || !barEl) return;

    const chapterChanged = lastChapterIdRef.current !== chapter.id;
    const langChanged = lastLangRef.current !== lang;
    lastChapterIdRef.current = chapter.id;
    lastLangRef.current = lang;
    if (chapterChanged) {
      railReadyRef.current = false;
      prevYRef.current = null;
    }

    const activeBtn = listEl.querySelector<HTMLButtonElement>('.rail-item-btn.is-active');
    if (!activeBtn) {
      gsap.set(barEl, { opacity: 0 });
      return;
    }

    if (window.innerWidth <= 960) {
      const btnLeft = activeBtn.offsetLeft;
      const btnRight = btnLeft + activeBtn.offsetWidth;
      const viewLeft = listEl.scrollLeft;
      const viewRight = viewLeft + listEl.clientWidth;
      if (btnLeft < viewLeft + 12 || btnRight > viewRight - 12) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        listEl.scrollTo({
          left: Math.max(0, btnLeft - (listEl.clientWidth - activeBtn.offsetWidth) / 2),
          behavior: reduce || !railReadyRef.current || chapterChanged ? 'auto' : 'smooth',
        });
      }
      railReadyRef.current = true;
      return;
    }

    const y = measureRailOffsetTop(activeBtn);
    const height = Math.max(30, activeBtn.offsetHeight);
    const prevY = prevYRef.current;
    const delta = prevY !== null ? y - prevY : 0;
    prevYRef.current = y;

    animateLiquidSelector(
      barEl,
      { y, height },
      {
        axis: 'y',
        distance: Math.abs(delta),
        direction: delta >= 0 ? 1 : -1,
        immediate: !railReadyRef.current || prevY === null || chapterChanged || langChanged,
      }
    );
    railReadyRef.current = true;
  }, [activeId, chapter.id, lang, measureRailOffsetTop]);

  return (
    <aside className="chapter-rail" aria-label={t('chapter.outline')}>
      <LiquidGlass
        variant="regular"
        className="chapter-rail-glass"
        contentClassName="chapter-rail-inner"
      >
        <div className="rail-label">
          <span>{t('chapter.outline')}</span>
          <span className="rail-progress-pill">
            {doneCount}/{chapter.sections.length}
          </span>
        </div>
        <div ref={railWrapRef} className="rail-list-wrap">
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
                    onClick={() => handleSelectSection(sec.id)}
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
                onClick={() => handleSelectSection('past-paper')}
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
      </LiquidGlass>
    </aside>
  );
});

const StudySectionItem: React.FC<{
  section: ChapterData['sections'][number];
  sectionKey: string;
  isDone: boolean;
  onToggleDone: (sectionKey: string) => void;
  maxBlocks?: number;
}> = React.memo(({ section, sectionKey, isDone, onToggleDone, maxBlocks }) => {
  const { t, pick } = useI18n();
  const checkBtnRef = useRef<HTMLButtonElement | null>(null);
  const checkIconRef = useRef<HTMLSpanElement | null>(null);
  const prevDoneRef = useRef(isDone);

  useEffect(() => {
    const wasDone = prevDoneRef.current;
    prevDoneRef.current = isDone;
    if (!isDone || wasDone) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const btn = checkBtnRef.current;
    const icon = checkIconRef.current;
    if (btn) {
      gsap.killTweensOf(btn);
      gsap.fromTo(
        btn,
        { scale: 0.93, transition: 'none' },
        { scale: 1, duration: 0.24, ease: 'back.out(1.4)', clearProps: 'transform,transition' }
      );
    }
    if (icon) {
      gsap.killTweensOf(icon);
      gsap.fromTo(
        icon,
        { scale: 0.45, rotation: -18 },
        { scale: 1, rotation: 0, duration: 0.26, ease: 'back.out(1.8)', clearProps: 'transform' }
      );
    }
    return () => {
      if (btn) {
        gsap.killTweensOf(btn);
        gsap.set(btn, { clearProps: 'transform,transition' });
      }
      if (icon) {
        gsap.killTweensOf(icon);
        gsap.set(icon, { clearProps: 'transform' });
      }
    };
  }, [isDone]);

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
          ref={checkBtnRef}
          type="button"
          className={`complete-toggle-btn${isDone ? ' is-done' : ''}`}
          aria-pressed={isDone}
          onClick={() => onToggleDone(sectionKey)}
        >
          <span ref={checkIconRef} className="complete-toggle-icon" aria-hidden="true">
            <Check size={13} />
          </span>
          <span>{isDone ? t('chapter.done') : t('chapter.markDone')}</span>
        </button>
      </div>

      <div className="section-blocks">
        {(maxBlocks !== undefined ? section.blocks.slice(0, maxBlocks) : section.blocks).map(
          (block, bIdx) => renderBlock(block, bIdx)
        )}
      </div>
    </section>
  );
});

export const ChapterView: React.FC<ChapterViewProps> = ({ chapter, navigate }) => {
  const { t, pick } = useI18n();
  const { completedSections, toggleSectionComplete } = useProgressStorage();
  const [objectivesOpen, setObjectivesOpen] = useState(false);
  // Slice 0: Header + Rail + first 3 blocks of Section 1 (~52-87 formulas, <4ms)
  // Slice 1: Full Section 1; Slices 2..N: Sections 2..N; Slice N+1: ExamPaperView.
  const totalSlices = chapter.sections.length + 1;
  const [mountedSlices, setMountedSlices] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const ensureAllMounted = useCallback(() => {
    setMountedSlices(totalSlices);
  }, [totalSlices]);

  useEffect(() => {
    setObjectivesOpen(false);
    setMountedSlices(0);
  }, [chapter.id]);

  // Stream below-the-fold blocks/sections after the ~460ms TopNav glide completes,
  // or immediately when the user starts scrolling down.
  useEffect(() => {
    if (mountedSlices >= totalSlices) return;
    let cancelled = false;
    let rafId = 0;

    const advance = () => {
      if (cancelled) return;
      startTransition(() => {
        setMountedSlices((prev) => Math.min(totalSlices, prev + 1));
      });
    };

    const delay = mountedSlices === 0 ? 460 : 32;
    const timer = window.setTimeout(() => {
      if (!cancelled) rafId = requestAnimationFrame(advance);
    }, delay);

    const onEarlyScroll = () => {
      if (window.scrollY > 80 && !cancelled) {
        window.clearTimeout(timer);
        if (!rafId) rafId = requestAnimationFrame(advance);
      }
    };
    window.addEventListener('scroll', onEarlyScroll, { passive: true });

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onEarlyScroll);
    };
  }, [chapter.id, mountedSlices, totalSlices]);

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
          duration: 0.34,
          stagger: 0.04,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
        // Fade only the sibling article column, keeping ChapterRail free of any
        // ancestor opacity < 1 Backdrop Root so its Liquid Glass never blinks.
        gsap.fromTo(
          '.chapter-article',
          { opacity: 0 },
          { opacity: 1, duration: 0.22, ease: 'power2.out', clearProps: 'opacity' }
        );
      });
      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [chapter.id], revertOnUpdate: true }
  );

  const doneCount = chapter.sections.filter((s) => completedSections[`${chapter.id}:${s.id}`]).length;
  const availableChapters = useMemo(
    () => CHAPTER_MANIFEST.filter((c) => c.status === 'available'),
    []
  );
  const currentChIdx = availableChapters.findIndex((c) => c.id === chapter.id);
  const prevChapter = currentChIdx > 0 ? availableChapters[currentChIdx - 1] : null;
  const nextChapter =
    currentChIdx >= 0 && currentChIdx < availableChapters.length - 1
      ? availableChapters[currentChIdx + 1]
      : null;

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
              aria-controls="chapter-objectives-panel"
              onClick={() => setObjectivesOpen((o) => !o)}
            >
              <span>{t('chapter.objectives', { n: chapter.syllabusObjectives.length })}</span>
              <span className="objectives-chevron" aria-hidden="true">
                <ChevronDown size={14} />
              </span>
            </button>
            <div
              id="chapter-objectives-panel"
              className={`objectives-collapse${objectivesOpen ? ' is-open' : ''}`}
              inert={!objectivesOpen}
            >
              <div className="objectives-collapse-inner">
                <ul className="objectives-list">
                  {chapter.syllabusObjectives.map((obj, idx) => (
                    <li key={idx}>
                      <RichText text={pick(obj)} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </header>

        <div className="chapter-layout">
          <ChapterRail
            chapter={chapter}
            completedSections={completedSections}
            doneCount={doneCount}
            isFullyMounted={mountedSlices >= totalSlices}
            onEnsureAllMounted={ensureAllMounted}
          />

          <div className="chapter-article">
            {chapter.sections.map((sec, idx) => {
              const secKey = `${chapter.id}:${sec.id}`;
              if (idx > 0 && idx >= mountedSlices) {
                return (
                  <section
                    key={sec.id}
                    id={sec.id}
                    className="study-section"
                    style={{ minHeight: 320, opacity: 0 }}
                    aria-hidden="true"
                  />
                );
              }
              return (
                <StudySectionItem
                  key={sec.id}
                  section={sec}
                  sectionKey={secKey}
                  isDone={!!completedSections[secKey]}
                  onToggleDone={toggleSectionComplete}
                  maxBlocks={idx === 0 && mountedSlices === 0 ? 3 : undefined}
                />
              );
            })}

            {mountedSlices >= totalSlices ? (
              <ExamPaperView chapter={chapter} />
            ) : (
              <section
                id="past-paper"
                className="exam-section"
                style={{ minHeight: 320, opacity: 0 }}
                aria-hidden="true"
              />
            )}

            <nav className="chapter-footer-nav" aria-label={t('chapter.outline')}>
              <div className="chapter-footer-links">
                {prevChapter && (
                  <button
                    type="button"
                    className="btn"
                    onMouseEnter={() => {
                      if (isChapterId(prevChapter.id)) preloadChapter(prevChapter.id);
                    }}
                    onClick={() => navigate(`#/chapter/${prevChapter.id}`)}
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span>
                      {t('chapter.prev')} · {prevChapter.numberLabel}
                    </span>
                  </button>
                )}
                {nextChapter && (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onMouseEnter={() => {
                      if (isChapterId(nextChapter.id)) preloadChapter(nextChapter.id);
                    }}
                    onClick={() => navigate(`#/chapter/${nextChapter.id}`)}
                  >
                    <span>
                      {t('chapter.next')} · {nextChapter.numberLabel}
                    </span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                )}
              </div>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
                }}
              >
                <ArrowUp size={14} aria-hidden="true" />
                <span>{t('chapter.backToTop')}</span>
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};
