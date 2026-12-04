import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LAB_REGISTRY } from '../../data/labRegistry';
import type { LabId } from '../../types/chemistry';
import { useI18n } from '../../context/I18nContext';
import { RichText } from '../common/RichText';
import { LabHost } from '../labs/LabHost';

interface LabsHubViewProps {
  initialLabId?: string;
  navigate: (hash: string) => void;
}

const ACCENT_BY_CH: Record<'13' | '14' | '15', string> = {
  '13': 'energetics',
  '14': 'equilibrium',
  '15': 'organic',
};

export const LabsHubView: React.FC<LabsHubViewProps> = ({ initialLabId, navigate }) => {
  const { t, pick } = useI18n();
  const validInitial = LAB_REGISTRY.some((l) => l.id === initialLabId)
    ? (initialLabId as LabId)
    : LAB_REGISTRY[0].id;
  const [selectedId, setSelectedId] = useState<LabId>(validInitial);
  const [filterCh, setFilterCh] = useState<'all' | '13' | '14' | '15'>('all');

  useEffect(() => {
    if (initialLabId && LAB_REGISTRY.some((l) => l.id === initialLabId)) {
      setSelectedId(initialLabId as LabId);
    }
  }, [initialLabId]);

  const visibleLabs =
    filterCh === 'all' ? LAB_REGISTRY : LAB_REGISTRY.filter((l) => l.chapter === filterCh);

  const handleFilterChange = (ch: 'all' | '13' | '14' | '15') => {
    setFilterCh(ch);
    const nextVisible = ch === 'all' ? LAB_REGISTRY : LAB_REGISTRY.filter((l) => l.chapter === ch);
    if (nextVisible.length > 0 && !nextVisible.some((l) => l.id === selectedId)) {
      setSelectedId(nextVisible[0].id);
      window.history.replaceState(null, '', `#/labs/${nextVisible[0].id}`);
    }
  };

  const selectedMeta = LAB_REGISTRY.find((l) => l.id === selectedId) ?? LAB_REGISTRY[0];

  return (
    <div className="page-shell">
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

        <div className="lab-preset-row">
          {(['all', '13', '14', '15'] as const).map((ch) => (
            <button
              key={ch}
              type="button"
              aria-pressed={filterCh === ch}
              className={`lab-pill${filterCh === ch ? ' is-active' : ''}`}
              onClick={() => handleFilterChange(ch)}
            >
              {ch === 'all' ? t('glossary.all') : `CH.${ch}`}
            </button>
          ))}
        </div>
      </header>

      <div className="labs-hub-grid">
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
              <span className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', fontWeight: 600 }}>
                CH.{lab.chapter}
              </span>
              <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                {lab.tags.slice(1).join(' · ')}
              </span>
            </div>
            <div className="serif" style={{ fontSize: 18.5, fontWeight: 500, color: 'var(--ink)' }}>
              <RichText text={pick(lab.title)} interactiveTerms={false} />
            </div>
            <div style={{ fontSize: 13.2, color: 'var(--ink-secondary)', lineHeight: 1.58 }}>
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
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10 }}>
          <button
            type="button"
            className="btn"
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
