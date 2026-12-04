import React from 'react';
import katex from 'katex';

interface MathFormulaProps {
  tex: string;
  display?: boolean;
  className?: string;
}

const CHEM_MACROS: Record<string, string> = {
  '\\std': '^{\\ominus}',
  '\\dH': '\\Delta H',
  '\\dG': '\\Delta G',
  '\\dS': '\\Delta S',
  '\\Ksp': 'K_{\\text{sp}}',
  '\\Kpc': 'K_{\\text{pc}}',
  '\\Ka': 'K_{\\text{a}}',
  '\\Kw': 'K_{\\text{w}}',
  '\\pKa': '\\text{p}K_{\\text{a}}',
  '\\pH': '\\text{pH}',
  '\\moldm': '\\text{mol\\,dm}^{-3}',
  '\\kJmol': '\\text{kJ\\,mol}^{-1}',
  '\\JKmol': '\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}',
};

// Session-wide HTML cache: identical formulas render at most once across all routes.
// output: 'html' omits duplicate hidden MathML subtrees (~50% fewer DOM nodes per chapter)
// while preserving accessible text via aria-label.
const katexHtmlCache = new Map<string, string>();

function renderCachedKatex(tex: string, display: boolean): string {
  const key = (display ? 'D:' : 'I:') + tex;
  const hit = katexHtmlCache.get(key);
  if (hit !== undefined) return hit;

  let html: string;
  try {
    html = katex.renderToString(tex, {
      displayMode: display,
      output: 'html',
      throwOnError: false,
      strict: false,
      macros: CHEM_MACROS,
    });
  } catch {
    html = tex;
  }

  katexHtmlCache.set(key, html);
  return html;
}

export const MathFormula: React.FC<MathFormulaProps> = React.memo(
  ({ tex, display = false, className }) => {
    const html = renderCachedKatex(tex, display);

    if (display) {
      return (
        <div
          className={className ? `math-display ${className}` : 'math-display'}
          role="math"
          aria-label={tex}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }

    return (
      <span
        className={className ? `math-inline ${className}` : 'math-inline'}
        aria-label={tex}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
);
