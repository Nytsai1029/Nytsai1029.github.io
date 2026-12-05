import React, { useEffect, useRef, useState } from 'react';
import { Languages, Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { LiquidGlass } from '@sohumsuthar/liquid-glass';
import type { ChapterData } from '../../types/chemistry';
import { useI18n } from '../../context/I18nContext';
import { useExamStorage } from '../../context/StorageContext';
import { ExamQuestionCard } from './ExamQuestionCard';

interface ExamPaperViewProps {
  chapter: ChapterData;
}

export const ExamPaperView: React.FC<ExamPaperViewProps> = React.memo(({ chapter }) => {
  const { t } = useI18n();
  const { examCheckedPoints, storageAllowed } = useExamStorage();
  const { pastPaper } = chapter;

  const [showAllZh, setShowAllZh] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(pastPaper.durationMinutes * 60);
  const [running, setRunning] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);
  const mastheadRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = mastheadRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        // Show floating status bar only once the full exam masthead scrolls above the viewport
        setStickyVisible(!entry.isIntersecting && entry.boundingClientRect.bottom < 80);
      },
      { threshold: 0, rootMargin: '-64px 0px 0px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [chapter.id]);

  useEffect(() => {
    setSecondsLeft(pastPaper.durationMinutes * 60);
    setRunning(false);
  }, [chapter.id, pastPaper.durationMinutes]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const totalEarned = pastPaper.questions.reduce((qSum, q) => {
    const qEarned = q.parts.reduce((pSum, part) => {
      const earned = part.markScheme.reduce((ptSum, pt) => {
        const key = `${chapter.id}:${q.id}:${part.id}:${pt.code}`;
        return ptSum + (examCheckedPoints[key] ? 1 : 0);
      }, 0);
      return pSum + Math.min(earned, part.marks);
    }, 0);
    return qSum + qEarned;
  }, 0);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const timerStateClass = secondsLeft === 0 ? ' is-danger' : secondsLeft <= 300 ? ' is-warn' : '';

  return (
    <section id="past-paper" className="exam-section">
      <div ref={mastheadRef} className="exam-masthead">
        <div className="exam-masthead-top">
          <div style={{ minWidth: 0 }}>
            <div className="exam-board-kicker">{t('exam.board')}</div>
            <h2 className="exam-board-title">{pastPaper.paperTitle}</h2>
            <div className="exam-board-sub">
              {t('exam.mastheadSub', { count: pastPaper.questions.length, marks: pastPaper.totalMarks })}
            </div>
          </div>

          <div className="exam-score-pill">
            <span>{t('exam.scoreLabel')}</span>
            <strong>
              {totalEarned} / {pastPaper.totalMarks}
            </strong>
          </div>
        </div>

        <div className="exam-toolbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span
              className={`exam-score-pill${timerStateClass}`}
              title={t('exam.timerAria')}
              aria-label={`${t('exam.timerAria')}: ${formattedTime}`}
            >
              <Timer size={14} aria-hidden="true" />
              <span>{secondsLeft === 0 ? `${formattedTime} · ${t('exam.timeUp')}` : formattedTime}</span>
            </span>
            {secondsLeft === 0 && (
              <span className="sr-only" role="alert">
                {t('exam.timeUp')}
              </span>
            )}
            <button type="button" className="btn" onClick={() => setRunning((r) => !r)} disabled={secondsLeft === 0}>
              {running ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
              <span>{running ? t('exam.timerPause') : t('exam.timerStart')}</span>
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(pastPaper.durationMinutes * 60);
              }}
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>{t('exam.timerReset')}</span>
            </button>
          </div>

          <button
            type="button"
            className={`btn${showAllZh ? ' btn-primary' : ''}`}
            aria-pressed={showAllZh}
            onClick={() => setShowAllZh((v) => !v)}
          >
            <Languages size={14} aria-hidden="true" />
            <span>{showAllZh ? t('exam.hideAllZh') : t('exam.showAllZh')}</span>
          </button>
        </div>

        <div className={`exam-save-notice${storageAllowed ? '' : ' is-warn'}`} role="status">
          {storageAllowed ? t('exam.savedLocally') : t('exam.notSavedWarn')}
        </div>
      </div>

      {stickyVisible && (
        <div className="exam-sticky-wrap" aria-label={t('exam.timerAria')}>
          <LiquidGlass
            variant="clear"
            className="exam-sticky-bar"
            contentClassName="exam-sticky-inner"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className={`exam-score-pill${timerStateClass}`}>
                <Timer size={13} aria-hidden="true" />
                <span>{formattedTime}</span>
              </span>
              <button
                type="button"
                className="exam-mini-btn"
                onClick={() => setRunning((r) => !r)}
                disabled={secondsLeft === 0}
                aria-label={running ? t('exam.timerPause') : t('exam.timerStart')}
              >
                {running ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
                <span>{running ? t('exam.timerPause') : t('exam.timerStart')}</span>
              </button>
              <span className="exam-score-pill">
                <span>{t('exam.scoreLabel')}</span>
                <strong>
                  {totalEarned}/{pastPaper.totalMarks}
                </strong>
              </span>
            </div>
            <button
              type="button"
              className={`exam-mini-btn${showAllZh ? ' is-active' : ''}`}
              aria-pressed={showAllZh}
              onClick={() => setShowAllZh((v) => !v)}
            >
              <Languages size={13} aria-hidden="true" />
              <span>{showAllZh ? t('exam.hideAllZh') : t('exam.showAllZh')}</span>
            </button>
          </LiquidGlass>
        </div>
      )}

      {pastPaper.questions.map((q) => (
        <ExamQuestionCard
          key={q.id}
          chapterId={chapter.id}
          question={q}
          globalShowZh={showAllZh}
        />
      ))}
    </section>
  );
});
