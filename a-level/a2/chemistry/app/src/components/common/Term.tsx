import React from 'react';
import { useGlossary } from '../../context/GlossaryContext';

interface TermProps {
  id: string;
  label?: string;
}

export const Term: React.FC<TermProps> = ({ id, label }) => {
  const { getTerm, openTerm, activePopover } = useGlossary();
  const term = getTerm(id);
  const display = label || term?.en || id;
  const isOpen = activePopover?.term.id === id;

  if (!term) {
    return <span className="chem-term">{display}</span>;
  }

  return (
    <button
      type="button"
      className={`chem-term${isOpen ? ' is-open' : ''}`}
      aria-expanded={isOpen}
      aria-haspopup="dialog"
      title={`${term.en} — ${term.zh}`}
      onClick={(e) => {
        e.stopPropagation();
        openTerm(id, e.currentTarget);
      }}
    >
      {display}
    </button>
  );
};
