import React, { useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import type { CheckpointData } from '../../types/chemistry';
import { useI18n } from '../../context/I18nContext';
import { RichText } from './RichText';

interface MiniCheckpointProps {
  data: CheckpointData;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export const MiniCheckpoint: React.FC<MiniCheckpointProps> = React.memo(({ data }) => {
  const { t, pick } = useI18n();
  const [selected, setSelected] = useState<string | null>(null);
  const isCorrect = selected === data.correctId;

  return (
    <div className="checkpoint-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="checkpoint-eyebrow">{t('check.eyebrow')}</span>
        {selected && (
          <button type="button" className="exam-mini-btn" onClick={() => setSelected(null)}>
            <RotateCcw size={12} aria-hidden="true" />
            <span>{t('check.retry')}</span>
          </button>
        )}
      </div>

      <div className="checkpoint-q">
        <RichText text={pick(data.question)} />
      </div>

      <div className="checkpoint-options">
        {data.options.map((opt, idx) => {
          const isPicked = selected === opt.id;
          const showCorrect = selected !== null && opt.id === data.correctId;
          const showWrong = isPicked && opt.id !== data.correctId;
          return (
            <button
              key={opt.id}
              type="button"
              disabled={selected !== null}
              aria-pressed={isPicked}
              className={`checkpoint-opt${showCorrect ? ' is-correct' : ''}${showWrong ? ' is-wrong' : ''}`}
              onClick={() => setSelected(opt.id)}
            >
              <span className="checkpoint-opt-key">{LETTERS[idx] ?? idx + 1}</span>
              <span>
                <RichText text={pick(opt.label)} />
              </span>
              {showCorrect && (
                <span className="checkpoint-opt-mark" style={{ color: 'var(--accent-ok)' }} aria-hidden="true">
                  <Check size={15} />
                </span>
              )}
              {showWrong && (
                <span className="checkpoint-opt-mark" style={{ color: 'var(--accent-err)' }} aria-hidden="true">
                  <X size={15} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {selected && (
        <div
          role="status"
          aria-live="polite"
          className={`checkpoint-feedback${isCorrect ? '' : ' is-wrong'}`}
        >
          <strong>{isCorrect ? t('check.correct') : t('check.wrong')} </strong>
          <RichText text={pick(data.explanation)} />
        </div>
      )}
    </div>
  );
});
