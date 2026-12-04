import { CORE_GLOSSARY } from './glossaryCore';
import { CH13_GLOSSARY, CH14_GLOSSARY, CH15_GLOSSARY } from './glossaryChapters';
import type { GlossaryTerm } from '../types/chemistry';

const merged = new Map<string, GlossaryTerm>();
for (const list of [CORE_GLOSSARY, CH13_GLOSSARY, CH14_GLOSSARY, CH15_GLOSSARY]) {
  for (const term of list) {
    merged.set(term.id, term);
  }
}

export const ALL_GLOSSARY_TERMS: GlossaryTerm[] = Array.from(merged.values()).sort((a, b) =>
  a.en.localeCompare(b.en)
);
