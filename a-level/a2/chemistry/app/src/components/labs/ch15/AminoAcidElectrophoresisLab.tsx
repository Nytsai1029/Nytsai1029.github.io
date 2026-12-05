import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Play, RotateCcw, Zap } from 'lucide-react';
import { useI18n } from '../../../context/I18nContext';
import type { BilingualText } from '../../../types/chemistry';

gsap.registerPlugin(useGSAP);

interface IonisableGroup {
  type: 'acid' | 'base';
  pka: number;
}

interface AminoSpecies {
  id: 'gly' | 'ala' | 'ser' | 'asn' | 'asp' | 'glu' | 'lys' | 'ala-glu';
  short: string;
  name: BilingualText;
  mr: number;
  pI: number;
  groups: IonisableGroup[];
  colorVar: string;
  formulaForPh: (ph: number) => { formula: string; note?: BilingualText; dominantCharge: number };
}

const SPECIES: AminoSpecies[] = [
  {
    id: 'gly',
    short: 'Gly',
    name: { zh: 'Glycine (甘氨酸)', en: 'Glycine' },
    mr: 75,
    pI: 6.0,
    groups: [
      { type: 'acid', pka: 2.34 },
      { type: 'base', pka: 9.60 },
    ],
    colorVar: 'var(--accent)',
    formulaForPh: (ph) => {
      if (ph < 2.34) return { formula: 'H₃N⁺–CH₂–COOH', dominantCharge: +1 };
      if (ph <= 9.60) return { formula: 'H₃N⁺–CH₂–COO⁻', dominantCharge: 0 };
      return { formula: 'H₂N–CH₂–COO⁻', dominantCharge: -1 };
    },
  },
  {
    id: 'ala',
    short: 'Ala',
    name: { zh: 'Alanine (丙氨酸)', en: 'Alanine' },
    mr: 89,
    pI: 6.0,
    groups: [
      { type: 'acid', pka: 2.34 },
      { type: 'base', pka: 9.69 },
    ],
    colorVar: 'var(--accent-energetics-cool)',
    formulaForPh: (ph) => {
      if (ph < 2.34) return { formula: 'H₃N⁺–CH(CH₃)–COOH', dominantCharge: +1 };
      if (ph <= 9.69) return { formula: 'H₃N⁺–CH(CH₃)–COO⁻', dominantCharge: 0 };
      return { formula: 'H₂N–CH(CH₃)–COO⁻', dominantCharge: -1 };
    },
  },
  {
    id: 'ser',
    short: 'Ser',
    name: { zh: 'Serine (丝氨酸 · 中性 –CH₂OH)', en: 'Serine (neutral –CH₂OH)' },
    mr: 105,
    pI: 5.7,
    groups: [
      { type: 'acid', pka: 2.21 },
      { type: 'base', pka: 9.15 },
    ],
    colorVar: 'var(--accent)',
    formulaForPh: (ph) => {
      if (ph < 2.21) return { formula: 'H₃N⁺–CH(CH₂OH)–COOH', dominantCharge: +1 };
      if (ph <= 9.15) return { formula: 'H₃N⁺–CH(CH₂OH)–COO⁻', dominantCharge: 0 };
      return { formula: 'H₂N–CH(CH₂OH)–COO⁻', dominantCharge: -1 };
    },
  },
  {
    id: 'asn',
    short: 'Asn',
    name: { zh: 'Asparagine (天冬酰胺 · –CONH₂ 不质子化)', en: 'Asparagine (neutral –CONH₂)' },
    mr: 132,
    pI: 5.4,
    groups: [
      { type: 'acid', pka: 2.02 },
      { type: 'base', pka: 8.80 },
    ],
    colorVar: 'var(--accent-energetics-cool)',
    formulaForPh: (ph) => {
      if (ph < 2.02)
        return {
          formula: 'H₃N⁺–CH(CH₂CONH₂)–COOH',
          note: { zh: '(酰胺侧链中性)', en: '(neutral amide side chain)' },
          dominantCharge: +1,
        };
      if (ph <= 8.80) return { formula: 'H₃N⁺–CH(CH₂CONH₂)–COO⁻', dominantCharge: 0 };
      return { formula: 'H₂N–CH(CH₂CONH₂)–COO⁻', dominantCharge: -1 };
    },
  },
  {
    id: 'asp',
    short: 'Asp',
    name: { zh: 'Aspartic acid (天冬氨酸)', en: 'Aspartic acid' },
    mr: 133,
    pI: 2.77,
    groups: [
      { type: 'acid', pka: 1.88 },
      { type: 'acid', pka: 3.65 },
      { type: 'base', pka: 9.60 },
    ],
    colorVar: 'var(--accent-err)',
    formulaForPh: (ph) => {
      if (ph < 1.88) return { formula: 'H₃N⁺–CH(CH₂COOH)–COOH', dominantCharge: +1 };
      if (ph < 3.65) return { formula: 'H₃N⁺–CH(CH₂COOH)–COO⁻', dominantCharge: 0 };
      if (ph <= 9.60) return { formula: 'H₃N⁺–CH(CH₂COO⁻)–COO⁻', dominantCharge: -1 };
      return { formula: 'H₂N–CH(CH₂COO⁻)–COO⁻', dominantCharge: -2 };
    },
  },
  {
    id: 'glu',
    short: 'Glu',
    name: { zh: 'Glutamic acid (谷氨酸)', en: 'Glutamic acid' },
    mr: 147,
    pI: 3.2,
    groups: [
      { type: 'acid', pka: 2.19 },
      { type: 'acid', pka: 4.25 },
      { type: 'base', pka: 9.67 },
    ],
    colorVar: 'var(--accent-err)',
    formulaForPh: (ph) => {
      if (ph < 2.19) return { formula: 'H₃N⁺–CH(CH₂CH₂COOH)–COOH', dominantCharge: +1 };
      if (ph < 4.25) return { formula: 'H₃N⁺–CH(CH₂CH₂COOH)–COO⁻', dominantCharge: 0 };
      if (ph <= 9.67) return { formula: 'H₃N⁺–CH(CH₂CH₂COO⁻)–COO⁻', dominantCharge: -1 };
      return { formula: 'H₂N–CH(CH₂CH₂COO⁻)–COO⁻', dominantCharge: -2 };
    },
  },
  {
    id: 'lys',
    short: 'Lys',
    name: { zh: 'Lysine (赖氨酸)', en: 'Lysine' },
    mr: 146,
    pI: 9.7,
    groups: [
      { type: 'acid', pka: 2.18 },
      { type: 'base', pka: 8.95 },
      { type: 'base', pka: 10.53 },
    ],
    colorVar: 'var(--accent-ok)',
    formulaForPh: (ph) => {
      if (ph < 2.18) return { formula: 'H₃N⁺–CH((CH₂)₄NH₃⁺)–COOH', dominantCharge: +2 };
      if (ph < 8.95) return { formula: 'H₃N⁺–CH((CH₂)₄NH₃⁺)–COO⁻', dominantCharge: +1 };
      if (ph <= 10.53) return { formula: 'H₂N–CH((CH₂)₄NH₃⁺)–COO⁻', dominantCharge: 0 };
      return { formula: 'H₂N–CH((CH₂)₄NH₂)–COO⁻', dominantCharge: -1 };
    },
  },
  {
    id: 'ala-glu',
    short: 'Ala–Glu',
    name: { zh: '二肽 Ala–Glu', en: 'Dipeptide Ala–Glu' },
    mr: 218,
    pI: 3.4,
    groups: [
      { type: 'acid', pka: 2.30 },
      { type: 'acid', pka: 4.40 },
      { type: 'base', pka: 8.20 },
    ],
    colorVar: 'var(--accent-warn)',
    formulaForPh: (ph) => {
      if (ph < 2.30) return { formula: 'H₃N⁺–CH(CH₃)–CONH–CH(CH₂CH₂COOH)–COOH', dominantCharge: +1 };
      if (ph < 4.40) return { formula: 'H₃N⁺–CH(CH₃)–CONH–CH(CH₂CH₂COOH)–COO⁻', dominantCharge: 0 };
      if (ph <= 8.20) return { formula: 'H₃N⁺–CH(CH₃)–CONH–CH(CH₂CH₂COO⁻)–COO⁻', dominantCharge: -1 };
      return { formula: 'H₂N–CH(CH₃)–CONH–CH(CH₂CH₂COO⁻)–COO⁻', dominantCharge: -2 };
    },
  },
];

function computeExactCharge(groups: IonisableGroup[], ph: number): number {
  return groups.reduce((acc, g) => {
    if (g.type === 'acid') {
      return acc - 1 / (1 + Math.pow(10, g.pka - ph));
    }
    return acc + 1 / (1 + Math.pow(10, ph - g.pka));
  }, 0);
}

const ORIGIN_X = 322; // Centre of active gel migration zone (x: 148..496), clear of left lane label rail
const MAX_SHIFT_PX = 148; // Max migration distance keeping spots clear of label column & anode buffer edge
const MOBILITY_SCALE = 2200; // Matches 50 px = 1.1 cm ruler ticks (2200 * 1.1 / 50 = 48.4)

export const AminoAcidElectrophoresisLab: React.FC = () => {
  const { lang, pick } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);

  const [ph, setPh] = useState<number>(6.0);
  const [hasRun, setHasRun] = useState<boolean>(false);
  const [runSerial, setRunSerial] = useState<number>(0);
  const [selectedId, setSelectedId] = useState<AminoSpecies['id']>('glu');

  const computed = useMemo(() => {
    return SPECIES.map((sp) => {
      const exactCharge = computeExactCharge(sp.groups, ph);
      const { formula, note, dominantCharge } = sp.formulaForPh(ph);
      // Cations (q > 0) migrate LEFT towards (-) cathode; anions (q < 0) migrate RIGHT towards (+) anode
      const mobility = exactCharge / Math.pow(sp.mr, 2 / 3);
      const rawShift = -mobility * MOBILITY_SCALE;
      const shiftPx = Math.max(-MAX_SHIFT_PX, Math.min(MAX_SHIFT_PX, rawShift));
      // Calibrated cm reading (~3.4 cm for Glu at pH 11, matching CIE 9701/42/O/N/21 Q8!)
      const distanceCm = Math.abs(mobility) * 48.4;
      const direction: 'cathode' | 'anode' | 'origin' =
        Math.abs(exactCharge) < 0.04 ? 'origin' : exactCharge > 0 ? 'cathode' : 'anode';
      return {
        ...sp,
        exactCharge,
        dominantCharge,
        formula,
        note,
        mobility,
        shiftPx,
        distanceCm,
        direction,
      };
    });
  }, [ph]);

  const activeSpecies = computed.find((s) => s.id === selectedId) ?? computed[0];

  // Mount-only reduced-motion tracker + unmount cleanup
  const elecReducedRef = useRef(false);
  const lastRunSerialRef = useRef(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: reduce)', () => {
        elecReducedRef.current = true;
      });
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        elecReducedRef.current = false;
      });
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  // Separate explicit Run (from origin x=0) vs live pH adjustment (smooth glide from current x)
  useEffect(() => {
    const reduce = elecReducedRef.current;
    const isFreshRun = hasRun && runSerial !== lastRunSerialRef.current;
    lastRunSerialRef.current = runSerial;

    computed.forEach((sp, idx) => {
      const target = containerRef.current?.querySelector(`.gel-spot-${sp.id}`);
      const trail = containerRef.current?.querySelector(`.gel-trail-${sp.id}`);
      if (!target) return;

      if (!hasRun) {
        gsap.to(target, {
          x: 0,
          duration: reduce ? 0 : 0.36,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        if (trail) {
          gsap.to(trail, { opacity: 0, duration: reduce ? 0 : 0.22, overwrite: 'auto' });
        }
      } else if (isFreshRun) {
        gsap.fromTo(
          target,
          { x: 0 },
          {
            x: sp.shiftPx,
            duration: reduce ? 0 : 1.15,
            delay: reduce ? 0 : idx * 0.04,
            ease: 'power2.out',
            overwrite: 'auto',
          }
        );
        if (trail) {
          gsap.fromTo(
            trail,
            { opacity: 0 },
            { opacity: 0.45, duration: reduce ? 0 : 0.95, delay: reduce ? 0 : 0.12, overwrite: 'auto' }
          );
        }
      } else {
        gsap.to(target, {
          x: sp.shiftPx,
          duration: reduce ? 0 : 0.24,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    });
  }, [hasRun, runSerial, computed]);

  const handlePhChange = (nextPh: number) => {
    setPh(nextPh);
  };

  const handleRun = () => {
    setHasRun(true);
    setRunSerial((s) => s + 1);
  };

  const handleReset = () => {
    setHasRun(false);
  };

  const formatCharge = (q: number) => {
    if (Math.abs(q) < 0.02) return '0.00';
    return `${q > 0 ? '+' : ''}${q.toFixed(2)}`;
  };

  const formatPi = (pi: number) =>
    Math.abs(pi * 10 - Math.round(pi * 10)) < 1e-6 ? pi.toFixed(1) : pi.toFixed(2);

  const getSpotExplanation = (sp: (typeof computed)[number]): string => {
    const piLabel = formatPi(sp.pI);
    if (lang === 'zh') {
      if (sp.direction === 'origin') {
        return `当前缓冲液 pH ${ph.toFixed(1)} 接近 ${sp.short} 的等电点（pI = ${piLabel}），主要以电中性 zwitterion 存在（净电荷 ${formatCharge(sp.exactCharge)}），不受电场净力而停留在中央原点。`;
      }
      if (sp.direction === 'cathode') {
        return `缓冲液 pH ${ph.toFixed(1)} < pI (${piLabel})，质子化占优使 ${sp.short} 带正电（主导 ${sp.dominantCharge > 0 ? '+' : ''}${sp.dominantCharge}，均值 ${formatCharge(sp.exactCharge)}），向左侧负极（− cathode）迁移约 ${sp.distanceCm.toFixed(1)} cm（Mᵣ = ${sp.mr}）。`;
      }
      return `缓冲液 pH ${ph.toFixed(1)} > pI (${piLabel})，去质子化占优使 ${sp.short} 带负电（主导 ${sp.dominantCharge}，均值 ${formatCharge(sp.exactCharge)}），向右侧正极（+ anode）迁移约 ${sp.distanceCm.toFixed(1)} cm（Mᵣ = ${sp.mr}）。`;
    }
    if (sp.direction === 'origin') {
      return `Buffer pH ${ph.toFixed(1)} matches ${sp.short}'s isoelectric point (pI ${piLabel}). It exists predominantly as its neutral zwitterion (net charge ${formatCharge(sp.exactCharge)}) and remains stationary at the origin.`;
    }
    if (sp.direction === 'cathode') {
      return `Buffer pH ${ph.toFixed(1)} < pI (${piLabel}), so ${sp.short} is positively charged (dominant ${sp.dominantCharge > 0 ? '+' : ''}${sp.dominantCharge}, mean ${formatCharge(sp.exactCharge)}) and migrates ${sp.distanceCm.toFixed(1)} cm toward the (−) cathode (Mr = ${sp.mr}).`;
    }
    return `Buffer pH ${ph.toFixed(1)} > pI (${piLabel}), so ${sp.short} is negatively charged (dominant ${sp.dominantCharge}, mean ${formatCharge(sp.exactCharge)}) and migrates ${sp.distanceCm.toFixed(1)} cm toward the (+) anode (Mr = ${sp.mr}).`;
  };

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Top Controls Row */}
      <div className="lab-split lab-split--balanced">
        {/* Gel Electrophoresis Chamber SVG */}
        <div className="lab-stage" style={{ padding: 12 }}>
          <svg viewBox="0 0 580 396" role="group" aria-label={lang === 'zh' ? '凝胶电泳槽示意图' : 'Gel electrophoresis chamber'}>
            {/* DC Power Supply Bar */}
            <line x1="46" y1="24" x2="242" y2="24" stroke="var(--rule-strong)" strokeWidth="1.6" />
            <line x1="338" y1="24" x2="534" y2="24" stroke="var(--rule-strong)" strokeWidth="1.6" />
            <line x1="46" y1="24" x2="46" y2="54" stroke="var(--rule-strong)" strokeWidth="1.6" />
            <line x1="534" y1="24" x2="534" y2="54" stroke="var(--rule-strong)" strokeWidth="1.6" />
            <rect
              x="242"
              y="10"
              width="96"
              height="28"
              rx="8"
              fill={hasRun ? 'color-mix(in srgb, var(--accent) 12%, var(--bg-solid))' : 'var(--bg-solid)'}
              stroke={hasRun ? 'var(--accent)' : 'var(--rule-strong)'}
              strokeWidth="1.4"
            />
            <text
              x="290"
              y="28"
              textAnchor="middle"
              fill={hasRun ? 'var(--accent)' : 'var(--ink-secondary)'}
              fontFamily="var(--font-mono)"
              fontSize="10.5"
              fontWeight="700"
            >
              {hasRun
                ? lang === 'zh'
                  ? 'DC 200V · 通电'
                  : 'DC 200 V · ON'
                : lang === 'zh'
                  ? 'DC 直流电源'
                  : 'DC SUPPLY'}
            </text>

            {/* Cathode (-) Electrode on Left */}
            <rect x="20" y="54" width="52" height="306" rx="8" fill="color-mix(in srgb, var(--accent-ok) 7%, var(--bg-solid))" stroke="var(--accent-ok)" strokeWidth="1.7" />
            <text x="46" y="192" textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="22" fontWeight="700">
              −
            </text>
            <text x="46" y="214" textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
              CATHODE
            </text>
            <text x="46" y="229" textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
              {lang === 'zh' ? '阴极' : 'neg.'}
            </text>

            {/* Anode (+) Electrode on Right */}
            <rect x="508" y="54" width="52" height="306" rx="8" fill="color-mix(in srgb, var(--accent-err) 7%, var(--bg-solid))" stroke="var(--accent-err)" strokeWidth="1.7" />
            <text x="534" y="192" textAnchor="middle" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="22" fontWeight="700">
              +
            </text>
            <text x="534" y="214" textAnchor="middle" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
              ANODE
            </text>
            <text x="534" y="229" textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
              {lang === 'zh' ? '阳极' : 'pos.'}
            </text>

            {/* Layer 1: Opaque Buffered Gel Strip */}
            <rect x="78" y="54" width="424" height="306" rx="8" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.3" />

            {/* Layer 2: Lane Dividers & Active Lane Highlight (below origin guide & spots) */}
            {computed.map((sp, idx) => {
              const laneY = 78 + idx * 37;
              const isSelected = sp.id === selectedId;
              return (
                <g key={`bg-${sp.id}`}>
                  {idx > 0 && (
                    <line x1="82" y1={laneY - 19} x2="498" y2={laneY - 19} stroke="var(--rule)" strokeWidth="0.8" />
                  )}
                  {isSelected && (
                    <rect
                      x="80"
                      y={laneY - 17}
                      width="420"
                      height="34"
                      rx="5"
                      fill="color-mix(in srgb, var(--accent) 9%, var(--bg-solid))"
                    />
                  )}
                </g>
              );
            })}

            {/* Layer 3: Left Lane-Label Rail Divider & Distance Ruler Ticks + ORIGIN Line */}
            <line x1="146" y1="54" x2="146" y2="360" stroke="var(--rule)" strokeWidth="1" />
            {[-150, -100, -50, 0, 50, 100, 150].map((offset) => (
              <g key={offset}>
                <line
                  x1={ORIGIN_X + offset}
                  y1="54"
                  x2={ORIGIN_X + offset}
                  y2={offset === 0 ? '360' : '62'}
                  stroke={offset === 0 ? 'var(--accent)' : 'var(--rule)'}
                  strokeWidth={offset === 0 ? 1.3 : 1}
                  strokeDasharray={offset === 0 ? '4 3' : undefined}
                />
                <text
                  x={ORIGIN_X + offset}
                  y="378"
                  textAnchor="middle"
                  fill={offset === 0 ? 'var(--accent)' : 'var(--ink-muted)'}
                  fontFamily="var(--font-mono)"
                  fontSize="9.5"
                  fontWeight={offset === 0 ? '700' : '400'}
                >
                  {offset === 0
                    ? lang === 'zh'
                      ? '原点 ORIGIN'
                      : 'ORIGIN'
                    : `${Math.abs((offset / 50) * 1.1).toFixed(1)} cm`}
                </text>
              </g>
            ))}

            {/* Layer 4 (Topmost): Interactive Lanes, Labels, Trails & Migrating Spots */}
            {computed.map((sp, idx) => {
              const laneY = 78 + idx * 37;
              const isSelected = sp.id === selectedId;
              return (
                <g
                  key={sp.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${sp.short} (${pick(sp.name)})`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelectedId(sp.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(sp.id);
                    }
                  }}
                >
                  {/* Full-lane invisible click target */}
                  <rect x="80" y={laneY - 17} width="420" height="34" fill="transparent" />

                  {/* Lane label inside dedicated left rail */}
                  <text
                    x="86"
                    y={laneY + 4}
                    fill={isSelected ? 'var(--ink)' : 'var(--ink-secondary)'}
                    fontFamily="var(--font-mono)"
                    fontSize="10.4"
                    fontWeight={isSelected ? '700' : '500'}
                  >
                    {sp.short}
                  </text>

                  {/* Migration trail line from origin to final spot */}
                  <line
                    className={`gel-trail-${sp.id}`}
                    x1={ORIGIN_X}
                    y1={laneY}
                    x2={ORIGIN_X + sp.shiftPx}
                    y2={laneY}
                    stroke={sp.colorVar}
                    strokeWidth="2"
                    strokeDasharray="3 2"
                    opacity="0"
                  />

                  {/* Migrating Band / Spot */}
                  <g className={`gel-spot-${sp.id}`}>
                    <ellipse
                      cx={ORIGIN_X}
                      cy={laneY}
                      rx="14"
                      ry="9"
                      fill={sp.colorVar}
                      opacity={isSelected ? 0.96 : 0.84}
                      stroke={isSelected ? 'var(--ink)' : 'var(--bg-solid)'}
                      strokeWidth={isSelected ? 1.6 : 1}
                    />
                    <text
                      x={ORIGIN_X}
                      y={laneY + 3.5}
                      textAnchor="middle"
                      fill="var(--bg-solid)"
                      fontFamily="var(--font-mono)"
                      fontSize="9"
                      fontWeight="700"
                    >
                      {sp.dominantCharge > 0 ? `+${sp.dominantCharge}` : `${sp.dominantCharge}`}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Buffer pH & Run Controls */}
        <div className="lab-controls">
          <div className="lab-control-group">
            <div className="lab-control-row">
              <span className="lab-control-label">
                {lang === 'zh' ? '缓冲液 pH (Buffer pH)' : 'Buffer Solution pH'}
              </span>
              <span className="lab-control-val" style={{ color: 'var(--accent)', fontSize: '15px' }}>
                pH {ph.toFixed(1)}
              </span>
            </div>
            <input
              type="range"
              className="chem-slider"
              min={1.0}
              max={13.0}
              step={0.1}
              value={ph}
              onChange={(e) => handlePhChange(parseFloat(e.target.value))}
              aria-label={lang === 'zh' ? '缓冲液 pH' : 'Buffer pH'}
            />
            <div className="lab-preset-row">
              {[
                { val: 2.0, label: lang === 'zh' ? 'pH 2.0（强酸性）' : 'pH 2.0 (Acidic)' },
                { val: 6.0, label: lang === 'zh' ? 'pH 6.0（CIE M/J 23）' : 'pH 6.0 (CIE M/J 23)' },
                { val: 11.0, label: lang === 'zh' ? 'pH 11.0（CIE O/N 21）' : 'pH 11.0 (CIE O/N 21)' },
              ].map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  className={`lab-pill${Math.abs(ph - preset.val) < 0.05 ? ' is-active' : ''}`}
                  onClick={() => handlePhChange(preset.val)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lab-control-group">
            <div className="lab-preset-row">
              <button
                type="button"
                className="lab-pill is-active"
                onClick={handleRun}
                style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '8px 12px' }}
              >
                {hasRun ? <Zap size={14} /> : <Play size={14} />}
                <span>{lang === 'zh' ? (hasRun ? '重新通电迁移' : '运行电泳 (Run Electrophoresis)') : hasRun ? 'Re-Run Gel' : 'Run Electrophoresis'}</span>
              </button>
              <button
                type="button"
                className="lab-pill"
                onClick={handleReset}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '8px 12px' }}
              >
                <RotateCcw size={13} />
                <span>{lang === 'zh' ? '回原点' : 'Reset'}</span>
              </button>
            </div>
          </div>

          <div className="lab-readout-grid">
            <div className="lab-readout">
              <span className="lab-readout-label">{lang === 'zh' ? '选中物种' : 'Inspected Spot'}</span>
              <span className="lab-readout-val" style={{ fontSize: '13.5px', color: activeSpecies.colorVar }}>
                {pick(activeSpecies.name)}
              </span>
            </div>
            <div className="lab-readout">
              <span className="lab-readout-label">{lang === 'zh' ? '净电荷 / Mᵣ' : 'Charge / Mr'}</span>
              <span className="lab-readout-val" style={{ fontSize: '13.5px' }}>
                {formatCharge(activeSpecies.exactCharge)} / {activeSpecies.mr}
              </span>
            </div>
          </div>

          <div className="lab-caption">
            <strong>{lang === 'zh' ? '迁移解析：' : 'Spot Explanation: '}</strong>
            {getSpotExplanation(activeSpecies)}
          </div>
        </div>
      </div>

      {/* Live Dominant Ionic Structure Table for all 8 Species (7 amino acids + dipeptide Ala–Glu) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))',
          gap: 8,
        }}
      >
        {computed.map((sp) => {
          const isSel = sp.id === selectedId;
          return (
            <button
              key={sp.id}
              type="button"
              onClick={() => setSelectedId(sp.id)}
              style={{
                textAlign: 'left',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: isSel ? 'color-mix(in srgb, var(--accent) 10%, var(--bg-solid))' : 'var(--bg-solid)',
                border: `1.3px solid ${isSel ? 'var(--accent)' : 'var(--glass-stroke)'}`,
                boxShadow: 'var(--glass-inset), var(--shadow-sm)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, color: sp.colorVar }}>
                  {sp.short} · pI {formatPi(sp.pI)}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '1px 6px',
                    borderRadius: '4px',
                    background: 'var(--bg-elevated)',
                    color:
                      sp.direction === 'cathode'
                        ? 'var(--accent-ok)'
                        : sp.direction === 'anode'
                          ? 'var(--accent-err)'
                          : 'var(--ink-secondary)',
                  }}
                >
                  q = {sp.dominantCharge > 0 ? `+${sp.dominantCharge}` : sp.dominantCharge}
                </span>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11.2px',
                  color: 'var(--ink)',
                  wordBreak: 'break-word',
                }}
              >
                {sp.formula}
                {sp.note ? ` ${pick(sp.note)}` : ''}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--ink-muted)' }}>
                Mr {sp.mr} ·{' '}
                {sp.direction === 'origin'
                  ? lang === 'zh'
                    ? '停在原点'
                    : 'At origin'
                  : sp.direction === 'cathode'
                    ? lang === 'zh'
                      ? `← 移向 − 阴极 (${sp.distanceCm.toFixed(1)} cm)`
                      : `← to − cathode (${sp.distanceCm.toFixed(1)} cm)`
                    : lang === 'zh'
                      ? `移向 + 阳极 → (${sp.distanceCm.toFixed(1)} cm)`
                      : `to + anode → (${sp.distanceCm.toFixed(1)} cm)`}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
