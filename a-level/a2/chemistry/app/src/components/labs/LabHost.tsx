import React from 'react';
import { LiquidGlass } from '@sohumsuthar/liquid-glass';
import type { LabId } from '../../types/chemistry';
import { getLabMeta } from '../../data/labRegistry';
import { useI18n } from '../../context/I18nContext';
import { RichText } from '../common/RichText';
import { BornHaberLab } from './ch13/BornHaberLab';
import { HydrationSolutionLab } from './ch13/HydrationSolutionLab';
import { GibbsEntropyLab } from './ch13/GibbsEntropyLab';
import { TitrationBufferLab } from './ch14/TitrationBufferLab';
import { KspCommonIonLab } from './ch14/KspCommonIonLab';
import { PartitionExtractionLab } from './ch14/PartitionExtractionLab';
import { AromaticMechanismLab } from './ch15/AromaticMechanismLab';
import { AcylAdditionEliminationLab } from './ch15/AcylAdditionEliminationLab';
import { DiazoniumAzoMechanismLab } from './ch15/DiazoniumAzoMechanismLab';
import { OrganicSynthesisMap } from './ch15/OrganicSynthesisMap';
import { AminoAcidElectrophoresisLab } from './ch15/AminoAcidElectrophoresisLab';
import { ChiralityPolarimeterLab } from './ch15/ChiralityPolarimeterLab';

interface LabHostProps {
  labId: LabId;
  caption?: string;
}

const LAB_COMPONENTS: Record<LabId, React.FC> = {
  'born-haber': BornHaberLab,
  'hydration-solution': HydrationSolutionLab,
  'gibbs-entropy': GibbsEntropyLab,
  'titration-buffer': TitrationBufferLab,
  'ksp-common-ion': KspCommonIonLab,
  'partition-extraction': PartitionExtractionLab,
  'aromatic-mechanism': AromaticMechanismLab,
  'acyl-mechanism': AcylAdditionEliminationLab,
  'diazonium-azo': DiazoniumAzoMechanismLab,
  'organic-synthesis': OrganicSynthesisMap,
  'amino-electrophoresis': AminoAcidElectrophoresisLab,
  'chirality-polarimeter': ChiralityPolarimeterLab,
};

export const LabHost: React.FC<LabHostProps> = ({ labId, caption }) => {
  const { t, pick } = useI18n();
  const meta = getLabMeta(labId);
  const Component = LAB_COMPONENTS[labId];

  if (!meta || !Component) return null;

  return (
    <LiquidGlass macro variant="regular" className="lab-frame">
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
        <Component />
        {caption && (
          <div className="lab-caption">
            <RichText text={caption} />
          </div>
        )}
      </div>
    </LiquidGlass>
  );
};
