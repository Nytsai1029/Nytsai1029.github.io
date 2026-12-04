import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { LAB_REGISTRY } from '../../data/labRegistry';
import type { LabId } from '../../types/chemistry';
import { useI18n } from '../../context/I18nContext';
import { RichText } from '../common/RichText';
import { animateLiquidSelector, bindLiquidPress } from '../common/liquidSelector';
import { LabHost } from '../labs/LabHost';

gsap.registerPlugin(useGSAP);

interface LabsHubViewProps {
  initialLabId?: string;
  navigate: (hash: string) => void;
}

const ACCENT_BY_CH: Record<'13' | '14' | '15', string> = {
  '13': 'energetics',
  '14': 'equilibrium',
  '15': 'organic',
};

const FILTER_OPTIONS = ['all', '13', '14', '15'] as const;
type FilterCh = (typeof FILTER_OPTIONS)[number];

export const LabsHubView: React.FC<LabsHubViewProps> = ({ initialLabId, navigate }) => {
  const { t, pick } = useI18n();
  const validInitial = LAB_REGISTRY.some((l) => l.id === initialLabId)
    ? (initialLabId as LabId)
    : LAB_REGISTRY[0].id;
  const [selectedId, setSelectedId] = useState<LabId>(validInitial);
  const [filterCh, setFilterCh] = useState<FilterCh>('all');

  const pageRef = useRef<HTMLDivElement | null>(null);
  const segRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);
  const segBtnRefs = useRef<Partial<Record<FilterCh, HTMLButtonElement | null>>>({});
  const gridRef = useRef<HTMLDivElement | null>(null);
  const thumbInitRef = useRef(false);
  const thumbPrevXRef = useRef<number | null>(null);
  const filterInitRef = useRef(false);

  useEffect(() => {
    if (initialLabId && LAB_REGISTRY.some((l) => l.id === initialLabId)) {
      setSelectedId(initialLabId as LabId);
    }
  }, [initialLabId]);

  const visibleLabs =
    filterCh === 'all' ? LAB_REGISTRY : LAB_REGISTRY.filter((l) => l.chapter === filterCh);

  const handleFilterChange = (ch: FilterCh) => {
    setFilterCh(ch);
    const nextVisible = ch === 'all' ? LAB_REGISTRY : LAB_REGISTRY.filter((l) => l.chapter === ch);
    if (nextVisible.length > 0 && !nextVisible.some((l) => l.id === selectedId)) {
      setSelectedId(nextVisible[0].id);
      window.history.replaceState(null, '', `#/labs/${nextVisible[0].id}`);
    }
  };

  // Native iOS 26 fluid Liquid Glass loupe glide inside segmented chapter filter
  useGSAP(
    () => {
      const segEl = segRef.current;
      const thumbEl = thumbRef.current;
      if (!segEl || !thumbEl) return;

      const moveThumb = (immediate: boolean) => {
        const btn = segBtnRefs.current[filterCh];
        if (!btn) return;
        const targetX = btn.offsetLeft;
        const targetW = btn.offsetWidth;
        const prevX = thumbPrevXRef.current;
        const delta = prevX !== null ? targetX - prevX : 0;
        thumbPrevXRef.current = targetX;

        animateLiquidSelector(
          thumbEl,
          { x: targetX, width: targetW },
          {
            axis: 'x',
            distance: Math.abs(delta),
            direction: delta >= 0 ? 1 : -1,
            immediate: immediate || !thumbInitRef.current || prevX === null,
          }
        );
        thumbInitRef.current = true;
      };

      const unbindPress = bindLiquidPress(segEl, thumbEl);
      moveThumb(!thumbInitRef.current);

      const ro =
        typeof ResizeObserver !== 'undefined'
          ? new ResizeObserver(() => moveThumb(true))
          : null;
      ro?.observe(segEl);

      return () => {
        unbindPress();
        ro?.disconnect();
        gsap.killTweensOf(thumbEl);
      };
    },
    { scope: segRef, dependencies: [filterCh, t] }
  );

  // Subtle GSAP card stagger when filtering chapters
  useGSAP(
    () => {
      if (!filterInitRef.current) {
        filterInitRef.current = true;
        return;
      }
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gridRef.current?.querySelectorAll('.lab-hub-card');
        if (cards && cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 10, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.3,
              stagger: 0.032,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            }
          );
        }
      });
      return () => mm.revert();
    },
    { scope: gridRef, dependencies: [filterCh] }
  );

  const selectedMeta = LAB_REGISTRY.find((l) => l.id === selectedId) ?? LAB_REGISTRY[0];

  return (
    <div ref={pageRef} className="page-shell">
      <header className="chapter-header">
        <div className="chapter-breadcrumb">
          <button type="button" onClick={() => navigate('#/')}>
            {t('chapter.backHome')}
          </button>
          <span>/</span>
          <span>{t('nav.labs')}</span>
        </div>
        <h1>{t('labs.hubTitle')}</h1>
        <p className="chapter-header-lead" style={{ marginTop: 10, marginBottom: 16 }}>
          {t('labs.hubLead')}
        </p>

        <div
          ref={segRef}
          className="segmented-control lab-segmented"
          role="group"
          aria-label={t('labs.hubTitle')}
        >
          <div ref={thumbRef} className="lab-segmented-thumb" aria-hidden="true" />
          {FILTER_OPTIONS.map((ch) => (
            <button
              key={ch}
              ref={(el) => {
                segBtnRefs.current[ch] = el;
              }}
              type="button"
              aria-pressed={filterCh === ch}
              className={`segmented-btn${filterCh === ch ? ' is-active' : ''}`}
              onClick={() => handleFilterChange(ch)}
            >
              {ch === 'all' ? t('glossary.all') : `CH.${ch}`}
            </button>
          ))}
        </div>
      </header>

      <div ref={gridRef} className="labs-hub-grid">
        {visibleLabs.map((lab) => (
          <button
            key={lab.id}
            type="button"
            aria-pressed={selectedId === lab.id}
            data-accent={ACCENT_BY_CH[lab.chapter]}
            className={`lab-hub-card${selectedId === lab.id ? ' is-active' : ''}`}
            onClick={() => {
              setSelectedId(lab.id);
              window.history.replaceState(null, '', `#/labs/${lab.id}`);
              const el = document.getElementById('active-lab-stage');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          >
            <div className="lab-hub-card-top">
              <span className="lab-hub-ch-badge">
                <span className="lab-hub-ch-dot" aria-hidden="true" />
                <span>CH.{lab.chapter}</span>
              </span>
              <div className="lab-hub-tags">
                {lab.tags.slice(1, 3).map((tag) => (
                  <span key={tag} className="lab-hub-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="lab-hub-card-title">
              <RichText text={pick(lab.title)} interactiveTerms={false} />
            </div>
            <div className="lab-hub-card-desc">
              <RichText text={pick(lab.subtitle)} interactiveTerms={false} />
            </div>
          </button>
        ))}
      </div>

      <section
        id="active-lab-stage"
        data-accent={ACCENT_BY_CH[selectedMeta.chapter]}
        style={{ scrollMarginTop: 'calc(var(--nav-h) + 20px)' }}
      >
        <div className="lab-stage-bar">
          <div className="lab-stage-bar-info">
            <span className="lab-hub-ch-badge">
              <span className="lab-hub-ch-dot" aria-hidden="true" />
              <span>CH.{selectedMeta.chapter}</span>
            </span>
            <span className="lab-stage-bar-title">
              <RichText text={pick(selectedMeta.title)} interactiveTerms={false} />
            </span>
          </div>
          <button
            type="button"
            className="btn lab-stage-bar-btn"
            onClick={() => navigate(`#/chapter/${selectedMeta.chapter}`)}
          >
            <span>
              {t('labs.openInChapter')} · CH.{selectedMeta.chapter}
            </span>
            <ArrowUpRight size={14} />
          </button>
        </div>
        <LabHost labId={selectedMeta.id} eager />
      </section>
    </div>
  );
};
