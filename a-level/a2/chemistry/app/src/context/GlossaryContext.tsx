import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { ALL_GLOSSARY_TERMS } from '../data/glossaryRegistry';
import type { GlossaryTerm } from '../types/chemistry';

interface ActivePopover {
  term: GlossaryTerm;
  anchorEl: HTMLElement;
  rect: DOMRect;
}

interface GlossaryContextValue {
  allTerms: GlossaryTerm[];
  getTerm: (id: string) => GlossaryTerm | undefined;
  activePopover: ActivePopover | null;
  openTerm: (id: string, anchorEl: HTMLElement) => void;
  closeTerm: (restoreFocus?: boolean) => void;
}

const GlossaryContext = createContext<GlossaryContextValue | null>(null);

export const GlossaryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePopover, setActivePopover] = useState<ActivePopover | null>(null);
  const lastAnchorRef = useRef<HTMLElement | null>(null);

  const termMap = useMemo(() => {
    const map = new Map<string, GlossaryTerm>();
    for (const term of ALL_GLOSSARY_TERMS) {
      map.set(term.id, term);
    }
    return map;
  }, []);

  const getTerm = useCallback((id: string) => termMap.get(id), [termMap]);

  const openTerm = useCallback(
    (id: string, anchorEl: HTMLElement) => {
      const term = termMap.get(id);
      if (!term) return;
      const rect = anchorEl.getBoundingClientRect();
      lastAnchorRef.current = anchorEl;
      setActivePopover((prev) => (prev && prev.term.id === id ? null : { term, anchorEl, rect }));
    },
    [termMap]
  );

  const closeTerm = useCallback((restoreFocus = false) => {
    setActivePopover(null);
    if (restoreFocus && lastAnchorRef.current && lastAnchorRef.current.isConnected) {
      lastAnchorRef.current.focus({ preventScroll: true });
    }
  }, []);

  return (
    <GlossaryContext.Provider value={{ allTerms: ALL_GLOSSARY_TERMS, getTerm, activePopover, openTerm, closeTerm }}>
      {children}
    </GlossaryContext.Provider>
  );
};

export function useGlossary(): GlossaryContextValue {
  const ctx = useContext(GlossaryContext);
  if (!ctx) throw new Error('useGlossary must be used inside GlossaryProvider');
  return ctx;
}
