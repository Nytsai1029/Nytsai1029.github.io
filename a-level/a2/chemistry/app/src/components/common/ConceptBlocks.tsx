import React from 'react';
import { AlertTriangle, ArrowRight, BookmarkCheck, Compass, Sparkles } from 'lucide-react';
import type {
  CalloutBlockData,
  CompareBlockData,
  ConceptTableData,
  FlowBlockData,
} from '../../types/chemistry';
import { useI18n } from '../../context/I18nContext';
import { MathFormula } from './MathFormula';
import { RichText } from './RichText';

export const Callout: React.FC<{ data: CalloutBlockData }> = React.memo(({ data }) => {
  const { pick } = useI18n();
  const Icon =
    data.variant === 'trap'
      ? AlertTriangle
      : data.variant === 'exam-tip'
        ? BookmarkCheck
        : data.variant === 'mechanism'
          ? Compass
          : Sparkles;

  return (
    <div className={`callout is-${data.variant}`}>
      <div className="callout-title">
        <Icon size={14} aria-hidden="true" />
        <span>
          <RichText text={pick(data.title)} />
        </span>
      </div>
      {pick(data.body) && (
        <div className="callout-body">
          <RichText text={pick(data.body)} />
        </div>
      )}
      {data.points && data.points.length > 0 && (
        <ul className="scannable-list callout-points">
          {data.points.map((pt, idx) => (
            <li key={idx}>
              <RichText text={pick(pt)} />
            </li>
          ))}
        </ul>
      )}
      {data.equationTex && <MathFormula tex={data.equationTex} display />}
    </div>
  );
});

export const ConceptTable: React.FC<{ data: ConceptTableData }> = React.memo(({ data }) => {
  const { pick } = useI18n();
  return (
    <div className="concept-table-wrap">
      <div className="concept-table-cap">
        <RichText text={pick(data.caption)} />
      </div>
      <div className="concept-table-scroll">
        <table className="concept-table">
          <thead>
            <tr>
              {data.headers.map((h, i) => (
                <th key={i}>
                  <RichText text={pick(h)} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td key={ci}>
                    <RichText text={pick(cell)} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
});

export const CompareGrid: React.FC<{ data: CompareBlockData }> = React.memo(({ data }) => {
  const { pick } = useI18n();
  return (
    <div className="compare-section">
      {data.heading && (
        <h3 className="compare-heading">
          <RichText text={pick(data.heading)} />
        </h3>
      )}
      <div
        className="compare-grid"
        style={{
          gridTemplateColumns:
            data.columns.length >= 3
              ? 'repeat(auto-fit, minmax(210px, 1fr))'
              : 'repeat(auto-fit, minmax(260px, 1fr))',
        }}
      >
        {data.columns.map((col, idx) => (
          <div key={idx} className={`compare-col is-${col.tone ?? 'neutral'}`}>
            <div className="compare-col-head">
              <div className="compare-col-title">
                <RichText text={pick(col.title)} />
              </div>
              {col.subtitle && (
                <div className="compare-col-sub">
                  <RichText text={pick(col.subtitle)} />
                </div>
              )}
            </div>
            <ul className="scannable-list">
              {col.points.map((pt, pi) => (
                <li key={pi}>
                  <RichText text={pick(pt)} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
});

export const CausalFlow: React.FC<{ data: FlowBlockData }> = React.memo(({ data }) => {
  const { pick } = useI18n();
  return (
    <div className="flow-section">
      {data.heading && (
        <div className="flow-heading">
          <RichText text={pick(data.heading)} />
        </div>
      )}
      <div className="flow-track" role="list">
        {data.steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <div className="flow-node" role="listitem">
              <span className="flow-node-index">{String(idx + 1).padStart(2, '0')}</span>
              <div className="flow-node-label">
                <RichText text={pick(step.label)} />
              </div>
              {step.detail && (
                <div className="flow-node-detail">
                  <RichText text={pick(step.detail)} />
                </div>
              )}
            </div>
            {idx < data.steps.length - 1 && (
              <span className="flow-arrow" aria-hidden="true">
                <ArrowRight size={14} />
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
});
