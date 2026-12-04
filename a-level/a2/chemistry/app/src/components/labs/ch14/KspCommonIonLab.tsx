import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Droplets, RotateCcw } from 'lucide-react';
import { useI18n } from '../../../context/I18nContext';
import { MathFormula } from '../../common/MathFormula';

gsap.registerPlugin(useGSAP);

type SaltId = 'agcl' | 'caoh2' | 'mgoh2' | 'feoh3' | 'ca3po42';

interface SaltPreset {
  id: SaltId;
  formula: string;
  nameZh: string;
  nameEn: string;
  ratioLabel: string;
  a: number;
  b: number;
  cationLabel: string;
  anionLabel: string;
  ksp: number;
  eqTex: string;
  kspExprTex: string;
  unitsTex: string;
  commonSource: string;
  commonIonSide: 'cation' | 'anion';
  commonMultiplier: number; // e.g. Ba(OH)2 gives 2 OH⁻
  commonIonLabel: string;
  catExpMin: number;
  catExpMax: number;
  anExpMin: number;
  anExpMax: number;
  pptFill: string;
  pptStroke: string;
  pptDescZh: string;
  pptDescEn: string;
}

const SALTS: SaltPreset[] = [
  {
    id: 'agcl',
    formula: 'AgCl',
    nameZh: '氯化银',
    nameEn: 'Silver chloride',
    ratioLabel: '1 : 1',
    a: 1,
    b: 1,
    cationLabel: '[Ag⁺]',
    anionLabel: '[Cl⁻]',
    ksp: 1.8e-10,
    eqTex: '\\text{AgCl}(s) \\rightleftharpoons \\text{Ag}^+(aq) + \\text{Cl}^-(aq)',
    kspExprTex: '\\Ksp = [\\text{Ag}^+][\\text{Cl}^-]',
    unitsTex: '\\text{mol}^2\\,\\text{dm}^{-6}',
    commonSource: 'NaCl(aq)',
    commonIonSide: 'anion',
    commonMultiplier: 1,
    commonIonLabel: 'Cl⁻',
    catExpMin: -7,
    catExpMax: -2,
    anExpMin: -7,
    anExpMax: -2,
    pptFill: '#e6edf6',
    pptStroke: '#8ba0b8',
    pptDescZh: '白色 AgCl 沉淀',
    pptDescEn: 'white AgCl precipitate',
  },
  {
    id: 'caoh2',
    formula: 'Ca(OH)₂',
    nameZh: '氢氧化钙',
    nameEn: 'Calcium hydroxide',
    ratioLabel: '1 : 2',
    a: 1,
    b: 2,
    cationLabel: '[Ca²⁺]',
    anionLabel: '[OH⁻]',
    ksp: 5.62e-6,
    eqTex: '\\text{Ca(OH)}_2(s) \\rightleftharpoons \\text{Ca}^{2+}(aq) + 2\\,\\text{OH}^-(aq)',
    kspExprTex: '\\Ksp = [\\text{Ca}^{2+}][\\text{OH}^-]^2',
    unitsTex: '\\text{mol}^3\\,\\text{dm}^{-9}',
    commonSource: 'CaCl₂(aq)',
    commonIonSide: 'cation',
    commonMultiplier: 1,
    commonIonLabel: 'Ca²⁺',
    catExpMin: -4,
    catExpMax: -0.5,
    anExpMin: -3.5,
    anExpMax: -0.5,
    pptFill: '#eaf0f7',
    pptStroke: '#8ba0b8',
    pptDescZh: '白色 Ca(OH)₂ 沉淀',
    pptDescEn: 'white Ca(OH)₂ precipitate',
  },
  {
    id: 'mgoh2',
    formula: 'Mg(OH)₂',
    nameZh: '氢氧化镁',
    nameEn: 'Magnesium hydroxide',
    ratioLabel: '1 : 2',
    a: 1,
    b: 2,
    cationLabel: '[Mg²⁺]',
    anionLabel: '[OH⁻]',
    ksp: 1.8e-11,
    eqTex: '\\text{Mg(OH)}_2(s) \\rightleftharpoons \\text{Mg}^{2+}(aq) + 2\\,\\text{OH}^-(aq)',
    kspExprTex: '\\Ksp = [\\text{Mg}^{2+}][\\text{OH}^-]^2',
    unitsTex: '\\text{mol}^3\\,\\text{dm}^{-9}',
    commonSource: 'NaOH(aq)',
    commonIonSide: 'anion',
    commonMultiplier: 1,
    commonIonLabel: 'OH⁻',
    catExpMin: -6,
    catExpMax: -1,
    anExpMin: -5.5,
    anExpMax: -1,
    pptFill: '#eaf0f7',
    pptStroke: '#8ba0b8',
    pptDescZh: '白色 Mg(OH)₂ 沉淀',
    pptDescEn: 'white Mg(OH)₂ precipitate',
  },
  {
    id: 'feoh3',
    formula: 'Fe(OH)₃',
    nameZh: '氢氧化铁(III)',
    nameEn: 'Iron(III) hydroxide',
    ratioLabel: '1 : 3',
    a: 1,
    b: 3,
    cationLabel: '[Fe³⁺]',
    anionLabel: '[OH⁻]',
    ksp: 2.0e-39,
    eqTex: '\\text{Fe(OH)}_3(s) \\rightleftharpoons \\text{Fe}^{3+}(aq) + 3\\,\\text{OH}^-(aq)',
    kspExprTex: '\\Ksp = [\\text{Fe}^{3+}][\\text{OH}^-]^3',
    unitsTex: '\\text{mol}^4\\,\\text{dm}^{-12}',
    commonSource: 'Ba(OH)₂(aq)',
    commonIonSide: 'anion',
    commonMultiplier: 2,
    commonIonLabel: 'OH⁻',
    catExpMin: -13,
    catExpMax: -6,
    anExpMin: -12,
    anExpMax: -6,
    pptFill: '#b55632',
    pptStroke: '#7f351a',
    pptDescZh: '红褐色 Fe(OH)₃ 沉淀',
    pptDescEn: 'rust-brown Fe(OH)₃ precipitate',
  },
  {
    id: 'ca3po42',
    formula: 'Ca₃(PO₄)₂',
    nameZh: '磷酸钙',
    nameEn: 'Calcium phosphate',
    ratioLabel: '3 : 2',
    a: 3,
    b: 2,
    cationLabel: '[Ca²⁺]',
    anionLabel: '[PO₄³⁻]',
    ksp: 2.07e-33,
    eqTex: '\\text{Ca}_3(\\text{PO}_4)_2(s) \\rightleftharpoons 3\\,\\text{Ca}^{2+}(aq) + 2\\,\\text{PO}_4^{3-}(aq)',
    kspExprTex: '\\Ksp = [\\text{Ca}^{2+}]^3[\\text{PO}_4^{3-}]^2',
    unitsTex: '\\text{mol}^5\\,\\text{dm}^{-15}',
    commonSource: 'Na₃PO₄(aq)',
    commonIonSide: 'anion',
    commonMultiplier: 1,
    commonIonLabel: 'PO₄³⁻',
    catExpMin: -9,
    catExpMax: -4,
    anExpMin: -9,
    anExpMax: -4,
    pptFill: '#e6edf6',
    pptStroke: '#8ba0b8',
    pptDescZh: '白色 Ca₃(PO₄)₂ 沉淀',
    pptDescEn: 'white Ca₃(PO₄)₂ precipitate',
  },
];

function pureWaterSolubility(salt: SaltPreset): number {
  const denom = Math.pow(salt.a, salt.a) * Math.pow(salt.b, salt.b);
  return Math.pow(salt.ksp / denom, 1 / (salt.a + salt.b));
}

/**
 * Exact log-space bisection solving (a*s + cCat)^a * (b*s + cAn)^b = Ksp
 * with zero floating-point underflow even down to 10^-45 mol dm^-3.
 */
function commonIonSolubility(salt: SaltPreset, commonSaltConc: number): number {
  if (commonSaltConc <= 0) return pureWaterSolubility(salt);
  const added = commonSaltConc * salt.commonMultiplier;
  const cCat = salt.commonIonSide === 'cation' ? added : 0;
  const cAn = salt.commonIonSide === 'anion' ? added : 0;
  const target = Math.log10(salt.ksp);

  let lo = -60;
  let hi = 1;
  for (let i = 0; i < 70; i++) {
    const mid = 0.5 * (lo + hi);
    const s = Math.pow(10, mid);
    const lhs = salt.a * Math.log10(salt.a * s + cCat) + salt.b * Math.log10(salt.b * s + cAn);
    if (lhs > target) {
      hi = mid;
    } else {
      lo = mid;
    }
  }
  return Math.pow(10, 0.5 * (lo + hi));
}

function fmtSci(val: number): string {
  if (!Number.isFinite(val) || val <= 0) return '0';
  if (val >= 0.01 && val < 100) return val.toFixed(3);
  const exp = Math.floor(Math.log10(val));
  const mant = val / Math.pow(10, exp);
  return `${mant.toFixed(2)} × 10^${exp}`;
}

function fmtSciSuper(val: number): React.ReactNode {
  if (!Number.isFinite(val) || val <= 0) return '0';
  if (val >= 0.005 && val < 100) return val.toFixed(4);
  const exp = Math.floor(Math.log10(val));
  const mant = val / Math.pow(10, exp);
  return (
    <>
      {mant.toFixed(2)} × 10<sup>{exp}</sup>
    </>
  );
}

// Deterministic crystal flake geometry inside beaker
const CRYSTAL_SEEDS = [
  { x: 96, y: 215, r: 4.0 },
  { x: 112, y: 218, r: 4.5 },
  { x: 128, y: 214, r: 5.0 },
  { x: 145, y: 216, r: 4.8 },
  { x: 162, y: 217, r: 4.4 },
  { x: 178, y: 215, r: 4.6 },
  { x: 194, y: 218, r: 4.0 },
  { x: 106, y: 207, r: 3.8 },
  { x: 122, y: 205, r: 4.2 },
  { x: 138, y: 204, r: 4.6 },
  { x: 154, y: 204, r: 4.4 },
  { x: 170, y: 206, r: 4.1 },
  { x: 185, y: 208, r: 3.7 },
  { x: 130, y: 197, r: 3.8 },
  { x: 148, y: 196, r: 4.2 },
  { x: 164, y: 198, r: 3.6 },
];

const ION_SEEDS = [
  { x: 102, y: 112, kind: 'cat' as const },
  { x: 148, y: 106, kind: 'an' as const },
  { x: 186, y: 118, kind: 'cat' as const },
  { x: 122, y: 144, kind: 'an' as const },
  { x: 166, y: 142, kind: 'cat' as const },
  { x: 196, y: 158, kind: 'an' as const },
  { x: 96, y: 166, kind: 'an' as const },
  { x: 144, y: 170, kind: 'cat' as const },
  { x: 176, y: 176, kind: 'an' as const },
];

export const KspCommonIonLab: React.FC = () => {
  const { lang } = useI18n();
  const zh = lang === 'zh';

  const [saltId, setSaltId] = useState<SaltId>('caoh2');
  const salt = useMemo(() => SALTS.find((s) => s.id === saltId) ?? SALTS[1], [saltId]);

  const s0 = useMemo(() => pureWaterSolubility(salt), [salt]);
  const [catExp, setCatExp] = useState<number>(() => Math.log10(salt.a * pureWaterSolubility(SALTS[1])));
  const [anExp, setAnExp] = useState<number>(() => Math.log10(salt.b * pureWaterSolubility(SALTS[1])));
  const [commonConc, setCommonConc] = useState<number>(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const needleRef = useRef<HTMLDivElement | null>(null);
  const moundRef = useRef<SVGPathElement | null>(null);

  const selectSalt = (next: SaltPreset) => {
    setSaltId(next.id);
    const nextS0 = pureWaterSolubility(next);
    setCatExp(Number(Math.log10(next.a * nextS0).toFixed(2)));
    setAnExp(Number(Math.log10(next.b * nextS0).toFixed(2)));
    setCommonConc(0);
  };

  const resetToSaturated = () => {
    setCatExp(Number(Math.log10(salt.a * s0).toFixed(2)));
    setAnExp(Number(Math.log10(salt.b * s0).toFixed(2)));
    setCommonConc(0);
  };

  const baseCat = Math.pow(10, catExp);
  const baseAn = Math.pow(10, anExp);
  const addedCommonIon = commonConc * salt.commonMultiplier;

  const effCat = baseCat + (salt.commonIonSide === 'cation' ? addedCommonIon : 0);
  const effAn = baseAn + (salt.commonIonSide === 'anion' ? addedCommonIon : 0);

  const logQ = salt.a * Math.log10(effCat) + salt.b * Math.log10(effAn);
  const logKsp = Math.log10(salt.ksp);
  const logRatio = logQ - logKsp; // log10(Q / Ksp)
  const qVal = Math.pow(10, logQ);
  const precipitates = logRatio > 0.02;

  const sCommon = useMemo(() => commonIonSolubility(salt, commonConc), [salt, commonConc]);
  const reductionFactor = s0 / Math.max(sCommon, 1e-60);

  // Normalized gauge position [0%, 100%] mapped from logRatio in [-6, +6]
  const gaugePct = Math.max(2, Math.min(98, ((logRatio + 6) / 12) * 100));
  const pptStrength = precipitates ? Math.min(1, Math.max(0.22, logRatio / 4.5)) : 0;

  // GSAP animations: interruptible gauge needle & precipitate settling without slider snap-back
  const kspInitRef = useRef(false);
  const kspReducedRef = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: reduce)', () => {
        kspReducedRef.current = true;
      });
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        kspReducedRef.current = false;
      });
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  useEffect(() => {
    const reduce = kspReducedRef.current;
    const isInit = !kspInitRef.current;
    const dur = reduce || isInit ? 0 : 0.28;

    if (needleRef.current) {
      gsap.to(needleRef.current, {
        xPercent: gaugePct,
        duration: dur,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }

    const crystals = containerRef.current?.querySelectorAll('.ksp-crystal');
    if (precipitates) {
      if (crystals && crystals.length > 0) {
        gsap.to(crystals, {
          autoAlpha: 1,
          y: 0,
          scale: 0.75 + 0.4 * pptStrength,
          duration: reduce || isInit ? 0 : 0.36,
          stagger: reduce || isInit ? 0 : { each: 0.018, from: 'random' },
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
      if (moundRef.current) {
        gsap.to(moundRef.current, {
          autoAlpha: 0.92,
          scaleY: 0.45 + 0.75 * pptStrength,
          svgOrigin: '145 224',
          duration: reduce || isInit ? 0 : 0.32,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    } else {
      if (crystals && crystals.length > 0) {
        gsap.to(crystals, {
          autoAlpha: 0,
          y: -26,
          scale: 0.5,
          duration: reduce || isInit ? 0 : 0.24,
          ease: 'power2.in',
          overwrite: 'auto',
        });
      }
      if (moundRef.current) {
        gsap.to(moundRef.current, {
          autoAlpha: 0,
          scaleY: 0.1,
          svgOrigin: '145 224',
          duration: reduce || isInit ? 0 : 0.22,
          ease: 'power2.in',
          overwrite: 'auto',
        });
      }
    }
    kspInitRef.current = true;
  }, [gaugePct, precipitates, pptStrength, saltId]);

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Salt Presets */}
      <div className="lab-preset-row" role="group" aria-label={zh ? '难溶盐预设' : 'Sparingly soluble salt presets'}>
        {SALTS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`lab-pill${saltId === s.id ? ' is-active' : ''}`}
            onClick={() => selectSalt(s)}
          >
            {s.formula} ({s.ratioLabel})
          </button>
        ))}
        <button
          type="button"
          className="lab-pill"
          style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 4 }}
          onClick={resetToSaturated}
        >
          <RotateCcw size={12} />
          <span>{zh ? '纯水饱和初态' : 'Saturated Water'}</span>
        </button>
      </div>

      {/* Symbolic Ksp Expression & Derived Units Banner */}
      <div
        className="lab-control-group"
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span className="lab-readout-label">
            {zh ? `${salt.nameZh}溶解平衡与 Ksp 表达式` : `${salt.nameEn} Equilibrium & Ksp Expression`}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
            <MathFormula tex={salt.eqTex} />
            <MathFormula tex={salt.kspExprTex} />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="metric-chip">
            <span>{zh ? '单位：' : 'Units: '}</span>
            <MathFormula tex={salt.unitsTex} />
          </span>
          <span className="metric-chip">
            Ksp = {fmtSciSuper(salt.ksp)}
          </span>
        </div>
      </div>

      <div className="lab-split">
        {/* Left: Animated Beaker + log10(Q/Ksp) Gauge */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="lab-stage" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <svg viewBox="0 0 290 250" style={{ maxWidth: 310 }} role="img" aria-label={zh ? `${salt.formula} 烧杯沉淀状态` : `Beaker showing ${salt.formula} precipitation state`}>
              {/* Beaker Liquid */}
              <path
                d="M72 86 L72 216 Q72 224 80 224 L210 224 Q218 224 218 216 L218 86 Z"
                fill={precipitates ? 'var(--accent-warn-soft)' : 'var(--accent-equilibrium-soft)'}
              />
              {/* Liquid Meniscus */}
              <path
                d="M72 86 Q145 92 218 86"
                fill="none"
                stroke={precipitates ? 'var(--accent-warn)' : 'var(--accent-equilibrium)'}
                strokeWidth={1.6}
              />

              {/* Common Ion Injection Droplet Indicator */}
              {commonConc > 0 && (
                <g>
                  <path
                    d="M145 24 C145 24 137 37 137 42 A8 8 0 0 0 153 42 C153 37 145 24 145 24 Z"
                    fill="var(--accent-energetics-cool)"
                    fillOpacity={0.85}
                  />
                  <text
                    x={158}
                    y={35}
                    fill="var(--accent-energetics-cool)"
                    fontFamily="var(--font-mono)"
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    + {commonConc.toFixed(3)} mol dm⁻³
                  </text>
                  <text
                    x={158}
                    y={47}
                    fill="var(--accent-energetics-cool)"
                    fontFamily="var(--font-mono)"
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    {salt.commonSource}
                  </text>
                </g>
              )}

              {/* Dissolved Floating Ions */}
              {ION_SEEDS.map((ion, idx) => (
                <g key={idx}>
                  <circle
                    cx={ion.x}
                    cy={ion.y}
                    r={6.5}
                    fill={ion.kind === 'cat' ? 'var(--accent-equilibrium)' : 'var(--accent-energetics-cool)'}
                    fillOpacity={0.22}
                    stroke={ion.kind === 'cat' ? 'var(--accent-equilibrium)' : 'var(--accent-energetics-cool)'}
                    strokeWidth={1.1}
                  />
                  <text
                    x={ion.x}
                    y={ion.y + 3}
                    textAnchor="middle"
                    fill="var(--ink)"
                    fontFamily="var(--font-mono)"
                    fontSize="8.5"
                    fontWeight="600"
                  >
                    {ion.kind === 'cat' ? '+' : '−'}
                  </text>
                </g>
              ))}

              {/* Settled Precipitate Mound */}
              <path
                ref={moundRef}
                d="M76 224 Q112 204 145 201 Q178 204 214 224 Z"
                fill={salt.pptFill}
                stroke={salt.pptStroke}
                strokeWidth={1.2}
                style={{ opacity: precipitates ? 0.92 : 0 }}
              />

              {/* Crystal Precipitate Particles */}
              {CRYSTAL_SEEDS.map((c, idx) => (
                <polygon
                  key={idx}
                  className="ksp-crystal"
                  points={`${c.x},${c.y - c.r} ${c.x + c.r},${c.y} ${c.x},${c.y + c.r} ${c.x - c.r},${c.y}`}
                  fill={salt.pptFill}
                  stroke={salt.pptStroke}
                  strokeWidth={1}
                  style={{ opacity: precipitates ? 1 : 0 }}
                />
              ))}

              {/* Glass Beaker Outline & Spout */}
              <path
                d="M64 56 L72 64 L72 216 Q72 225 81 225 L209 225 Q218 225 218 216 L218 64 L224 58"
                fill="none"
                stroke="var(--ink)"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Volume Graduation Marks (outside left wall so interior ions stay uncluttered) */}
              {[110, 145, 180].map((yTick, idx) => (
                <g key={yTick}>
                  <line x1={68} y1={yTick} x2={78} y2={yTick} stroke="var(--ink-muted)" strokeWidth={1.1} />
                  <text x={63} y={yTick + 3} textAnchor="end" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9">
                    {(3 - idx) * 100} cm³
                  </text>
                </g>
              ))}

              {/* Status Label under Beaker */}
              <text
                x={145}
                y={243}
                textAnchor="middle"
                fill={precipitates ? 'var(--accent-warn)' : 'var(--accent-ok)'}
                fontFamily="var(--font-mono)"
                fontSize="11.5"
                fontWeight="600"
              >
                {precipitates
                  ? zh
                    ? `Q > Ksp · 析出${salt.pptDescZh}`
                    : `Q > Ksp · ${salt.pptDescEn}`
                  : zh
                    ? 'Q ≤ Ksp · 溶液澄清（无沉淀）'
                    : 'Q ≤ Ksp · Clear solution (no precipitate)'}
              </text>
            </svg>

            {/* log10(Q / Ksp) Gauge */}
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div className="lab-control-row">
                <span className="lab-control-label">log₁₀(Q / Ksp)</span>
                <span
                  className="lab-control-val"
                  style={{ color: precipitates ? 'var(--accent-warn)' : 'var(--accent-ok)' }}
                >
                  {logRatio >= 0 ? '+' : ''}
                  {logRatio.toFixed(2)}
                </span>
              </div>
              <div
                style={{
                  position: 'relative',
                  height: 14,
                  borderRadius: 999,
                  background:
                    'linear-gradient(90deg, var(--accent-ok-soft) 0%, var(--accent-ok-soft) 49%, var(--rule-strong) 50%, var(--accent-warn-soft) 51%, var(--accent-err-soft) 100%)',
                  border: '1px solid var(--rule-strong)',
                }}
              >
                {/* Center Threshold Q = Ksp */}
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: -2,
                    bottom: -2,
                    width: 2,
                    zIndex: 1,
                    background: 'var(--ink)',
                  }}
                />
                {/* Animated Needle Wrapper (GPU xPercent transform) */}
                <div
                  ref={needleRef}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 2,
                    pointerEvents: 'none',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: -4,
                      width: 10,
                      height: 20,
                      transform: 'translateX(-50%)',
                      borderRadius: 4,
                      background: precipitates ? 'var(--accent-err)' : 'var(--accent-ok)',
                      border: '2px solid var(--bg-solid)',
                      boxShadow: 'var(--shadow-sm)',
                    }}
                  />
                </div>
              </div>
              <div
                className="mono"
                style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: 'var(--ink-muted)' }}
              >
                <span>{zh ? '← 不饱和 (Q < Ksp)' : '← Unsaturated'}</span>
                <span>Q = Ksp (0)</span>
                <span>{zh ? '沉淀 (Q > Ksp) →' : 'Precipitate →'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Concentration Sliders + Common Ion Injection + Solubility Readouts */}
        <div className="lab-controls">
          {/* Initial Ion Sliders */}
          <div className="lab-control-group">
            <div className="lab-control-row">
              <span className="lab-control-label">
                {zh ? `初始阳离子 ${salt.cationLabel}` : `Initial ${salt.cationLabel}`}
              </span>
              <span className="lab-control-val">{fmtSciSuper(baseCat)} mol dm⁻³</span>
            </div>
            <input
              type="range"
              className="chem-slider"
              min={salt.catExpMin}
              max={salt.catExpMax}
              step={0.05}
              value={catExp}
              aria-label={zh ? `初始 ${salt.cationLabel} 浓度指数` : `Initial ${salt.cationLabel} log concentration`}
              onChange={(e) => setCatExp(parseFloat(e.target.value))}
            />

            <div className="lab-control-row" style={{ marginTop: 6 }}>
              <span className="lab-control-label">
                {zh ? `初始阴离子 ${salt.anionLabel}` : `Initial ${salt.anionLabel}`}
              </span>
              <span className="lab-control-val">{fmtSciSuper(baseAn)} mol dm⁻³</span>
            </div>
            <input
              type="range"
              className="chem-slider"
              min={salt.anExpMin}
              max={salt.anExpMax}
              step={0.05}
              value={anExp}
              aria-label={zh ? `初始 ${salt.anionLabel} 浓度指数` : `Initial ${salt.anionLabel} log concentration`}
              onChange={(e) => setAnExp(parseFloat(e.target.value))}
            />
          </div>

          {/* Common Ion Injection Slider */}
          <div
            className="lab-control-group"
            style={{
              borderColor: commonConc > 0 ? 'var(--accent-energetics-cool)' : 'var(--rule)',
            }}
          >
            <div className="lab-control-row">
              <span className="lab-control-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Droplets size={13} />
                <span>
                  {zh
                    ? `同离子注入：${salt.commonSource}`
                    : `Common Ion Injection: ${salt.commonSource}`}
                </span>
              </span>
              <span className="lab-control-val">{commonConc.toFixed(3)} mol dm⁻³</span>
            </div>
            <input
              type="range"
              className="chem-slider"
              min={0}
              max={0.1}
              step={0.002}
              value={commonConc}
              aria-label={zh ? '同离子电解质浓度' : 'Common ion electrolyte concentration'}
              onChange={(e) => setCommonConc(parseFloat(e.target.value))}
            />
            <div style={{ fontSize: 11.8, color: 'var(--ink-secondary)', fontFamily: 'var(--font-mono)' }}>
              {zh
                ? `引入 [${salt.commonIonLabel}] = ${addedCommonIon.toFixed(3)} mol dm⁻³${salt.commonMultiplier > 1 ? `（×${salt.commonMultiplier} 计量系数！）` : ''}`
                : `Supplies [${salt.commonIonLabel}] = ${addedCommonIon.toFixed(3)} mol dm⁻³${salt.commonMultiplier > 1 ? ` (×${salt.commonMultiplier} stoichiometry!)` : ''}`}
            </div>
          </div>

          {/* Readouts: Q vs Ksp and Pure Water vs Common Ion Solubility */}
          <div className="lab-readout-grid">
            <div className="lab-readout">
              <span className="lab-readout-label">{zh ? '当前离子积 Q' : 'Ionic Product Q'}</span>
              <span className="lab-readout-val" style={{ fontSize: 13.5 }}>
                {fmtSciSuper(qVal)}
              </span>
            </div>
            <div className="lab-readout">
              <span className="lab-readout-label">{zh ? '纯水溶解度 s₀' : 'Pure Water s₀'}</span>
              <span className="lab-readout-val" style={{ fontSize: 13.5, color: 'var(--accent-equilibrium)' }}>
                {fmtSciSuper(s0)}
              </span>
            </div>
            <div className="lab-readout">
              <span className="lab-readout-label">
                {zh ? '同离子中溶解度 s' : 'In Common Ion s'}
              </span>
              <span className="lab-readout-val" style={{ fontSize: 13.5, color: commonConc > 0 ? 'var(--accent-warn)' : 'var(--ink)' }}>
                {fmtSciSuper(sCommon)}
              </span>
            </div>
            <div className="lab-readout">
              <span className="lab-readout-label">{zh ? '溶解度降幅 s₀ / s' : 'Suppression s₀ / s'}</span>
              <span className="lab-readout-val" style={{ fontSize: 13.5 }}>
                {commonConc <= 0 ? '1.0×' : `${fmtSci(reductionFactor)}×`}
              </span>
            </div>
          </div>

          {/* Equilibrium shift summary */}
          <div style={{ fontSize: 12.2, color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
            {commonConc > 0
              ? zh
                ? `加入 ${salt.commonSource} 提高 [${salt.commonIonLabel}]，按 Le Chatelier principle 溶解平衡左移，${salt.formula} 溶解度较纯水下降。`
                : `Adding ${salt.commonSource} raises [${salt.commonIonLabel}], shifting dissolution equilibrium left by Le Chatelier’s principle and suppressing ${salt.formula} solubility.`
              : zh
                ? `拖动上方「同离子注入」滑块，直接观察 ${salt.commonIonLabel} 触发沉淀并使 ${salt.formula} 溶解度骤降的定量变化。`
                : `Slide Common Ion Injection above 0 to watch added ${salt.commonIonLabel} exceed Ksp and sharply suppress ${salt.formula} solubility.`}
          </div>
        </div>
      </div>
    </div>
  );
};
