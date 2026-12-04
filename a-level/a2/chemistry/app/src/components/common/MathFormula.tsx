import React, { useMemo } from 'react';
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

export const MathFormula: React.FC<MathFormulaProps> = ({ tex, display = false, className }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        macros: CHEM_MACROS,
      });
    } catch {
      return tex;
    }
  }, [tex, display]);

  if (display) {
    return (
      <div
        className={`math-display ${className ?? ''}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`math-inline ${className ?? ''}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
