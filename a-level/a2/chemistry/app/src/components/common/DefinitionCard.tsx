import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import gsap from 'gsap';
import type { DefinitionBlockData } from '../../types/chemistry';
import { useI18n } from '../../context/I18nContext';
import { MathFormula } from './MathFormula';
import { RichText } from './RichText';

interface DefinitionCardProps {
  data: DefinitionBlockData;
}

export const DefinitionCard: React.FC<DefinitionCardProps> = React.memo(({ data }) => {
  const { t, pick } = useI18n();
  const [masked, setMasked] = useState(false);
  const [revealedKeys, setRevealedKeys] = useState<Record<number, boolean>>({});
  const [lastUnmaskedIdx, setLastUnmaskedIdx] = useState<number | null>(null);
  const kwRefs = useRef<Record<number, HTMLSpanElement | null>>({});
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const enRef = useRef<HTMLParagraphElement | null>(null);

  useLayoutEffect(() => {
    if (lastUnmaskedIdx === null) return;
    const el = kwRefs.current[lastUnmaskedIdx];
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.killTweensOf(el);
    const isSingleLine = el.getClientRects().length <= 1;
    if (isSingleLine) {
      el.style.display = 'inline-block';
      const tl = gsap.timeline();
      tl.fromTo(
        el,
        { scale: 0.94, opacity: 0.6, transition: 'none' },
        { scale: 1.03, opacity: 1, duration: 0.14, ease: 'power2.out' }
      ).to(el, {
        scale: 1,
        duration: 0.24,
        ease: 'elastic.out(1, 0.58)',
        clearProps: 'transform,opacity,display,transition',
      });
    } else {
      gsap.fromTo(
        el,
        { opacity: 0.55 },
        { opacity: 1, duration: 0.24, ease: 'power2.out', clearProps: 'opacity' }
      );
    }

    return () => {
      gsap.killTweensOf(el);
      el.style.display = '';
    };
  }, [lastUnmaskedIdx]);

  useEffect(() => {
    return () => {
      if (toggleBtnRef.current) gsap.killTweensOf(toggleBtnRef.current);
      if (enRef.current) gsap.killTweensOf(enRef.current);
    };
  }, []);

  const handleToggleMask = () => {
    setMasked((m) => !m);
    setRevealedKeys({});
    setLastUnmaskedIdx(null);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (toggleBtnRef.current) {
      gsap.killTweensOf(toggleBtnRef.current);
      gsap.fromTo(
        toggleBtnRef.current,
        { scale: 0.9, transition: 'none' },
        { scale: 1, duration: 0.38, ease: 'elastic.out(1.08, 0.52)', clearProps: 'transform,transition' }
      );
    }
    if (enRef.current) {
      gsap.killTweensOf(enRef.current);
      gsap.fromTo(
        enRef.current,
        { opacity: 0.72 },
        { opacity: 1, duration: 0.22, ease: 'power2.out', clearProps: 'opacity' }
      );
    }
  };

  const renderHighlightedEnglish = () => {
    if (!data.keywords.length) return <RichText text={data.en} />;

    const escaped = data.keywords
      .filter(Boolean)
      .sort((a, b) => b.length - a.length)
      .map((kw) => kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

    if (!escaped.length) return <RichText text={data.en} />;
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
    const parts = data.en.split(regex);

    return parts.map((part, idx) => {
      const isKw = data.keywords.some((kw) => kw.toLowerCase() === part.toLowerCase());
      if (!isKw) return <RichText key={idx} text={part} />;
      const isHidden = masked && !revealedKeys[idx];
      if (isHidden) {
        return (
          <button
            key={idx}
            type="button"
            className="kw-highlight is-masked"
            onClick={() => {
              setRevealedKeys((prev) => ({ ...prev, [idx]: true }));
              setLastUnmaskedIdx(idx);
            }}
            aria-label={t('def.clickReveal')}
            title={t('def.clickReveal')}
          >
            <span aria-hidden="true">{part}</span>
          </button>
        );
      }
      return (
        <span
          key={idx}
          ref={(node) => {
            kwRefs.current[idx] = node;
          }}
          className="kw-highlight"
        >
          <RichText text={part} />
        </span>
      );
    });
  };

  return (
    <div className="definition-card">
      <div className="definition-head">
        <div className="definition-title-wrap">
          <span className="definition-badge">{t('def.badge')}</span>
          <span className="definition-term">
            <RichText text={data.term} interactiveTerms={false} />
          </span>
          {data.symbol && (
            <span className="term-popover-sym">
              <MathFormula tex={data.symbol} />
            </span>
          )}
        </div>
        {data.keywords.length > 0 && (
          <button
            ref={toggleBtnRef}
            type="button"
            className={`exam-mini-btn${masked ? ' is-active' : ''}`}
            aria-pressed={masked}
            onClick={handleToggleMask}
          >
            {masked ? <Eye size={13} /> : <EyeOff size={13} />}
            <span>{masked ? t('def.unmaskBtn') : t('def.maskBtn')}</span>
          </button>
        )}
      </div>

      <p ref={enRef} className="definition-en">{renderHighlightedEnglish()}</p>
      <p className="definition-zh">
        <RichText text={data.zh} />
      </p>

      {data.equationTex && <MathFormula tex={data.equationTex} display />}

      {data.examNote && (
        <div className="definition-note">
          <strong>{t('def.examNote')}:</strong>
          <span>
            <RichText text={pick(data.examNote)} />
          </span>
        </div>
      )}
    </div>
  );
});
