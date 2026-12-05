import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { RotateCcw, Plus, Minus, CheckCircle2, XCircle } from 'lucide-react';
import { useI18n } from '../../../context/I18nContext';
import type { BilingualText } from '../../../types/chemistry';

gsap.registerPlugin(useGSAP);

type PairId = 'hcl-naoh' | 'ch3cooh-naoh' | 'ch3ch2cooh-naoh' | 'hcl-nh3' | 'weak-weak';
type IndicatorId = 'methyl-orange' | 'bromophenol-blue' | 'thymol-blue' | 'thymolphthalein';
type StressType = 'none' | 'acid' | 'base';

interface TitrationPair {
  id: PairId;
  label: string;
  analyteZh: string;
  analyteEn: string;
  titrantLabel: string;
  kind: 'strong-strong' | 'weak-acid-strong-base' | 'strong-acid-weak-base' | 'weak-weak';
  ka?: number;
  kb?: number;
  pka?: number;
  acidForm: string;
  baseForm: string;
  addAcidEq: BilingualText;
  addBaseEq: BilingualText;
  excessAddAcidEq?: BilingualText;
  excessAddBaseEq?: BilingualText;
}

interface IndicatorSpec {
  id: IndicatorId;
  nameEn: string;
  nameZh: string;
  low: number;
  high: number;
  bandColor: string;
  borderColor: string;
  colourShiftEn: string;
  colourShiftZh: string;
}

const KW = 1.0e-14;
const V_ANALYTE = 25.0; // cm³
const C_ANALYTE = 0.10; // mol dm⁻³
const C_TITRANT = 0.10; // mol dm⁻³
const V_EQ = 25.0; // cm³
const V_MAX = 50.0; // cm³
const STRESS_MOLES = 2.0e-4; // 0.20 mmol small addition

const PAIRS: TitrationPair[] = [
  {
    id: 'hcl-naoh',
    label: 'HCl + NaOH',
    analyteZh: '25.0 cm³ 0.100 mol dm⁻³ HCl（强酸）+ NaOH',
    analyteEn: '25.0 cm³ 0.100 mol dm⁻³ HCl (strong acid) + NaOH',
    titrantLabel: 'NaOH(aq)',
    kind: 'strong-strong',
    acidForm: 'H⁺',
    baseForm: 'OH⁻',
    addAcidEq: {
      zh: '无共轭缓冲对：当量点（25.0 cm³）附近加入少量 H⁺ 即引发 pH 剧烈突跃',
      en: 'No conjugate buffer pair: near equivalence (25.0 cm³), small H⁺ additions cause a sharp pH drop',
    },
    addBaseEq: {
      zh: '无共轭缓冲对：当量点（25.0 cm³）附近加入少量 OH⁻ 即引发 pH 剧烈突跃',
      en: 'No conjugate buffer pair: near equivalence (25.0 cm³), small OH⁻ additions cause a sharp pH jump',
    },
  },
  {
    id: 'ch3cooh-naoh',
    label: 'CH₃COOH + NaOH',
    analyteZh: '25.0 cm³ 0.100 mol dm⁻³ CH₃COOH (Ka = 1.74×10⁻⁵) + NaOH',
    analyteEn: '25.0 cm³ 0.100 mol dm⁻³ CH₃COOH (Ka = 1.74×10⁻⁵) + NaOH',
    titrantLabel: 'NaOH(aq)',
    kind: 'weak-acid-strong-base',
    ka: 1.74e-5,
    pka: -Math.log10(1.74e-5),
    acidForm: 'CH₃COOH',
    baseForm: 'CH₃COO⁻',
    addAcidEq: {
      zh: 'CH₃COO⁻ + H⁺ → CH₃COOH（平衡左移消耗 H⁺）',
      en: 'CH₃COO⁻ + H⁺ → CH₃COOH   (equilibrium shifts ←)',
    },
    addBaseEq: {
      zh: 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O（平衡右移消耗 OH⁻）',
      en: 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O   (equilibrium shifts →)',
    },
  },
  {
    id: 'ch3ch2cooh-naoh',
    label: 'CH₃CH₂COOH + NaOH',
    analyteZh: '25.0 cm³ 0.100 mol dm⁻³ CH₃CH₂COOH (Ka = 1.35×10⁻⁵) + NaOH',
    analyteEn: '25.0 cm³ 0.100 mol dm⁻³ CH₃CH₂COOH (Ka = 1.35×10⁻⁵) + NaOH',
    titrantLabel: 'NaOH(aq)',
    kind: 'weak-acid-strong-base',
    ka: 1.35e-5,
    pka: -Math.log10(1.35e-5),
    acidForm: 'CH₃CH₂COOH',
    baseForm: 'CH₃CH₂COO⁻',
    addAcidEq: {
      zh: 'CH₃CH₂COO⁻ + H⁺ → CH₃CH₂COOH（平衡左移消耗 H⁺）',
      en: 'CH₃CH₂COO⁻ + H⁺ → CH₃CH₂COOH   (equilibrium shifts ←)',
    },
    addBaseEq: {
      zh: 'CH₃CH₂COOH + OH⁻ → CH₃CH₂COO⁻ + H₂O（平衡右移消耗 OH⁻）',
      en: 'CH₃CH₂COOH + OH⁻ → CH₃CH₂COO⁻ + H₂O   (equilibrium shifts →)',
    },
  },
  {
    id: 'hcl-nh3',
    label: 'HCl + NH₃',
    analyteZh: '25.0 cm³ 0.100 mol dm⁻³ NH₃ (CIE 直用 Ka(NH₄⁺) = 5.62×10⁻¹⁰, pKa = 9.25) + HCl',
    analyteEn: '25.0 cm³ 0.100 mol dm⁻³ NH₃ (CIE direct Ka(NH₄⁺) = 5.62×10⁻¹⁰, pKa = 9.25) + HCl',
    titrantLabel: 'HCl(aq)',
    kind: 'strong-acid-weak-base',
    ka: 5.62e-10,
    pka: -Math.log10(5.62e-10),
    acidForm: 'NH₄⁺',
    baseForm: 'NH₃',
    addAcidEq: {
      zh: 'NH₃ + H⁺ → NH₄⁺（碱性缓冲液吸收 H⁺，平衡 NH₄⁺ ⇌ NH₃ + H⁺ 左移）',
      en: 'NH₃ + H⁺ → NH₄⁺   (basic buffer absorbs H⁺; NH₄⁺ ⇌ NH₃ + H⁺ shifts ←)',
    },
    addBaseEq: {
      zh: 'NH₄⁺ + OH⁻ → NH₃ + H₂O（碱性缓冲液吸收 OH⁻，平衡右移）',
      en: 'NH₄⁺ + OH⁻ → NH₃ + H₂O   (basic buffer absorbs OH⁻; shifts →)',
    },
  },
  {
    id: 'weak-weak',
    label: 'CH₃COOH + NH₃',
    analyteZh: '25.0 cm³ 0.100 mol dm⁻³ CH₃COOH (Ka = 1.74×10⁻⁵, pKa = 4.76) + NH₃ (pKa(NH₄⁺) = 9.25) — 弱酸 + 弱碱无垂直突跃',
    analyteEn: '25.0 cm³ 0.100 mol dm⁻³ CH₃COOH (Ka = 1.74×10⁻⁵, pKa = 4.76) + NH₃ (pKa(NH₄⁺) = 9.25) — weak acid + weak base (no steep vertical jump)',
    titrantLabel: 'NH₃(aq)',
    kind: 'weak-weak',
    ka: 1.74e-5,
    kb: 1.78e-5, // internal solver constant only (CIE 25.1.3 does not test Kb)
    pka: -Math.log10(1.74e-5),
    acidForm: 'CH₃COOH',
    baseForm: 'CH₃COO⁻',
    addAcidEq: {
      zh: 'CH₃COO⁻ + H⁺ → CH₃COOH（酸性缓冲段消耗 H⁺，平衡左移）',
      en: 'CH₃COO⁻ + H⁺ → CH₃COOH   (acidic buffer absorbs H⁺; shifts ←)',
    },
    addBaseEq: {
      zh: 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O（酸性缓冲段消耗 OH⁻，平衡右移）',
      en: 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O   (acidic buffer absorbs OH⁻; shifts →)',
    },
    excessAddAcidEq: {
      zh: 'NH₃ + H⁺ → NH₄⁺（过量 NH₃/NH₄⁺ 碱性缓冲段吸收 H⁺）',
      en: 'NH₃ + H⁺ → NH₄⁺   (excess NH₃/NH₄⁺ alkaline buffer absorbs H⁺)',
    },
    excessAddBaseEq: {
      zh: 'NH₄⁺ + OH⁻ → NH₃ + H₂O（过量 NH₃/NH₄⁺ 碱性缓冲段吸收 OH⁻）',
      en: 'NH₄⁺ + OH⁻ → NH₃ + H₂O   (excess NH₃/NH₄⁺ alkaline buffer absorbs OH⁻)',
    },
  },
];

// Official CIE 9701 (2025–2027, p. 67) Practical Assessment Indicators
const INDICATORS: IndicatorSpec[] = [
  {
    id: 'methyl-orange',
    nameEn: 'Methyl orange',
    nameZh: '甲基橙 Methyl orange',
    low: 2.9,
    high: 4.6,
    bandColor: 'rgba(217, 119, 6, 0.16)',
    borderColor: 'var(--ind-methyl-orange)',
    colourShiftEn: 'red → yellow',
    colourShiftZh: '红 → 黄',
  },
  {
    id: 'bromophenol-blue',
    nameEn: 'Bromophenol blue',
    nameZh: '溴酚蓝 Bromophenol blue',
    low: 3.0,
    high: 4.5,
    bandColor: 'rgba(37, 99, 235, 0.14)',
    borderColor: 'var(--ind-bromothymol)',
    colourShiftEn: 'yellow → blue',
    colourShiftZh: '黄 → 蓝',
  },
  {
    id: 'thymol-blue',
    nameEn: 'Thymol blue',
    nameZh: '百里酚蓝 Thymol blue',
    low: 8.0,
    high: 9.6,
    bandColor: 'rgba(13, 148, 136, 0.15)',
    borderColor: 'var(--accent-equilibrium)',
    colourShiftEn: 'yellow → blue',
    colourShiftZh: '黄 → 蓝',
  },
  {
    id: 'thymolphthalein',
    nameEn: 'Thymolphthalein',
    nameZh: '百里酚酞 Thymolphthalein',
    low: 9.3,
    high: 10.5,
    bandColor: 'rgba(219, 39, 119, 0.15)',
    borderColor: 'var(--ind-phenolphthalein)',
    colourShiftEn: 'colourless → blue',
    colourShiftZh: '无色 → 蓝',
  },
];

/**
 * Exact charge-balance pH solver across all volumes [0, 50 cm³] and optional
 * strong-acid / strong-base perturbation (netBaseOffset in mol dm⁻³).
 */
function solveExactPh(pair: TitrationPair, vTitrant: number, netBaseOffset = 0): number {
  const vTot = V_ANALYTE + vTitrant;
  const cAn = (C_ANALYTE * V_ANALYTE) / vTot;
  const cTit = (C_TITRANT * vTitrant) / vTot;

  if (pair.kind === 'strong-strong') {
    const delta = cAn - (cTit + netBaseOffset); // excess [H⁺] - [OH⁻]
    let h: number;
    if (delta >= 0) {
      h = 0.5 * (delta + Math.sqrt(delta * delta + 4 * KW));
    } else {
      h = (2 * KW) / (-delta + Math.sqrt(delta * delta + 4 * KW));
    }
    return Math.max(0, Math.min(14, -Math.log10(h)));
  }

  // Strictly monotonic decreasing f(pH) on [0, 14] -> exact bisection
  let lo = 0.0;
  let hi = 14.0;
  const ka = pair.ka ?? 1.74e-5;

  for (let i = 0; i < 60; i++) {
    const mid = 0.5 * (lo + hi);
    const h = Math.pow(10, -mid);
    const oh = KW / h;
    let f: number;
    if (pair.kind === 'weak-acid-strong-base') {
      const aMinus = cAn * (ka / (h + ka));
      f = h + cTit + netBaseOffset - oh - aMinus;
    } else if (pair.kind === 'weak-weak') {
      const ka2 = KW / (pair.kb ?? 1.78e-5);
      const aMinus = cAn * (ka / (h + ka));
      const bhPlus = cTit * (h / (h + ka2));
      f = h + bhPlus + netBaseOffset - oh - aMinus;
    } else {
      const bhPlus = cAn * (h / (h + ka));
      f = h + bhPlus + netBaseOffset - oh - cTit;
    }
    if (f > 0) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return 0.5 * (lo + hi);
}

function solveUnbufferedWaterDelta(vTitrant: number, stress: StressType): number {
  if (stress === 'none') return 0;
  const vTotDm3 = (V_ANALYTE + vTitrant) / 1000;
  const deltaC = STRESS_MOLES / vTotDm3;
  const h = 0.5 * (deltaC + Math.sqrt(deltaC * deltaC + 4 * KW));
  const newPh = stress === 'acid' ? -Math.log10(h) : 14 + Math.log10(h);
  return newPh - 7.0;
}

// SVG plot geometry
const W = 540;
const H = 310;
const PAD = { left: 48, right: 24, top: 20, bottom: 42 };
const PW = W - PAD.left - PAD.right;
const PH_H = H - PAD.top - PAD.bottom;

const xOfV = (v: number) => PAD.left + (v / V_MAX) * PW;
const yOfPh = (ph: number) => PAD.top + ((14 - ph) / 14) * PH_H;

export const TitrationBufferLab: React.FC = () => {
  const { lang, pick } = useI18n();
  const zh = lang === 'zh';

  const [pairId, setPairId] = useState<PairId>('ch3cooh-naoh');
  const [volume, setVolume] = useState<number>(12.5);
  const [activeIndicators, setActiveIndicators] = useState<IndicatorId[]>(['methyl-orange', 'thymolphthalein']);
  const [stress, setStress] = useState<StressType>('none');

  const containerRef = useRef<HTMLDivElement | null>(null);
  const markerRef = useRef<SVGGElement | null>(null);
  const stressBannerRef = useRef<HTMLDivElement | null>(null);
  const acidBarRef = useRef<HTMLDivElement | null>(null);

  const pair = useMemo(() => PAIRS.find((p) => p.id === pairId) ?? PAIRS[1], [pairId]);

  const curvePoints = useMemo(() => {
    const vols: number[] = [];
    for (let v = 0; v <= 23.5; v += 0.5) vols.push(Number(v.toFixed(2)));
    for (let v = 23.6; v <= 26.4; v += 0.1) vols.push(Number(v.toFixed(2)));
    for (let v = 26.5; v <= V_MAX; v += 0.5) vols.push(Number(v.toFixed(2)));
    return vols.map((v) => ({ v, ph: solveExactPh(pair, v) }));
  }, [pair]);

  const curvePath = useMemo(
    () =>
      curvePoints
        .map((pt, idx) => `${idx === 0 ? 'M' : 'L'}${xOfV(pt.v).toFixed(1)},${yOfPh(pt.ph).toFixed(1)}`)
        .join(' '),
    [curvePoints]
  );

  // Steep vertical jump window: ±0.7 cm³ matches the CIE vertical drop for strong-titrant pairs
  // (enclosing official methyl orange 2.9–4.6 & bromophenol blue 3.0–4.5 on HCl+NaOH / HCl+NH₃);
  // weak-acid + weak-base uses ±0.5 cm³ (6.4–7.6) showing no usable vertical jump.
  const steepRange = useMemo(() => {
    const dv = pair.kind === 'weak-weak' ? 0.5 : 0.7;
    const p1 = solveExactPh(pair, V_EQ - dv);
    const p2 = solveExactPh(pair, V_EQ + dv);
    return { lo: Math.min(p1, p2), hi: Math.max(p1, p2) };
  }, [pair]);

  const eqPh = useMemo(() => solveExactPh(pair, V_EQ), [pair]);
  const halfEqPh = useMemo(() => solveExactPh(pair, V_EQ / 2), [pair]);

  const basePh = useMemo(() => solveExactPh(pair, volume, 0), [pair, volume]);

  const stressedPh = useMemo(() => {
    if (stress === 'none') return basePh;
    const vTotDm3 = (V_ANALYTE + volume) / 1000;
    const offset = (stress === 'base' ? 1 : -1) * (STRESS_MOLES / vTotDm3);
    return solveExactPh(pair, volume, offset);
  }, [pair, volume, stress, basePh]);

  const deltaPh = stressedPh - basePh;
  const waterDeltaPh = useMemo(() => solveUnbufferedWaterDelta(volume, stress), [volume, stress]);

  // Buffer zone check: weak system and within pKa ± 1
  const inBufferZone =
    pair.kind !== 'strong-strong' &&
    pair.pka !== undefined &&
    volume >= 2.2 &&
    volume <= 22.8 &&
    Math.abs(basePh - pair.pka) <= 1.05;

  const inWeakWeakAlkalineBuffer = pair.kind === 'weak-weak' && volume >= 27.5;

  // Live species distribution fraction (% acid form vs % conjugate base form)
  const speciesFractions = useMemo(() => {
    const h = Math.pow(10, -stressedPh);
    if (pair.kind === 'strong-strong') {
      const acidPct = stressedPh < 7 ? Math.min(100, ((7 - stressedPh) / 7) * 100) : 0;
      const basePct = stressedPh > 7 ? Math.min(100, ((stressedPh - 7) / 7) * 100) : 0;
      if (Math.abs(stressedPh - 7) < 0.05) return { acidPct: 50, basePct: 50 };
      const sum = acidPct + basePct || 1;
      return { acidPct: (acidPct / sum) * 100, basePct: (basePct / sum) * 100 };
    }
    const ka = pair.ka ?? 1.74e-5;
    const acidPct = (h / (h + ka)) * 100;
    return { acidPct, basePct: 100 - acidPct };
  }, [pair, stressedPh]);

  const toggleIndicator = (id: IndicatorId) => {
    setActiveIndicators((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const isIndicatorSuitable = (ind: IndicatorSpec) =>
    pair.kind !== 'weak-weak' && ind.low >= steepRange.lo && ind.high <= steepRange.hi;

  const bothAcidicActive =
    activeIndicators.includes('methyl-orange') && activeIndicators.includes('bromophenol-blue');

  // GSAP marker smooth glide + species bar tween (interruptible, zero slider snap-back)
  const titrInitRef = useRef(false);
  const titrReducedRef = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: reduce)', () => {
        titrReducedRef.current = true;
      });
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        titrReducedRef.current = false;
      });
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  useEffect(() => {
    const dur = !titrInitRef.current || titrReducedRef.current ? 0 : 0.22;
    if (markerRef.current) {
      gsap.to(markerRef.current, {
        x: xOfV(volume),
        y: yOfPh(stressedPh),
        duration: dur,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
    if (acidBarRef.current) {
      gsap.to(acidBarRef.current, {
        scaleX: Math.max(0.002, speciesFractions.acidPct / 100),
        duration: dur,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
    titrInitRef.current = true;
  }, [volume, stressedPh, speciesFractions.acidPct]);

  // GSAP pulse when Buffer Stress Test is triggered
  useGSAP(
    () => {
      if (stress === 'none' || !stressBannerRef.current) return;
      const mm = gsap.matchMedia();
      mm.add({ reduceMotion: '(prefers-reduced-motion: reduce)', normal: '(prefers-reduced-motion: no-preference)' }, (ctx) => {
        if (ctx.conditions?.reduceMotion) return;
        gsap.fromTo(
          stressBannerRef.current,
          { y: -6, autoAlpha: 0.35 },
          { y: 0, autoAlpha: 1, duration: 0.36, ease: 'power3.out' }
        );
      });
      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [stress, pairId, volume] }
  );

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Pair Selector Pills */}
      <div className="lab-preset-row" role="group" aria-label={zh ? '酸碱滴定体系预设' : 'Titration pair presets'}>
        {PAIRS.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={pairId === p.id}
            className={`lab-pill${pairId === p.id ? ' is-active' : ''}`}
            onClick={() => {
              setPairId(p.id);
              setStress('none');
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="lab-split">
        {/* Left: Interactive Titration Curve SVG */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="lab-stage" style={{ padding: '12px 10px 8px' }}>
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={zh ? `${pair.label} 滴定曲线` : `${pair.label} titration curve`}>
              {/* Horizontal pH grid lines */}
              {[0, 2, 4, 6, 7, 8, 10, 12, 14].map((phVal) => {
                const y = yOfPh(phVal);
                const isNeutral = phVal === 7;
                return (
                  <g key={phVal}>
                    <line
                      x1={PAD.left}
                      y1={y}
                      x2={W - PAD.right}
                      y2={y}
                      stroke={isNeutral ? 'var(--rule-strong)' : 'var(--rule)'}
                      strokeDasharray={isNeutral ? '4 3' : undefined}
                      strokeWidth={isNeutral ? 1.1 : 0.8}
                    />
                    {phVal % 2 === 0 && (
                      <text
                        x={PAD.left - 8}
                        y={y + 3.5}
                        textAnchor="end"
                        fill="var(--ink-muted)"
                        fontFamily="var(--font-mono)"
                        fontSize="10"
                      >
                        {phVal}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Vertical volume grid lines */}
              {[0, 12.5, 25, 37.5, 50].map((vVal) => {
                const x = xOfV(vVal);
                const isEq = vVal === V_EQ;
                return (
                  <g key={vVal}>
                    <line
                      x1={x}
                      y1={PAD.top}
                      x2={x}
                      y2={H - PAD.bottom}
                      stroke={isEq ? 'var(--rule-strong)' : 'var(--rule)'}
                      strokeDasharray={isEq ? '3 3' : undefined}
                      strokeWidth={isEq ? 1.1 : 0.7}
                    />
                    <text
                      x={x}
                      y={H - PAD.bottom + 15}
                      textAnchor="middle"
                      fill="var(--ink-muted)"
                      fontFamily="var(--font-mono)"
                      fontSize="10"
                    >
                      {vVal}
                    </text>
                  </g>
                );
              })}

              {/* Buffer Zone Shaded Region (for weak acid or weak base) */}
              {pair.kind !== 'strong-strong' && pair.pka !== undefined && (
                <g>
                  <rect
                    x={xOfV(2.3)}
                    y={yOfPh(Math.min(14, pair.pka + 1))}
                    width={xOfV(22.7) - xOfV(2.3)}
                    height={yOfPh(Math.max(0, pair.pka - 1)) - yOfPh(Math.min(14, pair.pka + 1))}
                    fill="var(--accent-equilibrium-soft)"
                    stroke="var(--accent-equilibrium)"
                    strokeOpacity={0.4}
                    strokeDasharray="4 3"
                    rx={3}
                  />
                  <text
                    x={xOfV(12.5)}
                    y={yOfPh(pair.pka + 1) - 5}
                    textAnchor="middle"
                    fill="var(--accent-equilibrium)"
                    fontFamily="var(--font-mono)"
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    {pair.kind === 'strong-acid-weak-base'
                      ? zh
                        ? `缓冲区间 Buffer Zone (pKa(NH₄⁺) ± 1)`
                        : `Buffer Zone (pKa(NH₄⁺) ± 1)`
                      : zh
                        ? `缓冲区间 Buffer Zone (pKa ± 1)`
                        : `Buffer Zone (pKa ± 1)`}
                  </text>
                </g>
              )}

              {/* Active Indicator Overlays */}
              {INDICATORS.filter((ind) => activeIndicators.includes(ind.id)).map((ind) => {
                const yTop = yOfPh(ind.high);
                const yBot = yOfPh(ind.low);
                let labelY = yTop + (yBot - yTop) / 2 + 3.5;
                if (bothAcidicActive && ind.id === 'methyl-orange') labelY = yTop + 10;
                if (bothAcidicActive && ind.id === 'bromophenol-blue') labelY = yBot - 2;
                return (
                  <g key={ind.id}>
                    <rect
                      x={PAD.left}
                      y={yTop}
                      width={PW}
                      height={yBot - yTop}
                      fill={ind.bandColor}
                      stroke={ind.borderColor}
                      strokeOpacity={0.55}
                      strokeWidth={1}
                    />
                    <text
                      x={W - PAD.right - 5}
                      y={labelY}
                      textAnchor="end"
                      fill={ind.borderColor}
                      stroke="var(--bg-solid)"
                      strokeWidth={3}
                      paintOrder="stroke"
                      strokeLinejoin="round"
                      fontFamily="var(--font-mono)"
                      fontSize="9.5"
                      fontWeight="600"
                    >
                      {zh ? ind.nameZh : ind.nameEn} ({ind.low}–{ind.high})
                    </text>
                  </g>
                );
              })}

              {/* Axes */}
              <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={H - PAD.bottom} stroke="var(--ink-secondary)" strokeWidth={1.3} />
              <line x1={PAD.left} y1={H - PAD.bottom} x2={W - PAD.right} y2={H - PAD.bottom} stroke="var(--ink-secondary)" strokeWidth={1.3} />

              {/* Titration Curve */}
              <path
                d={curvePath}
                fill="none"
                stroke="var(--accent)"
                strokeWidth={2.4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Half-Equivalence Point Marker (weak systems — rendered over curve & bands) */}
              {pair.kind !== 'strong-strong' && pair.pka !== undefined && (
                <g>
                  <line
                    x1={PAD.left}
                    y1={yOfPh(halfEqPh)}
                    x2={xOfV(12.5)}
                    y2={yOfPh(halfEqPh)}
                    stroke="var(--accent-equilibrium)"
                    strokeDasharray="2 2"
                    strokeWidth={1}
                  />
                  <circle
                    cx={xOfV(12.5)}
                    cy={yOfPh(halfEqPh)}
                    r={4}
                    fill="var(--bg-solid)"
                    stroke="var(--accent-equilibrium)"
                    strokeWidth={2}
                  />
                  <text
                    x={xOfV(12.5) + 6}
                    y={yOfPh(halfEqPh) + (pair.kind === 'strong-acid-weak-base' ? 14 : -7)}
                    fill="var(--accent-equilibrium)"
                    stroke="var(--bg-solid)"
                    strokeWidth={3.5}
                    paintOrder="stroke"
                    strokeLinejoin="round"
                    fontFamily="var(--font-mono)"
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    {zh ? '半当量' : '½-eq'}: pH ={' '}
                    {pair.kind === 'strong-acid-weak-base' ? 'pKa(NH₄⁺)' : 'pKa'} = {pair.pka.toFixed(2)}
                  </text>
                </g>
              )}

              {/* Equivalence Point Marker (rendered over curve & bands) */}
              <g>
                <circle
                  cx={xOfV(V_EQ)}
                  cy={yOfPh(eqPh)}
                  r={4.2}
                  fill="var(--bg-solid)"
                  stroke="var(--ink)"
                  strokeWidth={1.8}
                />
                <text
                  x={xOfV(V_EQ) + 7}
                  y={yOfPh(eqPh) + 3.5}
                  fill="var(--ink)"
                  stroke="var(--bg-solid)"
                  strokeWidth={3.5}
                  paintOrder="stroke"
                  strokeLinejoin="round"
                  fontFamily="var(--font-mono)"
                  fontSize="9.5"
                  fontWeight="600"
                >
                  {zh ? '当量点' : 'Eq'} ({eqPh.toFixed(2)})
                </text>
              </g>

              {/* Axis Labels */}
              <text
                x={14}
                y={PAD.top + PH_H / 2}
                textAnchor="middle"
                transform={`rotate(-90, 14, ${PAD.top + PH_H / 2})`}
                fill="var(--ink-secondary)"
                fontFamily="var(--font-mono)"
                fontSize="11"
              >
                pH
              </text>
              <text
                x={PAD.left + PW / 2}
                y={H - 8}
                textAnchor="middle"
                fill="var(--ink-secondary)"
                fontFamily="var(--font-mono)"
                fontSize="11"
              >
                {zh ? `滴加 ${pair.titrantLabel} 体积 / cm³` : `Volume of ${pair.titrantLabel} added / cm³`}
              </text>

              {/* Animated Live Cursor (topmost layer; position owned solely by GSAP) */}
              <g ref={markerRef}>
                <circle r={9} fill="var(--accent)" fillOpacity={0.2} />
                <circle
                  r={4.8}
                  fill={stress === 'none' ? 'var(--accent)' : stress === 'acid' ? 'var(--accent-err)' : 'var(--accent-energetics-cool)'}
                  stroke="var(--bg-solid)"
                  strokeWidth={2}
                />
              </g>
            </svg>
          </div>

          {/* Species Distribution Bar */}
          <div className="lab-control-group" style={{ gap: 6 }}>
            <div className="lab-control-row">
              <span className="lab-control-label">
                {zh ? '当前物种分布 Species Distribution' : 'Live Species Distribution'}
              </span>
              <span className="lab-control-val">
                {pair.acidForm}: {speciesFractions.acidPct.toFixed(1)}% · {pair.baseForm}: {speciesFractions.basePct.toFixed(1)}%
              </span>
            </div>
            <div
              style={{
                position: 'relative',
                height: 12,
                borderRadius: 999,
                overflow: 'hidden',
                background: 'var(--accent-energetics-cool)',
                border: '1px solid var(--rule)',
              }}
            >
              <div
                ref={acidBarRef}
                style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: 1,
                  background: 'var(--accent-equilibrium)',
                  transformOrigin: 'left center',
                }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)' }}>
              <span style={{ color: 'var(--accent-equilibrium)' }}>
                ■ {pair.acidForm} ({pair.kind === 'strong-strong' ? (zh ? '酸' : 'acid') : (zh ? '共轭酸' : 'conjugate acid')})
              </span>
              <span style={{ color: 'var(--accent-energetics-cool)' }}>
                ■ {pair.baseForm} ({pair.kind === 'strong-strong' ? (zh ? '碱' : 'base') : (zh ? '共轭碱' : 'conjugate base')})
              </span>
            </div>
          </div>

          {/* Buffer Stress Test Animated Banner */}
          {stress !== 'none' && (
            <div
              ref={stressBannerRef}
              className="lab-control-group"
              style={{
                borderColor:
                  pair.kind === 'strong-strong'
                    ? Math.abs(deltaPh) < 0.5
                      ? 'var(--accent-warn)'
                      : 'var(--accent-err)'
                    : Math.abs(deltaPh) < 0.5
                      ? 'var(--accent-ok)'
                      : 'var(--accent-err)',
                background:
                  pair.kind === 'strong-strong'
                    ? Math.abs(deltaPh) < 0.5
                      ? 'var(--accent-warn-soft)'
                      : 'var(--accent-err-soft)'
                    : Math.abs(deltaPh) < 0.5
                      ? 'var(--accent-ok-soft)'
                      : 'var(--accent-err-soft)',
              }}
            >
              <div className="lab-control-row">
                <span style={{ fontWeight: 600, fontSize: 13, color: 'var(--ink)' }}>
                  {stress === 'acid'
                    ? zh
                      ? '缓冲抗酸测试：加入 0.20 mmol H⁺'
                      : 'Stress Test: +0.20 mmol H⁺ added'
                    : zh
                      ? '缓冲抗碱测试：加入 0.20 mmol OH⁻'
                      : 'Stress Test: +0.20 mmol OH⁻ added'}
                </span>
                <span className="lab-control-val">
                  ΔpH = {deltaPh >= 0 ? '+' : ''}
                  {deltaPh.toFixed(2)} {zh ? '（纯水对照：' : '(unbuffered water: '}
                  {waterDeltaPh >= 0 ? '+' : ''}
                  {waterDeltaPh.toFixed(2)}
                  {zh ? '）' : ')'}
                </span>
              </div>
              <div className="mono" style={{ fontSize: 12.2, color: 'var(--ink-secondary)' }}>
                {pair.kind === 'strong-strong' && Math.abs(deltaPh) < 0.5
                  ? zh
                    ? '极端 pH 区（非共轭缓冲）：大量过量强酸/强碱使 0.20 mmol 扰动的 ΔpH 较小；切换至当量点 25.0 cm³ 即出现无缓冲的剧烈突跃。'
                    : 'Extreme-pH region (not a conjugate buffer): excess strong acid/alkali keeps ΔpH small here; switch to equivalence (25.0 cm³) to see the sharp unbuffered jump.'
                  : pair.kind === 'weak-weak' && volume > V_EQ && pair.excessAddAcidEq && pair.excessAddBaseEq
                    ? pick(stress === 'acid' ? pair.excessAddAcidEq : pair.excessAddBaseEq)
                    : pick(stress === 'acid' ? pair.addAcidEq : pair.addBaseEq)}
              </div>
            </div>
          )}
        </div>

        {/* Right: Controls & Telemetry */}
        <div className="lab-controls">
          {/* Volume Slider & Landmark Jumps */}
          <div className="lab-control-group">
            <div className="lab-control-row">
              <span className="lab-control-label">{zh ? `滴定剂体积 V(${pair.titrantLabel})` : `Titrant V(${pair.titrantLabel})`}</span>
              <span className="lab-control-val">{volume.toFixed(1)} cm³</span>
            </div>
            <input
              type="range"
              className="chem-slider"
              min={0}
              max={50}
              step={0.1}
              value={volume}
              aria-label={zh ? '滴定剂加入体积 (cm³)' : 'Titrant volume in cm³'}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value));
                setStress('none');
              }}
            />
            <div className="lab-preset-row">
              {[
                { v: 0, label: zh ? '起点 0' : 'Start 0' },
                { v: 12.5, label: zh ? '半当量 12.5' : '½-eq 12.5' },
                { v: 25.0, label: zh ? '当量 25.0' : 'Eq 25.0' },
                { v: 37.5, label: zh ? '过量 37.5' : 'Excess 37.5' },
              ].map((pt) => (
                <button
                  key={pt.v}
                  type="button"
                  aria-pressed={Math.abs(volume - pt.v) < 0.05}
                  className={`lab-pill${Math.abs(volume - pt.v) < 0.05 ? ' is-active' : ''}`}
                  onClick={() => {
                    setVolume(pt.v);
                    setStress('none');
                  }}
                >
                  {pt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Live Telemetry Readouts */}
          <div className="lab-readout-grid">
            <div className="lab-readout">
              <span className="lab-readout-label">{zh ? '实时 pH' : 'Live pH'}</span>
              <span className="lab-readout-val" style={{ color: 'var(--accent)' }}>
                {stressedPh.toFixed(2)}
              </span>
            </div>
            <div className="lab-readout">
              <span className="lab-readout-label">{zh ? '体系状态' : 'Regime'}</span>
              <span className="lab-readout-val" style={{ fontSize: 12.5 }}>
                {Math.abs(volume - V_EQ) < 0.25
                  ? zh
                    ? '当量点 Eq'
                    : 'Equivalence'
                  : inBufferZone
                    ? pair.kind === 'weak-weak'
                      ? zh
                        ? '酸性缓冲段'
                        : 'Acidic Buffer'
                      : zh
                        ? '有效缓冲段'
                        : 'Buffer Zone'
                    : inWeakWeakAlkalineBuffer
                      ? zh
                        ? '碱性缓冲段'
                        : 'Alkaline Buffer'
                      : pair.kind !== 'strong-strong' && pair.kind !== 'weak-weak' && volume > V_EQ
                        ? zh
                          ? '缓冲容量耗尽'
                          : 'Buffer Exhausted'
                        : volume < V_EQ
                          ? zh
                            ? '过量待测液'
                            : 'Excess Analyte'
                          : zh
                            ? '过量滴定剂'
                            : 'Excess Titrant'}
              </span>
            </div>
            <div className="lab-readout">
              <span className="lab-readout-label">{zh ? '垂直突跃段' : 'Steep Jump'}</span>
              <span className="lab-readout-val" style={{ fontSize: 13 }}>
                {pair.kind === 'weak-weak'
                  ? zh
                    ? `无 (${steepRange.lo.toFixed(1)}–${steepRange.hi.toFixed(1)})`
                    : `None (${steepRange.lo.toFixed(1)}–${steepRange.hi.toFixed(1)})`
                  : `${steepRange.lo.toFixed(1)}–${steepRange.hi.toFixed(1)}`}
              </span>
            </div>
          </div>

          {/* Buffer Stress Test Controls */}
          <div className="lab-control-group">
            <div className="lab-control-row">
              <span className="lab-control-label">
                {zh ? '缓冲抗扰动实验 Buffer Stress Test' : 'Buffer Stress Test (±0.20 mmol)'}
              </span>
            </div>
            <div className="lab-preset-row">
              <button
                type="button"
                aria-pressed={stress === 'acid'}
                className={`lab-pill${stress === 'acid' ? ' is-active' : ''}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                onClick={() => setStress('acid')}
              >
                <Plus size={12} aria-hidden="true" />
                <span>{zh ? '+ 少量 H⁺' : '+ small H⁺'}</span>
              </button>
              <button
                type="button"
                aria-pressed={stress === 'base'}
                className={`lab-pill${stress === 'base' ? ' is-active' : ''}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                onClick={() => setStress('base')}
              >
                <Minus size={12} aria-hidden="true" />
                <span>{zh ? '+ 少量 OH⁻' : '+ small OH⁻'}</span>
              </button>
              {stress !== 'none' && (
                <button
                  type="button"
                  className="lab-pill"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                  onClick={() => setStress('none')}
                >
                  <RotateCcw size={12} aria-hidden="true" />
                  <span>{zh ? '复位' : 'Reset'}</span>
                </button>
              )}
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.45 }}>
              {zh
                ? '提示：先切到 12.5 cm³（半当量点）点击 +H⁺/+OH⁻，再切到 25.0 cm³（当量点）对比 ΔpH！'
                : 'Try pulsing +H⁺ / +OH⁻ at 12.5 cm³ (buffer zone) vs 25.0 cm³ (equivalence) to compare ΔpH.'}
            </div>
          </div>

          {/* Indicator Overlay & CIE Suitability Verdicts */}
          <div className="lab-control-group">
            <div className="lab-control-row">
              <span className="lab-control-label">
                {zh ? 'CIE 9701 (p. 67) 官方指示剂与适用判定' : 'Official CIE 9701 (p. 67) Indicators & Verdict'}
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {INDICATORS.map((ind) => {
                const active = activeIndicators.includes(ind.id);
                const suitable = isIndicatorSuitable(ind);
                return (
                  <button
                    key={ind.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleIndicator(ind.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      padding: '6px 9px',
                      borderRadius: 'var(--radius-xs)',
                      border: `1px solid ${active ? ind.borderColor : 'var(--rule)'}`,
                      background: active ? ind.bandColor : 'var(--bg-elevated)',
                      fontSize: 12,
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <span style={{ fontWeight: 600, color: 'var(--ink)' }}>
                        {zh ? ind.nameZh : ind.nameEn}
                      </span>
                      <span className="mono" style={{ fontSize: 11, color: 'var(--ink-secondary)' }}>
                        pH {ind.low}–{ind.high} · {zh ? ind.colourShiftZh : ind.colourShiftEn}
                      </span>
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontFamily: 'var(--font-mono)',
                        fontSize: 11,
                        fontWeight: 600,
                        color: suitable ? 'var(--accent-ok)' : 'var(--accent-err)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {suitable ? <CheckCircle2 size={13} aria-hidden="true" /> : <XCircle size={13} aria-hidden="true" />}
                      {suitable ? (zh ? '适用' : 'Suitable') : zh ? '不适用' : 'Unsuitable'}
                    </span>
                  </button>
                );
              })}
            </div>
            {pair.kind === 'weak-weak' && (
              <div style={{ fontSize: 11.8, color: 'var(--ink-muted)', lineHeight: 1.45 }}>
                {zh
                  ? 'CIE 7.2.9/7.2.10：弱酸 + 弱碱无明显垂直突跃，4 种官方指示剂均不适用，应改用 pH meter 测定当量点。'
                  : 'CIE 7.2.9/7.2.10: No sharp vertical pH change — no indicator is suitable; use a pH meter.'}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* System description line */}
      <div style={{ fontSize: 12, color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)' }}>
        {zh ? pair.analyteZh : pair.analyteEn}
      </div>
    </div>
  );
};
