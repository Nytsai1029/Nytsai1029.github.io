import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import type { GlossaryTerm } from '../types/chemistry';

export interface ActivePopover {
  term: GlossaryTerm;
  anchorEl: HTMLElement;
  rect: DOMRect;
}

interface GlossaryActionsValue {
  allTerms: GlossaryTerm[];
  getTerm: (id: string) => GlossaryTerm | undefined;
  openTerm: (id: string, anchorEl: HTMLElement) => void;
  closeTerm: (restoreFocus?: boolean) => void;
  ensureGlossaryLoaded: () => void;
}

const GlossaryActionsContext = createContext<GlossaryActionsValue | null>(null);
const GlossaryPopoverContext = createContext<ActivePopover | null>(null);

let cachedTerms: GlossaryTerm[] | null = null;
let loadPromise: Promise<GlossaryTerm[]> | null = null;

function fetchGlossaryTerms(): Promise<GlossaryTerm[]> {
  if (cachedTerms) return Promise.resolve(cachedTerms);
  if (!loadPromise) {
    loadPromise = import('../data/glossaryRegistry').then((m) => {
      cachedTerms = m.ALL_GLOSSARY_TERMS;
      return cachedTerms;
    });
  }
  return loadPromise;
}

function setAnchorOpenState(el: HTMLElement | null, open: boolean): void {
  if (!el || !el.isConnected) return;
  el.classList.toggle('is-open', open);
  el.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (open) {
    el.setAttribute('aria-controls', 'chem-term-popover');
  } else {
    el.removeAttribute('aria-controls');
  }
}

export const GlossaryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [allTerms, setAllTerms] = useState<GlossaryTerm[]>(() => cachedTerms ?? []);
  const [activePopover, setActivePopover] = useState<ActivePopover | null>(null);
  const activeAnchorRef = useRef<HTMLElement | null>(null);
  const lastAnchorRef = useRef<HTMLElement | null>(null);

  const ensureGlossaryLoaded = useCallback(() => {
    if (cachedTerms) {
      setAllTerms((prev) => (prev.length === cachedTerms!.length ? prev : cachedTerms!));
      return;
    }
    void fetchGlossaryTerms().then((terms) => {
      setAllTerms(terms);
    });
  }, []);

  const termMap = useMemo(() => {
    const map = new Map<string, GlossaryTerm>();
    for (const term of allTerms) {
      map.set(term.id, term);
    }
    return map;
  }, [allTerms]);

  const termMapRef = useRef(termMap);
  termMapRef.current = termMap;

  const getTerm = useCallback((id: string) => termMap.get(id), [termMap]);

  // Toggle .is-open directly on the single anchor element so clicking a term causes
  // ZERO re-renders across the other ~150 <Term> instances on the page.
  const openTerm = useCallback((id: string, anchorEl: HTMLElement) => {
    const activate = (term: GlossaryTerm | undefined) => {
      if (!term) return;
      const rect = anchorEl.getBoundingClientRect();
      lastAnchorRef.current = anchorEl;
      setActivePopover((prev) => {
        if (prev && prev.term.id === id && prev.anchorEl === anchorEl) {
          setAnchorOpenState(activeAnchorRef.current, false);
          activeAnchorRef.current = null;
          return null;
        }
        setAnchorOpenState(activeAnchorRef.current, false);
        setAnchorOpenState(anchorEl, true);
        activeAnchorRef.current = anchorEl;
        return { term, anchorEl, rect };
      });
    };

    const existing = termMapRef.current.get(id);
    if (existing) {
      activate(existing);
    } else {
      void fetchGlossaryTerms().then((terms) => {
        setAllTerms(terms);
        activate(terms.find((item) => item.id === id));
      });
    }
  }, []);

  const closeTerm = useCallback((restoreFocus = false) => {
    setAnchorOpenState(activeAnchorRef.current, false);
    activeAnchorRef.current = null;
    setActivePopover(null);
    if (restoreFocus && lastAnchorRef.current && lastAnchorRef.current.isConnected) {
      lastAnchorRef.current.focus({ preventScroll: true });
    }
  }, []);

  const actionsValue = useMemo<GlossaryActionsValue>(
    () => ({ allTerms, getTerm, openTerm, closeTerm, ensureGlossaryLoaded }),
    [allTerms, getTerm, openTerm, closeTerm, ensureGlossaryLoaded]
  );

  return (
    <GlossaryActionsContext.Provider value={actionsValue}>
      <GlossaryPopoverContext.Provider value={activePopover}>
        {children}
      </GlossaryPopoverContext.Provider>
    </GlossaryActionsContext.Provider>
  );
};

export function useGlossaryActions(): GlossaryActionsValue {
  const ctx = useContext(GlossaryActionsContext);
  if (!ctx) throw new Error('useGlossaryActions must be used inside GlossaryProvider');
  return ctx;
}

export function useActivePopover(): ActivePopover | null {
  return useContext(GlossaryPopoverContext);
}

export function useGlossary(): GlossaryActionsValue & { activePopover: ActivePopover | null } {
  const actions = useGlossaryActions();
  const activePopover = useActivePopover();
  return { ...actions, activePopover };
}
