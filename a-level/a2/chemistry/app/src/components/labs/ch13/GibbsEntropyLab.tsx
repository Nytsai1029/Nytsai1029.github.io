import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Activity, Flame } from 'lucide-react';
import { useI18n } from '../../../context/I18nContext';
import type { BilingualText } from '../../../types/chemistry';

gsap.registerPlugin(useGSAP);

type GibbsTab = 'phase-space' | 'st-curve';

interface ReactionPreset {
  id: string;
  label: string;
  equation: string;
  dH: number; // kJ mol-1
  dS: number; // J K-1 mol-1
  defaultT: number; // K
  note: BilingualText;
}

const REACTION_PRESETS: ReactionPreset[] = [
  {
    id: 'caco3',
    label: 'CaCO₃ → CaO + CO₂',
    equation: 'CaCO₃(s) → CaO(s) + CO₂(g)',
    dH: 178,
    dS: 161,
    defaultT: 1150,
    note: {
      zh: '吸热且熵增（Δn_gas = +1）：室温不可行，仅在 T > 1106 K 的高温窑炉中自发分解。',
      en: 'Endothermic with ΔS > 0 (Δn_gas = +1): feasible only above Tc = 1106 K in a lime kiln.',
    },
  },
  {
    id: 'h2-cl2',
    label: 'H₂ + Cl₂ → 2HCl',
    equation: 'H₂(g) + Cl₂(g) → 2HCl(g)',
    dH: -185,
    dS: 20,
    defaultT: 298,
    note: {
      zh: '放热且微熵增（ΔH < 0, ΔS > 0）：在一切温度下均满足 ΔG⊖ < 0（全温度可行）。',
      en: 'Exothermic with ΔS > 0: ΔG⊖ remains negative at every temperature (always feasible).',
    },
  },
  {
    id: 'nh4no3',
    label: 'NH₄NO₃(s) → aq',
    equation: 'NH₄NO₃(s) + aq → NH₄⁺(aq) + NO₃⁻(aq)',
    dH: 26,
    dS: 109,
    defaultT: 298,
    note: {
      zh: '冷敷袋原理：虽然溶解吸热（+26），但临界温度 Tc = 239 K < 298 K，室温下仍可自发溶解！',
      en: 'Cold-pack thermodynamics: endothermic (+26), yet Tc = 239 K < 298 K so dissolution is spontaneous at room temperature.',
    },
  },
  {
    id: 'fe2o3-co',
    label: 'Fe₂O₃ + 3CO',
    equation: 'Fe₂O₃(s) + 3CO(g) → 2Fe(s) + 3CO₂(g)',
    dH: -25,
    dS: 15,
    defaultT: 1000,
    note: {
      zh: '高炉炼铁主反应：微放热且微熵增，全温度范围热力学可行，高温仅用于提高反应速率。',
      en: 'Blast-furnace reduction: ΔH < 0 and ΔS > 0 make it feasible at all temperatures; heat is supplied for kinetics.',
    },
  },
  {
    id: 'haber',
    label: 'N₂ + 3H₂ → 2NH₃',
    equation: 'N₂(g) + 3H₂(g) → 2NH₃(g)',
    dH: -92,
    dS: -199,
    defaultT: 400,
    note: {
      zh: '放热但熵减（Δn_gas = −2）：仅在 T < 462 K 低温段可行，温度过高则 −TΔS 为大正值使反应不可行。',
      en: 'Exothermic but ΔS < 0 (Δn_gas = −2): feasible only below Tc = 462 K before +|TΔS| dominates.',
    },
  },
];

type PhaseState = 'solid' | 'melting' | 'liquid' | 'boiling' | 'gas';

interface STSample {
  progress: number;
  T: number;
  S: number;
  phase: PhaseState;
  phaseFrac: number;
}

/** Map continuous heating progress u ∈ [0, 100] onto an authentic H2O S–T curve */
function sampleSTCurve(u: number): STSample {
  const clamped = Math.max(0, Math.min(100, u));
  if (clamped <= 32) {
    const f = clamped / 32;
    const T = f * 273;
    const S = 41.0 * Math.pow(f, 0.82);
    return { progress: clamped, T, S, phase: 'solid', phaseFrac: f };
  }
  if (clamped <= 42) {
    const f = (clamped - 32) / 10;
    return { progress: clamped, T: 273, S: 41.0 + f * 22.0, phase: 'melting', phaseFrac: f };
  }
  if (clamped <= 64) {
    const f = (clamped - 42) / 22;
    const T = 273 + f * (373 - 273);
    const S = 63.0 + f * 23.5;
    return { progress: clamped, T, S, phase: 'liquid', phaseFrac: f };
  }
  if (clamped <= 82) {
    const f = (clamped - 64) / 18;
    return { progress: clamped, T: 373, S: 86.5 + f * 109.0, phase: 'boiling', phaseFrac: f };
  }
  const f = (clamped - 82) / 18;
  const T = 373 + f * (500 - 373);
  const S = 195.5 + f * 11.5;
  return { progress: clamped, T, S, phase: 'gas', phaseFrac: f };
}

// Deterministic particle anchors for 16 molecules across solid / liquid / gas regimes
const PARTICLES = Array.from({ length: 16 }, (_, i) => {
  const row = Math.floor(i / 4);
  const col = i % 4;
  // Ordered 4x4 lattice near bottom of 240x210 box
  const solidX = 66 + col * 36;
  const solidY = 114 + row * 24;
  // Disordered dense liquid cluster in lower half
  const liqOffsets = [
    [42, 134], [78, 126], [116, 132], [154, 128],
    [194, 136], [56, 156], [96, 152], [134, 158],
    [176, 154], [206, 164], [38, 178], [76, 176],
    [114, 182], [152, 178], [190, 184], [132, 114],
  ];
  // Widely dispersed gas positions filling full chamber
  const gasPositions = [
    [36, 32], [96, 26], [164, 38], [212, 30],
    [52, 74], [126, 68], [196, 82], [28, 118],
    [88, 114], [154, 108], [214, 126], [46, 162],
    [110, 156], [174, 164], [208, 186], [76, 192],
  ];
  return {
    id: i,
    solidX,
    solidY,
    liqX: liqOffsets[i][0],
    liqY: liqOffsets[i][1],
    gasX: gasPositions[i][0],
    gasY: gasPositions[i][1],
    dx: ((i * 37) % 23) - 11,
    dy: ((i * 53) % 21) - 10,
  };
});

export const GibbsEntropyLab: React.FC = () => {
  const { lang, pick } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);

  const [tab, setTab] = useState<GibbsTab>('phase-space');

  // Tab 1 state
  const [activePresetId, setActivePresetId] = useState<string>('caco3');
  const [dH, setDH] = useState<number>(178);
  const [dS, setDS] = useState<number>(161);
  const [tempK, setTempK] = useState<number>(1150);

  // Tab 2 state (continuous progress u ∈ [0, 100])
  const [stProgress, setStProgress] = useState<number>(74);
  const stSample = useMemo(() => sampleSTCurve(stProgress), [stProgress]);

  const selectPreset = (p: ReactionPreset) => {
    setActivePresetId(p.id);
    setDH(p.dH);
    setDS(p.dS);
    setTempK(p.defaultT);
  };

  // Tab 1 thermodynamics (strict 3-way CIE criterion: ΔG⊖ < 0 feasible, = 0 equilibrium, > 0 not feasible)
  const dSkJ = dS / 1000;
  const tdS = tempK * dSkJ;
  const dG = dH - tdS;
  const dGMilli = 1000 * dH - tempK * dS;
  const feasibilityState: 'feasible' | 'equilibrium' | 'non-feasible' =
    dGMilli < 0 ? 'feasible' : dGMilli === 0 ? 'equilibrium' : 'non-feasible';
  const stateColor =
    feasibilityState === 'feasible'
      ? 'var(--accent-ok)'
      : feasibilityState === 'equilibrium'
        ? 'var(--accent-warn)'
        : 'var(--accent)';
  const stateSoftBg =
    feasibilityState === 'feasible'
      ? 'var(--accent-ok-soft)'
      : feasibilityState === 'equilibrium'
        ? 'var(--accent-warn-soft)'
        : 'var(--accent-soft)';
  const formattedDG = dGMilli === 0 ? '0.0' : dG > 0 ? `+${dG.toFixed(1)}` : dG.toFixed(1);

  // Crossover temperature Tc where ΔG = 0 (only physically positive if dH & dS have same sign and dS != 0)
  const crossoverK = useMemo(() => {
    if (dS === 0) return null;
    const tc = dH / (dS / 1000);
    return tc > 0 ? tc : null;
  }, [dH, dS]);

  const quadrant = useMemo(() => {
    if (dH === 0 && dS === 0) return null;
    if (dH <= 0 && dS >= 0) return 'always';
    if (dH < 0 && dS < 0) return 'lowT';
    if (dH > 0 && dS > 0) return 'highT';
    return 'never';
  }, [dH, dS]);

  // Tab 1 SVG coordinates: T ∈ [0, 1500], ΔG ∈ [-450, +450]
  const gPlotL = 62;
  const gPlotR = 576;
  const gPlotT = 26;
  const gPlotB = 292;
  const gZeroY = (gPlotT + gPlotB) / 2;
  const xForT = (t: number) => gPlotL + (t / 1500) * (gPlotR - gPlotL);
  const yForG = (g: number) => gZeroY - (g / 450) * ((gPlotB - gPlotT) / 2);

  const lineStartY = yForG(dH);
  const lineEndY = yForG(dH - 1500 * dSkJ);
  const clampedCursorG = Math.max(-440, Math.min(440, dG));

  // Tab 2 S–T SVG path
  const stPlotL = 52;
  const stPlotR = 358;
  const stPlotT = 26;
  const stPlotB = 232;
  const xForST = (t: number) => stPlotL + (t / 520) * (stPlotR - stPlotL);
  const yForS = (s: number) => stPlotB - (s / 225) * (stPlotB - stPlotT);

  const stFullPath = useMemo(() => {
    const pts: string[] = [];
    for (let u = 0; u <= 100; u += 1) {
      const sp = sampleSTCurve(u);
      pts.push(`${u === 0 ? 'M' : 'L'} ${xForST(sp.T).toFixed(1)} ${yForS(sp.S).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  // GSAP animations for Tab 2 particle microstate box (GPU transforms only, zero leaked tweens, zero snap-back)
  const particleJitterRef = useRef<gsap.core.Tween[]>([]);
  const particleInitRef = useRef(false);

  useEffect(() => {
    if (tab !== 'st-curve') {
      particleJitterRef.current.forEach((tw) => tw.kill());
      particleJitterRef.current = [];
      particleInitRef.current = false;
      return;
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const phase = stSample.phase;
    const frac = stSample.phaseFrac;

    const computeTarget = (p: (typeof PARTICLES)[number]) => {
      if (phase === 'solid') return { x: p.solidX, y: p.solidY };
      if (phase === 'melting') {
        return {
          x: p.solidX + (p.liqX - p.solidX) * frac,
          y: p.solidY + (p.liqY - p.solidY) * frac,
        };
      }
      if (phase === 'liquid') return { x: p.liqX, y: p.liqY };
      if (phase === 'boiling') {
        const escaped = p.id < Math.round(frac * 16);
        return escaped ? { x: p.gasX, y: p.gasY } : { x: p.liqX, y: p.liqY };
      }
      return { x: p.gasX, y: p.gasY };
    };

    const amp =
      phase === 'solid'
        ? 1.5 + frac * 2.5
        : phase === 'melting'
          ? 4.5
          : phase === 'liquid'
            ? 7.5
            : phase === 'boiling'
              ? 13
              : 18;
    const dur = phase === 'solid' ? 0.45 : phase === 'liquid' ? 1.15 : 0.72;

    particleJitterRef.current.forEach((tw) => tw.kill());
    particleJitterRef.current = [];

    PARTICLES.forEach((p) => {
      const anchor = containerRef.current?.querySelector(`[data-particle-anchor="${p.id}"]`);
      const jitter = containerRef.current?.querySelector(`[data-particle-jitter="${p.id}"]`);
      if (!anchor || !jitter) return;
      const target = computeTarget(p);

      if (!particleInitRef.current || reduce) {
        gsap.set(anchor, { x: target.x, y: target.y });
      } else {
        gsap.to(anchor, {
          x: target.x,
          y: target.y,
          duration: 0.34,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }

      if (reduce) {
        gsap.set(jitter, { x: 0, y: 0 });
      } else {
        const tw = gsap.to(jitter, {
          x: (p.dx / 11) * amp,
          y: (p.dy / 10) * amp,
          duration: dur + (p.id % 5) * 0.09,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          overwrite: 'auto',
        });
        particleJitterRef.current.push(tw);
      }
    });

    particleInitRef.current = true;
  }, [tab, stSample.phase, Math.round(stSample.phaseFrac * 8)]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const paused = !entry.isIntersecting;
        particleJitterRef.current.forEach((tw) => tw.paused(paused));
      },
      { threshold: 0.01 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      particleJitterRef.current.forEach((tw) => tw.kill());
      particleJitterRef.current = [];
    };
  }, []);

  const phaseMeta: Record<PhaseState, { title: BilingualText; badge: BilingualText; desc: BilingualText }> = {
    solid: {
      title: { zh: '固态冰晶 · Solid Lattice', en: 'Solid Crystal Lattice' },
      badge: { zh: '有序微幅振动', en: 'Ordered lattice vibrations' },
      desc: {
        zh: '水分子被氢键锁定在晶格格点上，只能在平衡位置附近微幅振动，排列方式数少，熵值 S 较低且随 T 缓慢上升。',
        en: 'Molecules vibrate about fixed lattice sites; few microstates exist, so S starts low and rises gently with T.',
      },
    },
    melting: {
      title: { zh: '熔化相变 · Melting (Tm = 273 K)', en: 'Melting Transition (Tm = 273 K)' },
      badge: { zh: 'ΔSfus = +22.0 J K⁻¹ mol⁻¹', en: 'ΔSfus = +22.0 J K⁻¹ mol⁻¹' },
      desc: {
        zh: '恒温 273 K 下长程晶格坍塌，分子开始相对滑移，S 出现中等垂直跃升 ΔSfus。',
        en: 'At constant 273 K, long-range crystal order breaks down, producing a moderate vertical jump ΔSfus.',
      },
    },
    liquid: {
      title: { zh: '液态水 · Liquid Phase', en: 'Liquid Phase' },
      badge: { zh: '近邻密排滑移', en: 'Mobile condensed packing' },
      desc: {
        zh: '分子可在液相体积内自由平动与旋转，但仍受分子间氢键束缚、间距紧密。',
        en: 'Molecules translate and rotate freely yet remain densely packed under intermolecular attractions.',
      },
    },
    boiling: {
      title: { zh: '汽化沸腾 · Boiling (Tb = 373 K)', en: 'Boiling Transition (Tb = 373 K)' },
      badge: { zh: 'ΔSvap = +109.0 J K⁻¹ mol⁻¹ (≈ 5× ΔSfus)', en: 'ΔSvap = +109.0 J K⁻¹ mol⁻¹ (≈ 5× ΔSfus)' },
      desc: {
        zh: '分子间作用力彻底断裂、气体体积剧烈膨胀上千倍，粒子与能量排列方式数暴增，因此 ΔSvap 远大于 ΔSfus！',
        en: 'Intermolecular forces break completely and volume expands massively, causing ΔSvap ≫ ΔSfus (~5× larger)!',
      },
    },
    gas: {
      title: { zh: '水蒸气 · Gas Phase', en: 'Gas Phase' },
      badge: { zh: '全容器高速随机运动', en: 'Full-volume rapid motion' },
      desc: {
        zh: '气体分子占据整个容器空间并高速无规运动，拥有最多的粒子与能量微态排列方式，熵值最高。',
        en: 'Gas molecules occupy the entire vessel at high speed, maximising particle and energy arrangements.',
      },
    },
  };

  const activePreset = REACTION_PRESETS.find((r) => r.id === activePresetId);

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Clean 2-tab bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <div className="lab-preset-row" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'phase-space'}
            className={`lab-pill${tab === 'phase-space' ? ' is-active' : ''}`}
            onClick={() => setTab('phase-space')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Activity size={13} />
            <span>{lang === 'zh' ? 'ΔG⊖(T) 相空间曲线' : 'ΔG⊖(T) Phase Space Plotter'}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'st-curve'}
            className={`lab-pill${tab === 'st-curve' ? ' is-active' : ''}`}
            onClick={() => setTab('st-curve')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Flame size={13} />
            <span>{lang === 'zh' ? 'S–T 相变阶梯与微态箱' : 'S–T Phase Curve & Microstates'}</span>
          </button>
        </div>

        <span className="mono" style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
          {tab === 'phase-space' ? 'ΔG⊖ = ΔH⊖ − TΔS⊖ (kJ mol⁻¹)' : 'H₂O: ΔSvap (+109) ≫ ΔSfus (+22)'}
        </span>
      </div>

      {tab === 'phase-space' ? (
        <>
          {/* CIE reaction presets */}
          <div className="lab-preset-row" role="group" aria-label={lang === 'zh' ? 'CIE 典型反应预设' : 'CIE reaction presets'}>
            {REACTION_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`lab-pill${activePresetId === p.id ? ' is-active' : ''}`}
                onClick={() => selectPreset(p)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="lab-split">
            {/* Interactive SVG ΔG⊖ vs T Line Chart */}
            <div className="lab-stage" style={{ padding: 12 }}>
              <svg
                viewBox="0 0 600 330"
                role="img"
                aria-label={lang === 'zh' ? '标准吉布斯自由能变随温度变化图像' : 'Standard Gibbs free energy change versus temperature plot'}
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                <defs>
                  <clipPath id="gibbs-plot-clip">
                    <rect x={gPlotL} y={gPlotT} width={gPlotR - gPlotL} height={gPlotB - gPlotT} />
                  </clipPath>
                </defs>

                {/* Shaded feasible half-plane ΔG < 0 */}
                <rect
                  x={gPlotL}
                  y={gZeroY}
                  width={gPlotR - gPlotL}
                  height={gPlotB - gZeroY}
                  fill="var(--accent-ok-soft)"
                />
                <text
                  x={gPlotR - 10}
                  y={gPlotB - 10}
                  textAnchor="end"
                  fontSize={10}
                  fontWeight={700}
                  fontFamily="var(--font-mono)"
                  fill="var(--accent-ok)"
                >
                  {lang === 'zh' ? '热力学可行区 · FEASIBLE (ΔG⊖ < 0)' : 'FEASIBLE REGION (ΔG⊖ < 0)'}
                </text>
                <text
                  x={gPlotR - 10}
                  y={gPlotT + 16}
                  textAnchor="end"
                  fontSize={10}
                  fontFamily="var(--font-mono)"
                  fill="var(--ink-muted)"
                >
                  {lang === 'zh' ? '不可行区 · NON-FEASIBLE (ΔG⊖ > 0)' : 'NON-FEASIBLE (ΔG⊖ > 0)'}
                </text>

                {/* Horizontal Y grid & labels */}
                {[-400, -200, 0, 200, 400].map((gv) => {
                  const y = yForG(gv);
                  const isZero = gv === 0;
                  return (
                    <g key={gv}>
                      <line
                        x1={gPlotL}
                        y1={y}
                        x2={gPlotR}
                        y2={y}
                        stroke={isZero ? 'var(--ink-secondary)' : 'var(--rule)'}
                        strokeWidth={isZero ? 1.5 : 0.8}
                        strokeDasharray={isZero ? undefined : '3 4'}
                      />
                      <text x={gPlotL - 8} y={y + 4} textAnchor="end" fontSize={10} fontFamily="var(--font-mono)" fill={isZero ? 'var(--ink)' : 'var(--ink-muted)'}>
                        {gv > 0 ? `+${gv}` : gv}
                      </text>
                    </g>
                  );
                })}

                {/* Vertical T grid & labels */}
                {[0, 300, 600, 900, 1200, 1500].map((tv) => {
                  const x = xForT(tv);
                  return (
                    <g key={tv}>
                      <line x1={x} y1={gPlotT} x2={x} y2={gPlotB} stroke="var(--rule)" strokeWidth={0.8} strokeDasharray="3 4" />
                      <text x={x} y={gPlotB + 17} textAnchor="middle" fontSize={10} fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
                        {tv}
                      </text>
                    </g>
                  );
                })}

                {/* Axes border */}
                <line x1={gPlotL} y1={gPlotT} x2={gPlotL} y2={gPlotB} stroke="var(--ink-secondary)" strokeWidth={1.3} />
                <line x1={gPlotL} y1={gPlotB} x2={gPlotR} y2={gPlotB} stroke="var(--ink-secondary)" strokeWidth={1.3} />

                <text x={(gPlotL + gPlotR) / 2} y={322} textAnchor="middle" fontSize={11} fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
                  {lang === 'zh' ? '温度 T / K' : 'Temperature T / K'}
                </text>
                <text
                  x={16}
                  y={(gPlotT + gPlotB) / 2}
                  textAnchor="middle"
                  fontSize={11}
                  fontFamily="var(--font-mono)"
                  fill="var(--ink-secondary)"
                  transform={`rotate(-90 16 ${(gPlotT + gPlotB) / 2})`}
                >
                  ΔG⊖ / kJ mol⁻¹
                </text>

                {/* Clipped ΔG⊖(T) straight line */}
                <g clipPath="url(#gibbs-plot-clip)">
                  <line
                    x1={xForT(0)}
                    y1={lineStartY}
                    x2={xForT(1500)}
                    y2={lineEndY}
                    stroke={stateColor}
                    strokeWidth={2.6}
                  />
                </g>

                {/* Y-intercept dot at (0, ΔH) */}
                <circle cx={gPlotL} cy={yForG(dH)} r={4} fill="var(--ink)" />
                <text
                  x={gPlotL + 7}
                  y={yForG(dH) + (dH > 220 ? 14 : -7)}
                  fontSize={10}
                  fontFamily="var(--font-mono)"
                  fill="var(--ink-secondary)"
                  stroke="var(--bg-solid)"
                  strokeWidth={3.2}
                  paintOrder="stroke"
                  strokeLinejoin="round"
                >
                  c = ΔH⊖ ({dH > 0 ? `+${dH}` : dH})
                </text>

                {/* Crossover T = ΔH/ΔS dashed guide line (below active point) */}
                {crossoverK !== null && crossoverK > 0 && crossoverK < 1500 && (
                  <line
                    x1={xForT(crossoverK)}
                    y1={gPlotT + 6}
                    x2={xForT(crossoverK)}
                    y2={gPlotB}
                    stroke="var(--accent-exam)"
                    strokeWidth={1.2}
                    strokeDasharray="4 3"
                  />
                )}

                {/* Active T cursor vertical guide */}
                <line
                  x1={xForT(tempK)}
                  y1={gPlotT}
                  x2={xForT(tempK)}
                  y2={gPlotB}
                  stroke={stateColor}
                  strokeWidth={1.3}
                  strokeDasharray="3 3"
                />

                {/* Topmost Layer: Crossover marker & opaque Tc badge */}
                {crossoverK !== null && crossoverK > 0 && crossoverK < 1500 && (
                  <g>
                    <circle
                      cx={xForT(crossoverK)}
                      cy={gZeroY}
                      r={5.5}
                      fill="var(--bg-solid)"
                      stroke="var(--accent-exam)"
                      strokeWidth={2.2}
                    />
                    <rect
                      x={Math.min(gPlotR - 98, Math.max(gPlotL + 4, xForT(crossoverK) - 47))}
                      y={gZeroY - 31}
                      width={94}
                      height={21}
                      rx={10.5}
                      fill="var(--bg-solid)"
                      stroke="var(--accent-exam)"
                      strokeWidth={1.2}
                    />
                    <text
                      x={Math.min(gPlotR - 51, Math.max(gPlotL + 51, xForT(crossoverK)))}
                      y={gZeroY - 17}
                      textAnchor="middle"
                      fontSize={10.2}
                      fontWeight={700}
                      fontFamily="var(--font-mono)"
                      fill="var(--accent-exam)"
                    >
                      Tc = {Math.round(crossoverK)} K
                    </text>
                  </g>
                )}

                {/* Topmost Layer: Active cursor point & readable readout */}
                <circle
                  cx={xForT(tempK)}
                  cy={yForG(clampedCursorG)}
                  r={6.2}
                  fill={stateColor}
                  stroke="var(--bg-solid)"
                  strokeWidth={2.2}
                />
                <text
                  x={xForT(tempK) + (tempK > 1180 ? -10 : 10)}
                  y={yForG(clampedCursorG) + (clampedCursorG > 320 ? 18 : -10)}
                  textAnchor={tempK > 1180 ? 'end' : 'start'}
                  fontSize={11}
                  fontWeight={700}
                  fontFamily="var(--font-mono)"
                  fill={stateColor}
                  stroke="var(--bg-solid)"
                  strokeWidth={4}
                  paintOrder="stroke"
                  strokeLinejoin="round"
                >
                  {formattedDG} kJ mol⁻¹
                </text>
              </svg>

              {/* Live kJ/J Unit Conversion Strip */}
              <div
                style={{
                  marginTop: 8,
                  padding: '8px 10px',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--rule)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11.8,
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 6,
                }}
              >
                <span>
                  ΔG⊖ = ({dH > 0 ? `+${dH}` : dH}) − {tempK} × ({dS > 0 ? `+${dS}` : dS} / 1000) ={' '}
                  <strong style={{ color: stateColor }}>
                    {formattedDG} kJ mol⁻¹
                  </strong>
                </span>
                <span style={{ color: 'var(--ink-muted)', fontSize: 11 }}>
                  {lang === 'zh' ? '斜率' : 'gradient'} = −ΔS⊖ = {(-dSkJ).toFixed(3)} kJ K⁻¹ mol⁻¹
                </span>
              </div>
            </div>

            {/* Right controls: Sliders + 4-quadrant indicator */}
            <div className="lab-controls">
              {/* Sliders */}
              <div className="lab-control-group">
                <div className="lab-control-row">
                  <span className="lab-control-label">ΔH⊖ ({lang === 'zh' ? '焓变' : 'Enthalpy'})</span>
                  <span className="lab-control-val">{dH > 0 ? `+${dH}` : dH} kJ mol⁻¹</span>
                </div>
                <input
                  type="range"
                  className="chem-slider"
                  min={-300}
                  max={300}
                  step={1}
                  value={dH}
                  onChange={(e) => {
                    setActivePresetId('custom');
                    setDH(Number(e.target.value));
                  }}
                  aria-label={lang === 'zh' ? '标准焓变 ΔH⊖' : 'Standard enthalpy change'}
                />

                <div className="lab-control-row" style={{ marginTop: 4 }}>
                  <span className="lab-control-label">ΔS⊖ ({lang === 'zh' ? '熵变' : 'Entropy'})</span>
                  <span className="lab-control-val">{dS > 0 ? `+${dS}` : dS} J K⁻¹ mol⁻¹</span>
                </div>
                <input
                  type="range"
                  className="chem-slider"
                  min={-300}
                  max={300}
                  step={1}
                  value={dS}
                  onChange={(e) => {
                    setActivePresetId('custom');
                    setDS(Number(e.target.value));
                  }}
                  aria-label={lang === 'zh' ? '标准熵变 ΔS⊖' : 'Standard entropy change'}
                />

                <div className="lab-control-row" style={{ marginTop: 4 }}>
                  <span className="lab-control-label">T ({lang === 'zh' ? '温度指针' : 'Temperature'})</span>
                  <span className="lab-control-val">
                    {tempK} K <span style={{ color: 'var(--ink-muted)', fontWeight: 400 }}>({tempK - 273} °C)</span>
                  </span>
                </div>
                <input
                  type="range"
                  className="chem-slider"
                  min={200}
                  max={1400}
                  step={2}
                  value={tempK}
                  onChange={(e) => setTempK(Number(e.target.value))}
                  aria-label={lang === 'zh' ? '热力学温度 T (K)' : 'Temperature in Kelvin'}
                />
              </div>

              {/* Feasibility readout */}
              <div className="lab-readout-grid">
                <div
                  className="lab-readout"
                  style={{
                    borderColor: stateColor,
                    background: stateSoftBg,
                  }}
                >
                  <span className="lab-readout-label">{lang === 'zh' ? '可行性判定' : 'Feasibility'}</span>
                  <span
                    className="lab-readout-val"
                    style={{ fontSize: 13.5, color: stateColor }}
                  >
                    {feasibilityState === 'feasible'
                      ? lang === 'zh'
                        ? '可行 (ΔG⊖ < 0)'
                        : 'Feasible (ΔG⊖ < 0)'
                      : feasibilityState === 'equilibrium'
                        ? lang === 'zh'
                          ? '平衡临界 (ΔG⊖ = 0)'
                          : 'At equilibrium (ΔG⊖ = 0)'
                        : lang === 'zh'
                          ? '不可行 (ΔG⊖ > 0)'
                          : 'Not feasible (ΔG⊖ > 0)'}
                  </span>
                </div>
                <div className="lab-readout">
                  <span className="lab-readout-label">{lang === 'zh' ? '临界温度 Tc' : 'Crossover Tc'}</span>
                  <span className="lab-readout-val" style={{ fontSize: 13.5 }}>
                    {crossoverK !== null ? `${Math.round(crossoverK)} K` : lang === 'zh' ? '无物理临界点' : 'None'}
                  </span>
                </div>
              </div>

              {/* 4-Quadrant Sign Indicator */}
              <div className="lab-control-group">
                <span className="lab-readout-label">
                  {lang === 'zh' ? '四象限热力学可行性矩阵' : '4-Quadrant Sign Matrix'}
                </span>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                  {(
                    [
                      {
                        key: 'always',
                        signs: 'ΔH⊖ < 0, ΔS⊖ > 0',
                        zh: '全温度可行',
                        en: 'Always feasible',
                      },
                      {
                        key: 'highT',
                        signs: 'ΔH⊖ > 0, ΔS⊖ > 0',
                        zh: '高温可行 (T > Tc)',
                        en: 'High T (T > Tc)',
                      },
                      {
                        key: 'lowT',
                        signs: 'ΔH⊖ < 0, ΔS⊖ < 0',
                        zh: '低温可行 (T < Tc)',
                        en: 'Low T (T < Tc)',
                      },
                      {
                        key: 'never',
                        signs: 'ΔH⊖ > 0, ΔS⊖ < 0',
                        zh: '全温度不可行',
                        en: 'Never feasible',
                      },
                    ] as const
                  ).map((q) => {
                    const active = quadrant === q.key;
                    return (
                      <div
                        key={q.key}
                        style={{
                          padding: '7px 8px',
                          borderRadius: 'var(--radius-xs)',
                          border: `1px solid ${active ? 'var(--accent)' : 'var(--rule)'}`,
                          background: active
                            ? 'color-mix(in srgb, var(--accent) 11%, var(--bg-solid))'
                            : 'var(--bg-solid)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 2,
                        }}
                      >
                        <span className="mono" style={{ fontSize: 10.2, color: active ? 'var(--accent)' : 'var(--ink-muted)' }}>
                          {q.signs}
                        </span>
                        <span style={{ fontSize: 11.8, fontWeight: active ? 700 : 500, color: 'var(--ink)' }}>
                          {lang === 'zh' ? q.zh : q.en}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {activePreset && (
                <div style={{ fontSize: 12.4, lineHeight: 1.5, color: 'var(--ink-secondary)', padding: '2px 2px' }}>
                  <strong className="mono" style={{ color: 'var(--ink)' }}>{activePreset.equation}:</strong>{' '}
                  {pick(activePreset.note)}
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        /* ===================== TAB 2: S–T CURVE + PARTICLE MICROSTATE BOX ===================== */
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Quick phase jump buttons */}
          <div className="lab-preset-row">
            {(
              [
                { u: 18, zh: '固态 154 K', en: 'Solid 154 K' },
                { u: 37, zh: '熔化 273 K (ΔSfus)', en: 'Melting 273 K (ΔSfus)' },
                { u: 53, zh: '液态 323 K', en: 'Liquid 323 K' },
                { u: 74, zh: '沸腾 373 K (ΔSvap)', en: 'Boiling 373 K (ΔSvap)' },
                { u: 94, zh: '气态 458 K', en: 'Gas 458 K' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.u}
                type="button"
                className={`lab-pill${Math.abs(stProgress - btn.u) <= 5 ? ' is-active' : ''}`}
                onClick={() => setStProgress(btn.u)}
              >
                {lang === 'zh' ? btn.zh : btn.en}
              </button>
            ))}
          </div>

          <div className="lab-split">
            {/* Left: S–T Curve SVG */}
            <div className="lab-stage" style={{ padding: 12 }}>
              <svg
                viewBox="0 0 385 268"
                role="img"
                aria-label={lang === 'zh' ? '水的标准摩尔熵随温度变化曲线' : 'Standard molar entropy versus temperature curve for water'}
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {/* Faint grid */}
                {[0, 50, 100, 150, 200].map((sv) => (
                  <g key={sv}>
                    <line x1={stPlotL} y1={yForS(sv)} x2={stPlotR} y2={yForS(sv)} stroke="var(--rule)" strokeDasharray="3 4" />
                    <text x={stPlotL - 7} y={yForS(sv) + 3.5} textAnchor="end" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--ink-muted)">
                      {sv}
                    </text>
                  </g>
                ))}

                {/* Tm and Tb vertical dashed lines */}
                <line x1={xForST(273)} y1={stPlotT} x2={xForST(273)} y2={stPlotB} stroke="var(--accent-energetics-cool)" strokeWidth={1} strokeDasharray="3 3" opacity={0.7} />
                <line x1={xForST(373)} y1={stPlotT} x2={xForST(373)} y2={stPlotB} stroke="var(--accent)" strokeWidth={1} strokeDasharray="3 3" opacity={0.7} />

                <text x={xForST(273)} y={stPlotB + 15} textAnchor="middle" fontSize={9.5} fontWeight={600} fontFamily="var(--font-mono)" fill="var(--accent-energetics-cool)">
                  Tm 273
                </text>
                <text x={xForST(373)} y={stPlotB + 15} textAnchor="middle" fontSize={9.5} fontWeight={600} fontFamily="var(--font-mono)" fill="var(--accent)">
                  Tb 373
                </text>
                <text x={stPlotL} y={stPlotB + 15} textAnchor="middle" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--ink-muted)">
                  0 K
                </text>
                <text x={xForST(500)} y={stPlotB + 15} textAnchor="middle" fontSize={9.5} fontFamily="var(--font-mono)" fill="var(--ink-muted)">
                  500 K
                </text>

                {/* Axes */}
                <line x1={stPlotL} y1={stPlotT - 6} x2={stPlotL} y2={stPlotB} stroke="var(--ink-secondary)" strokeWidth={1.3} />
                <line x1={stPlotL} y1={stPlotB} x2={stPlotR} y2={stPlotB} stroke="var(--ink-secondary)" strokeWidth={1.3} />
                <text x={(stPlotL + stPlotR) / 2} y={261} textAnchor="middle" fontSize={10.5} fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
                  {lang === 'zh' ? '温度 T / K' : 'Temperature T / K'}
                </text>
                <text
                  x={15}
                  y={(stPlotT + stPlotB) / 2}
                  textAnchor="middle"
                  fontSize={10}
                  fontFamily="var(--font-mono)"
                  fill="var(--ink-secondary)"
                  transform={`rotate(-90 15 ${(stPlotT + stPlotB) / 2})`}
                >
                  S⊖ / J K⁻¹ mol⁻¹
                </text>

                {/* S-T curve */}
                <path d={stFullPath} fill="none" stroke="var(--ink)" strokeWidth={2.2} />

                {/* Highlight vertical jump annotations */}
                <line x1={xForST(273)} y1={yForS(41)} x2={xForST(273)} y2={yForS(63)} stroke="var(--accent-energetics-cool)" strokeWidth={3.2} />
                <text x={xForST(273) - 6} y={yForS(52) + 3} textAnchor="end" fontSize={9.8} fontWeight={700} fontFamily="var(--font-mono)" fill="var(--accent-energetics-cool)">
                  ΔSfus (+22)
                </text>

                <line x1={xForST(373)} y1={yForS(86.5)} x2={xForST(373)} y2={yForS(195.5)} stroke="var(--accent)" strokeWidth={3.4} />
                <text x={xForST(373) - 8} y={yForS(142)} textAnchor="end" fontSize={10} fontWeight={700} fontFamily="var(--font-mono)" fill="var(--accent)">
                  ΔSvap (+109)
                </text>
                <text x={xForST(373) - 8} y={yForS(128)} textAnchor="end" fontSize={9} fill="var(--ink-muted)">
                  ≈ 5× ΔSfus
                </text>

                {/* Phase region labels */}
                <text x={xForST(140)} y={yForS(10)} textAnchor="middle" fontSize={9.5} fill="var(--ink-muted)">
                  {lang === 'zh' ? '固相 Solid' : 'Solid'}
                </text>
                <text x={xForST(323)} y={yForS(60)} textAnchor="middle" fontSize={9.5} fill="var(--ink-muted)">
                  {lang === 'zh' ? '液相' : 'Liquid'}
                </text>
                <text x={xForST(445)} y={yForS(212)} textAnchor="middle" fontSize={9.5} fill="var(--ink-muted)">
                  {lang === 'zh' ? '气相 Gas' : 'Gas'}
                </text>

                {/* Active tracking dot */}
                <circle
                  cx={xForST(stSample.T)}
                  cy={yForS(stSample.S)}
                  r={6}
                  fill="var(--accent)"
                  stroke="var(--bg-solid)"
                  strokeWidth={2.2}
                />
              </svg>
            </div>

            {/* Right: Animated Particle Microstate Box + Scrubber */}
            <div className="lab-controls">
              <div className="lab-stage" style={{ padding: 10 }}>
                <div className="lab-control-row" style={{ marginBottom: 6 }}>
                  <span className="lab-readout-label" style={{ color: 'var(--ink-secondary)' }}>
                    {lang === 'zh' ? '粒子微态箱 · MICROSTATE BOX' : 'PARTICLE MICROSTATE BOX'}
                  </span>
                  <span className="mono" style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--accent)' }}>
                    {pick(phaseMeta[stSample.phase].badge)}
                  </span>
                </div>

                <svg
                  viewBox="0 0 240 206"
                  role="img"
                  aria-label={lang === 'zh' ? `${pick(phaseMeta[stSample.phase].title)} 粒子微态排布` : `Particle microstate arrangement for ${stSample.phase} phase`}
                  style={{
                    background: 'var(--bg-solid)',
                    borderRadius: 'var(--radius-xs)',
                    border: '1px solid var(--rule)',
                  }}
                >
                  {/* Subtle liquid meniscus guide when liquid/melting/boiling */}
                  {(stSample.phase === 'liquid' || stSample.phase === 'melting' || stSample.phase === 'boiling') && (
                    <line
                      x1={8}
                      y1={108}
                      x2={232}
                      y2={108}
                      stroke="var(--accent-energetics-cool)"
                      strokeWidth={1}
                      strokeDasharray="4 4"
                      opacity={stSample.phase === 'boiling' ? 0.55 * (1 - stSample.phaseFrac) + 0.15 : 0.45}
                    />
                  )}

                  {/* Solid crystal grid guides */}
                  {stSample.phase === 'solid' && (
                    <g stroke="var(--rule-strong)" strokeWidth={0.8} strokeDasharray="2 3" opacity={0.6}>
                      {[66, 102, 138, 174].map((x) => (
                        <line key={`v-${x}`} x1={x} y1={114} x2={x} y2={186} />
                      ))}
                      {[114, 138, 162, 186].map((y) => (
                        <line key={`h-${y}`} x1={66} y1={y} x2={174} y2={y} />
                      ))}
                    </g>
                  )}

                  {/* 16 animated particles (anchor group = base GPU translation, inner circle = thermal jitter) */}
                  {PARTICLES.map((p) => (
                    <g key={p.id} data-particle-anchor={p.id}>
                      <circle
                        data-particle-jitter={p.id}
                        cx={0}
                        cy={0}
                        r={6.5}
                        fill={
                          stSample.phase === 'gas' || (stSample.phase === 'boiling' && p.id < Math.round(stSample.phaseFrac * 16))
                            ? 'var(--accent)'
                            : 'var(--accent-energetics-cool)'
                        }
                        stroke="var(--bg-solid)"
                        strokeWidth={1.4}
                      />
                    </g>
                  ))}
                </svg>
              </div>

              {/* Scrubber slider */}
              <div className="lab-control-group">
                <div className="lab-control-row">
                  <span className="lab-control-label">
                    {lang === 'zh' ? '持续加热进度（拖动穿越相变）' : 'Heating Scrubber (Drag Through Transitions)'}
                  </span>
                  <span className="lab-control-val">
                    {Math.round(stSample.T)} K · {stSample.S.toFixed(1)} J K⁻¹ mol⁻¹
                  </span>
                </div>
                <input
                  type="range"
                  className="chem-slider"
                  min={0}
                  max={100}
                  step={1}
                  value={stProgress}
                  onChange={(e) => setStProgress(Number(e.target.value))}
                  aria-label={lang === 'zh' ? '固液气三相连续加热进度' : 'Heating progress across solid, liquid and gas phases'}
                />
                <div style={{ fontSize: 12.6, lineHeight: 1.55, color: 'var(--ink-secondary)' }}>
                  <strong style={{ color: 'var(--ink)' }}>{pick(phaseMeta[stSample.phase].title)}: </strong>
                  {pick(phaseMeta[stSample.phase].desc)}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
