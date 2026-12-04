import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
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
            onClick={() => setRevealedKeys((prev) => ({ ...prev, [idx]: true }))}
            aria-label={t('def.clickReveal')}
            title={t('def.clickReveal')}
          >
            <span aria-hidden="true">{part}</span>
          </button>
        );
      }
      return (
        <span key={idx} className="kw-highlight">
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
            type="button"
            className={`exam-mini-btn${masked ? ' is-active' : ''}`}
            aria-pressed={masked}
            onClick={() => {
              setMasked((m) => !m);
              setRevealedKeys({});
            }}
          >
            {masked ? <Eye size={13} /> : <EyeOff size={13} />}
            <span>{masked ? t('def.unmaskBtn') : t('def.maskBtn')}</span>
          </button>
        )}
      </div>

      <p className="definition-en">{renderHighlightedEnglish()}</p>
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
