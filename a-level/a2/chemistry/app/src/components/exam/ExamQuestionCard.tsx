import React, { useEffect, useState } from 'react';
import { CheckSquare, Languages } from 'lucide-react';
import type { ExamFigureSpec, ExamQuestion, ExamTableData } from '../../types/chemistry';
import { useI18n } from '../../context/I18nContext';
import { useStorage } from '../../context/StorageContext';
import { MathFormula } from '../common/MathFormula';
import { RichText } from '../common/RichText';

interface ExamQuestionCardProps {
  chapterId: string;
  question: ExamQuestion;
  globalShowZh: boolean;
}

const ExamTable: React.FC<{ table: ExamTableData }> = ({ table }) => (
  <div className="exam-table-box">
    <div className="exam-table-title">
      <RichText text={table.title} />
    </div>
    <table className="exam-table">
      <thead>
        <tr>
          {table.headers.map((h, idx) => (
            <th key={idx}>
              <RichText text={h} />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row, rIdx) => (
          <tr key={rIdx}>
            {row.map((cell, cIdx) => (
              <td key={cIdx}>
                <RichText text={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const ExamFigure: React.FC<{ fig: ExamFigureSpec; showZh: boolean }> = ({ fig, showZh }) => (
  <div className="exam-figure-box">
    <div dangerouslySetInnerHTML={{ __html: fig.svg }} />
    <div className="exam-figure-label">{fig.label}</div>
    {fig.captionEn && (
      <div className="exam-figure-caption">
        <RichText text={fig.captionEn} />
      </div>
    )}
    {showZh && fig.captionZh && (
      <div className="exam-figure-caption is-zh">
        <RichText text={fig.captionZh} />
      </div>
    )}
  </div>
);

export const ExamQuestionCard: React.FC<ExamQuestionCardProps> = React.memo(({
  chapterId,
  question,
  globalShowZh,
}) => {
  const { t, pick } = useI18n();
  const { examCheckedPoints, toggleExamPoint, examDrafts, setExamDraft } = useStorage();
  const [localZhOverrides, setLocalZhOverrides] = useState<Record<string, boolean>>({});
  const [openMs, setOpenMs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setLocalZhOverrides({});
  }, [globalShowZh]);

  const isZhOpen = (key: string) =>
    localZhOverrides[key] !== undefined ? localZhOverrides[key] : globalShowZh;

  const toggleZh = (key: string) =>
    setLocalZhOverrides((prev) => ({ ...prev, [key]: !isZhOpen(key) }));

  const questionEarned = question.parts.reduce((acc, part) => {
    const earned = part.markScheme.reduce((pAcc, pt) => {
      const k = `${chapterId}:${question.id}:${part.id}:${pt.code}`;
      return pAcc + (examCheckedPoints[k] ? 1 : 0);
    }, 0);
    return acc + Math.min(earned, part.marks);
  }, 0);

  return (
    <article className="exam-sheet" aria-label={t('exam.questionAria', { n: question.number })}>
      <div className="exam-margin-rail" aria-hidden="true">
        {t('exam.marginText')}
      </div>

      <div className="exam-sheet-meta">
        <div>
          <span className="exam-paper-code">{question.paperCode}</span>
          <span>
            {' '}· <RichText text={pick(question.topicTag)} interactiveTerms={false} />
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className={`exam-mini-btn${isZhOpen('stem') ? ' is-active' : ''}`}
            aria-expanded={isZhOpen('stem')}
            onClick={() => toggleZh('stem')}
          >
            <Languages size={13} />
            <span>{isZhOpen('stem') ? t('exam.hideZh') : t('exam.showZh')}</span>
          </button>
          <span className="mono">
            {questionEarned}/{question.totalMarks}
          </span>
        </div>
      </div>

      <div className="exam-stem">
        <div className="exam-q-num">{question.number}</div>
        <div>
          <div>
            <RichText text={question.stemEn} />
          </div>
          {isZhOpen('stem') && (
            <div className="exam-zh-box">
              <RichText text={question.stemZh} />
            </div>
          )}
          {question.stemEquationTex && <MathFormula tex={question.stemEquationTex} display />}
          {question.stemTable && <ExamTable table={question.stemTable} />}
          {question.stemFigure && <ExamFigure fig={question.stemFigure} showZh={isZhOpen('stem')} />}
        </div>
      </div>

      <div className="exam-parts">
        {question.parts.map((part) => {
          const partDraftKey = `${chapterId}:${question.id}:${part.id}`;
          const msOpen = !!openMs[part.id];
          const zhVisible = isZhOpen(part.id);
          const partEarned = Math.min(
            part.markScheme.reduce((sum, pt) => {
              const k = `${chapterId}:${question.id}:${part.id}:${pt.code}`;
              return sum + (examCheckedPoints[k] ? 1 : 0);
            }, 0),
            part.marks
          );

          return (
            <div key={part.id} className="exam-part">
              <div className="exam-part-label">{part.label}</div>
              <div>
                <div className="exam-part-prompt">
                  <RichText text={part.promptEn} />
                </div>

                {zhVisible && (
                  <div className="exam-zh-box">
                    <RichText text={part.promptZh} />
                  </div>
                )}

                {part.equationTex && <MathFormula tex={part.equationTex} display />}
                {part.table && <ExamTable table={part.table} />}
                {part.figure && <ExamFigure fig={part.figure} showZh={zhVisible} />}

                <div className="exam-answer-area">
                  {(part.answerPrefix || part.answerSuffix) && (
                    <div className="exam-answer-inline mono" style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>
                      {part.answerPrefix && <RichText text={part.answerPrefix} />}
                      {part.answerSuffix && <span>… <RichText text={part.answerSuffix} /></span>}
                    </div>
                  )}
                  <textarea
                    className="exam-dotted-input"
                    rows={part.lines ?? 3}
                    placeholder={t('exam.placeholder')}
                    value={examDrafts[partDraftKey] ?? ''}
                    onChange={(e) => setExamDraft(partDraftKey, e.target.value)}
                    aria-label={t('exam.answerAria', { n: question.number, part: part.label })}
                  />
                </div>

                <div className="exam-part-footer">
                  <div className="exam-part-controls">
                    <button
                      type="button"
                      className={`exam-mini-btn${zhVisible ? ' is-active' : ''}`}
                      aria-expanded={zhVisible}
                      onClick={() => toggleZh(part.id)}
                    >
                      <Languages size={12} aria-hidden="true" />
                      <span>{zhVisible ? t('exam.hideZh') : t('exam.showZh')}</span>
                    </button>
                    <button
                      type="button"
                      className={`exam-mini-btn${msOpen ? ' is-active' : ''}`}
                      aria-expanded={msOpen}
                      onClick={() => setOpenMs((prev) => ({ ...prev, [part.id]: !prev[part.id] }))}
                    >
                      <CheckSquare size={12} aria-hidden="true" />
                      <span>{msOpen ? t('exam.hideMs') : t('exam.showMs')}</span>
                    </button>
                  </div>
                  <span className="exam-marks-tag">
                    {partEarned > 0 ? `${partEarned}/` : ''}[{part.marks}]
                  </span>
                </div>

                {msOpen && (
                  <div className="ms-panel">
                    <div className="ms-header">
                      <span>{t('exam.msHeader')}</span>
                      <span>
                        {partEarned} / {part.marks}
                      </span>
                    </div>
                    {part.markScheme.map((pt) => {
                      const ptKey = `${chapterId}:${question.id}:${part.id}:${pt.code}`;
                      const checked = !!examCheckedPoints[ptKey];
                      return (
                        <label key={pt.code} className="ms-point">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleExamPoint(ptKey)}
                          />
                          <span className="ms-code">{pt.code}</span>
                          <div>
                            <div>
                              <RichText text={pt.en} />
                            </div>
                            <div className="ms-point-zh">
                              <RichText text={pt.zh} />
                            </div>
                          </div>
                        </label>
                      );
                    })}
                    {part.examinerNote && (
                      <div className="ms-examiner-note">
                        <strong>{t('exam.examinerNote')}: </strong>
                        <RichText text={pick(part.examinerNote)} />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="exam-sheet-footer">
        <span>© UCLES {question.year} · {question.paperCode}</span>
        <span className="exam-total-right">
          [{t('exam.totalPrefix')}: {question.totalMarks}]
        </span>
      </div>
    </article>
  );
});
