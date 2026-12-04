import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import type { LabId } from '../../types/chemistry';
import { getLabMeta } from '../../data/labRegistry';
import { useI18n } from '../../context/I18nContext';
import { RichText } from '../common/RichText';

interface LabHostProps {
  labId: LabId;
  caption?: string;
  eager?: boolean;
}

const LAB_COMPONENTS: Record<LabId, React.LazyExoticComponent<React.ComponentType>> = {
  'born-haber': lazy(() => import('./ch13/BornHaberLab').then((m) => ({ default: m.BornHaberLab }))),
  'hydration-solution': lazy(() =>
    import('./ch13/HydrationSolutionLab').then((m) => ({ default: m.HydrationSolutionLab }))
  ),
  'gibbs-entropy': lazy(() =>
    import('./ch13/GibbsEntropyLab').then((m) => ({ default: m.GibbsEntropyLab }))
  ),
  'titration-buffer': lazy(() =>
    import('./ch14/TitrationBufferLab').then((m) => ({ default: m.TitrationBufferLab }))
  ),
  'ksp-common-ion': lazy(() =>
    import('./ch14/KspCommonIonLab').then((m) => ({ default: m.KspCommonIonLab }))
  ),
  'partition-extraction': lazy(() =>
    import('./ch14/PartitionExtractionLab').then((m) => ({ default: m.PartitionExtractionLab }))
  ),
  'aromatic-mechanism': lazy(() =>
    import('./ch15/AromaticMechanismLab').then((m) => ({ default: m.AromaticMechanismLab }))
  ),
  'acyl-mechanism': lazy(() =>
    import('./ch15/AcylAdditionEliminationLab').then((m) => ({
      default: m.AcylAdditionEliminationLab,
    }))
  ),
  'diazonium-azo': lazy(() =>
    import('./ch15/DiazoniumAzoMechanismLab').then((m) => ({ default: m.DiazoniumAzoMechanismLab }))
  ),
  'organic-synthesis': lazy(() =>
    import('./ch15/OrganicSynthesisMap').then((m) => ({ default: m.OrganicSynthesisMap }))
  ),
  'amino-electrophoresis': lazy(() =>
    import('./ch15/AminoAcidElectrophoresisLab').then((m) => ({
      default: m.AminoAcidElectrophoresisLab,
    }))
  ),
  'chirality-polarimeter': lazy(() =>
    import('./ch15/ChiralityPolarimeterLab').then((m) => ({ default: m.ChiralityPolarimeterLab }))
  ),
};

export const LabHost: React.FC<LabHostProps> = React.memo(({ labId, caption, eager = false }) => {
  const { t, pick } = useI18n();
  const meta = getLabMeta(labId);
  const Component = LAB_COMPONENTS[labId];
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [activated, setActivated] = useState(eager);

  // Viewport-gated lazy mounting: off-screen labs do not fetch chunks or mount heavy SVGs/GSAP until approached.
  useEffect(() => {
    if (eager) {
      setActivated(true);
      return;
    }
    if (activated) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setActivated(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActivated(true);
          io.disconnect();
        }
      },
      { rootMargin: '420px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [eager, activated, labId]);

  if (!meta || !Component) return null;

  return (
    <div ref={hostRef} className="lab-frame">
      <div className="lab-header">
        <div className="lab-header-left">
          <span className="lab-kicker">
            {t('labs.kicker')} · CH.{meta.chapter}
          </span>
          <h3 className="lab-title">
            <RichText text={pick(meta.title)} interactiveTerms={false} />
          </h3>
          <p className="lab-subtitle">
            <RichText text={pick(meta.subtitle)} interactiveTerms={false} />
          </p>
        </div>
      </div>
      <div className="lab-body">
        {activated ? (
          <Suspense
            fallback={
              <div className="lab-placeholder" aria-busy="true">
                {t('labs.kicker')} · CH.{meta.chapter}…
              </div>
            }
          >
            <Component />
          </Suspense>
        ) : (
          <div className="lab-placeholder" aria-hidden="true">
            {t('labs.kicker')} · CH.{meta.chapter}
          </div>
        )}
        {caption && (
          <div className="lab-caption">
            <RichText text={caption} />
          </div>
        )}
      </div>
    </div>
  );
});
