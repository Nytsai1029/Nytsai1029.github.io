import { CORE_GLOSSARY } from './glossaryCore';
import { CH13_DATA } from './ch13Energetics';
import { CH14_DATA } from './ch14Equilibrium';
import { CH15_DATA } from './ch15Organic';
import type { GlossaryTerm } from '../types/chemistry';

const merged = new Map<string, GlossaryTerm>();
for (const list of [CORE_GLOSSARY, CH13_DATA.glossary, CH14_DATA.glossary, CH15_DATA.glossary]) {
  for (const term of list) {
    merged.set(term.id, term);
  }
}

export const ALL_GLOSSARY_TERMS: GlossaryTerm[] = Array.from(merged.values()).sort((a, b) =>
  a.en.localeCompare(b.en)
);
