import React, { useLayoutEffect, useRef, useState } from 'react';
import { ChevronRight, Layers } from 'lucide-react';
import gsap from 'gsap';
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
  const stepsWrapRef = useRef<HTMLDivElement | null>(null);
  const answerRef = useRef<HTMLDivElement | null>(null);
  const trapRef = useRef<HTMLDivElement | null>(null);
  const prevCountRef = useRef(1);
  const prevAllRef = useRef(allRevealed);

  useLayoutEffect(() => {
    const prevCount = prevCountRef.current;
    prevCountRef.current = revealedCount;
    const wasAll = prevAllRef.current;
    prevAllRef.current = allRevealed;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const animated: Element[] = [];
    if (revealedCount > prevCount && stepsWrapRef.current) {
      const newSteps = Array.from(stepsWrapRef.current.children).slice(prevCount);
      if (newSteps.length > 0) {
        animated.push(...newSteps);
        gsap.fromTo(
          newSteps,
          { opacity: 0, y: 12, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.34,
            stagger: 0.055,
            ease: 'back.out(1.25)',
            clearProps: 'transform,opacity',
          }
        );
      }
    }

    if (allRevealed && !wasAll) {
      if (answerRef.current) {
        const ans = answerRef.current;
        animated.push(ans);
        const tl = gsap.timeline();
        tl.fromTo(
          ans,
          { opacity: 0, y: 10, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.34,
            ease: 'back.out(1.35)',
            clearProps: 'transform,opacity',
          },
          0
        ).fromTo(
          ans,
          { boxShadow: '0 0 0 0px var(--accent-ok-soft)' },
          {
            boxShadow: '0 0 0 6px var(--accent-ok-soft)',
            duration: 0.24,
            repeat: 1,
            yoyo: true,
            ease: 'sine.inOut',
            clearProps: 'boxShadow',
          },
          0.1
        );
      }
      if (trapRef.current) {
        animated.push(trapRef.current);
        gsap.fromTo(
          trapRef.current,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.28,
            delay: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    }

    return () => {
      if (animated.length > 0) gsap.killTweensOf(animated);
    };
  }, [revealedCount, allRevealed]);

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

        <div ref={stepsWrapRef} className="worked-steps">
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
          <div ref={answerRef} className="worked-answer">
            <strong>{t('worked.finalAnswer')}: </strong>
            <RichText text={pick(data.finalAnswer)} />
          </div>
        )}

        {data.trapNote && allRevealed && (
          <div ref={trapRef} className="callout is-trap" style={{ padding: '11px 14px' }}>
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
