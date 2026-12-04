import React from 'react';
import { useGlossaryActions } from '../../context/GlossaryContext';
import { MathFormula } from './MathFormula';
import { Term } from './Term';

interface RichTextProps {
  text: string;
  interactiveTerms?: boolean;
}

type RichToken =
  | { kind: 'text'; value: string }
  | { kind: 'term'; id: string; label?: string }
  | { kind: 'math-display'; tex: string }
  | { kind: 'math-inline'; tex: string }
  | { kind: 'bold'; children: RichToken[] }
  | { kind: 'code'; value: string };

const StaticTermLabel: React.FC<{ id: string; label?: string }> = React.memo(({ id, label }) => {
  const { getTerm } = useGlossaryActions();
  const term = getTerm(id);
  return <span className="chem-term-static">{label ?? term?.en ?? id}</span>;
});

function findClosingBold(input: string, from: number): number {
  let i = from;
  while (i < input.length) {
    if (input.startsWith('$$', i)) {
      const end = input.indexOf('$$', i + 2);
      i = end === -1 ? i + 2 : end + 2;
      continue;
    }
    if (input[i] === '$') {
      const end = input.indexOf('$', i + 1);
      if (end !== -1 && !input.slice(i + 1, end).includes('\n')) {
        i = end + 1;
        continue;
      }
    }
    if (input[i] === '`') {
      const end = input.indexOf('`', i + 1);
      if (end !== -1) {
        i = end + 1;
        continue;
      }
    }
    if (input.startsWith('**', i)) {
      return i;
    }
    i += 1;
  }
  return -1;
}

const tokenCache = new Map<string, RichToken[]>();

function tokenizeRichText(text: string, depth = 0): RichToken[] {
  if (depth === 0) {
    const cached = tokenCache.get(text);
    if (cached) return cached;
  }

  const tokens: RichToken[] = [];
  let i = 0;
  let plainStart = 0;

  const flushPlain = (end: number) => {
    if (end > plainStart) {
      tokens.push({ kind: 'text', value: text.slice(plainStart, end) });
    }
  };

  while (i < text.length) {
    if (text.startsWith('{{term:', i)) {
      const closeIdx = text.indexOf('}}', i + 7);
      if (closeIdx !== -1) {
        const inner = text.slice(i + 7, closeIdx);
        const pipeIdx = inner.indexOf('|');
        const id = (pipeIdx === -1 ? inner : inner.slice(0, pipeIdx)).trim();
        const label = pipeIdx === -1 ? undefined : inner.slice(pipeIdx + 1);
        if (/^[a-z0-9-]+$/.test(id)) {
          flushPlain(i);
          tokens.push({ kind: 'term', id, label });
          i = closeIdx + 2;
          plainStart = i;
          continue;
        }
      }
    }

    if (text.startsWith('$$', i)) {
      const closeIdx = text.indexOf('$$', i + 2);
      if (closeIdx !== -1) {
        flushPlain(i);
        tokens.push({ kind: 'math-display', tex: text.slice(i + 2, closeIdx).trim() });
        i = closeIdx + 2;
        plainStart = i;
        continue;
      }
    }

    if (text[i] === '$' && text[i + 1] !== '$') {
      const closeIdx = text.indexOf('$', i + 1);
      if (closeIdx !== -1 && closeIdx > i + 1) {
        const tex = text.slice(i + 1, closeIdx);
        if (!tex.includes('\n')) {
          flushPlain(i);
          tokens.push({ kind: 'math-inline', tex: tex.trim() });
          i = closeIdx + 1;
          plainStart = i;
          continue;
        }
      }
    }

    if (depth < 4 && text.startsWith('**', i)) {
      const closeIdx = findClosingBold(text, i + 2);
      if (closeIdx !== -1 && closeIdx > i + 2) {
        flushPlain(i);
        tokens.push({
          kind: 'bold',
          children: tokenizeRichText(text.slice(i + 2, closeIdx), depth + 1),
        });
        i = closeIdx + 2;
        plainStart = i;
        continue;
      }
    }

    if (text[i] === '`') {
      const closeIdx = text.indexOf('`', i + 1);
      if (closeIdx !== -1 && closeIdx > i + 1) {
        flushPlain(i);
        tokens.push({ kind: 'code', value: text.slice(i + 1, closeIdx) });
        i = closeIdx + 1;
        plainStart = i;
        continue;
      }
    }

    i += 1;
  }

  flushPlain(text.length);
  if (depth === 0) tokenCache.set(text, tokens);
  return tokens;
}

function renderTokens(tokens: RichToken[], interactiveTerms: boolean, prefix = ''): React.ReactNode[] {
  return tokens.map((tok, idx) => {
    const k = `${prefix}${idx}`;
    switch (tok.kind) {
      case 'text':
        return tok.value;
      case 'term':
        return interactiveTerms ? (
          <Term key={k} id={tok.id} label={tok.label} />
        ) : (
          <StaticTermLabel key={k} id={tok.id} label={tok.label} />
        );
      case 'math-display':
        return <MathFormula key={k} tex={tok.tex} display />;
      case 'math-inline':
        return <MathFormula key={k} tex={tok.tex} />;
      case 'bold':
        return <strong key={k}>{renderTokens(tok.children, interactiveTerms, `${k}-`)}</strong>;
      case 'code':
        return (
          <code key={k} className="inline-code">
            {tok.value}
          </code>
        );
    }
  });
}

export const RichText: React.FC<RichTextProps> = React.memo(({ text, interactiveTerms = true }) => {
  if (!text) return null;
  return <>{renderTokens(tokenizeRichText(text), interactiveTerms)}</>;
});
