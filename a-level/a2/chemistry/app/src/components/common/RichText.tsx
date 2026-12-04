import React from 'react';
import { useGlossary } from '../../context/GlossaryContext';
import { MathFormula } from './MathFormula';
import { Term } from './Term';

interface RichTextProps {
  text: string;
  interactiveTerms?: boolean;
}

const StaticTermLabel: React.FC<{ id: string; label?: string }> = ({ id, label }) => {
  const { getTerm } = useGlossary();
  const term = getTerm(id);
  return <span className="chem-term-static">{label ?? term?.en ?? id}</span>;
};

/**
 * Find the closing `**` delimiter while skipping over inline math `$...$`,
 * display math `$$...$$`, and inline code `` `...` `` so asterisks inside
 * formulas never prematurely terminate bold spans.
 */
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

function parseRichNodes(
  text: string,
  interactiveTerms: boolean,
  depth = 0
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let plainStart = 0;
  let key = 0;

  const flushPlain = (end: number) => {
    if (end > plainStart) {
      nodes.push(text.slice(plainStart, end));
    }
  };

  while (i < text.length) {
    // 1. Glossary term: {{term:id}} or {{term:id|Custom Label}}
    if (text.startsWith('{{term:', i)) {
      const closeIdx = text.indexOf('}}', i + 7);
      if (closeIdx !== -1) {
        const inner = text.slice(i + 7, closeIdx);
        const pipeIdx = inner.indexOf('|');
        const id = (pipeIdx === -1 ? inner : inner.slice(0, pipeIdx)).trim();
        const label = pipeIdx === -1 ? undefined : inner.slice(pipeIdx + 1);
        if (/^[a-z0-9-]+$/.test(id)) {
          flushPlain(i);
          nodes.push(
            interactiveTerms ? (
              <Term key={`t-${depth}-${key++}`} id={id} label={label} />
            ) : (
              <StaticTermLabel key={`ts-${depth}-${key++}`} id={id} label={label} />
            )
          );
          i = closeIdx + 2;
          plainStart = i;
          continue;
        }
      }
    }

    // 2. Display math: $$...$$
    if (text.startsWith('$$', i)) {
      const closeIdx = text.indexOf('$$', i + 2);
      if (closeIdx !== -1) {
        flushPlain(i);
        nodes.push(
          <MathFormula
            key={`md-${depth}-${key++}`}
            tex={text.slice(i + 2, closeIdx).trim()}
            display
          />
        );
        i = closeIdx + 2;
        plainStart = i;
        continue;
      }
    }

    // 3. Inline math: $...$ (single line, non-empty)
    if (text[i] === '$' && text[i + 1] !== '$') {
      const closeIdx = text.indexOf('$', i + 1);
      if (closeIdx !== -1 && closeIdx > i + 1) {
        const tex = text.slice(i + 1, closeIdx);
        if (!tex.includes('\n')) {
          flushPlain(i);
          nodes.push(<MathFormula key={`mi-${depth}-${key++}`} tex={tex.trim()} />);
          i = closeIdx + 1;
          plainStart = i;
          continue;
        }
      }
    }

    // 4. Bold emphasis: **...** (recursively parses nested math, terms, and code)
    if (depth < 4 && text.startsWith('**', i)) {
      const closeIdx = findClosingBold(text, i + 2);
      if (closeIdx !== -1 && closeIdx > i + 2) {
        flushPlain(i);
        const inner = text.slice(i + 2, closeIdx);
        nodes.push(
          <strong key={`b-${depth}-${key++}`}>
            {parseRichNodes(inner, interactiveTerms, depth + 1)}
          </strong>
        );
        i = closeIdx + 2;
        plainStart = i;
        continue;
      }
    }

    // 5. Inline code / reaction condition: `...`
    if (text[i] === '`') {
      const closeIdx = text.indexOf('`', i + 1);
      if (closeIdx !== -1 && closeIdx > i + 1) {
        flushPlain(i);
        nodes.push(
          <code key={`c-${depth}-${key++}`} className="inline-code">
            {text.slice(i + 1, closeIdx)}
          </code>
        );
        i = closeIdx + 1;
        plainStart = i;
        continue;
      }
    }

    i += 1;
  }

  flushPlain(text.length);
  return nodes;
}

export const RichText: React.FC<RichTextProps> = ({ text, interactiveTerms = true }) => {
  if (!text) return null;
  return <>{parseRichNodes(text, interactiveTerms)}</>;
};
