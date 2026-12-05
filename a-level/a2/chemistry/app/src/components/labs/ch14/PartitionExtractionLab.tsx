import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Sparkles } from 'lucide-react';
import { useI18n } from '../../../context/I18nContext';

gsap.registerPlugin(useGSAP);

interface StageBreakdown {
  stage: number;
  startAq: number;
  extractedThisStage: number;
  remainingAq: number;
  cumulativeExtracted: number;
  cumulativePct: number;
}

interface ComparisonBar {
  n: number;
  label: string;
  extractedMass: number;
  remainingMass: number;
  efficiencyPct: number;
}

const TOTAL_DOTS = 36;
const STAGE_OPTIONS = [1, 2, 3, 4] as const;
const LOG_KPC_MIN = -1.3; // 10^-1.30 ≈ 0.050
const LOG_KPC_MAX = 1.95; // 10^1.95  ≈ 89.1

// All presets use unified Kpc = [org] / [aq] convention to match retainRatio = vAq / (vAq + kpc * vPortion)
const KPC_PRESETS = [
  {
    id: 'ethanamide',
    labelZh: '乙酰胺 辛-1-醇/水 (0.069; aq/org = 14.4)',
    labelEn: 'Ethanamide org/aq (0.069; aq/org = 14.4)',
    kpc: 0.069,
  },
  { id: 'nh3', labelZh: 'NH₃ (0.128)', labelEn: 'NH₃ (0.128)', kpc: 0.128 },
  { id: 'acid', labelZh: '有机酸 (5.0)', labelEn: 'Organic acid (5.0)', kpc: 5.0 },
  { id: 'ether', labelZh: '乙醚/辛-1-醇 (6.76)', labelEn: 'Ethoxyethane (6.76)', kpc: 6.76 },
  { id: 'i2', labelZh: 'I₂ 非极性 (18.0)', labelEn: 'I₂ non-polar (18.0)', kpc: 18.0 },
  { id: 'benzoic', labelZh: '苯甲酸 辛-1-醇/水 (79.4)', labelEn: 'Benzoic acid (79.4)', kpc: 79.4 },
];

function formatKpc(val: number): string {
  if (val < 0.2) return val.toFixed(3);
  if (val < 10) return val.toFixed(2);
  return val.toFixed(1);
}

function roundKpcFromLog(logVal: number): number {
  const raw = Math.pow(10, logVal);
  if (raw < 0.2) return Number(raw.toFixed(3));
  if (raw < 2) return Number(raw.toFixed(2));
  return Number(raw.toFixed(1));
}

/** Safe inner half-width of the separating funnel bulb at SVG y coordinate */
function funnelHalfWidth(y: number): number {
  if (y < 78) return 26;
  if (y <= 112) {
    // Widens from 36 at y=78 to 52 at y=112
    const t = (y - 78) / 34;
    return 36 + 16 * Math.sin((t * Math.PI) / 2);
  }
  // Tapers smoothly from 52 at y=112 to 11 at y=198
  const t = Math.min(1, Math.max(0, (y - 112) / 86));
  return 52 - 41 * t;
}

// Deterministic pseudo-random offsets in [-1, 1] and [0, 1] for stable particle packing
const DOT_SEEDS = Array.from({ length: TOTAL_DOTS }, (_, i) => {
  const s1 = Math.sin((i + 1) * 12.9898) * 43758.5453;
  const s2 = Math.sin((i + 1) * 78.233) * 19341.1234;
  const u = s1 - Math.floor(s1);
  const v = s2 - Math.floor(s2);
  return { u, v };
});

function computeExtraction(kpc: number, m0: number, vAq: number, vOrgTotal: number, n: number) {
  const vPortion = vOrgTotal / n;
  const retainRatio = vAq / (vAq + kpc * vPortion);
  const stages: StageBreakdown[] = [];
  let rem = m0;
  let cum = 0;

  for (let k = 1; k <= n; k++) {
    const startAq = rem;
    const nextRem = startAq * retainRatio;
    const ext = startAq - nextRem;
    cum += ext;
    rem = nextRem;
    stages.push({
      stage: k,
      startAq,
      extractedThisStage: ext,
      remainingAq: nextRem,
      cumulativeExtracted: cum,
      cumulativePct: (cum / m0) * 100,
    });
  }

  return {
    vPortion,
    retainRatio,
    remainingMass: m0 * Math.pow(retainRatio, n),
    extractedMass: m0 * (1 - Math.pow(retainRatio, n)),
    efficiencyPct: (1 - Math.pow(retainRatio, n)) * 100,
    stages,
  };
}

export const PartitionExtractionLab: React.FC = () => {
  const { lang } = useI18n();
  const zh = lang === 'zh';

  const [kpc, setKpc] = useState<number>(5.0);
  const [m0, setM0] = useState<number>(4.0);
  const [vAq, setVAq] = useState<number>(100);
  const [vOrg, setVOrg] = useState<number>(60);
  const [stagesN, setStagesN] = useState<number>(2);
  const [shakeCount, setShakeCount] = useState<number>(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const funnelGroupRef = useRef<SVGGElement | null>(null);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const barRefs = useRef<(SVGRectElement | null)[]>([]);

  const activeResult = useMemo(
    () => computeExtraction(kpc, m0, vAq, vOrg, stagesN),
    [kpc, m0, vAq, vOrg, stagesN]
  );

  const comparisons: ComparisonBar[] = useMemo(
    () =>
      STAGE_OPTIONS.map((n) => {
        const r = computeExtraction(kpc, m0, vAq, vOrg, n);
        return {
          n,
          label: n === 1 ? '1×V' : `${n}×V/${n}`,
          extractedMass: r.extractedMass,
          remainingMass: r.remainingMass,
          efficiencyPct: r.efficiencyPct,
        };
      }),
    [kpc, m0, vAq, vOrg]
  );

  // Dynamic phase heights inside funnel (y=80 top liquid surface, y=194 bottom tip)
  const portionVol = vOrg / stagesN;
  const orgFractionHeight = Math.min(0.62, Math.max(0.24, portionVol / (portionVol + vAq)));
  const meniscusY = 80 + orgFractionHeight * (194 - 80);

  // Compute exact dot target coordinates based on equilibrium extracted fraction
  const orgDotCount = Math.round((activeResult.efficiencyPct / 100) * TOTAL_DOTS);

  const dotTargets = useMemo(() => {
    return DOT_SEEDS.map((seed, idx) => {
      const inOrganic = idx < orgDotCount;
      const yMin = inOrganic ? 86 : meniscusY + 8;
      const yMax = inOrganic ? meniscusY - 7 : 188;
      const y = yMin + seed.v * Math.max(6, yMax - yMin);
      const maxHalf = Math.max(6, funnelHalfWidth(y) - 9);
      const x = 130 + (seed.u * 2 - 1) * maxHalf;
      return { x, y, inOrganic };
    });
  }, [orgDotCount, meniscusY]);

  // Animate solute particles smoothly across the phase meniscus + yield bars (interruptible, zero snap-back)
  const partInitRef = useRef(false);
  const partReducedRef = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: reduce)', () => {
        partReducedRef.current = true;
      });
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        partReducedRef.current = false;
      });
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  useEffect(() => {
    const reduce = partReducedRef.current;
    const isInit = !partInitRef.current;

    dotRefs.current.forEach((el, idx) => {
      if (!el) return;
      const target = dotTargets[idx];
      if (!target) return;
      if (isInit || reduce) {
        gsap.set(el, { x: target.x, y: target.y });
      } else {
        gsap.to(el, {
          x: target.x,
          y: target.y,
          duration: 0.38,
          delay: (idx % 6) * 0.012,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    });

    barRefs.current.forEach((barEl, idx) => {
      if (!barEl) return;
      const pct = comparisons[idx]?.efficiencyPct ?? 0;
      const scaleVal = Math.max(0.02, pct / 100);
      if (isInit || reduce) {
        gsap.set(barEl, { scaleY: scaleVal, svgOrigin: `${58 + idx * 62} 152` });
      } else {
        gsap.to(barEl, {
          scaleY: scaleVal,
          svgOrigin: `${58 + idx * 62} 152`,
          duration: 0.34,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    });

    partInitRef.current = true;
  }, [dotTargets, comparisons]);

  // Triggered Shake & Equilibrate animation
  useEffect(() => {
    if (shakeCount === 0 || !funnelGroupRef.current || partReducedRef.current) return;
    const tl = gsap.timeline();
    tl.to(funnelGroupRef.current, { rotation: -7, svgOrigin: '130 135', duration: 0.09, ease: 'sine.inOut' })
      .to(funnelGroupRef.current, { rotation: 7, svgOrigin: '130 135', duration: 0.11, ease: 'sine.inOut' })
      .to(funnelGroupRef.current, { rotation: -4, svgOrigin: '130 135', duration: 0.09, ease: 'sine.inOut' })
      .to(funnelGroupRef.current, { rotation: 0, svgOrigin: '130 135', duration: 0.14, ease: 'power2.out' });

    dotRefs.current.forEach((el, idx) => {
      if (!el) return;
      const target = dotTargets[idx];
      if (!target) return;
      gsap.fromTo(
        el,
        { y: meniscusY + (idx % 2 === 0 ? -1 : 1) * 8 },
        {
          x: target.x,
          y: target.y,
          duration: 0.5,
          delay: 0.2 + (idx % 8) * 0.015,
          ease: 'power3.out',
          overwrite: 'auto',
        }
      );
    });
    return () => {
      tl.kill();
    };
  }, [shakeCount]);

  const singleGainPct = activeResult.efficiencyPct - comparisons[0].efficiencyPct;
  const kpcLogVal = Math.max(LOG_KPC_MIN, Math.min(LOG_KPC_MAX, Math.log10(Math.max(kpc, 0.05))));

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Quick Solute/Solvent Presets + Stage Pills */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <div className="lab-preset-row" role="group" aria-label={zh ? 'Kpc 体系预设' : 'Kpc presets'}>
          {KPC_PRESETS.map((p) => {
            const isActive = Math.abs(kpc - p.kpc) / Math.max(p.kpc, 0.01) < 0.02;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={isActive}
                className={`lab-pill${isActive ? ' is-active' : ''}`}
                onClick={() => setKpc(p.kpc)}
              >
                {zh ? p.labelZh : p.labelEn}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="lab-pill is-active"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
          onClick={() => setShakeCount((c) => c + 1)}
        >
          <Sparkles size={13} />
          <span>{zh ? '摇匀并平衡' : 'Shake & Equilibrate'}</span>
        </button>
      </div>

      <div className="lab-split">
        {/* Left: Separating Funnel Visualizer + Side-by-Side Yield Comparison Chart */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div
            className="lab-stage"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))',
              gap: 12,
              alignItems: 'center',
            }}
          >
            {/* Separating Funnel SVG */}
            <svg viewBox="0 0 260 270" role="img" aria-label={zh ? '分液漏斗两相溶质分配示意图' : 'Separating funnel solute partitioning'}>
              <defs>
                <clipPath id="lab-funnel-liquid-clip">
                  <path d="M116 58 C84 82 74 114 96 146 L122 194 L138 194 L164 146 C186 114 176 82 144 58 Z" />
                </clipPath>
              </defs>

              <g ref={funnelGroupRef}>
                {/* Immiscible Liquid Layers */}
                <g clipPath="url(#lab-funnel-liquid-clip)">
                  {/* Upper Organic Layer */}
                  <rect
                    x={70}
                    y={80}
                    width={120}
                    height={Math.max(4, meniscusY - 80)}
                    fill="var(--accent-warn-soft)"
                  />
                  {/* Lower Aqueous Layer */}
                  <rect
                    x={70}
                    y={meniscusY}
                    width={120}
                    height={Math.max(4, 196 - meniscusY)}
                    fill="var(--accent-equilibrium-soft)"
                  />
                  {/* Top & Interfacial Meniscus */}
                  <path
                    d={`M76 80 Q130 84 184 80`}
                    fill="none"
                    stroke="var(--accent-warn)"
                    strokeWidth={1.3}
                  />
                  <path
                    d={`M76 ${meniscusY.toFixed(1)} Q130 ${(meniscusY + 4).toFixed(1)} 184 ${meniscusY.toFixed(1)}`}
                    fill="none"
                    stroke="var(--accent-equilibrium)"
                    strokeWidth={1.6}
                  />
                </g>

                {/* Animated Solute Dots (positions owned solely by GSAP) */}
                {dotTargets.map((pt, idx) => (
                  <circle
                    key={idx}
                    ref={(el) => {
                      dotRefs.current[idx] = el;
                    }}
                    cx={0}
                    cy={0}
                    r={3.3}
                    fill={pt.inOrganic ? 'var(--accent-warn)' : 'var(--accent-equilibrium)'}
                    stroke="var(--bg-solid)"
                    strokeWidth={0.7}
                  />
                ))}

                {/* Glass Stopper */}
                <path
                  d="M118 24 L142 24 L139 40 L121 40 Z"
                  fill="var(--bg-solid)"
                  stroke="var(--ink)"
                  strokeWidth={1.6}
                />
                {/* Funnel Glass Outline */}
                <path
                  d="M118 40 L118 58 C84 82 74 114 96 146 L122 194 L122 238 L138 238 L138 194 L164 146 C186 114 176 82 144 58 L144 40"
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                />
                {/* Stopcock */}
                <line x1={112} y1={214} x2={152} y2={214} stroke="var(--ink)" strokeWidth={2.4} strokeLinecap="round" />
                <rect x={121} y={209} width={18} height={10} rx={2.5} fill="var(--bg-solid)" stroke="var(--ink)" strokeWidth={1.4} />
                <circle cx={153} cy={214} r={3.5} fill="var(--accent-equilibrium)" />
              </g>

              {/* Layer Annotations */}
              <text x={6} y={Math.max(92, (80 + meniscusY) / 2)} fill="var(--accent-warn)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
                {zh ? '有机相' : 'Organic'}
              </text>
              <text x={6} y={Math.max(105, (80 + meniscusY) / 2 + 12)} fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9">
                {stagesN > 1 ? `${stagesN} × ${portionVol.toFixed(1)} cm³` : `${portionVol.toFixed(1)} cm³`}
              </text>

              <text x={6} y={Math.min(182, (meniscusY + 194) / 2)} fill="var(--accent-equilibrium)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
                {zh ? '水相' : 'Aqueous'}
              </text>
              <text x={6} y={Math.min(194, (meniscusY + 194) / 2 + 12)} fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9">
                {vAq} cm³
              </text>

              <text x={130} y={260} textAnchor="middle" fill="var(--ink-secondary)" fontFamily="var(--font-mono)" fontSize="10.5">
                {zh
                  ? `累计萃入有机相 ${activeResult.efficiencyPct.toFixed(1)}% (${stagesN} 级)`
                  : `Total extracted: ${activeResult.efficiencyPct.toFixed(1)}% (${stagesN} stage${stagesN > 1 ? 's' : ''})`}
              </text>
            </svg>

            {/* Side-by-Side Yield Comparison Bar Chart (1×V vs 2×V/2 vs 3×V/3 vs 4×V/4) */}
            <svg viewBox="0 0 290 210" role="group" aria-label={zh ? '1 至 4 级萃取效率对比柱状图' : 'Extraction yield comparison across 1 to 4 stages'}>
              <text
                x={145}
                y={16}
                textAnchor="middle"
                fill="var(--ink)"
                fontFamily="var(--font-mono)"
                fontSize="10.5"
                fontWeight="600"
              >
                {zh ? '等总体积多级萃取效率对比 (%)' : 'Extraction Yield Comparison (%)'}
              </text>

              {/* Horizontal Reference Grid (0%, 50%, 100%) */}
              {[0, 50, 100].map((pct) => {
                const y = 152 - (pct / 100) * 110;
                return (
                  <g key={pct}>
                    <line x1={34} y1={y} x2={278} y2={y} stroke="var(--rule)" strokeWidth={0.9} strokeDasharray={pct === 0 ? undefined : '3 3'} />
                    <text x={29} y={y + 3} textAnchor="end" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9">
                      {pct}%
                    </text>
                  </g>
                );
              })}

              {/* Bars */}
              {comparisons.map((bar, idx) => {
                const cx = 58 + idx * 62;
                const isSelected = bar.n === stagesN;
                const barY = 152 - (bar.efficiencyPct / 100) * 110;
                return (
                  <g
                    key={bar.n}
                    role="button"
                    tabIndex={0}
                    aria-label={zh ? `选择 ${bar.n} 级萃取 (${bar.efficiencyPct.toFixed(1)}%)` : `Select ${bar.n} extraction stages (${bar.efficiencyPct.toFixed(1)}%)`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setStagesN(bar.n)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setStagesN(bar.n);
                      }
                    }}
                  >
                    <rect
                      ref={(el) => {
                        barRefs.current[idx] = el;
                      }}
                      x={cx - 17}
                      y={42}
                      width={34}
                      height={110}
                      rx={4}
                      fill={
                        isSelected
                          ? 'var(--accent-equilibrium)'
                          : 'color-mix(in srgb, var(--accent-equilibrium) 18%, var(--bg-solid))'
                      }
                      stroke="var(--accent-equilibrium)"
                      strokeWidth={isSelected ? 1.8 : 1.1}
                    />
                    <text
                      x={cx}
                      y={Math.max(36, barY - 6)}
                      textAnchor="middle"
                      fill={isSelected ? 'var(--accent-equilibrium)' : 'var(--ink-secondary)'}
                      stroke="var(--bg-solid)"
                      strokeWidth={3}
                      paintOrder="stroke"
                      strokeLinejoin="round"
                      fontFamily="var(--font-mono)"
                      fontSize="10"
                      fontWeight="600"
                    >
                      {bar.efficiencyPct.toFixed(1)}%
                    </text>
                    <text
                      x={cx}
                      y={168}
                      textAnchor="middle"
                      fill={isSelected ? 'var(--ink)' : 'var(--ink-secondary)'}
                      fontFamily="var(--font-mono)"
                      fontSize="10.5"
                      fontWeight={isSelected ? '700' : '500'}
                    >
                      {bar.label}
                    </text>
                    <text
                      x={cx}
                      y={182}
                      textAnchor="middle"
                      fill="var(--ink-muted)"
                      fontFamily="var(--font-mono)"
                      fontSize="9.5"
                    >
                      {bar.extractedMass.toFixed(2)} g
                    </text>
                  </g>
                );
              })}

              <text x={145} y={201} textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
                {zh ? '点击柱形直接切换萃取级数 n' : 'Click any bar to switch stage count n'}
              </text>
            </svg>
          </div>

          {/* Stage-by-Stage Extraction Table */}
          <div className="lab-control-group" style={{ gap: 6 }}>
            <div className="lab-control-row">
              <span className="lab-control-label">
                {zh ? `逐级萃取明细（每级用 ${portionVol.toFixed(1)} cm³ 新鲜有机相）` : `Stage-by-Stage Ledger (${portionVol.toFixed(1)} cm³ fresh organic per stage)`}
              </span>
              {stagesN > 1 && (
                <span className="mono" style={{ fontSize: 11.5, color: 'var(--accent-ok)', fontWeight: 600 }}>
                  {zh ? `较 1×V 多提 +${singleGainPct.toFixed(1)}%` : `+${singleGainPct.toFixed(1)}% vs 1×V`}
                </span>
              )}
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, fontFamily: 'var(--font-mono)' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--rule-strong)', color: 'var(--ink-muted)' }}>
                    <th style={{ textAlign: 'left', padding: '4px 6px' }}>{zh ? '级数' : 'Stage'}</th>
                    <th style={{ textAlign: 'right', padding: '4px 6px' }}>{zh ? '本级初始水相' : 'Start Aq (g)'}</th>
                    <th style={{ textAlign: 'right', padding: '4px 6px' }}>{zh ? '本级萃出' : 'Extracted (g)'}</th>
                    <th style={{ textAlign: 'right', padding: '4px 6px' }}>{zh ? '剩余水相' : 'Left Aq (g)'}</th>
                    <th style={{ textAlign: 'right', padding: '4px 6px' }}>{zh ? '累计收率' : 'Cum. Yield'}</th>
                  </tr>
                </thead>
                <tbody>
                  {activeResult.stages.map((st) => (
                    <tr key={st.stage} style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '4px 6px', fontWeight: 600 }}>#{st.stage}</td>
                      <td style={{ textAlign: 'right', padding: '4px 6px' }}>{st.startAq.toFixed(3)} g</td>
                      <td style={{ textAlign: 'right', padding: '4px 6px', color: 'var(--accent-warn)', fontWeight: 600 }}>
                        +{st.extractedThisStage.toFixed(3)} g
                      </td>
                      <td style={{ textAlign: 'right', padding: '4px 6px', color: 'var(--accent-equilibrium)' }}>
                        {st.remainingAq.toFixed(3)} g
                      </td>
                      <td style={{ textAlign: 'right', padding: '4px 6px', fontWeight: 600 }}>
                        {st.cumulativePct.toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Parameter Sliders & Readouts */}
        <div className="lab-controls">
          {/* Stage Count Selector */}
          <div className="lab-control-group">
            <div className="lab-control-row">
              <span className="lab-control-label">{zh ? '萃取次数 n（总溶剂等分）' : 'Extraction Stages n (equal portions)'}</span>
              <span className="lab-control-val">
                {stagesN} × {(vOrg / stagesN).toFixed(1)} cm³
              </span>
            </div>
            <div className="lab-preset-row">
              {STAGE_OPTIONS.map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`lab-pill${stagesN === n ? ' is-active' : ''}`}
                  onClick={() => setStagesN(n)}
                >
                  {n === 1 ? 'n = 1 (1×V)' : `n = ${n} (${n}×V/${n})`}
                </button>
              ))}
            </div>
          </div>

          {/* Kpc, m0, Vaq, Vorg Sliders */}
          <div className="lab-control-group">
            <div className="lab-control-row">
              <span className="lab-control-label">
                {zh ? '分配系数 Kpc = [org]/[aq]' : 'Partition Coefficient Kpc = [org]/[aq]'}
              </span>
              <span className="lab-control-val">{formatKpc(kpc)}</span>
            </div>
            <input
              type="range"
              className="chem-slider"
              min={LOG_KPC_MIN}
              max={LOG_KPC_MAX}
              step={0.01}
              value={kpcLogVal}
              aria-label={zh ? '分配系数 Kpc（对数刻度）' : 'Partition coefficient Kpc (logarithmic scale)'}
              aria-valuetext={`Kpc = ${formatKpc(kpc)}`}
              onChange={(e) => setKpc(roundKpcFromLog(parseFloat(e.target.value)))}
            />
            <div
              className="mono"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 10.5,
                color: 'var(--ink-muted)',
                marginTop: -2,
              }}
            >
              <span>0.05 (aq)</span>
              <span>{zh ? '对数刻度 log₁₀' : 'log₁₀ scale'}</span>
              <span>~89 (org)</span>
            </div>

            <div className="lab-control-row" style={{ marginTop: 6 }}>
              <span className="lab-control-label">{zh ? '初始溶质质量 m₀' : 'Initial Solute Mass m₀'}</span>
              <span className="lab-control-val">{m0.toFixed(1)} g</span>
            </div>
            <input
              type="range"
              className="chem-slider"
              min={0.5}
              max={10}
              step={0.5}
              value={m0}
              aria-label={zh ? '初始溶质质量 (g)' : 'Initial solute mass in grams'}
              onChange={(e) => setM0(parseFloat(e.target.value))}
            />

            <div className="lab-control-row" style={{ marginTop: 6 }}>
              <span className="lab-control-label">{zh ? '水相体积 V(aq)' : 'Aqueous Volume V(aq)'}</span>
              <span className="lab-control-val">{vAq} cm³</span>
            </div>
            <input
              type="range"
              className="chem-slider"
              min={20}
              max={100}
              step={5}
              value={vAq}
              aria-label={zh ? '水相体积 (cm³)' : 'Aqueous volume in cm³'}
              onChange={(e) => setVAq(parseFloat(e.target.value))}
            />

            <div className="lab-control-row" style={{ marginTop: 6 }}>
              <span className="lab-control-label">{zh ? '有机相总体积 V(org)' : 'Total Organic Volume V(org)'}</span>
              <span className="lab-control-val">{vOrg} cm³</span>
            </div>
            <input
              type="range"
              className="chem-slider"
              min={20}
              max={100}
              step={5}
              value={vOrg}
              aria-label={zh ? '有机相总体积 (cm³)' : 'Total organic solvent volume in cm³'}
              onChange={(e) => setVOrg(parseFloat(e.target.value))}
            />
          </div>

          {/* Readouts */}
          <div className="lab-readout-grid">
            <div className="lab-readout">
              <span className="lab-readout-label">{zh ? '总提取质量' : 'Total Extracted'}</span>
              <span className="lab-readout-val" style={{ color: 'var(--accent-warn)' }}>
                {activeResult.extractedMass.toFixed(3)} g
              </span>
            </div>
            <div className="lab-readout">
              <span className="lab-readout-label">{zh ? '水相残留' : 'Remaining in Aq'}</span>
              <span className="lab-readout-val" style={{ color: 'var(--accent-equilibrium)' }}>
                {activeResult.remainingMass.toFixed(3)} g
              </span>
            </div>
            <div className="lab-readout">
              <span className="lab-readout-label">{zh ? '总提取率' : 'Extraction Yield'}</span>
              <span className="lab-readout-val">{activeResult.efficiencyPct.toFixed(1)}%</span>
            </div>
            <div className="lab-readout">
              <span className="lab-readout-label">{zh ? '单级滞留比 r' : 'Stage Retention r'}</span>
              <span className="lab-readout-val">{activeResult.retainRatio.toFixed(3)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
