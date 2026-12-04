import React, { useState } from 'react';
import { ChevronRight, Layers } from 'lucide-react';
import type { WorkedExampleData } from '../../types/chemistry';
import { useI18n } from '../../context/I18nContext';
import { MathFormula } from './MathFormula';
import { RichText } from './RichText';

interface WorkedExampleProps {
  data: WorkedExampleData;
}

export const WorkedExample: React.FC<WorkedExampleProps> = React.memo(({ data }) => {
  const { t, pick } = useI18n();
  const [revealedCount, setRevealedCount] = useState(1);
  const allRevealed = revealedCount >= data.steps.length;

  return (
    <div className="worked-card">
      <div className="worked-head">
        <div>
          <div className="worked-label">{t('worked.label')}</div>
          <div className="worked-title">
            <RichText text={pick(data.title)} />
          </div>
        </div>
        <button
          type="button"
          className="exam-mini-btn"
          onClick={() => setRevealedCount(allRevealed ? 1 : data.steps.length)}
        >
          <Layers size={13} />
          <span>{allRevealed ? t('worked.stepByStep') : t('worked.showAll')}</span>
        </button>
      </div>

      <div className="worked-body">
        <div className="worked-prompt">
          <RichText text={pick(data.prompt)} />
        </div>
        {data.givenTex && <MathFormula tex={data.givenTex} display />}

        <div className="worked-steps">
          {data.steps.slice(0, revealedCount).map((step, i) => (
            <div key={i} className="worked-step">
              <span className="worked-step-num">{i + 1}</span>
              <div>
                <div className="worked-step-label">
                  <RichText text={pick(step.label)} />
                </div>
                <div style={{ fontSize: '13.8px', color: 'var(--ink-secondary)' }}>
                  <RichText text={pick(step.explanation)} />
                </div>
                {step.mathTex && <MathFormula tex={step.mathTex} display />}
              </div>
            </div>
          ))}
        </div>

        {!allRevealed ? (
          <div>
            <button
              type="button"
              className="btn"
              onClick={() => setRevealedCount((c) => Math.min(c + 1, data.steps.length))}
            >
              <span>
                {t('worked.nextStep')} ({revealedCount}/{data.steps.length})
              </span>
              <ChevronRight size={14} />
            </button>
          </div>
        ) : (
          <div className="worked-answer">
            <strong>{t('worked.finalAnswer')}: </strong>
            <RichText text={pick(data.finalAnswer)} />
          </div>
        )}

        {data.trapNote && allRevealed && (
          <div className="callout is-trap" style={{ padding: '11px 14px' }}>
            <div className="callout-title">{t('worked.trap')}</div>
            <div className="callout-body" style={{ fontSize: '13.2px' }}>
              <RichText text={pick(data.trapNote)} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
});
