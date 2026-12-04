import React from 'react';
import { useGlossaryActions } from '../../context/GlossaryContext';

interface TermProps {
  id: string;
  label?: string;
}

export const Term: React.FC<TermProps> = React.memo(({ id, label }) => {
  const { getTerm, openTerm } = useGlossaryActions();
  const term = getTerm(id);
  const display = label || term?.en || id;

  return (
    <button
      type="button"
      className="chem-term"
      aria-expanded={false}
      aria-haspopup="dialog"
      title={term ? `${term.en} — ${term.zh}` : display}
      onClick={(e) => {
        e.stopPropagation();
        openTerm(id, e.currentTarget);
      }}
    >
      {display}
    </button>
  );
});
