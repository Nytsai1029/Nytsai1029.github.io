import React, { useRef, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import type { CheckpointData } from '../../types/chemistry';
import { useI18n } from '../../context/I18nContext';
import { RichText } from './RichText';

gsap.registerPlugin(useGSAP);

interface MiniCheckpointProps {
  data: CheckpointData;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export const MiniCheckpoint: React.FC<MiniCheckpointProps> = React.memo(({ data }) => {
  const { t, pick } = useI18n();
  const [selected, setSelected] = useState<string | null>(null);
  const isCorrect = selected === data.correctId;
  const cardRef = useRef<HTMLDivElement | null>(null);
  const feedbackRef = useRef<HTMLDivElement | null>(null);
  const optionRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useGSAP(
    () => {
      if (!selected) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (feedbackRef.current) {
          gsap.fromTo(
            feedbackRef.current,
            { opacity: 0, y: 10, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.3,
              ease: 'back.out(1.35)',
              clearProps: 'transform,opacity',
            }
          );
        }

        const pickedBtn = optionRefs.current[selected];
        const correctBtn = optionRefs.current[data.correctId];
        if (selected === data.correctId && pickedBtn) {
          const tl = gsap.timeline();
          tl.set(pickedBtn, { transition: 'none' })
            .to(pickedBtn, { scale: 1.025, duration: 0.1, ease: 'power2.out' })
            .to(pickedBtn, {
              scale: 1,
              duration: 0.24,
              ease: 'back.out(1.4)',
              clearProps: 'transform,transition',
            });
          const mark = pickedBtn.querySelector('.checkpoint-opt-mark');
          if (mark) {
            gsap.fromTo(
              mark,
              { scale: 0.4, rotation: -18 },
              {
                scale: 1,
                rotation: 0,
                duration: 0.28,
                ease: 'back.out(1.8)',
                clearProps: 'transform',
              }
            );
          }
        } else {
          if (pickedBtn) {
            gsap.set(pickedBtn, { transition: 'none' });
            gsap.to(pickedBtn, {
              keyframes: [
                { x: -5, duration: 0.055 },
                { x: 5, duration: 0.06 },
                { x: -3, duration: 0.055 },
                { x: 3, duration: 0.055 },
                { x: 0, duration: 0.06 },
              ],
              ease: 'power2.out',
              clearProps: 'transform,transition',
            });
          }
          if (correctBtn) {
            gsap.fromTo(
              correctBtn,
              { scale: 0.98, transition: 'none' },
              { scale: 1, duration: 0.24, ease: 'back.out(1.3)', clearProps: 'transform,transition' }
            );
          }
        }
      });
      return () => mm.revert();
    },
    { scope: cardRef, dependencies: [selected], revertOnUpdate: true }
  );

  return (
    <div ref={cardRef} className="checkpoint-card">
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
              ref={(node) => {
                optionRefs.current[opt.id] = node;
              }}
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
          ref={feedbackRef}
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
