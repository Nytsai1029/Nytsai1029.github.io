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

function readableTex(tex: string): string {
  return tex
    .replace(/\\std\b/g, ' standard ')
    .replace(/\\dH\b/g, 'Delta H')
    .replace(/\\dG\b/g, 'Delta G')
    .replace(/\\dS\b/g, 'Delta S')
    .replace(/\\Ksp\b/g, 'Ksp')
    .replace(/\\Kpc\b/g, 'Kpc')
    .replace(/\\Ka\b/g, 'Ka')
    .replace(/\\Kw\b/g, 'Kw')
    .replace(/\\pKa\b/g, 'pKa')
    .replace(/\\pH\b/g, 'pH')
    .replace(/\\moldm\b/g, 'mol dm^-3')
    .replace(/\\kJmol\b/g, 'kJ mol^-1')
    .replace(/\\JKmol\b/g, 'J K^-1 mol^-1')
    .replace(/\\(?:text|mathrm|mathbf)\{([^}]*)\}/g, '$1')
    .replace(/\\rightleftharpoons/g, '⇌')
    .replace(/\\rightarrow|\\to\b/g, '→')
    .replace(/\\times/g, '×')
    .replace(/\\Delta/g, 'Delta')
    .replace(/\\ominus/g, 'standard')
    .replace(/\\,/g, ' ')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export const MathFormula: React.FC<MathFormulaProps> = React.memo(
  ({ tex, display = false, className }) => {
    const html = renderCachedKatex(tex, display);
    const label = readableTex(tex);

    if (display) {
      return (
        <div
          className={className ? `math-display ${className}` : 'math-display'}
          role="math"
          aria-label={label}
        >
          <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      );
    }

    return (
      <span
        className={className ? `math-inline ${className}` : 'math-inline'}
        role="math"
        aria-label={label}
      >
        <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />
      </span>
    );
  }
);
