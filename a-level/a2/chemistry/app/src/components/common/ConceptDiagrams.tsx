import React, { useId } from 'react';
import type { BilingualText, DiagramId } from '../../types/chemistry';
import { useI18n } from '../../context/I18nContext';
import { RichText } from './RichText';

interface ConceptDiagramProps {
  diagramId: DiagramId;
  caption?: string;
}

interface DiagramMeta {
  tag: string;
  title: BilingualText;
}

const DIAGRAM_META: Record<DiagramId, DiagramMeta> = {
  'lattice-charge-density': {
    tag: 'CH.13.1',
    title: {
      zh: '离子电荷密度与晶格能标尺',
      en: 'Ionic Charge Density & Lattice Energy Scale',
    },
  },
  'hydration-shell': {
    tag: 'CH.13.2',
    title: {
      zh: '离子–偶极水合壳与溶解盖斯循环',
      en: 'Ion–Dipole Hydration Shell & Hess Solution Triangle',
    },
  },
  'entropy-phase-steps': {
    tag: 'CH.13.3 & 13.4',
    title: {
      zh: '相变熵阶跃图 (S–T) 与水蒸发 ΔG⊖–T 判据',
      en: 'Entropy vs Temperature (S–T) & Phase-Change ΔG⊖–T',
    },
  },
  'gibbs-quadrants': {
    tag: 'CH.13.4',
    title: {
      zh: 'ΔG⊖ = ΔH⊖ − TΔS⊖ 四象限自发性判定',
      en: 'Four Thermodynamic Quadrants of ΔG⊖ = ΔH⊖ − TΔS⊖',
    },
  },
  'conjugate-proton-transfer': {
    tag: 'CH.14.1',
    title: {
      zh: '布朗斯特–劳里质子转移与 pKa 酸性标尺',
      en: 'Brønsted–Lowry Proton Transfer & pKa Strength Axis',
    },
  },
  'buffer-reservoir': {
    tag: 'CH.14.2',
    title: {
      zh: '酸性缓冲溶液双储库调节机制',
      en: 'Acidic Buffer Dual-Reservoir Mechanism',
    },
  },
  'basic-buffer-and-exhaustion': {
    tag: 'CH.14.2',
    title: {
      zh: '碱性 / 磷酸盐缓冲储库与缓冲容量耗尽对比',
      en: 'Basic & Phosphate Buffer Reservoirs vs Capacity Exhaustion',
    },
  },
  'partition-funnel': {
    tag: 'CH.14.4',
    title: {
      zh: '两相分配平衡与多次分批萃取效率',
      en: 'Two-Phase Partition Equilibrium & Sequential Extraction',
    },
  },
  'benzene-pi-orbitals': {
    tag: 'CH.15.1',
    title: {
      zh: '苯环 sp² 骨架、离域 π 电子云与氢化焓阶梯',
      en: 'Benzene sp² Framework, Delocalised π-Cloud & Hydrogenation Energy',
    },
  },
  'directing-resonance-pairing': {
    tag: 'CH.15.1',
    title: {
      zh: '苯环 2,4,6 与 1,3,5 共振定位配对及多取代协同判别',
      en: '2,4,6 vs 1,3,5 Resonance Pairing & Multi-Substituent Directing',
    },
  },
  'phenol-vs-benzene-activation': {
    tag: 'CH.15.2',
    title: {
      zh: '酚羟基氧孤对电子离域与 2,4,6-位活化',
      en: 'Oxygen Lone-Pair Overlap & Ring Activation (2,4,6-Positions)',
    },
  },
  'zwitterion-optical-3d': {
    tag: 'CH.15.4 & 15.5',
    title: {
      zh: '氨基酸两性离子 pH 三态与 3D 对映体镜面',
      en: 'Zwitterion pH Triad & 3D Enantiomer Mirror Plane',
    },
  },
};

const SANS = 'var(--font-sans)';
const MONO = 'var(--font-mono)';

interface DiagramSvgProps {
  zh: boolean;
  uid: string;
}

/* ============================================================================
   1. CH.13.1 — Ionic Charge Density & Lattice Energy Scale
   ============================================================================ */
const LatticeChargeDensitySvg: React.FC<DiagramSvgProps> = ({ zh, uid }) => {
  const mMuted = `${uid}-m-muted`;
  const mMutedRev = `${uid}-m-muted-rev`;
  const mAccent = `${uid}-m-accent`;
  const mAccentRev = `${uid}-m-accent-rev`;

  return (
    <svg
      viewBox="0 0 680 265"
      role="img"
      aria-label={zh ? 'NaCl 与 MgO 离子半径、电荷密度和晶格能比例对比' : 'Scale comparison of NaCl and MgO ionic radii, charge density, and lattice energy'}
    >
      <defs>
        <marker id={mMuted} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--ink-secondary)" />
        </marker>
        <marker id={mMutedRev} viewBox="0 0 10 10" refX="2" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 9 1.5 L 1 5 L 9 8.5 z" fill="var(--ink-secondary)" />
        </marker>
        <marker id={mAccent} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent)" />
        </marker>
        <marker id={mAccentRev} viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 9 1.5 L 1 5 L 9 8.5 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left Panel: NaCl (+1 / -1) */}
      <rect x="14" y="12" width="298" height="202" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.2" />
      <text x="28" y="32" fontFamily={MONO} fontSize="12" fontWeight="700" fill="var(--ink)">
        NaCl{' '}
        <tspan fontSize="10" fontWeight="500" fill="var(--ink-muted)">
          (+1 / −1)
        </tspan>
      </text>
      <text x="300" y="32" textAnchor="end" fontFamily={MONO} fontSize="10.5" fontWeight="600" fill="var(--ink-secondary)">
        ΔH<tspan dy="-3.5" fontSize="7.5">⊖</tspan>
        <tspan dy="5.5" fontSize="7.5">latt</tspan>
        <tspan dy="-2"> = −786 kJ mol</tspan>
        <tspan dy="-3.5" fontSize="7.5">−1</tspan>
      </text>
      <line x1="26" y1="42" x2="300" y2="42" stroke="var(--rule)" strokeWidth="1" />

      {/* Weak Coulomb attraction vector */}
      <line x1="120" y1="56" x2="148" y2="56" stroke="var(--ink-secondary)" strokeWidth="1.5" markerEnd={`url(#${mMuted})`} />
      <line x1="202" y1="56" x2="174" y2="56" stroke="var(--ink-secondary)" strokeWidth="1.5" markerEnd={`url(#${mMuted})`} />
      <text x="161" y="59" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill="var(--ink-muted)">
        1×
      </text>
      <text x="298" y="59" textAnchor="end" fontFamily={SANS} fontSize="9.5" fill="var(--ink-muted)">
        {zh ? '较弱引力' : 'Weaker pull'}
      </text>

      {/* Low charge-density label */}
      <text x="82" y="114" textAnchor="end" fontFamily={SANS} fontSize="9.5" fill="var(--ink-muted)">
        {zh ? '低电荷密度' : 'Low charge'}
      </text>
      <text x="82" y="127" textAnchor="end" fontFamily={MONO} fontSize="9" fill="var(--ink-muted)">
        {zh ? '小 q / 大 r' : 'density (q/r)'}
      </text>

      {/* Na+ ion (102 pm -> r=28) with 1 faint ring */}
      <circle cx="122" cy="118" r="34" fill="none" stroke="var(--ink-muted)" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="122" cy="118" r="28" fill="color-mix(in srgb, var(--accent) 12%, var(--bg-solid))" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="122" y="116" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill="var(--ink)">
        Na<tspan dy="-3.5" fontSize="8">⁺</tspan>
      </text>
      <text x="122" y="130" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="var(--ink-secondary)">
        102 pm
      </text>

      {/* Cl- ion (181 pm -> r=50), tangent at x=150 */}
      <circle cx="200" cy="118" r="50" fill="color-mix(in srgb, var(--accent-energetics-cool) 11%, var(--bg-solid))" stroke="var(--accent-energetics-cool)" strokeWidth="1.5" />
      <text x="200" y="116" textAnchor="middle" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill="var(--ink)">
        Cl<tspan dy="-3.5" fontSize="8.5">⁻</tspan>
      </text>
      <text x="200" y="131" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill="var(--ink-secondary)">
        181 pm
      </text>

      {/* Inter-nuclear distance witness lines & dimension bar */}
      <line x1="122" y1="150" x2="122" y2="188" stroke="var(--ink-muted)" strokeWidth="1" strokeDasharray="2.5 2.5" />
      <line x1="200" y1="170" x2="200" y2="188" stroke="var(--ink-muted)" strokeWidth="1" strokeDasharray="2.5 2.5" />
      <line x1="126" y1="183" x2="196" y2="183" stroke="var(--ink-secondary)" strokeWidth="1.4" markerStart={`url(#${mMutedRev})`} markerEnd={`url(#${mMuted})`} />
      <text x="161" y="201" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="600" fill="var(--ink-secondary)">
        r<tspan dy="2.5" fontSize="7.5">+</tspan>
        <tspan dy="-2.5"> + r</tspan>
        <tspan dy="2.5" fontSize="7.5">−</tspan>
        <tspan dy="-2.5"> = 283 pm</tspan>
      </text>

      {/* Center Scale Bridge */}
      <rect x="319" y="96" width="42" height="44" rx="8" fill="color-mix(in srgb, var(--accent) 11%, var(--bg-solid))" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="340" y="115" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill="var(--accent)">
        ~5×
      </text>
      <text x="340" y="130" textAnchor="middle" fontFamily={SANS} fontSize="8.5" fill="var(--ink-secondary)">
        {zh ? '晶格能' : 'stronger'}
      </text>
      <line x1="322" y1="152" x2="356" y2="152" stroke="var(--accent)" strokeWidth="1.6" markerEnd={`url(#${mAccent})`} />

      {/* Right Panel: MgO (+2 / -2) */}
      <rect x="368" y="12" width="298" height="202" rx="10" fill="var(--bg-solid)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="382" y="32" fontFamily={MONO} fontSize="12" fontWeight="700" fill="var(--accent)">
        MgO{' '}
        <tspan fontSize="10" fontWeight="600" fill="var(--accent)">
          (+2 / −2)
        </tspan>
      </text>
      <text x="654" y="32" textAnchor="end" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="var(--accent)">
        ΔH<tspan dy="-3.5" fontSize="7.5">⊖</tspan>
        <tspan dy="5.5" fontSize="7.5">latt</tspan>
        <tspan dy="-2"> = −3842 kJ mol</tspan>
        <tspan dy="-3.5" fontSize="7.5">−1</tspan>
      </text>
      <line x1="380" y1="42" x2="654" y2="42" stroke="var(--rule)" strokeWidth="1" />

      {/* Strong proportional Coulomb attraction vectors */}
      <line x1="478" y1="53" x2="511" y2="53" stroke="var(--accent)" strokeWidth="2.1" markerEnd={`url(#${mAccent})`} />
      <line x1="478" y1="60" x2="511" y2="60" stroke="var(--accent)" strokeWidth="2.1" markerEnd={`url(#${mAccent})`} />
      <line x1="566" y1="53" x2="533" y2="53" stroke="var(--accent)" strokeWidth="2.1" markerEnd={`url(#${mAccent})`} />
      <line x1="566" y1="60" x2="533" y2="60" stroke="var(--accent)" strokeWidth="2.1" markerEnd={`url(#${mAccent})`} />
      <text x="652" y="59" textAnchor="end" fontFamily={SANS} fontSize="9.5" fontWeight="600" fill="var(--accent)">
        {zh ? '极强静电吸引' : 'Intense attraction'}
      </text>

      {/* High charge-density label */}
      <text x="444" y="114" textAnchor="end" fontFamily={SANS} fontSize="9.5" fontWeight="600" fill="var(--accent)">
        {zh ? '高电荷密度' : 'High charge'}
      </text>
      <text x="444" y="127" textAnchor="end" fontFamily={MONO} fontSize="9" fill="var(--ink-secondary)">
        {zh ? '大 q / 小 r' : 'density (q/r)'}
      </text>

      {/* Mg2+ & O2- concentric charge-density rings drawn behind solid-backed spheres */}
      <circle cx="486" cy="118" r="35" fill="none" stroke="var(--accent)" strokeOpacity="0.22" strokeWidth="1.2" />
      <circle cx="486" cy="118" r="30" fill="none" stroke="var(--accent)" strokeOpacity="0.38" strokeWidth="1.3" />
      <circle cx="486" cy="118" r="25" fill="none" stroke="var(--accent)" strokeOpacity="0.58" strokeWidth="1.4" />
      <circle cx="545" cy="118" r="49" fill="none" stroke="var(--accent-energetics-cool)" strokeOpacity="0.24" strokeWidth="1.2" />
      <circle cx="545" cy="118" r="44" fill="none" stroke="var(--accent-energetics-cool)" strokeOpacity="0.44" strokeWidth="1.3" />

      {/* Mg2+ ion (72 pm -> r=20) */}
      <circle cx="486" cy="118" r="20" fill="var(--bg-solid)" />
      <circle cx="486" cy="118" r="20" fill="var(--accent)" fillOpacity="0.2" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="486" y="116" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="var(--ink)">
        Mg<tspan dy="-3" fontSize="7.5">2+</tspan>
      </text>
      <text x="486" y="128" textAnchor="middle" fontFamily={MONO} fontSize="8" fill="var(--ink-secondary)">
        72 pm
      </text>

      {/* O2- ion (140 pm -> r=39), tangent at x=506 */}
      <circle cx="545" cy="118" r="39" fill="var(--bg-solid)" />
      <circle cx="545" cy="118" r="39" fill="var(--accent-energetics-cool)" fillOpacity="0.16" stroke="var(--accent-energetics-cool)" strokeWidth="1.8" />
      <text x="545" y="116" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill="var(--ink)">
        O<tspan dy="-3.5" fontSize="8">2−</tspan>
      </text>
      <text x="545" y="130" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="var(--ink-secondary)">
        140 pm
      </text>

      {/* Inter-nuclear distance witness lines & dimension bar */}
      <line x1="486" y1="156" x2="486" y2="188" stroke="var(--accent)" strokeOpacity="0.65" strokeWidth="1" strokeDasharray="2.5 2.5" />
      <line x1="545" y1="168" x2="545" y2="188" stroke="var(--accent)" strokeOpacity="0.65" strokeWidth="1" strokeDasharray="2.5 2.5" />
      <line x1="490" y1="183" x2="541" y2="183" stroke="var(--accent)" strokeWidth="1.6" markerStart={`url(#${mAccentRev})`} markerEnd={`url(#${mAccent})`} />
      <text x="516" y="201" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="var(--accent)">
        r<tspan dy="2.5" fontSize="7.5">+</tspan>
        <tspan dy="-2.5"> + r</tspan>
        <tspan dy="2.5" fontSize="7.5">−</tspan>
        <tspan dy="-2.5"> = 212 pm</tspan>
      </text>

      {/* Bottom Proportional Coulomb Law Banner */}
      <rect x="14" y="224" width="652" height="30" rx="8" fill="color-mix(in srgb, var(--accent) 10%, var(--bg-solid))" stroke="var(--accent-border)" strokeWidth="1.1" />
      <text x="340" y="243" textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="600" fill="var(--ink)">
        <tspan fill="var(--accent)" fontWeight="700">
          |ΔH<tspan dy="-3" fontSize="7.5">⊖</tspan>
          <tspan dy="5" fontSize="7.5">latt</tspan>
          <tspan dy="-2">| ∝ |q</tspan>
          <tspan dy="2.5" fontSize="7.5">+</tspan>
          <tspan dy="-2.5">q</tspan>
          <tspan dy="2.5" fontSize="7.5">−</tspan>
          <tspan dy="-2.5">| / (r</tspan>
          <tspan dy="2.5" fontSize="7.5">+</tspan>
          <tspan dy="-2.5"> + r</tspan>
          <tspan dy="2.5" fontSize="7.5">−</tspan>
          <tspan dy="-2.5">)</tspan>
        </tspan>
        <tspan fontFamily={SANS} fontSize="10.5" fontWeight="500" fill="var(--ink-secondary)">
          {zh
            ? '   ·   电荷越高、离子半径越小 → 引力越强 → 晶格能越负（放热更多）'
            : '   ·   Higher charge & smaller radii → stronger attraction → more exothermic'}
        </tspan>
      </text>
    </svg>
  );
};

/* ============================================================================
   2. CH.13.2 — Ion–Dipole Hydration Shell & Hess Solution Triangle
   ============================================================================ */
interface WaterPos {
  ox: number;
  oy: number;
  /** Unit vector pointing from O toward the bisector of the two H atoms */
  ux: number;
  uy: number;
  /** Point on ion-side facing edge for dashed ion-dipole line */
  ix: number;
  iy: number;
}

const HydrationShellSvg: React.FC<DiagramSvgProps> = ({ zh, uid }) => {
  const mAccent = `${uid}-hs-acc`;
  const mCool = `${uid}-hs-cool`;
  const mOk = `${uid}-hs-ok`;
  const mWarn = `${uid}-hs-warn`;

  // Mg2+ at (96, 134), r=19: 4 H2O with O facing inward, H pointing outward
  const mgWaters: WaterPos[] = [
    { ox: 96, oy: 77, ux: 0, uy: -1, ix: 96, iy: 112 },
    { ox: 96, oy: 191, ux: 0, uy: 1, ix: 96, iy: 156 },
    { ox: 39, oy: 134, ux: -1, uy: 0, ix: 74, iy: 134 },
    { ox: 153, oy: 134, ux: 1, uy: 0, ix: 118, iy: 134 },
  ];

  // Cl- at (266, 134), r=23: 4 H2O with H atoms facing inward, O pointing outward
  const clWaters: WaterPos[] = [
    { ox: 266, oy: 68, ux: 0, uy: 1, ix: 266, iy: 108 },
    { ox: 266, oy: 200, ux: 0, uy: -1, ix: 266, iy: 160 },
    { ox: 200, oy: 134, ux: 1, uy: 0, ix: 240, iy: 134 },
    { ox: 332, oy: 134, ux: -1, uy: 0, ix: 292, iy: 134 },
  ];

  const renderWater = (w: WaterPos, key: string, oFacingIon: boolean) => {
    const bondLen = 13.5;
    const halfAngle = (52 * Math.PI) / 180;
    const baseAngle = Math.atan2(w.uy, w.ux);
    const h1x = w.ox + bondLen * Math.cos(baseAngle - halfAngle);
    const h1y = w.oy + bondLen * Math.sin(baseAngle - halfAngle);
    const h2x = w.ox + bondLen * Math.cos(baseAngle + halfAngle);
    const h2y = w.oy + bondLen * Math.sin(baseAngle + halfAngle);
    // Inward lone pair dots on O side opposite to H bisector (only shown for cation shell)
    const lpCenterX = w.ox - w.ux * 10.5;
    const lpCenterY = w.oy - w.uy * 10.5;
    const perpX = -w.uy * 2.5;
    const perpY = w.ux * 2.5;
    // Start of ion-dipole interaction line
    const attrStartX = oFacingIon ? w.ox - w.ux * 13 : w.ox + w.ux * 14;
    const attrStartY = oFacingIon ? w.oy - w.uy * 13 : w.oy + w.uy * 14;

    return (
      <g key={key}>
        {/* Ion-dipole interaction dashed line */}
        <line
          x1={attrStartX}
          y1={attrStartY}
          x2={w.ix}
          y2={w.iy}
          stroke={oFacingIon ? 'var(--accent)' : 'var(--accent-energetics-cool)'}
          strokeWidth="1.4"
          strokeDasharray="3 2.5"
          markerEnd={`url(#${oFacingIon ? mAccent : mCool})`}
        />
        {/* O-H covalent bonds */}
        <line x1={w.ox} y1={w.oy} x2={h1x} y2={h1y} stroke="var(--ink-secondary)" strokeWidth="1.3" />
        <line x1={w.ox} y1={w.oy} x2={h2x} y2={h2y} stroke="var(--ink-secondary)" strokeWidth="1.3" />
        {/* Oxygen */}
        <circle cx={w.ox} cy={w.oy} r="7.5" fill="color-mix(in srgb, var(--accent-err) 18%, var(--bg-solid))" stroke="var(--accent-err)" strokeWidth="1.3" />
        <text x={w.ox} y={w.oy + 2.8} textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill="var(--ink)">
          O
        </text>
        {/* Lone pair dots facing cation */}
        {oFacingIon && (
          <>
            <circle cx={lpCenterX + perpX} cy={lpCenterY + perpY} r="1.4" fill="var(--accent)" />
            <circle cx={lpCenterX - perpX} cy={lpCenterY - perpY} r="1.4" fill="var(--accent)" />
          </>
        )}
        {/* Two hydrogens */}
        <circle cx={h1x} cy={h1y} r="4.6" fill="var(--bg-solid)" stroke="var(--ink-secondary)" strokeWidth="1.1" />
        <text x={h1x} y={h1y + 2.2} textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="600" fill="var(--ink)">
          H
        </text>
        <circle cx={h2x} cy={h2y} r="4.6" fill="var(--bg-solid)" stroke="var(--ink-secondary)" strokeWidth="1.1" />
        <text x={h2x} y={h2y + 2.2} textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="600" fill="var(--ink)">
          H
        </text>
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 680 265"
      role="img"
      aria-label={zh ? 'Mg2+ 与 Cl- 的水合壳离子偶极取向及溶解焓盖斯循环' : 'Ion-dipole hydration shells for Mg2+ and Cl- alongside the Hess solution enthalpy triangle'}
    >
      <defs>
        <marker id={mAccent} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent)" />
        </marker>
        <marker id={mCool} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent-energetics-cool)" />
        </marker>
        <marker id={mOk} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent-ok)" />
        </marker>
        <marker id={mWarn} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent-warn)" />
        </marker>
      </defs>

      {/* Left Panel: Ion-Dipole Hydration Shells */}
      <rect x="14" y="10" width="340" height="245" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.2" />
      <text x="28" y="29" fontFamily={SANS} fontSize="11" fontWeight="600" fill="var(--ink)">
        {zh ? '水合壳中的离子–偶极吸引' : 'Ion–Dipole Orientation in Hydration'}
      </text>
      <line x1="26" y1="38" x2="342" y2="38" stroke="var(--rule)" strokeWidth="1" />

      {/* Subtle separator between cation & anion shells */}
      <line x1="180" y1="48" x2="180" y2="244" stroke="var(--rule)" strokeWidth="1" strokeDasharray="3 3" />

      {/* Mg2+ Cation Hydration Cluster */}
      {mgWaters.map((w, idx) => renderWater(w, `mg-${idx}`, true))}
      <circle cx="96" cy="134" r="19" fill="color-mix(in srgb, var(--accent) 14%, var(--bg-solid))" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="96" y="138" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="var(--ink)">
        Mg<tspan dy="-3.5" fontSize="7.5">2+</tspan>
      </text>
      <text x="114" y="80" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="var(--accent-err)">
        δ−
      </text>
      <text x="96" y="232" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fontWeight="600" fill="var(--accent)">
        {zh ? 'δ⁻ O 孤对电子朝内' : 'δ⁻ O lone pairs inward'}
      </text>
      <text x="96" y="245" textAnchor="middle" fontFamily={SANS} fontSize="8.8" fill="var(--ink-muted)">
        {zh ? '高电荷密度 → 水合极强' : 'Strong ion–dipole pull'}
      </text>

      {/* Cl- Anion Hydration Cluster */}
      {clWaters.map((w, idx) => renderWater(w, `cl-${idx}`, false))}
      <circle cx="266" cy="134" r="22" fill="color-mix(in srgb, var(--accent-energetics-cool) 16%, var(--bg-solid))" stroke="var(--accent-energetics-cool)" strokeWidth="1.8" />
      <text x="266" y="138" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill="var(--ink)">
        Cl<tspan dy="-3.5" fontSize="8">−</tspan>
      </text>
      <text x="284" y="92" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="var(--accent-energetics-cool)">
        δ+
      </text>
      <text x="266" y="232" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fontWeight="600" fill="var(--accent-energetics-cool)">
        {zh ? 'δ⁺ H 原子朝向阴离子' : 'δ⁺ H atoms face anion'}
      </text>
      <text x="266" y="245" textAnchor="middle" fontFamily={SANS} fontSize="8.8" fill="var(--ink-muted)">
        {zh ? '水合焓均为放热 (−)' : 'Hydration always exo (−)'}
      </text>

      {/* Right Panel: Hess Enthalpy Triangle */}
      <rect x="366" y="10" width="300" height="245" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.2" />
      <text x="380" y="29" fontFamily={SANS} fontSize="11" fontWeight="600" fill="var(--ink)">
        {zh ? '溶解焓盖斯循环三角形' : 'Hess Solution Enthalpy Triangle'}
      </text>
      <line x1="378" y1="38" x2="654" y2="38" stroke="var(--rule)" strokeWidth="1" />

      {/* Triangle Arrows (rendered before opaque node boxes) */}
      {/* Left Diagonal Arrow UP: MX(s) -> M+(g) + X-(g) (-ΔH_latt) */}
      <line x1="428" y1="154" x2="484" y2="85" stroke="var(--accent-warn)" strokeWidth="1.8" markerEnd={`url(#${mWarn})`} />
      <text x="448" y="112" textAnchor="end" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="var(--accent-warn)">
        −ΔH<tspan dy="-3" fontSize="7">⊖</tspan>
        <tspan dy="5" fontSize="7">latt</tspan>
      </text>
      <text x="441" y="126" textAnchor="end" fontFamily={SANS} fontSize="8.8" fill="var(--ink-muted)">
        {zh ? '拆晶格 (+)' : 'endo (+)'}
      </text>

      {/* Right Diagonal Arrow DOWN: M+(g) + X-(g) -> M+(aq) + X-(aq) (ΣΔH_hyd) */}
      <line x1="550" y1="85" x2="594" y2="154" stroke="var(--accent-energetics-cool)" strokeWidth="1.8" markerEnd={`url(#${mCool})`} />
      <text x="582" y="112" textAnchor="start" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="var(--accent-energetics-cool)">
        ΣΔH<tspan dy="-3" fontSize="7">⊖</tspan>
        <tspan dy="5" fontSize="7">hyd</tspan>
      </text>
      <text x="588" y="126" textAnchor="start" fontFamily={SANS} fontSize="8.8" fill="var(--ink-muted)">
        {zh ? '水合 (−)' : 'exo (−)'}
      </text>

      {/* Bottom Horizontal Arrow: MX(s) -> M+(aq) + X-(aq) (ΔH_sol) */}
      <line x1="458" y1="173" x2="520" y2="173" stroke="var(--accent-ok)" strokeWidth="2" markerEnd={`url(#${mOk})`} />
      <text x="489" y="165" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="var(--accent-ok)">
        ΔH<tspan dy="-3" fontSize="7">⊖</tspan>
        <tspan dy="5" fontSize="7">sol</tspan>
      </text>
      <text x="489" y="187" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="var(--ink-muted)">
        +(aq)
      </text>

      {/* Top Node: M+(g) + X-(g) */}
      <rect x="444" y="50" width="144" height="30" rx="7" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.4" />
      <text x="516" y="69" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill="var(--ink)">
        M<tspan dy="-3.5" fontSize="7.5">+</tspan>
        <tspan dy="3.5">(g) + X</tspan>
        <tspan dy="-3.5" fontSize="7.5">−</tspan>
        <tspan dy="3.5">(g)</tspan>
      </text>

      {/* Bottom-Left Node: MX(s) */}
      <rect x="378" y="158" width="76" height="30" rx="7" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.4" />
      <text x="416" y="177" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill="var(--ink)">
        MX(s)
      </text>

      {/* Bottom-Right Node: M+(aq) + X-(aq) */}
      <rect x="526" y="158" width="130" height="30" rx="7" fill="color-mix(in srgb, var(--accent) 11%, var(--bg-solid))" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="591" y="177" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="var(--ink)">
        M<tspan dy="-3.5" fontSize="7.5">+</tspan>
        <tspan dy="3.5">(aq) + X</tspan>
        <tspan dy="-3.5" fontSize="7.5">−</tspan>
        <tspan dy="3.5">(aq)</tspan>
      </text>

      {/* Bottom Formula Badge */}
      <rect x="378" y="210" width="276" height="33" rx="8" fill="color-mix(in srgb, var(--accent) 10%, var(--bg-solid))" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="516" y="231" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill="var(--accent)">
        ΔH<tspan dy="-3.5" fontSize="7.5">⊖</tspan>
        <tspan dy="5.5" fontSize="7.5">sol</tspan>
        <tspan dy="-2"> = −ΔH</tspan>
        <tspan dy="-3.5" fontSize="7.5">⊖</tspan>
        <tspan dy="5.5" fontSize="7.5">latt</tspan>
        <tspan dy="-2"> + ΣΔH</tspan>
        <tspan dy="-3.5" fontSize="7.5">⊖</tspan>
        <tspan dy="5.5" fontSize="7.5">hyd</tspan>
      </text>
    </svg>
  );
};

/* ============================================================================
   3. CH.13.4 — Four Thermodynamic Quadrants of ΔG⊖ = ΔH⊖ − TΔS⊖
   ============================================================================ */
interface GibbsQuadSpec {
  x: number;
  y: number;
  badge: BilingualText;
  tone: string;
  rule: BilingualText;
  sub: string;
  /** Mini plot line endpoints in local plot coords (x: 0..88, y: 0..64, zero at y=32) */
  y1: number;
  y2: number;
  tcX?: number;
  feasiblePoly?: string;
  nonFeasiblePoly?: string;
}

const GibbsQuadrantsSvg: React.FC<DiagramSvgProps> = ({ zh }) => {
  const quads: GibbsQuadSpec[] = [
    {
      x: 108,
      y: 38,
      badge: { zh: '所有温度均自发', en: 'Always feasible' },
      tone: 'var(--accent-ok)',
      rule: { zh: 'ΔG⊖ 恒小于 0', en: 'ΔG⊖ < 0 at all T' },
      sub: '−TΔS⊖ < 0',
      y1: 42,
      y2: 60,
      feasiblePoly: '0,32 88,32 88,60 0,42',
    },
    {
      x: 392,
      y: 38,
      badge: { zh: '仅低温自发', en: 'Feasible at low T' },
      tone: 'var(--accent)',
      rule: { zh: '当 T < Tc 时自发', en: 'Feasible when T < Tc' },
      sub: '|ΔH⊖| > |TΔS⊖|',
      y1: 58,
      y2: 6,
      tcX: 44,
      feasiblePoly: '0,32 44,32 0,58',
    },
    {
      x: 108,
      y: 144,
      badge: { zh: '仅高温自发', en: 'Feasible at high T' },
      tone: 'var(--accent)',
      rule: { zh: '当 T > Tc 时自发', en: 'Feasible when T > Tc' },
      sub: 'TΔS⊖ > ΔH⊖',
      y1: 6,
      y2: 58,
      tcX: 44,
      feasiblePoly: '44,32 88,32 88,58',
    },
    {
      x: 392,
      y: 144,
      badge: { zh: '任何温度均非自发', en: 'Never feasible' },
      tone: 'var(--accent-err)',
      rule: { zh: 'ΔG⊖ 恒大于 0', en: 'ΔG⊖ > 0 at all T' },
      sub: '−TΔS⊖ > 0',
      y1: 22,
      y2: 4,
      nonFeasiblePoly: '0,22 88,4 88,32 0,32',
    },
  ];

  return (
    <svg
      viewBox="0 0 680 265"
      role="img"
      aria-label={zh ? 'ΔG = ΔH − TΔS 四象限自发性与 ΔG-T 关系图' : 'Four thermodynamic quadrants of Gibbs free energy versus temperature'}
    >
      {/* Top Column Headers */}
      <rect x="108" y="8" width="276" height="24" rx="6" fill="color-mix(in srgb, var(--ink) 4%, var(--bg-solid))" stroke="var(--rule)" strokeWidth="1" />
      <text x="246" y="24" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="var(--accent-energetics-cool)">
        ΔS<tspan dy="-3" fontSize="7.5">⊖</tspan>
        <tspan dy="3"> &gt; 0</tspan>
        <tspan fontFamily={SANS} fontSize="9.5" fontWeight="500" fill="var(--ink-secondary)">
          {zh ? '  ·  熵增（斜率 < 0）' : '  ·  Disorder ↑ (slope < 0)'}
        </tspan>
      </text>

      <rect x="392" y="8" width="276" height="24" rx="6" fill="color-mix(in srgb, var(--ink) 4%, var(--bg-solid))" stroke="var(--rule)" strokeWidth="1" />
      <text x="530" y="24" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="var(--accent-warn)">
        ΔS<tspan dy="-3" fontSize="7.5">⊖</tspan>
        <tspan dy="3"> &lt; 0</tspan>
        <tspan fontFamily={SANS} fontSize="9.5" fontWeight="500" fill="var(--ink-secondary)">
          {zh ? '  ·  熵减（斜率 > 0）' : '  ·  Order ↑ (slope > 0)'}
        </tspan>
      </text>

      {/* Left Row Headers */}
      <rect x="12" y="38" width="88" height="98" rx="8" fill="color-mix(in srgb, var(--ink) 4%, var(--bg-solid))" stroke="var(--rule)" strokeWidth="1" />
      <text x="56" y="82" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill="var(--accent-ok)">
        ΔH<tspan dy="-3.5" fontSize="7.5">⊖</tspan>
        <tspan dy="3.5"> &lt; 0</tspan>
      </text>
      <text x="56" y="99" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fill="var(--ink-secondary)">
        {zh ? '放热反应' : 'Exothermic'}
      </text>

      <rect x="12" y="144" width="88" height="98" rx="8" fill="color-mix(in srgb, var(--ink) 4%, var(--bg-solid))" stroke="var(--rule)" strokeWidth="1" />
      <text x="56" y="188" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill="var(--accent-err)">
        ΔH<tspan dy="-3.5" fontSize="7.5">⊖</tspan>
        <tspan dy="3.5"> &gt; 0</tspan>
      </text>
      <text x="56" y="205" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fill="var(--ink-secondary)">
        {zh ? '吸热反应' : 'Endothermic'}
      </text>

      {/* Four Quadrant Cards */}
      {quads.map((q, idx) => {
        const px = q.x + 168;
        const py = q.y + 17;
        return (
          <g key={idx}>
            <rect
              x={q.x}
              y={q.y}
              width="276"
              height="98"
              rx="9"
              fill="var(--bg-solid)"
              stroke={q.tone}
              strokeOpacity="0.4"
              strokeWidth="1.3"
            />

            {/* Status Pill */}
            <rect x={q.x + 12} y={q.y + 12} width="128" height="22" rx="6" fill={`color-mix(in srgb, ${q.tone} 13%, var(--bg-solid))`} />
            <text x={q.x + 76} y={q.y + 26.5} textAnchor="middle" fontFamily={SANS} fontSize="10" fontWeight="700" fill={q.tone}>
              {zh ? q.badge.zh : q.badge.en}
            </text>

            {/* Condition text */}
            <text x={q.x + 14} y={q.y + 54} fontFamily={SANS} fontSize="10.2" fontWeight="600" fill="var(--ink)">
              {zh ? q.rule.zh : q.rule.en}
            </text>
            <text x={q.x + 14} y={q.y + 72} fontFamily={MONO} fontSize="9.5" fill="var(--ink-secondary)">
              {q.sub}
            </text>
            <text x={q.x + 14} y={q.y + 87} fontFamily={SANS} fontSize="8.5" fill={q.feasiblePoly ? 'var(--accent-ok)' : 'var(--accent-err)'}>
              {q.feasiblePoly ? (zh ? '阴影区：ΔG⊖ < 0 自发' : 'Shaded: ΔG⊖ < 0 feasible') : zh ? '全线高于零轴' : 'Line stays above 0'}
            </text>

            {/* Mini ΔG vs T Plot */}
            <g transform={`translate(${px}, ${py})`}>
              <rect x="-12" y="-6" width="112" height="76" rx="6" fill="var(--bg-solid)" stroke="var(--rule)" strokeWidth="1" />

              {/* Shaded ΔG < 0 feasible region */}
              {q.feasiblePoly && <polygon points={q.feasiblePoly} fill="var(--accent-ok)" fillOpacity="0.2" />}
              {q.nonFeasiblePoly && <polygon points={q.nonFeasiblePoly} fill="var(--accent-err)" fillOpacity="0.1" />}

              {/* Vertical ΔG axis & dashed ΔG = 0 line */}
              <line x1="0" y1="0" x2="0" y2="64" stroke="var(--rule-strong)" strokeWidth="1.2" />
              <line x1="0" y1="32" x2="90" y2="32" stroke="var(--ink-muted)" strokeWidth="1.1" strokeDasharray="3 2.5" />

              {/* Plot labels */}
              <text x="-3" y="6" textAnchor="end" fontFamily={MONO} fontSize="7.5" fill="var(--ink-muted)">
                ΔG
              </text>
              <text x="-3" y="34.5" textAnchor="end" fontFamily={MONO} fontSize="7.5" fill="var(--ink-muted)">
                0
              </text>
              <text x="92" y="34.5" fontFamily={MONO} fontSize="7.5" fontWeight="600" fill="var(--ink-muted)">
                T
              </text>

              {/* Thermodynamic ΔG(T) line */}
              <line x1="0" y1={q.y1} x2="88" y2={q.y2} stroke={q.tone} strokeWidth="2.1" strokeLinecap="round" />

              {/* Critical temperature dot Tc */}
              {q.tcX !== undefined && (
                <>
                  <circle cx={q.tcX} cy="32" r="3.2" fill="var(--bg-solid)" stroke={q.tone} strokeWidth="1.7" />
                  <text
                    x={idx === 1 ? q.tcX + 5 : q.tcX - 5}
                    y={idx === 1 ? 45 : 45}
                    textAnchor={idx === 1 ? 'start' : 'end'}
                    fontFamily={MONO}
                    fontSize="8.5"
                    fontWeight="700"
                    fill={q.tone}
                  >
                    T<tspan dy="2" fontSize="6.5">c</tspan>
                  </text>
                </>
              )}
            </g>
          </g>
        );
      })}

      {/* Bottom Critical Temperature Footnote */}
      <text x="340" y="257" textAnchor="middle" fontFamily={MONO} fontSize="10" fill="var(--ink-secondary)">
        <tspan fontWeight="700" fill="var(--accent)">
          T<tspan dy="2" fontSize="7.5">c</tspan>
          <tspan dy="-2"> = ΔH</tspan>
          <tspan dy="-3" fontSize="7.5">⊖</tspan>
          <tspan dy="3"> / ΔS</tspan>
          <tspan dy="-3" fontSize="7.5">⊖</tspan>
        </tspan>
        <tspan dy="3" fontFamily={SANS} fontSize="9.5" fill="var(--ink-muted)">
          {zh
            ? '   （令 ΔG⊖ = 0；计算前务必将 ΔS⊖ 除以 1000 化为 kJ K⁻¹ mol⁻¹）'
            : '   (at ΔG⊖ = 0; always divide ΔS⊖ by 1000 to convert J → kJ K⁻¹ mol⁻¹)'}
        </tspan>
      </text>
    </svg>
  );
};

/* ============================================================================
   4. CH.14.1 — Brønsted–Lowry Proton Transfer & pKa Strength Axis
   ============================================================================ */
const ConjugateProtonTransferSvg: React.FC<DiagramSvgProps> = ({ zh, uid }) => {
  const mCool = `${uid}-cp-cool`;
  const mAccentRev = `${uid}-cp-acc-rev`;
  const mWarn = `${uid}-cp-warn`;

  const pkaTicks = [
    { x: 88, pka: '−7', formula: 'HCl', note: { zh: '强酸', en: 'Strong' }, tone: 'var(--accent)' },
    { x: 222, pka: '2.86', formula: 'CH₂ClCOOH', note: { zh: '−I 吸电子', en: '−I Cl effect' }, tone: 'var(--accent)' },
    { x: 344, pka: '4.20', formula: 'C₆H₅COOH', note: { zh: '苯甲酸', en: 'Benzoic' }, tone: 'var(--ink-secondary)' },
    { x: 460, pka: '4.76', formula: 'CH₃COOH', note: { zh: '乙酸', en: 'Ethanoic' }, tone: 'var(--ink-secondary)' },
    { x: 590, pka: '10.0', formula: 'C₆H₅OH', note: { zh: '苯酚', en: 'Phenol' }, tone: 'var(--accent-energetics-cool)' },
  ];

  return (
    <svg
      viewBox="0 0 680 265"
      role="img"
      aria-label={zh ? '布朗斯特劳里质子转移共轭酸碱对与 pKa 酸性强弱标尺' : 'Bronsted-Lowry proton transfer conjugate acid-base pairs and logarithmic pKa strength axis'}
    >
      <defs>
        <marker id={mAccentRev} viewBox="0 0 10 10" refX="2" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 9 1.5 L 1 5 L 9 8.5 z" fill="var(--accent)" />
        </marker>
        <marker id={mCool} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent-energetics-cool)" />
        </marker>
        <marker id={mWarn} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent-warn)" />
        </marker>
      </defs>

      {/* Top Panel: Proton Transfer & Conjugate Pairs */}
      <rect x="14" y="8" width="652" height="138" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.2" />

      {/* Conjugate Pair 1 Bracket (HA <-> A-) */}
      <path d="M 136 58 L 136 20 L 434 20 L 434 58" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="210" y="11" width="150" height="17" rx="8.5" fill="var(--bg-solid)" stroke="var(--accent-border)" strokeWidth="1.1" />
      <text x="285" y="23" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fontWeight="600" fill="var(--accent)">
        {zh ? '共轭酸碱对 1（失 H⁺）' : 'Conjugate Pair 1 (−H⁺)'}
      </text>

      {/* Curved H+ Donation Arc from HA to H2O */}
      <path d="M 156 58 Q 194 34 231 56" fill="none" stroke="var(--accent-warn)" strokeWidth="1.8" markerEnd={`url(#${mWarn})`} />
      <rect x="174" y="34" width="40" height="16" rx="8" fill="var(--bg-solid)" stroke="var(--accent-warn)" strokeWidth="1.1" />
      <text x="194" y="45.5" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="var(--accent-warn)">
        H⁺
      </text>

      {/* Equation Species Row (y=60..88) */}
      {/* HA */}
      <rect x="102" y="60" width="68" height="28" rx="7" fill="color-mix(in srgb, var(--accent) 12%, var(--bg-solid))" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="136" y="79" textAnchor="middle" fontFamily={MONO} fontSize="13" fontWeight="700" fill="var(--ink)">
        HA
      </text>
      <text x="136" y="102" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fontWeight="600" fill="var(--accent)">
        {zh ? '酸 1（供体）' : 'Acid 1 (donor)'}
      </text>

      <text x="193" y="79" textAnchor="middle" fontFamily={MONO} fontSize="14" fill="var(--ink-muted)">
        +
      </text>

      {/* H2O */}
      <rect x="214" y="60" width="72" height="28" rx="7" fill="color-mix(in srgb, var(--accent-energetics-cool) 14%, var(--bg-solid))" stroke="var(--accent-energetics-cool)" strokeWidth="1.5" />
      <text x="250" y="79" textAnchor="middle" fontFamily={MONO} fontSize="13" fontWeight="700" fill="var(--ink)">
        H<tspan dy="2.5" fontSize="9">2</tspan>
        <tspan dy="-2.5">O</tspan>
      </text>
      <text x="250" y="102" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fontWeight="600" fill="var(--accent-energetics-cool)">
        {zh ? '碱 2（受体）' : 'Base 2 (acceptor)'}
      </text>

      {/* Equilibrium harpoons */}
      <g stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" fill="none">
        <path d="M 318 70 L 364 70 L 357 65" />
        <path d="M 364 78 L 318 78 L 325 83" />
      </g>

      {/* A- */}
      <rect x="400" y="60" width="68" height="28" rx="7" fill="color-mix(in srgb, var(--accent) 12%, var(--bg-solid))" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="434" y="79" textAnchor="middle" fontFamily={MONO} fontSize="13" fontWeight="700" fill="var(--ink)">
        A<tspan dy="-4" fontSize="9">−</tspan>
      </text>
      <text x="434" y="102" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fontWeight="600" fill="var(--accent)">
        {zh ? '共轭碱 1' : 'Conj. Base 1'}
      </text>

      <text x="491" y="79" textAnchor="middle" fontFamily={MONO} fontSize="14" fill="var(--ink-muted)">
        +
      </text>

      {/* H3O+ */}
      <rect x="510" y="60" width="76" height="28" rx="7" fill="color-mix(in srgb, var(--accent-energetics-cool) 14%, var(--bg-solid))" stroke="var(--accent-energetics-cool)" strokeWidth="1.5" />
      <text x="548" y="79" textAnchor="middle" fontFamily={MONO} fontSize="13" fontWeight="700" fill="var(--ink)">
        H<tspan dy="2.5" fontSize="9">3</tspan>
        <tspan dy="-2.5">O</tspan>
        <tspan dy="-4" fontSize="9">+</tspan>
      </text>
      <text x="548" y="102" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fontWeight="600" fill="var(--accent-energetics-cool)">
        {zh ? '共轭酸 2' : 'Conj. Acid 2'}
      </text>

      {/* Conjugate Pair 2 Bracket (H2O <-> H3O+) */}
      <path d="M 250 108 L 250 130 L 548 130 L 548 108" fill="none" stroke="var(--accent-energetics-cool)" strokeWidth="1.5" />
      <rect x="322" y="121" width="154" height="18" rx="9" fill="var(--bg-solid)" stroke="var(--accent-energetics-cool)" strokeOpacity="0.55" strokeWidth="1.1" />
      <text x="399" y="133.5" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fontWeight="600" fill="var(--accent-energetics-cool)">
        {zh ? '共轭酸碱对 2（得 H⁺）' : 'Conjugate Pair 2 (+H⁺)'}
      </text>

      {/* Bottom Panel: Logarithmic pKa Strength Axis */}
      <rect x="14" y="154" width="652" height="103" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.2" />

      {/* Directional Trend Labels */}
      <text x="42" y="172" fontFamily={SANS} fontSize="9.8" fontWeight="700" fill="var(--accent)">
        ← {zh ? '酸性更强 · Ka 更大 · pKa 更小' : 'Stronger acid · Larger Ka'}
      </text>
      <text x="340" y="172" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="600" fill="var(--ink-muted)">
        pK<tspan dy="2" fontSize="7.5">a</tspan>
        <tspan dy="-2"> = −log₁₀(K</tspan>
        <tspan dy="2" fontSize="7.5">a</tspan>
        <tspan dy="-2">)</tspan>
      </text>
      <text x="638" y="172" textAnchor="end" fontFamily={SANS} fontSize="9.8" fontWeight="700" fill="var(--accent-energetics-cool)">
        {zh ? '共轭碱更强 · pKa 更大' : 'Stronger conjugate base'} →
      </text>

      {/* Main Axis Line with Scale Breaks // */}
      <line x1="44" y1="205" x2="146" y2="205" stroke="var(--accent)" strokeWidth="1.7" markerStart={`url(#${mAccentRev})`} />
      <line x1="158" y1="205" x2="520" y2="205" stroke="var(--rule-strong)" strokeWidth="1.7" />
      <line x1="532" y1="205" x2="636" y2="205" stroke="var(--accent-energetics-cool)" strokeWidth="1.7" markerEnd={`url(#${mCool})`} />

      {/* Scale break slashes // at x=152 and x=526 */}
      <g stroke="var(--ink-muted)" strokeWidth="1.3">
        <line x1="147" y1="211" x2="152" y2="199" />
        <line x1="152" y1="211" x2="157" y2="199" />
        <line x1="521" y1="211" x2="526" y2="199" />
        <line x1="526" y1="211" x2="531" y2="199" />
      </g>

      {/* pKa Species Markers */}
      {pkaTicks.map((item) => (
        <g key={item.formula}>
          <circle cx={item.x} cy="205" r="4.5" fill="var(--bg-solid)" stroke={item.tone} strokeWidth="2" />
          <text x={item.x} y="194" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={item.tone}>
            {item.pka}
          </text>
          <text x={item.x} y="226" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="var(--ink)">
            {item.formula}
          </text>
          <text x={item.x} y="242" textAnchor="middle" fontFamily={SANS} fontSize="8.8" fill="var(--ink-muted)">
            {zh ? item.note.zh : item.note.en}
          </text>
        </g>
      ))}
    </svg>
  );
};

/* ============================================================================
   5. CH.14.2 — Acidic Buffer Dual-Reservoir Mechanism
   ============================================================================ */
const BufferReservoirSvg: React.FC<DiagramSvgProps> = ({ zh, uid }) => {
  const mAccent = `${uid}-br-acc`;
  const mCool = `${uid}-br-cool`;
  const mWarn = `${uid}-br-warn`;
  const mErr = `${uid}-br-err`;

  return (
    <svg
      viewBox="0 0 680 265"
      role="img"
      aria-label={zh ? '酸性缓冲溶液高浓度弱酸与共轭碱双储库抗酸碱机制' : 'Acidic buffer dual-reservoir mechanism with large HA and A- pools absorbing added H+ and OH-'}
    >
      <defs>
        <marker id={mAccent} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent)" />
        </marker>
        <marker id={mCool} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent-energetics-cool)" />
        </marker>
        <marker id={mWarn} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent-warn)" />
        </marker>
        <marker id={mErr} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent-err)" />
        </marker>
      </defs>

      {/* Incoming +OH- into HA Reservoir */}
      <rect x="64" y="12" width="136" height="24" rx="12" fill="color-mix(in srgb, var(--accent-warn) 14%, var(--bg-solid))" stroke="var(--accent-warn)" strokeWidth="1.2" />
      <text x="132" y="28" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="var(--accent-warn)">
        + OH⁻{' '}
        <tspan fontFamily={SANS} fontWeight="500" fontSize="9.2">
          {zh ? '(少量碱)' : '(small alkali)'}
        </tspan>
      </text>
      <line x1="132" y1="36" x2="132" y2="83" stroke="var(--accent-warn)" strokeWidth="1.8" markerEnd={`url(#${mWarn})`} />

      {/* Incoming +H+ into A- Reservoir */}
      <rect x="480" y="12" width="136" height="24" rx="12" fill="color-mix(in srgb, var(--accent-err) 13%, var(--bg-solid))" stroke="var(--accent-err)" strokeWidth="1.2" />
      <text x="548" y="28" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="var(--accent-err)">
        + H⁺{' '}
        <tspan fontFamily={SANS} fontWeight="500" fontSize="9.2">
          {zh ? '(少量酸)' : '(small acid)'}
        </tspan>
      </text>
      <line x1="548" y1="36" x2="548" y2="83" stroke="var(--accent-err)" strokeWidth="1.8" markerEnd={`url(#${mErr})`} />

      {/* Top Transfer Reactions Across Center */}
      {/* HA + OH- -> A- + H2O (Left -> Right) */}
      <text x="340" y="42" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill="var(--accent)">
        HA + OH⁻ → A⁻ + H₂O
      </text>
      <line x1="236" y1="50" x2="440" y2="50" stroke="var(--accent)" strokeWidth="1.8" markerEnd={`url(#${mAccent})`} />

      {/* A- + H+ -> HA (Right -> Left) */}
      <text x="340" y="75" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill="var(--accent-energetics-cool)">
        A⁻ + H⁺ → HA
      </text>
      <line x1="444" y1="83" x2="240" y2="83" stroke="var(--accent-energetics-cool)" strokeWidth="1.8" markerEnd={`url(#${mCool})`} />

      {/* Left Tank: Large [HA] Acid Reservoir */}
      <rect x="44" y="90" width="176" height="120" rx="10" fill="var(--bg-solid)" stroke="var(--accent-border)" strokeWidth="1.6" />
      {/* Liquid column (~78% full) */}
      <path
        d="M 46 116 Q 132 122 218 116 L 218 202 Q 218 208 212 208 L 52 208 Q 46 208 46 202 Z"
        fill="var(--accent)"
        fillOpacity="0.14"
      />
      <path d="M 46 116 Q 132 122 218 116" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
      {/* Tiny ±δ meniscus band */}
      <line x1="50" y1="110" x2="214" y2="110" stroke="var(--accent)" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 3" />
      <text x="132" y="106" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fill="var(--ink-muted)">
        {zh ? '液位仅微变 (±ε)' : 'level Δ negligible'}
      </text>
      <text x="132" y="146" textAnchor="middle" fontFamily={SANS} fontSize="12" fontWeight="700" fill="var(--accent)">
        {zh ? '高浓度弱酸储库' : 'Large [HA] Reservoir'}
      </text>
      <text x="132" y="166" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="600" fill="var(--ink)">
        [HA]  (e.g. CH₃COOH)
      </text>
      <text x="132" y="188" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fill="var(--ink-secondary)">
        {zh ? '吸收外加 OH⁻，转化为 A⁻' : 'Consumes added OH⁻ → A⁻'}
      </text>

      {/* Center Equilibrium Bridge */}
      <line x1="220" y1="150" x2="246" y2="150" stroke="var(--rule-strong)" strokeWidth="2" />
      <line x1="434" y1="150" x2="460" y2="150" stroke="var(--rule-strong)" strokeWidth="2" />
      <rect x="246" y="108" width="188" height="84" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.3" />
      <text x="340" y="128" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fontWeight="600" fill="var(--ink-muted)">
        {zh ? '缓冲解离平衡' : 'Buffer Equilibrium'}
      </text>
      <text x="340" y="152" textAnchor="middle" fontFamily={MONO} fontSize="13.5" fontWeight="700" fill="var(--ink)">
        HA  ⇌  H⁺ + A⁻
      </text>
      <text x="340" y="176" textAnchor="middle" fontFamily={SANS} fontSize="9.2" fill="var(--accent-ok)" fontWeight="600">
        {zh ? '[HA]/[A⁻] 几乎恒定' : '[HA]/[A⁻] stays nearly fixed'}
      </text>

      {/* Right Tank: Large [A-] Conjugate-Base Reservoir */}
      <rect x="460" y="90" width="176" height="120" rx="10" fill="var(--bg-solid)" stroke="var(--accent-energetics-cool)" strokeOpacity="0.55" strokeWidth="1.6" />
      {/* Liquid column (~78% full) */}
      <path
        d="M 462 116 Q 548 122 634 116 L 634 202 Q 634 208 628 208 L 468 208 Q 462 208 462 202 Z"
        fill="var(--accent-energetics-cool)"
        fillOpacity="0.15"
      />
      <path d="M 462 116 Q 548 122 634 116" fill="none" stroke="var(--accent-energetics-cool)" strokeWidth="1.5" />
      <line x1="466" y1="110" x2="630" y2="110" stroke="var(--accent-energetics-cool)" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="3 3" />
      <text x="548" y="106" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fill="var(--ink-muted)">
        {zh ? '液位仅微变 (±ε)' : 'level Δ negligible'}
      </text>
      <text x="548" y="146" textAnchor="middle" fontFamily={SANS} fontSize="12" fontWeight="700" fill="var(--accent-energetics-cool)">
        {zh ? '高浓度共轭碱储库' : 'Large [A⁻] Reservoir'}
      </text>
      <text x="548" y="166" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="600" fill="var(--ink)">
        [A⁻]  (e.g. CH₃COO⁻)
      </text>
      <text x="548" y="188" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fill="var(--ink-secondary)">
        {zh ? '吸收外加 H⁺，转化为 HA' : 'Consumes added H⁺ → HA'}
      </text>

      {/* Bottom Henderson-Hasselbalch Summary Strip */}
      <rect x="44" y="222" width="592" height="32" rx="8" fill="color-mix(in srgb, var(--accent) 10%, var(--bg-solid))" stroke="var(--accent-border)" strokeWidth="1.1" />
      <text x="340" y="242" textAnchor="middle" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill="var(--accent)">
        pH = pK<tspan dy="2" fontSize="7.5">a</tspan>
        <tspan dy="-2"> + log₁₀([A⁻]/[HA])</tspan>
        <tspan fontFamily={SANS} fontSize="10" fontWeight="500" fill="var(--ink-secondary)">
          {zh
            ? '   ·   双储库远大于外加酸碱 → 比值几近不变 → pH 稳定'
            : '   ·   Large pools absorb small H⁺/OH⁻ → ratio & pH stay almost invariant'}
        </tspan>
      </text>
    </svg>
  );
};

/* ============================================================================
   6. CH.14.4 — Two-Phase Partition Equilibrium & Sequential Extraction
   ============================================================================ */
const PartitionFunnelSvg: React.FC<DiagramSvgProps> = ({ zh, uid }) => {
  const clipId = `${uid}-pf-clip`;
  const mAccent = `${uid}-pf-acc`;
  const mCool = `${uid}-pf-cool`;

  // Solute dots inside funnel: denser in organic top (y=94..132), sparser in aqueous bottom (y=142..186)
  const orgDots = [
    [98, 108], [112, 102], [126, 110], [142, 104], [156, 112],
    [104, 123], [118, 126], [138, 120], [152, 125], [164, 118],
  ];
  const aqDots = [
    [114, 154], [142, 160], [128, 174],
  ];

  // Exact sequential extraction yields for Kpc = 5, Vaq = 100 cm3, total Vorg = 100 cm3
  // n=1: 1-(1/6)^1 = 83.3%
  // n=2: 1-(2/7)^2 = 91.8% (stages: 71.4%, +20.4%)
  // n=4: 1-(4/9)^4 = 96.1% (stages: 55.6%, +24.7%, +11.0%, +4.9%)
  const barMaxW = 248;
  const barX = 334;

  const rows = [
    {
      label: '1 × 100 cm³',
      pctText: '83.3%',
      segments: [83.33],
      tone: 'var(--ink-secondary)',
      y: 78,
    },
    {
      label: '2 × 50 cm³',
      pctText: '91.8%',
      segments: [71.43, 20.41],
      tone: 'var(--accent)',
      y: 132,
    },
    {
      label: '4 × 25 cm³',
      pctText: '96.1%',
      segments: [55.56, 24.69, 10.97, 4.88],
      tone: 'var(--accent-ok)',
      y: 186,
    },
  ];

  const funnelPath =
    'M 122 62 C 122 76, 80 94, 82 124 C 84 152, 116 176, 122 198 L 138 198 C 144 176, 176 152, 178 124 C 180 94, 138 76, 138 62 Z';

  return (
    <svg
      viewBox="0 0 680 265"
      role="img"
      aria-label={zh ? '分液漏斗两相分配平衡及 Kpc=5 分批萃取效率对比柱状图' : 'Separating funnel two-phase partition equilibrium and sequential extraction bar chart for Kpc = 5'}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={funnelPath} />
        </clipPath>
        <marker id={mAccent} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent)" />
        </marker>
        <marker id={mCool} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent-energetics-cool)" />
        </marker>
      </defs>

      {/* Left Panel: Separating Funnel */}
      <rect x="14" y="10" width="292" height="245" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.2" />
      <text x="28" y="29" fontFamily={SANS} fontSize="11" fontWeight="600" fill="var(--ink)">
        {zh ? '分液漏斗两相分配平衡' : 'Two-Phase Partition Equilibrium'}
      </text>
      <line x1="26" y1="38" x2="294" y2="38" stroke="var(--rule)" strokeWidth="1" />

      {/* Stopper & Neck */}
      <rect x="120" y="45" width="20" height="8" rx="3" fill="var(--bg-solid)" stroke="var(--ink-secondary)" strokeWidth="1.4" />
      <rect x="123" y="53" width="14" height="10" fill="var(--bg-solid)" stroke="var(--ink-secondary)" strokeWidth="1.4" />

      {/* Clipped Two Liquid Layers Inside Funnel */}
      <g clipPath={`url(#${clipId})`}>
        {/* Organic Top Layer */}
        <rect x="76" y="92" width="108" height="44" fill="var(--accent)" fillOpacity="0.16" />
        {/* Aqueous Bottom Layer */}
        <rect x="76" y="136" width="108" height="64" fill="var(--accent-energetics-cool)" fillOpacity="0.18" />
        {/* Top air-organic meniscus */}
        <path d="M 80 92 Q 130 96 180 92" fill="none" stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="1.2" />
        {/* Phase interface meniscus */}
        <path d="M 80 136 Q 130 140 180 136" fill="none" stroke="var(--ink-secondary)" strokeWidth="1.6" />
        {/* Solute particles X */}
        {orgDots.map(([dx, dy], i) => (
          <circle key={`o-${i}`} cx={dx} cy={dy} r="2.6" fill="var(--accent)" />
        ))}
        {aqDots.map(([dx, dy], i) => (
          <circle key={`a-${i}`} cx={dx} cy={dy} r="2.6" fill="var(--accent-energetics-cool)" />
        ))}
      </g>

      {/* Funnel Glass Contour */}
      <path d={funnelPath} fill="none" stroke="var(--ink)" strokeWidth="1.7" />
      {/* Stem & Stopcock */}
      <path d="M 124 198 L 124 238 M 136 198 L 136 238" stroke="var(--ink)" strokeWidth="1.6" />
      <rect x="115" y="206" width="30" height="8" rx="3" fill="var(--bg-solid)" stroke="var(--ink)" strokeWidth="1.4" />
      <line x1="145" y1="210" x2="155" y2="210" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />

      {/* Dynamic Equilibrium Arrows Across Meniscus */}
      <line x1="125" y1="149" x2="125" y2="124" stroke="var(--accent)" strokeWidth="1.7" markerEnd={`url(#${mAccent})`} />
      <line x1="135" y1="124" x2="135" y2="149" stroke="var(--accent-energetics-cool)" strokeWidth="1.7" markerEnd={`url(#${mCool})`} />

      {/* Right-Side Layer Annotations */}
      <line x1="175" y1="112" x2="194" y2="112" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="198" y="109" fontFamily={SANS} fontSize="10" fontWeight="700" fill="var(--accent)">
        {zh ? '有机层 (上)' : 'Organic layer'}
      </text>
      <text x="198" y="122" fontFamily={MONO} fontSize="9.5" fill="var(--ink-secondary)">
        [X]<tspan dy="2" fontSize="7.5">org</tspan>
      </text>

      <line x1="174" y1="137" x2="194" y2="137" stroke="var(--rule-strong)" strokeWidth="1" strokeDasharray="2 2" />
      <text x="198" y="140" fontFamily={SANS} fontSize="8.8" fill="var(--ink-muted)">
        {zh ? '液面相界 (⇌)' : 'Phase meniscus'}
      </text>

      <line x1="158" y1="164" x2="194" y2="164" stroke="var(--accent-energetics-cool)" strokeWidth="1.2" />
      <text x="198" y="162" fontFamily={SANS} fontSize="10" fontWeight="700" fill="var(--accent-energetics-cool)">
        {zh ? '水层 (下)' : 'Aqueous layer'}
      </text>
      <text x="198" y="175" fontFamily={MONO} fontSize="9.5" fill="var(--ink-secondary)">
        [X]<tspan dy="2" fontSize="7.5">aq</tspan>
      </text>

      {/* Kpc Formula Box */}
      <rect x="164" y="204" width="130" height="39" rx="7" fill="var(--bg-solid)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="229" y="221" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill="var(--ink)">
        K<tspan dy="2" fontSize="7.5">pc</tspan>
        <tspan dy="-2"> = [X]</tspan>
        <tspan dy="2" fontSize="7.5">org</tspan>
        <tspan dy="-2">/[X]</tspan>
        <tspan dy="2" fontSize="7.5">aq</tspan>
      </text>
      <text x="229" y="236" textAnchor="middle" fontFamily={SANS} fontSize="8.5" fill="var(--ink-muted)">
        {zh ? '恒温下为常数' : 'Constant at fixed T'}
      </text>

      {/* Right Panel: Sequential Extraction Efficiency Bars */}
      <rect x="318" y="10" width="348" height="245" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.2" />
      <text x="334" y="29" fontFamily={SANS} fontSize="11" fontWeight="600" fill="var(--ink)">
        {zh ? '分批萃取效率对比（Kpc = 5，总溶剂 100 cm³）' : 'Sequential Extraction (Kpc = 5, 100 cm³ total)'}
      </text>
      <text x="334" y="45" fontFamily={SANS} fontSize="9.2" fill="var(--ink-muted)">
        {zh ? '100 cm³ 水相 · 每次更换新鲜有机溶剂（分段显示各次贡献）' : '100 cm³ aqueous phase · segmented by individual passes'}
      </text>
      <line x1="330" y1="53" x2="654" y2="53" stroke="var(--rule)" strokeWidth="1" />

      {/* Subtle 50% and 100% reference guidelines */}
      <line x1={barX + barMaxW * 0.5} y1="62" x2={barX + barMaxW * 0.5} y2="215" stroke="var(--rule)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1={barX + barMaxW} y1="62" x2={barX + barMaxW} y2="215" stroke="var(--rule)" strokeWidth="1" strokeDasharray="3 3" />

      {/* Horizontal Stacked Bars */}
      {rows.map((r) => {
        let cursor = barX;
        return (
          <g key={r.label}>
            <text x={barX} y={r.y - 6} fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="var(--ink)">
              {r.label}
            </text>
            <text x="652" y={r.y + 15} textAnchor="end" fontFamily={MONO} fontSize="12" fontWeight="700" fill={r.tone}>
              {r.pctText}
            </text>
            <text x="652" y={r.y - 6} textAnchor="end" fontFamily={SANS} fontSize="8.8" fill="var(--ink-muted)">
              {zh ? '已萃取' : 'extracted'}
            </text>

            {/* Full 100% background track */}
            <rect x={barX} y={r.y} width={barMaxW} height="22" rx="5" fill="var(--bg-solid)" stroke="var(--rule)" strokeWidth="1" />

            {/* Segmented fill per pass */}
            {r.segments.map((segPct, sIdx) => {
              const segW = (segPct / 100) * barMaxW;
              const sx = cursor;
              cursor += segW;
              const opacity = Math.max(0.28, 0.85 - sIdx * 0.17);
              return (
                <g key={sIdx}>
                  <rect
                    x={sx}
                    y={r.y + 1}
                    width={Math.max(2, segW - (sIdx < r.segments.length - 1 ? 1.5 : 0))}
                    height="20"
                    rx={sIdx === 0 ? 4 : 1.5}
                    fill={r.tone}
                    fillOpacity={opacity}
                  />
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Bottom Takeaway Strip */}
      <rect x="332" y="220" width="320" height="25" rx="6" fill="color-mix(in srgb, var(--accent-ok) 12%, var(--bg-solid))" />
      <text x="492" y="236" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fontWeight="600" fill="var(--accent-ok)">
        {zh ? '少量多次分批萃取效率远高于单次大体积萃取' : 'Multiple small portions always beat one large portion'}
      </text>
    </svg>
  );
};

/* ============================================================================
   7. CH.15.1 — Benzene sp² Framework, Delocalised π-Cloud & Hydrogenation Energy
   ============================================================================ */
const BenzenePiOrbitalsSvg: React.FC<DiagramSvgProps> = ({ zh, uid }) => {
  const mInk = `${uid}-bp-ink`;
  const mMuted = `${uid}-bp-muted`;
  const mAccent = `${uid}-bp-acc`;
  const mOk = `${uid}-bp-ok`;
  const mOkRev = `${uid}-bp-ok-rev`;

  // 3D-tilted hexagon centered at (172, 132), rx=70, ry=25
  const cx = 172;
  const cy = 132;
  const rx = 70;
  const ry = 25;
  const angles = [240, 300, 180, 0, 120, 60]; // back -> sides -> front for proper painter's order
  const verts = angles.map((deg) => {
    const rad = (deg * Math.PI) / 180;
    return {
      deg,
      x: cx + rx * Math.cos(rad),
      y: cy + ry * Math.sin(rad),
      hx: cx + (rx + 22) * Math.cos(rad),
      hy: cy + (ry + 9) * Math.sin(rad),
    };
  });

  // Ring perimeter in sequential order (0, 60, 120, 180, 240, 300)
  const ringPts = [0, 60, 120, 180, 240, 300]
    .map((deg) => {
      const rad = (deg * Math.PI) / 180;
      return `${(cx + rx * Math.cos(rad)).toFixed(1)},${(cy + ry * Math.sin(rad)).toFixed(1)}`;
    })
    .join(' ');

  const renderLobePair = (v: { deg: number; x: number; y: number }) => (
    <g key={v.deg}>
      {/* Upper 2p lobe */}
      <ellipse
        cx={v.x}
        cy={v.y - 19}
        rx="7"
        ry="17"
        fill="var(--accent)"
        fillOpacity="0.18"
        stroke="var(--accent)"
        strokeWidth="1.2"
      />
      {/* Lower 2p lobe */}
      <ellipse
        cx={v.x}
        cy={v.y + 19}
        rx="7"
        ry="17"
        fill="var(--accent-energetics-cool)"
        fillOpacity="0.16"
        stroke="var(--accent-energetics-cool)"
        strokeWidth="1.2"
      />
    </g>
  );

  return (
    <svg
      viewBox="0 0 680 265"
      role="img"
      aria-label={zh ? '苯环 sp2 骨架、6 个平行 2p 轨道重叠形成的离域 π 环及氢化焓稳定能对比' : 'Benzene 3D sp2 framework with delocalised pi rings and hydrogenation enthalpy stabilisation ladder'}
    >
      <defs>
        <marker id={mInk} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--ink-secondary)" />
        </marker>
        <marker id={mMuted} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--ink-muted)" />
        </marker>
        <marker id={mAccent} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent)" />
        </marker>
        <marker id={mOk} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent-ok)" />
        </marker>
        <marker id={mOkRev} viewBox="0 0 10 10" refX="2" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 9 1.5 L 1 5 L 9 8.5 z" fill="var(--accent-ok)" />
        </marker>
      </defs>

      {/* Left Panel: 3D Benzene sp2 + Delocalised π-Cloud */}
      <rect x="14" y="10" width="316" height="245" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.2" />
      <text x="28" y="29" fontFamily={SANS} fontSize="11" fontWeight="600" fill="var(--ink)">
        {zh ? 'sp² 平面骨架与离域 π 电子云' : 'sp² Framework & Delocalised π-Cloud'}
      </text>
      <line x1="26" y1="38" x2="318" y2="38" stroke="var(--rule)" strokeWidth="1" />

      <text x="172" y="54" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fontWeight="600" fill="var(--accent)">
        {zh ? '6 个平行 2p 轨道侧面重叠 → 上下连续 π 环' : '6 parallel 2p orbitals → upper & lower π-rings'}
      </text>

      {/* Continuous upper & lower delocalised π-cloud rings (back + body) */}
      <ellipse cx={cx} cy={cy - 22} rx={rx} ry={ry - 2} fill="none" stroke="var(--accent)" strokeOpacity="0.2" strokeWidth="13" />
      <ellipse cx={cx} cy={cy - 22} rx={rx} ry={ry - 2} fill="none" stroke="var(--accent)" strokeOpacity="0.7" strokeWidth="1.2" strokeDasharray="4 3" />

      <ellipse cx={cx} cy={cy + 22} rx={rx} ry={ry - 2} fill="none" stroke="var(--accent-energetics-cool)" strokeOpacity="0.18" strokeWidth="13" />
      <ellipse cx={cx} cy={cy + 22} rx={rx} ry={ry - 2} fill="none" stroke="var(--accent-energetics-cool)" strokeOpacity="0.65" strokeWidth="1.2" strokeDasharray="4 3" />

      {/* Back & side 2p lobes */}
      {verts.slice(0, 4).map(renderLobePair)}

      {/* Radial C-H σ bonds */}
      {verts.map((v) => (
        <g key={`ch-${v.deg}`}>
          <line x1={v.x} y1={v.y} x2={v.hx} y2={v.hy} stroke="var(--ink-secondary)" strokeWidth="1.3" />
          <text
            x={v.hx + (v.hx > cx ? 6 : v.hx < cx ? -6 : 0)}
            y={v.hy + 3}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8.5"
            fill="var(--ink-muted)"
          >
            H
          </text>
        </g>
      ))}

      {/* Planar sp2 σ hexagon */}
      <polygon points={ringPts} fill="none" stroke="var(--ink)" strokeWidth="2.1" strokeLinejoin="round" />

      {/* Front 2p lobes (in front of σ ring for clean 3D depth) */}
      {verts.slice(4).map(renderLobePair)}

      {/* Carbon nuclei dots */}
      {verts.map((v) => (
        <circle key={`c-${v.deg}`} cx={v.x} cy={v.y} r="3.2" fill="var(--ink)" />
      ))}

      {/* Bottom Metric Badges */}
      <rect x="26" y="213" width="140" height="30" rx="7" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.1" />
      <text x="96" y="232" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="var(--ink)">
        C–C = 0.139 nm
      </text>

      <rect x="176" y="213" width="142" height="30" rx="7" fill="color-mix(in srgb, var(--accent) 11%, var(--bg-solid))" stroke="var(--accent-border)" strokeWidth="1.1" />
      <text x="247" y="232" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill="var(--accent)">
        sp² · 120°{' '}
        <tspan fontFamily={SANS} fontSize="9.2" fontWeight="500" fill="var(--ink-secondary)">
          {zh ? '等长平面' : 'planar'}
        </tspan>
      </text>

      {/* Right Panel: Hydrogenation Enthalpy Ladder */}
      <rect x="342" y="10" width="324" height="245" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.2" />
      <text x="356" y="29" fontFamily={SANS} fontSize="11" fontWeight="600" fill="var(--ink)">
        {zh ? '氢化焓阶梯与离域稳定能' : 'Hydrogenation Enthalpy Ladder'}
      </text>
      <line x1="354" y1="38" x2="654" y2="38" stroke="var(--rule)" strokeWidth="1" />

      {/* Vertical Enthalpy Axis */}
      <line x1="364" y1="226" x2="364" y2="52" stroke="var(--ink-secondary)" strokeWidth="1.4" markerEnd={`url(#${mInk})`} />
      <text x="357" y="56" textAnchor="end" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="var(--ink-secondary)">
        H
      </text>

      {/* Top Level: Hypothetical Cyclohexa-1,3,5-triene (y = 68; 360 kJ -> 156px to y=224) */}
      <text x="444" y="61" textAnchor="middle" fontFamily={SANS} fontSize="9.2" fontWeight="600" fill="var(--ink-secondary)">
        {zh ? '假想环己-1,3,5-三烯 + 3H₂' : 'Cyclohexa-1,3,5-triene + 3H₂'}
      </text>
      <line x1="376" y1="68" x2="512" y2="68" stroke="var(--ink-muted)" strokeWidth="2.2" strokeDasharray="5 3" />
      {/* Extension guide to stabilisation bracket */}
      <line x1="512" y1="68" x2="650" y2="68" stroke="var(--rule-strong)" strokeWidth="1" strokeDasharray="2.5 2.5" />

      {/* Downward arrow: Hypothetical -360 kJ mol-1 */}
      <line x1="398" y1="71" x2="398" y2="219" stroke="var(--ink-muted)" strokeWidth="1.8" markerEnd={`url(#${mMuted})`} />
      <text x="406" y="150" fontFamily={MONO} fontSize="10" fontWeight="700" fill="var(--ink-secondary)">
        −360 kJ mol<tspan dy="-3" fontSize="7">−1</tspan>
      </text>
      <text x="406" y="164" fontFamily={MONO} fontSize="8.8" fill="var(--ink-muted)">
        3 × (−120)
      </text>

      {/* Delocalisation Stabilisation Band (y=68..134 -> 66px proportional to 152 kJ mol-1) */}
      <rect x="520" y="69" width="132" height="64" rx="5" fill="var(--accent-ok)" fillOpacity="0.13" />
      <line x1="534" y1="73" x2="534" y2="129" stroke="var(--accent-ok)" strokeWidth="1.8" markerStart={`url(#${mOkRev})`} markerEnd={`url(#${mOk})`} />
      <text x="544" y="94" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill="var(--accent-ok)">
        152 kJ mol<tspan dy="-3" fontSize="7.5">−1</tspan>
      </text>
      <text x="544" y="109" fontFamily={SANS} fontSize="9.2" fontWeight="600" fill="var(--accent-ok)">
        {zh ? '离域稳定能' : 'Delocalisation'}
      </text>
      <text x="544" y="122" fontFamily={SANS} fontSize="8.8" fill="var(--ink-secondary)">
        {zh ? '实际苯环更稳定' : 'stabilisation energy'}
      </text>

      {/* Middle Level: Real Benzene (y = 134; 208 kJ -> 90px to y=224) */}
      <line x1="520" y1="134" x2="652" y2="134" stroke="var(--accent)" strokeWidth="2.5" />
      <text x="586" y="149" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fontWeight="700" fill="var(--accent)">
        {zh ? '真实苯环 + 3H₂' : 'Real benzene + 3H₂'}
      </text>

      {/* Downward arrow: Real Benzene -208 kJ mol-1 */}
      <line x1="556" y1="154" x2="556" y2="219" stroke="var(--accent)" strokeWidth="2" markerEnd={`url(#${mAccent})`} />
      <text x="564" y="186" fontFamily={MONO} fontSize="10.8" fontWeight="700" fill="var(--accent)">
        −208
      </text>
      <text x="564" y="199" fontFamily={MONO} fontSize="9" fill="var(--ink-secondary)">
        kJ mol<tspan dy="-3" fontSize="7">−1</tspan>
      </text>

      {/* Bottom Baseline: Cyclohexane */}
      <line x1="376" y1="224" x2="652" y2="224" stroke="var(--ink)" strokeWidth="2" />
      <text x="514" y="241" textAnchor="middle" fontFamily={SANS} fontSize="10" fontWeight="600" fill="var(--ink)">
        {zh ? '环己烷 C₆H₁₂（共同产物基准）' : 'Cyclohexane C₆H₁₂ (common product)'}
      </text>
    </svg>
  );
};

/* ============================================================================
   8. CH.15.2 — Oxygen Lone-Pair Overlap & Ring Activation (2,4,6-Positions)
   ============================================================================ */
function hexPoints(cx: number, cy: number, r: number): string {
  return [-90, -30, 30, 90, 150, 210]
    .map((deg) => {
      const rad = (deg * Math.PI) / 180;
      return `${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`;
    })
    .join(' ');
}

const PhenolActivationSvg: React.FC<DiagramSvgProps> = ({ zh, uid }) => {
  const mAccent = `${uid}-pa-acc`;
  const mInk = `${uid}-pa-ink`;
  const mOk = `${uid}-pa-ok`;

  // Left upright phenol centered at (166, 156), r=44
  const rx = 166;
  const ry = 156;
  const rad = 44;
  const dx = rad * Math.cos(Math.PI / 6); // 38.1
  const dy = rad * Math.sin(Math.PI / 6); // 22.0
  // Vertices: C1 top, C2 top-right, C3 bot-right, C4 bottom, C5 bot-left, C6 top-left
  const c1 = { x: rx, y: ry - rad }; // (166, 112)
  const c2 = { x: rx + dx, y: ry - dy }; // (204.1, 134)
  const c4 = { x: rx, y: ry + rad }; // (166, 200)
  const c6 = { x: rx - dx, y: ry - dy }; // (127.9, 134)

  return (
    <svg
      viewBox="0 0 680 265"
      role="img"
      aria-label={zh ? '苯酚氧原子孤对电子重叠活化 2,4,6 位及与苯的溴代反应条件对比' : 'Phenol oxygen lone-pair overlap activating the 2,4,6-positions compared with benzene bromination'}
    >
      <defs>
        <marker id={mAccent} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent)" />
        </marker>
        <marker id={mInk} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--ink-secondary)" />
        </marker>
        <marker id={mOk} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--accent-ok)" />
        </marker>
      </defs>

      {/* Left Panel: Phenol Lone-Pair Overlap & 2,4,6 Activation */}
      <rect x="14" y="10" width="328" height="245" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.2" />
      <text x="28" y="29" fontFamily={SANS} fontSize="11" fontWeight="600" fill="var(--ink)">
        {zh ? 'O 孤对电子融入苯环 π 体系' : 'O Lone-Pair Overlap into Ring π-System'}
      </text>
      <line x1="26" y1="38" x2="330" y2="38" stroke="var(--rule)" strokeWidth="1" />

      {/* Sideways 2p orbital overlap cloud between O and C1 */}
      <ellipse cx="166" cy="70" rx="13" ry="20" fill="var(--accent)" fillOpacity="0.16" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 2.5" />
      <ellipse cx="166" cy="108" rx="13" ry="18" fill="var(--accent)" fillOpacity="0.12" stroke="var(--accent)" strokeOpacity="0.65" strokeWidth="1.1" strokeDasharray="3 2.5" />

      {/* Benzene ring & inner π circle */}
      <polygon points={hexPoints(rx, ry, rad)} fill="var(--bg-solid)" stroke="var(--ink)" strokeWidth="1.9" strokeLinejoin="round" />
      <circle cx={rx} cy={ry} r="27" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />

      {/* C1-O-H group */}
      <line x1={c1.x} y1={c1.y} x2="166" y2="79" stroke="var(--ink)" strokeWidth="1.8" />
      <line x1="174" y1="68" x2="196" y2="57" stroke="var(--ink)" strokeWidth="1.7" />
      <circle cx="166" cy="71" r="10.5" fill="var(--bg-solid)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="166" y="75" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="var(--ink)">
        O
      </text>
      <text x="202" y="59" fontFamily={MONO} fontSize="11" fontWeight="700" fill="var(--ink)">
        H
      </text>

      {/* Lone pair dots on O */}
      <circle cx="151" cy="67" r="2" fill="var(--accent)" />
      <circle cx="151" cy="74" r="2" fill="var(--accent)" />

      {/* Curved electron donation arrow into ring */}
      <path d="M 145 73 Q 134 94 152 118" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd={`url(#${mAccent})`} />

      {/* Lone pair explanation callout */}
      <text x="134" y="64" textAnchor="end" fontFamily={SANS} fontSize="9.5" fontWeight="700" fill="var(--accent)">
        {zh ? 'O 2p 孤对电子' : 'O 2p lone pair'}
      </text>
      <text x="134" y="77" textAnchor="end" fontFamily={SANS} fontSize="8.8" fill="var(--ink-secondary)">
        {zh ? '侧面重叠进入 π 环' : 'delocalises into π-ring'}
      </text>

      {/* Highlighted δ- Activated Positions: C-2, C-4, C-6 */}
      {[
        { pt: c2, lx: c2.x + 19, ly: c2.y + 3, anchor: 'start' as const, label: '2 (δ⁻)' },
        { pt: c4, lx: c4.x, ly: c4.y + 23, anchor: 'middle' as const, label: '4 (δ⁻)' },
        { pt: c6, lx: c6.x - 19, ly: c6.y + 3, anchor: 'end' as const, label: '(δ⁻) 6' },
      ].map((pos) => (
        <g key={pos.label}>
          <circle cx={pos.pt.x} cy={pos.pt.y} r="12" fill="var(--accent-ok)" fillOpacity="0.2" stroke="var(--accent-ok)" strokeWidth="1.5" />
          <circle cx={pos.pt.x} cy={pos.pt.y} r="3.2" fill="var(--accent-ok)" />
          <text x={pos.lx} y={pos.ly} textAnchor={pos.anchor} fontFamily={MONO} fontSize="10" fontWeight="700" fill="var(--accent-ok)">
            {pos.label}
          </text>
        </g>
      ))}

      {/* Subtle ring numbering for C3, C5 */}
      <text x={rx + dx + 11} y={ry + dy + 4} fontFamily={MONO} fontSize="8.5" fill="var(--ink-muted)">
        3
      </text>
      <text x={rx - dx - 11} y={ry + dy + 4} textAnchor="end" fontFamily={MONO} fontSize="8.5" fill="var(--ink-muted)">
        5
      </text>

      {/* Bottom Caption Inside Left Panel */}
      <text x="178" y="244" textAnchor="middle" fontFamily={SANS} fontSize="9.3" fontWeight="600" fill="var(--ink-secondary)">
        {zh ? '2,4,6-位电子云密度骤增 → 无需催化剂即可极化 Br₂' : '2,4,6 e⁻ density rises → polarises Br₂ directly'}
      </text>

      {/* Right Panel: Direct Comparison Badge (Benzene vs Phenol) */}
      <rect x="354" y="10" width="312" height="245" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.2" />
      <text x="368" y="29" fontFamily={SANS} fontSize="11" fontWeight="600" fill="var(--ink)">
        {zh ? '溴代反应条件与产物直接对比' : 'Bromination Comparison: Benzene vs Phenol'}
      </text>
      <line x1="366" y1="38" x2="654" y2="38" stroke="var(--rule)" strokeWidth="1" />

      {/* Card 1: Benzene + Br2 */}
      <rect x="366" y="47" width="288" height="88" rx="8" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.2" />
      <text x="378" y="63" fontFamily={MONO} fontSize="10" fontWeight="700" fill="var(--ink-secondary)">
        {zh ? '苯 BENZENE' : 'BENZENE'}
      </text>
      <text x="642" y="63" textAnchor="end" fontFamily={SANS} fontSize="9.3" fontWeight="600" fill="var(--accent-warn)">
        {zh ? '需 AlBr₃/FeBr₃ · 单取代' : 'Needs AlBr₃/FeBr₃ · Mono-sub'}
      </text>
      <line x1="376" y1="69" x2="644" y2="69" stroke="var(--rule)" strokeWidth="1" />

      {/* Mini Benzene Reaction */}
      <polygon points={hexPoints(396, 102, 15)} fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      <circle cx="396" cy="102" r="9" fill="none" stroke="var(--ink-secondary)" strokeWidth="1.1" />
      <text x="418" y="106" fontFamily={MONO} fontSize="10.5" fontWeight="600" fill="var(--ink)">
        + Br₂
      </text>
      <line x1="458" y1="102" x2="516" y2="102" stroke="var(--ink-secondary)" strokeWidth="1.5" markerEnd={`url(#${mInk})`} />
      <text x="487" y="95" textAnchor="middle" fontFamily={MONO} fontSize="8.4" fontWeight="700" fill="var(--accent-warn)">
        AlBr₃/FeBr₃
      </text>
      <text x="487" y="116" textAnchor="middle" fontFamily={SANS} fontSize="8.5" fill="var(--ink-muted)">
        {zh ? '无水条件' : 'anhydrous'}
      </text>
      {/* Bromobenzene product */}
      <polygon points={hexPoints(546, 102, 15)} fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      <circle cx="546" cy="102" r="9" fill="none" stroke="var(--ink-secondary)" strokeWidth="1.1" />
      <line x1="559" y1="94.5" x2="569" y2="89" stroke="var(--ink)" strokeWidth="1.4" />
      <text x="572" y="91" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="var(--accent-warn)">
        Br
      </text>
      <text x="596" y="106" fontFamily={MONO} fontSize="10" fill="var(--ink-secondary)">
        + HBr
      </text>

      {/* Card 2: Phenol + 3Br2(aq) */}
      <rect x="366" y="145" width="288" height="100" rx="8" fill="color-mix(in srgb, var(--accent-ok) 9%, var(--bg-solid))" stroke="var(--accent-ok)" strokeWidth="1.5" />
      <text x="378" y="161" fontFamily={MONO} fontSize="10" fontWeight="700" fill="var(--accent-ok)">
        {zh ? '苯酚 PHENOL' : 'PHENOL'}
      </text>
      <text x="642" y="161" textAnchor="end" fontFamily={SANS} fontSize="9.3" fontWeight="700" fill="var(--accent-ok)">
        {zh ? '常温无催化剂 · 三取代' : 'r.t., no catalyst · Tri-sub'}
      </text>
      <line x1="376" y1="167" x2="644" y2="167" stroke="var(--accent-ok)" strokeOpacity="0.3" strokeWidth="1" />

      {/* Mini Phenol Reaction */}
      <polygon points={hexPoints(394, 200, 14)} fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      <circle cx="394" cy="200" r="8.2" fill="none" stroke="var(--accent)" strokeWidth="1.1" />
      <line x1="394" y1="186" x2="394" y2="178" stroke="var(--ink)" strokeWidth="1.3" />
      <text x="394" y="176" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill="var(--accent)">
        OH
      </text>
      <text x="414" y="203" fontFamily={MONO} fontSize="9.5" fontWeight="600" fill="var(--ink)">
        + 3Br₂(aq)
      </text>

      <line x1="477" y1="200" x2="516" y2="200" stroke="var(--accent-ok)" strokeWidth="1.7" markerEnd={`url(#${mOk})`} />
      <text x="496" y="193" textAnchor="middle" fontFamily={SANS} fontSize="8.8" fontWeight="700" fill="var(--accent-ok)">
        {zh ? '常温 r.t.' : 'r.t.'}
      </text>
      <text x="496" y="214" textAnchor="middle" fontFamily={SANS} fontSize="8" fill="var(--ink-muted)">
        {zh ? '无 AlBr₃/FeBr₃' : 'no AlBr₃/FeBr₃'}
      </text>

      {/* 2,4,6-Tribromophenol product */}
      <polygon points={hexPoints(556, 200, 14)} fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      <circle cx="556" cy="200" r="8.2" fill="none" stroke="var(--accent-ok)" strokeWidth="1.1" />
      <line x1="556" y1="186" x2="556" y2="178" stroke="var(--ink)" strokeWidth="1.3" />
      <text x="556" y="176" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill="var(--accent)">
        OH
      </text>
      {/* Br at C2, C4, C6 */}
      <line x1="568" y1="193" x2="576" y2="189" stroke="var(--accent-ok)" strokeWidth="1.4" />
      <text x="578" y="191" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill="var(--accent-ok)">
        Br
      </text>
      <line x1="544" y1="193" x2="536" y2="189" stroke="var(--accent-ok)" strokeWidth="1.4" />
      <text x="534" y="191" textAnchor="end" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill="var(--accent-ok)">
        Br
      </text>
      <line x1="556" y1="214" x2="556" y2="221" stroke="var(--accent-ok)" strokeWidth="1.4" />
      <text x="556" y="229" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill="var(--accent-ok)">
        Br
      </text>
      <text x="602" y="203" fontFamily={MONO} fontSize="9.5" fill="var(--ink-secondary)">
        + 3HBr
      </text>

      {/* Instant White Precipitate Observation */}
      <text x="510" y="240" textAnchor="middle" fontFamily={SANS} fontSize="9.1" fontWeight="700" fill="var(--ink)">
        {zh ? '瞬间生成白色沉淀（2,4,6-三溴苯酚）· 溴水褪色' : 'White ppt: 2,4,6-tribromophenol · Br₂(aq) decolourised'}
      </text>
    </svg>
  );
};

/* ============================================================================
   9. CH.15.4 & 15.5 — Zwitterion pH Triad & 3D Enantiomer Mirror Plane
   ============================================================================ */
const ZwitterionOptical3dSvg: React.FC<DiagramSvgProps> = ({ zh }) => {
  // Mirror plane at x = 518
  const mx = 518;

  // Render one tetrahedral enantiomer; dir = +1 for left (pointing toward right mirror), -1 for right mirror image
  const renderTetrahedral = (cx: number, dir: 1 | -1, title: string) => {
    const cy = 132;
    const outerX = cx - dir * 42;
    const outerY = cy + 24;
    // Solid wedge (NH2, forward toward mirror & down)
    const wTipX = cx + dir * 7;
    const wTipY = cy + 9;
    const wBase1X = cx + dir * 27;
    const wBase1Y = cy + 41;
    const wBase2X = cx + dir * 35;
    const wBase2Y = cy + 34;
    // Hashed wedge (H, backward toward mirror & slightly up)
    const dashes = [0.22, 0.4, 0.58, 0.76, 0.94].map((t, i) => {
      const px = cx + dir * (12 + t * 30);
      const py = cy - 2 - t * 8;
      const half = 1.6 + i * 1.15;
      // Perpendicular to vector (dir*30, -8)
      return {
        x1: px - dir * 0.25 * half,
        y1: py - 0.96 * half,
        x2: px + dir * 0.25 * half,
        y2: py + 0.96 * half,
      };
    });

    return (
      <g>
        {/* Top in-plane bond to COOH */}
        <line x1={cx} y1={cy - 12} x2={cx} y2="76" stroke="var(--ink)" strokeWidth="1.8" />
        <text x={cx} y="67" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill="var(--ink)">
          COOH
        </text>

        {/* Outer in-plane bond to R */}
        <line x1={cx - dir * 10} y1={cy + 6} x2={outerX} y2={outerY} stroke="var(--ink)" strokeWidth="1.8" />
        <text
          x={outerX - dir * 6}
          y={outerY + 6}
          textAnchor={dir === 1 ? 'end' : 'start'}
          fontFamily={MONO}
          fontSize="11"
          fontWeight="700"
          fill="var(--ink-secondary)"
        >
          R
        </text>

        {/* Solid wedge forward to NH2 */}
        <polygon
          points={`${wTipX},${wTipY} ${wBase1X},${wBase1Y} ${wBase2X},${wBase2Y}`}
          fill="var(--accent)"
        />
        <text
          x={cx + dir * 35}
          y={cy + 55}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="10.5"
          fontWeight="700"
          fill="var(--accent)"
        >
          NH<tspan dy="2.5" fontSize="7.5">2</tspan>
        </text>

        {/* Hashed wedge backward to H */}
        {dashes.map((d, idx) => (
          <line key={idx} x1={d.x1} y1={d.y1} x2={d.x2} y2={d.y2} stroke="var(--ink-secondary)" strokeWidth="1.5" strokeLinecap="round" />
        ))}
        <text
          x={cx + dir * 48}
          y={cy - 8}
          textAnchor={dir === 1 ? 'start' : 'end'}
          fontFamily={MONO}
          fontSize="10.5"
          fontWeight="700"
          fill="var(--ink-secondary)"
        >
          H
        </text>

        {/* Central Chiral Carbon C* */}
        <circle cx={cx} cy={cy} r="12" fill="var(--bg-solid)" stroke="var(--accent)" strokeWidth="1.6" />
        <text x={cx} y={cy + 4} textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill="var(--ink)">
          C<tspan dy="-3" fontSize="9" fill="var(--accent)">*</tspan>
        </text>

        {/* Enantiomer Caption */}
        <text x={cx} y="210" textAnchor="middle" fontFamily={SANS} fontSize="9.5" fontWeight="600" fill="var(--ink-secondary)">
          {title}
        </text>
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 680 265"
      role="img"
      aria-label={zh ? '氨基酸两性离子在不同 pH 下的三态转化及手性碳 3D 镜像对映体' : 'Amino acid zwitterion three-state pH equilibrium and 3D chiral enantiomer mirror images'}
    >
      {/* Left Panel: Zwitterion 3-State pH Spectrum */}
      <rect x="14" y="10" width="342" height="245" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.2" />
      <text x="28" y="29" fontFamily={SANS} fontSize="11" fontWeight="600" fill="var(--ink)">
        {zh ? '氨基酸两性离子 pH 三态平衡' : 'Zwitterion 3-State pH Spectrum'}
      </text>
      <line x1="26" y1="38" x2="344" y2="38" stroke="var(--rule)" strokeWidth="1" />

      {/* State 1: pH < pI (+1 Cation) */}
      <rect x="26" y="45" width="318" height="46" rx="8" fill="var(--bg-solid)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="36" y="64" fontFamily={MONO} fontSize="10" fontWeight="700" fill="var(--accent)">
        pH &lt; pI
      </text>
      <text x="36" y="79" fontFamily={SANS} fontSize="8.8" fill="var(--ink-muted)">
        {zh ? '酸性介质' : 'Acidic'}
      </text>
      <text x="200" y="72" textAnchor="middle" fontFamily={MONO} fontSize="11.8" fontWeight="700" fill="var(--ink)">
        H₃N⁺–CHR–COOH
      </text>
      <rect x="302" y="56" width="32" height="24" rx="6" fill="color-mix(in srgb, var(--accent) 12%, var(--bg-solid))" />
      <text x="318" y="72" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="var(--accent)">
        +1
      </text>

      {/* Connector 1 <-> 2 */}
      <text x="164" y="103" textAnchor="end" fontFamily={MONO} fontSize="8.5" fill="var(--ink-muted)">
        +H⁺ ↑
      </text>
      <text x="200" y="103" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
        ⇌
      </text>
      <text x="236" y="103" fontFamily={MONO} fontSize="8.5" fill="var(--ink-muted)">
        ↓ −H⁺ (+OH⁻)
      </text>

      {/* State 2: pH = pI (0 Zwitterion — Highlighted) */}
      <rect x="26" y="109" width="318" height="48" rx="8" fill="color-mix(in srgb, var(--accent-ok) 10%, var(--bg-solid))" stroke="var(--accent-ok)" strokeWidth="1.6" />
      <text x="36" y="129" fontFamily={MONO} fontSize="10" fontWeight="700" fill="var(--accent-ok)">
        pH = pI
      </text>
      <text x="36" y="144" fontFamily={SANS} fontSize="8.8" fontWeight="600" fill="var(--accent-ok)">
        {zh ? '两性离子' : 'Zwitterion'}
      </text>
      <text x="200" y="137" textAnchor="middle" fontFamily={MONO} fontSize="11.8" fontWeight="700" fill="var(--ink)">
        H₃N⁺–CHR–COO⁻
      </text>
      <rect x="302" y="121" width="32" height="24" rx="6" fill="color-mix(in srgb, var(--accent-ok) 20%, var(--bg-solid))" />
      <text x="318" y="137" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="var(--accent-ok)">
        0
      </text>

      {/* Connector 2 <-> 3 */}
      <text x="164" y="169" textAnchor="end" fontFamily={MONO} fontSize="8.5" fill="var(--ink-muted)">
        +H⁺ ↑
      </text>
      <text x="200" y="169" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
        ⇌
      </text>
      <text x="236" y="169" fontFamily={MONO} fontSize="8.5" fill="var(--ink-muted)">
        ↓ −H⁺ (+OH⁻)
      </text>

      {/* State 3: pH > pI (-1 Anion) */}
      <rect x="26" y="175" width="318" height="46" rx="8" fill="var(--bg-solid)" stroke="var(--accent-energetics-cool)" strokeOpacity="0.5" strokeWidth="1.2" />
      <text x="36" y="194" fontFamily={MONO} fontSize="10" fontWeight="700" fill="var(--accent-energetics-cool)">
        pH &gt; pI
      </text>
      <text x="36" y="209" fontFamily={SANS} fontSize="8.8" fill="var(--ink-muted)">
        {zh ? '碱性介质' : 'Alkaline'}
      </text>
      <text x="200" y="202" textAnchor="middle" fontFamily={MONO} fontSize="11.8" fontWeight="700" fill="var(--ink)">
        H₂N–CHR–COO⁻
      </text>
      <rect x="302" y="186" width="32" height="24" rx="6" fill="color-mix(in srgb, var(--accent-energetics-cool) 16%, var(--bg-solid))" />
      <text x="318" y="202" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="var(--accent-energetics-cool)">
        −1
      </text>

      {/* Bottom Electrophoresis Cue */}
      <text x="185" y="241" textAnchor="middle" fontFamily={SANS} fontSize="9.2" fill="var(--ink-secondary)">
        {zh ? '电泳：+1 移向阴极(−) · 0 原位不动 · −1 移向阳极(+)' : 'Electrophoresis: +1 → cathode(−) · 0 stationary · −1 → anode(+)'}
      </text>

      {/* Right Panel: 3D Tetrahedral Chiral Carbon & Mirror Plane */}
      <rect x="368" y="10" width="298" height="245" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.2" />
      <text x="382" y="29" fontFamily={SANS} fontSize="11" fontWeight="600" fill="var(--ink)">
        {zh ? '3D 手性中心与不可重叠对映体' : '3D Chiral Carbon & Mirror Plane'}
      </text>
      <line x1="380" y1="38" x2="654" y2="38" stroke="var(--rule)" strokeWidth="1" />

      {/* Vertical Dashed Mirror Plane */}
      <line x1={mx} y1="48" x2={mx} y2="212" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="5 4" />
      <rect x={mx - 34} y="44" width="68" height="16" rx="8" fill="var(--bg-solid)" stroke="var(--accent-border)" strokeWidth="1" />
      <text x={mx} y="55" textAnchor="middle" fontFamily={SANS} fontSize="8.5" fontWeight="600" fill="var(--accent)">
        {zh ? '镜面' : 'Mirror plane'}
      </text>

      {/* Left & Right Mirror-Image Enantiomers */}
      {renderTetrahedral(448, 1, zh ? '对映体 A' : 'Enantiomer A')}
      {renderTetrahedral(588, -1, zh ? '对映体 B (镜像)' : 'Enantiomer B')}

      {/* Bottom Legend: Wedge/Dash + Non-Superimposable Cue */}
      <g transform="translate(384, 232)">
        <polygon points="0,4 13,0 13,7" fill="var(--accent)" />
        <text x="18" y="6" fontFamily={SANS} fontSize="8.8" fill="var(--ink-secondary)">
          {zh ? '向外' : 'out'}
        </text>
        <g stroke="var(--ink-secondary)" strokeWidth="1.3">
          <line x1="48" y1="2.5" x2="48" y2="4.5" />
          <line x1="52" y1="1.5" x2="52" y2="5.5" />
          <line x1="56" y1="0.5" x2="56" y2="6.5" />
        </g>
        <text x="62" y="6" fontFamily={SANS} fontSize="8.8" fill="var(--ink-secondary)">
          {zh ? '向内  ·  实物与镜像不可重叠' : 'in  ·  Non-superimposable mirror images'}
        </text>
      </g>
    </svg>
  );
};

/* ============================================================================
   10. CH.13.3 & 13.4 — Entropy Phase-Change Steps & Water Evaporation ΔG⊖–T
   ============================================================================ */
const EntropyPhaseStepsSvg: React.FC<DiagramSvgProps> = ({ zh, uid }) => {
  const mAxis = `${uid}-ep-axis`;
  const mJump = `${uid}-ep-jump`;

  return (
    <svg
      viewBox="0 0 680 278"
      role="img"
      aria-label={
        zh
          ? '相变熵随温度阶跃变化图与水蒸发吉布斯自由能随温度变化直线图'
          : 'Entropy versus temperature step curve across phase changes and Gibbs free energy versus temperature for water evaporation'
      }
    >
      <defs>
        <marker id={mAxis} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-muted)" />
        </marker>
        <marker id={mJump} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left Panel: S vs T Phase-Change Steps */}
      <rect x="12" y="10" width="320" height="256" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.15" />
      <text x="172" y="31" textAnchor="middle" fontFamily={SANS} fontSize="10.8" fontWeight="700" fill="var(--ink)">
        {zh ? '相变熵阶跃：S–T 曲线' : 'Phase-Change Entropy: S–T Curve'}
      </text>

      {/* Axes */}
      <line x1="50" y1="226" x2="314" y2="226" stroke="var(--rule-strong)" strokeWidth="1.4" markerEnd={`url(#${mAxis})`} />
      <line x1="50" y1="226" x2="50" y2="48" stroke="var(--rule-strong)" strokeWidth="1.4" markerEnd={`url(#${mAxis})`} />
      <text x="58" y="54" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill="var(--ink-secondary)">
        S / J K⁻¹ mol⁻¹
      </text>
      <text x="312" y="242" textAnchor="end" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill="var(--ink-secondary)">
        T / K
      </text>

      {/* Dashed drop lines for Tm and Tb */}
      <line x1="126" y1="164" x2="126" y2="226" stroke="var(--rule-strong)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="214" y1="74" x2="214" y2="226" stroke="var(--rule-strong)" strokeWidth="1" strokeDasharray="3 3" />
      <text x="126" y="241" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="var(--accent)">
        T<tspan dy="2" fontSize="7">m</tspan>
      </text>
      <text x="214" y="241" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="var(--accent-warn)">
        T<tspan dy="2" fontSize="7">b</tspan>
      </text>

      {/* S-T polyline: solid -> melt jump -> liquid -> boil jump -> gas */}
      <path
        d="M 54 222 Q 92 214 126 196 L 126 164 Q 170 156 214 140 L 214 74 Q 258 65 300 56"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* State labels */}
      <text x="86" y="200" textAnchor="middle" fontFamily={SANS} fontSize="9.2" fontWeight="600" fill="var(--ink-secondary)">
        {zh ? '固态 (s)' : 'Solid (s)'}
      </text>
      <text x="168" y="144" textAnchor="middle" fontFamily={SANS} fontSize="9.2" fontWeight="600" fill="var(--ink-secondary)">
        {zh ? '液态 (l)' : 'Liquid (l)'}
      </text>
      <text x="266" y="54" textAnchor="middle" fontFamily={SANS} fontSize="9.2" fontWeight="600" fill="var(--accent-ok)">
        {zh ? '气态 (g)' : 'Gas (g)'}
      </text>

      {/* Jump annotations ΔS1 & ΔS2 */}
      <rect x="64" y="166" width="56" height="20" rx="5" fill="color-mix(in srgb, var(--accent) 12%, var(--bg-solid))" />
      <text x="92" y="179.5" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill="var(--accent)">
        ΔS₁ ({zh ? '熔' : 'fus'})
      </text>
      <rect x="220" y="96" width="98" height="24" rx="5" fill="color-mix(in srgb, var(--accent-warn) 14%, var(--bg-solid))" stroke="var(--accent-warn)" strokeOpacity="0.45" />
      <text x="269" y="111.5" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill="var(--accent-warn)">
        ΔS₂ ({zh ? '沸' : 'vap'}) ≫ ΔS₁
      </text>

      <text x="172" y="258" textAnchor="middle" fontFamily={SANS} fontSize="8.8" fill="var(--ink-muted)">
        {zh ? '沸腾打破分子间引力，自由度与无序度剧增' : 'Boiling breaks IMFs; gas particles move freely → huge ΔS₂'}
      </text>

      {/* Right Panel: Water Evaporation ΔG⊖ vs T (°C) */}
      <rect x="348" y="10" width="320" height="256" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.15" />
      <text x="508" y="31" textAnchor="middle" fontFamily={SANS} fontSize="10.8" fontWeight="700" fill="var(--ink)">
        {zh ? '相变判据：H₂O(l) → H₂O(g) 的 ΔG⊖–T' : 'Phase Feasibility: H₂O(l) → H₂O(g)'}
      </text>

      {/* Plot box */}
      <rect x="394" y="50" width="256" height="168" rx="6" fill="var(--bg-solid)" stroke="var(--rule)" strokeWidth="1" />

      {/* Feasible zone shading (below ΔG=0, y=156..218, x=556..650) */}
      <polygon points="556,156 650,156 650,218 556,218" fill="var(--accent-ok)" fillOpacity="0.11" />
      {/* Non-feasible zone tint above 0 left of 100°C */}
      <polygon points="394,50 556,50 556,156 394,156" fill="var(--accent-err)" fillOpacity="0.06" />

      {/* Horizontal ΔG=0 axis */}
      <line x1="394" y1="156" x2="650" y2="156" stroke="var(--rule-strong)" strokeWidth="1.3" strokeDasharray="4 3" />
      <text x="389" y="159" textAnchor="end" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill="var(--ink)">
        0
      </text>
      <text x="389" y="64" textAnchor="end" fontFamily={MONO} fontSize="8" fill="var(--ink-muted)">
        +12
      </text>
      <text x="389" y="101" textAnchor="end" fontFamily={MONO} fontSize="8" fill="var(--accent-err)">
        +8.6
      </text>
      <text x="389" y="210" textAnchor="end" fontFamily={MONO} fontSize="8" fill="var(--accent-ok)">
        −6
      </text>
      <text x="399" y="62" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill="var(--ink-secondary)">
        ΔG⊖ / kJ mol⁻¹
      </text>

      {/* T ticks: 0°C=394, 25°C=434.5, 100°C=556, 150°C=637 */}
      <line x1="434.5" y1="98" x2="434.5" y2="218" stroke="var(--rule)" strokeWidth="1" strokeDasharray="2.5 2.5" />
      <line x1="556" y1="156" x2="556" y2="218" stroke="var(--accent)" strokeWidth="1.1" strokeDasharray="3 2.5" />
      <text x="434.5" y="232" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="var(--ink-secondary)">
        25 °C
      </text>
      <text x="556" y="232" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill="var(--accent)">
        100 °C (T<tspan dy="2" fontSize="6.8">b</tspan><tspan dy="-2">)</tspan>
      </text>
      <text x="637" y="232" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="var(--ink-secondary)">
        150 °C
      </text>

      {/* Straight ΔG(T) line: passes through (25°C, +8.6 -> 434.5, 98) and (100°C, 0 -> 556, 156) and (150°C, -5.7 -> 637, 195) */}
      <line x1="418" y1="90" x2="642" y2="197" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />

      {/* Key points */}
      <circle cx="434.5" cy="98" r="3.6" fill="var(--bg-solid)" stroke="var(--accent-err)" strokeWidth="2" />
      <text x="442" y="92" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill="var(--accent-err)">
        (25 °C, +8.6)
      </text>

      <circle cx="556" cy="156" r="4.2" fill="var(--bg-solid)" stroke="var(--accent)" strokeWidth="2.2" />
      <rect x="530" y="114" width="114" height="22" rx="6" fill="color-mix(in srgb, var(--accent) 13%, var(--bg-solid))" stroke="var(--accent-border)" strokeWidth="1" />
      <text x="587" y="128.5" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill="var(--accent)">
        ΔG⊖ = 0 ({zh ? '相变平衡' : 'equilibrium'})
      </text>

      {/* Regime badges */}
      <text x="404" y="146" fontFamily={SANS} fontSize="8.6" fontWeight="600" fill="var(--accent-err)">
        {zh ? 'ΔG > 0 · 液态稳定' : 'ΔG > 0 · liquid stable'}
      </text>
      <text x="644" y="210" textAnchor="end" fontFamily={SANS} fontSize="8.6" fontWeight="700" fill="var(--accent-ok)">
        {zh ? 'ΔG < 0 · 沸腾自发' : 'ΔG < 0 · boiling feasible'}
      </text>

      <text x="508" y="258" textAnchor="middle" fontFamily={SANS} fontSize="8.8" fill="var(--ink-muted)">
        {zh ? '斜率 = −ΔS⊖ < 0；升温至熔/沸点时 ΔG 归零即开启相变' : 'Slope = −ΔS⊖ < 0; reaching ΔG = 0 at mp / bp initiates phase change'}
      </text>
    </svg>
  );
};

/* ============================================================================
   11. CH.14.2 — Basic & Phosphate Buffer Reservoirs vs Capacity Exhaustion
   ============================================================================ */
const BasicBufferExhaustionSvg: React.FC<DiagramSvgProps> = ({ zh, uid }) => {
  const mOk = `${uid}-bb-ok`;
  const mErr = `${uid}-bb-err`;

  return (
    <svg
      viewBox="0 0 680 282"
      role="img"
      aria-label={
        zh
          ? '氨-铵碱性缓冲、磷酸盐胞内缓冲机制与缓冲容量耗尽对比图'
          : 'Basic ammonia-ammonium buffer, intracellular phosphate buffer, and buffer capacity exhaustion curve'
      }
    >
      <defs>
        <marker id={mOk} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-ok)" />
        </marker>
        <marker id={mErr} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-err)" />
        </marker>
      </defs>

      {/* Left Panel: Basic Buffer & Phosphate Buffer Reservoirs */}
      <rect x="12" y="10" width="356" height="260" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.15" />
      <text x="190" y="31" textAnchor="middle" fontFamily={SANS} fontSize="10.8" fontWeight="700" fill="var(--ink)">
        {zh ? '碱性缓冲（CIE 直用 Ka）与磷酸盐胞内缓冲' : 'Basic Buffer (Direct Ka) & Phosphate Buffer'}
      </text>

      {/* Top Row: NH3 / NH4+ */}
      <rect x="24" y="42" width="332" height="104" rx="8" fill="var(--bg-solid)" stroke="var(--accent)" strokeOpacity="0.35" strokeWidth="1.2" />
      <rect x="34" y="51" width="128" height="20" rx="4" fill="var(--accent)" fillOpacity="0.13" />
      <text x="98" y="64.5" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill="var(--accent)">
        NH₃ / NH₄⁺ ({zh ? '碱性缓冲' : 'Basic'})
      </text>
      <text x="346" y="64.5" textAnchor="end" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill="var(--ink-secondary)">
        NH₄⁺ ⇌ NH₃ + H⁺ · Ka(NH₄⁺)
      </text>

      <rect x="34" y="79" width="150" height="56" rx="6" fill="var(--accent-err)" fillOpacity="0.07" stroke="var(--accent-err)" strokeOpacity="0.3" />
      <text x="44" y="95" fontFamily={SANS} fontSize="8.8" fontWeight="700" fill="var(--accent-err)">
        {zh ? '加入少量 H⁺' : 'Add small H⁺'}
      </text>
      <text x="44" y="111" fontFamily={MONO} fontSize="8.8" fontWeight="600" fill="var(--ink)">
        NH₃ + H⁺ → NH₄⁺
      </text>
      <text x="44" y="126" fontFamily={SANS} fontSize="8.1" fill="var(--ink-muted)">
        {zh ? '平衡左移，吸收 H⁺' : 'Shifts left, consumes H⁺'}
      </text>

      <rect x="194" y="79" width="152" height="56" rx="6" fill="var(--accent-ok)" fillOpacity="0.07" stroke="var(--accent-ok)" strokeOpacity="0.3" />
      <text x="204" y="95" fontFamily={SANS} fontSize="8.8" fontWeight="700" fill="var(--accent-ok)">
        {zh ? '加入少量 OH⁻' : 'Add small OH⁻'}
      </text>
      <text x="204" y="111" fontFamily={MONO} fontSize="8.6" fontWeight="600" fill="var(--ink)">
        NH₄⁺ + OH⁻ → NH₃ + H₂O
      </text>
      <text x="204" y="126" fontFamily={SANS} fontSize="8.1" fill="var(--ink-muted)">
        {zh ? '平衡右移，消耗 OH⁻' : 'Shifts right, neutralises OH⁻'}
      </text>

      {/* Bottom Row: H2PO4- / HPO4^2- */}
      <rect x="24" y="156" width="332" height="104" rx="8" fill="var(--bg-solid)" stroke="var(--accent-energetics-cool)" strokeOpacity="0.35" strokeWidth="1.2" />
      <rect x="34" y="165" width="154" height="20" rx="4" fill="var(--accent-energetics-cool)" fillOpacity="0.13" />
      <text x="111" y="178.5" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill="var(--accent-energetics-cool)">
        H₂PO₄⁻ / HPO₄²⁻ ({zh ? '磷酸盐' : 'Phosphate'})
      </text>
      <text x="346" y="178.5" textAnchor="end" fontFamily={MONO} fontSize="8.4" fontWeight="600" fill="var(--ink-secondary)">
        {zh ? '单盐 Ca(H₂PO₄)₂ 亦可缓冲' : 'Single salt Ca(H₂PO₄)₂'}
      </text>

      <rect x="34" y="193" width="150" height="56" rx="6" fill="var(--accent-err)" fillOpacity="0.07" stroke="var(--accent-err)" strokeOpacity="0.3" />
      <text x="44" y="209" fontFamily={SANS} fontSize="8.8" fontWeight="700" fill="var(--accent-err)">
        {zh ? '加入少量 H⁺' : 'Add small H⁺'}
      </text>
      <text x="44" y="225" fontFamily={MONO} fontSize="8.5" fontWeight="600" fill="var(--ink)">
        HPO₄²⁻ + H⁺ → H₂PO₄⁻
      </text>
      <text x="44" y="240" fontFamily={SANS} fontSize="8.1" fill="var(--ink-muted)">
        {zh ? '共轭碱吸收外加质子' : 'Conjugate base absorbs H⁺'}
      </text>

      <rect x="194" y="193" width="152" height="56" rx="6" fill="var(--accent-ok)" fillOpacity="0.07" stroke="var(--accent-ok)" strokeOpacity="0.3" />
      <text x="204" y="209" fontFamily={SANS} fontSize="8.8" fontWeight="700" fill="var(--accent-ok)">
        {zh ? '加入少量 OH⁻' : 'Add small OH⁻'}
      </text>
      <text x="204" y="225" fontFamily={MONO} fontSize="8.1" fontWeight="600" fill="var(--ink)">
        H₂PO₄⁻ + OH⁻ → HPO₄²⁻ + H₂O
      </text>
      <text x="204" y="240" fontFamily={SANS} fontSize="8.1" fill="var(--ink-muted)">
        {zh ? '共轭酸提供质子中和' : 'Conjugate acid donates H⁺'}
      </text>

      {/* Right Panel: Buffer Capacity Exhaustion & One-Sided Trap */}
      <rect x="380" y="10" width="288" height="260" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.15" />
      <text x="524" y="31" textAnchor="middle" fontFamily={SANS} fontSize="10.8" fontWeight="700" fill="var(--ink)">
        {zh ? '缓冲容量耗尽曲线与单侧陷阱' : 'Buffer Exhaustion & One-Sided Trap'}
      </text>

      <rect x="406" y="44" width="248" height="148" rx="6" fill="var(--bg-solid)" stroke="var(--rule)" strokeWidth="1" />
      {/* Buffer plateau highlight */}
      <rect x="406" y="76" width="142" height="44" fill="var(--accent-ok)" fillOpacity="0.1" />
      {/* Exhausted cliff highlight */}
      <rect x="548" y="44" width="106" height="148" fill="var(--accent-err)" fillOpacity="0.07" />

      {/* Axes labels */}
      <text x="401" y="54" textAnchor="end" fontFamily={MONO} fontSize="8" fill="var(--ink-muted)">
        pH
      </text>
      <text x="401" y="96" textAnchor="end" fontFamily={MONO} fontSize="8" fontWeight="700" fill="var(--accent-ok)">
        pKa
      </text>
      <text x="401" y="168" textAnchor="end" fontFamily={MONO} fontSize="8" fontWeight="700" fill="var(--accent-err)">
        ≈1
      </text>
      <text x="646" y="187" textAnchor="end" fontFamily={SANS} fontSize="8" fill="var(--ink-muted)">
        {zh ? '加入强酸 H⁺ 物质的量 →' : 'Added strong acid H⁺ →'}
      </text>

      {/* Vertical exhaustion threshold */}
      <line x1="548" y1="48" x2="548" y2="174" stroke="var(--accent-err)" strokeWidth="1.2" strokeDasharray="3 3" />
      <text x="548" y="61" textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill="var(--accent-err)">
        [A⁻] → 0
      </text>

      {/* pH vs added H+ curve */}
      <path
        d="M 412 86 C 460 90, 512 96, 542 104 C 553 110, 558 148, 574 160 C 594 166, 622 168, 646 169"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <text x="476" y="70" textAnchor="middle" fontFamily={SANS} fontSize="8.5" fontWeight="700" fill="var(--accent-ok)">
        {zh ? '有效缓冲平台' : 'Active buffer plateau'}
      </text>
      <text x="602" y="128" textAnchor="middle" fontFamily={SANS} fontSize="8.3" fontWeight="700" fill="var(--accent-err)">
        {zh ? 'A⁻ 耗尽' : 'A⁻ depleted'}
      </text>
      <text x="602" y="141" textAnchor="middle" fontFamily={SANS} fontSize="8" fill="var(--ink-secondary)">
        {zh ? '过量 H⁺ 致 pH 骤降' : 'Excess H⁺ → pH ≈ 1'}
      </text>

      {/* One-sided non-buffer trap card */}
      <rect x="394" y="202" width="260" height="58" rx="7" fill="color-mix(in srgb, var(--accent-warn) 10%, var(--bg-solid))" stroke="var(--accent-warn)" strokeOpacity="0.45" />
      <text x="404" y="218" fontFamily={SANS} fontSize="8.8" fontWeight="700" fill="var(--accent-warn)">
        {zh ? '单侧缓冲对比：CH₃CH₂COOH + NaCl' : 'One-Sided System: CH₃CH₂COOH + NaCl'}
      </text>
      <text x="404" y="234" fontFamily={SANS} fontSize="8.3" fill="var(--ink-secondary)">
        {zh ? '• 加 NaOH：中和生成共轭碱 → 形成缓冲' : '• +NaOH: forms conjugate base → buffers'}
      </text>
      <text x="404" y="249" fontFamily={SANS} fontSize="8.3" fill="var(--accent-err)">
        {zh ? '• 加 H₂SO₄：无共轭碱储库 → 缓冲失效' : '• +H₂SO₄: no A⁻ reservoir → fails immediately'}
      </text>
    </svg>
  );
};

/* ============================================================================
   12. CH.15.1 — 2,4,6 vs 1,3,5 Resonance Pairing & Multi-Substituent Directing
   ============================================================================ */
const DirectingResonancePairingSvg: React.FC<DiagramSvgProps> = ({ zh, uid }) => {
  const mArrow = `${uid}-dp-arr`;
  const mStar = `${uid}-dp-star`;

  // Helper: regular hexagon vertices centred at (cx, cy) with C1 at top, clockwise C1..C6
  const hexPts = (cx: number, cy: number, r: number) => {
    const pts: [number, number][] = [];
    for (let i = 0; i < 6; i++) {
      const a = ((-90 + i * 60) * Math.PI) / 180;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return pts;
  };

  const renderHex = (cx: number, cy: number, r: number, mode: 'edg' | 'ewg') => {
    const pts = hexPts(cx, cy, r);
    const poly = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const hotIndices = mode === 'edg' ? [1, 3, 5] : [2, 4]; // C2,C4,C6 vs C3,C5
    const depIndices = mode === 'ewg' ? [1, 3, 5] : [];
    const labelOffsets: [number, number][] = [
      [0, -13],
      [13, -4],
      [13, 6],
      [0, 15],
      [-13, 6],
      [-13, -4],
    ];
    return (
      <g>
        <polygon points={poly} fill="var(--bg-solid)" stroke="var(--ink)" strokeWidth="1.7" />
        <circle cx={cx} cy={cy} r={r * 0.54} fill="none" stroke="var(--ink-secondary)" strokeWidth="1.2" strokeDasharray="3 2" />
        {/* Substituent bond at C1 */}
        <line x1={pts[0][0]} y1={pts[0][1]} x2={pts[0][0]} y2={pts[0][1] - 18} stroke="var(--ink)" strokeWidth="1.7" />
        <rect
          x={pts[0][0] - 22}
          y={pts[0][1] - 36}
          width="44"
          height="18"
          rx="5"
          fill={
            mode === 'edg'
              ? 'color-mix(in srgb, var(--accent-ok) 15%, var(--bg-solid))'
              : 'color-mix(in srgb, var(--accent-err) 15%, var(--bg-solid))'
          }
          stroke={mode === 'edg' ? 'var(--accent-ok)' : 'var(--accent-err)'}
        />
        <text
          x={pts[0][0]}
          y={pts[0][1] - 24}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="8.8"
          fontWeight="700"
          fill={mode === 'edg' ? 'var(--accent-ok)' : 'var(--accent-err)'}
        >
          {mode === 'edg' ? 'EDG / X' : 'EWG'}
        </text>
        {/* Ring vertices & pairing badges (opaque discs hide underlying ring corners cleanly) */}
        {pts.map(([x, y], idx) => {
          const isHot = hotIndices.includes(idx);
          const isDep = depIndices.includes(idx);
          const [ox, oy] = labelOffsets[idx];
          return (
            <g key={idx}>
              {isHot ? (
                <circle
                  cx={x}
                  cy={y}
                  r="7.8"
                  fill={
                    mode === 'edg'
                      ? 'color-mix(in srgb, var(--accent-ok) 20%, var(--bg-solid))'
                      : 'color-mix(in srgb, var(--accent) 20%, var(--bg-solid))'
                  }
                  stroke={mode === 'edg' ? 'var(--accent-ok)' : 'var(--accent)'}
                  strokeWidth="1.4"
                />
              ) : isDep ? (
                <circle
                  cx={x}
                  cy={y}
                  r="6.6"
                  fill="color-mix(in srgb, var(--accent-err) 15%, var(--bg-solid))"
                  stroke="var(--accent-err)"
                  strokeWidth="1.1"
                  strokeDasharray="2 1.5"
                />
              ) : (
                <circle cx={x} cy={y} r="6.2" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="0.9" />
              )}
              <text
                x={x}
                y={y + 3}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="8"
                fontWeight="700"
                fill={isHot ? (mode === 'edg' ? 'var(--accent-ok)' : 'var(--accent)') : isDep ? 'var(--accent-err)' : 'var(--ink)'}
              >
                {idx + 1}
              </text>
              {(isHot || isDep) && (
                <text
                  x={x + ox * 1.15}
                  y={y + oy * 1.15}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="7.8"
                  fontWeight="700"
                  fill={isHot ? (mode === 'edg' ? 'var(--accent-ok)' : 'var(--accent)') : 'var(--accent-err)'}
                >
                  {mode === 'edg' ? 'δ⁻' : isDep ? 'δ⁺' : 'E⁺'}
                </text>
              )}
            </g>
          );
        })}
      </g>
    );
  };

  // Right panel multi-substituent ring: 2-chloro-3-nitrobenzoic acid
  const mPts = hexPts(516, 134, 44);
  const mPoly = mPts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

  return (
    <svg
      viewBox="0 0 680 288"
      role="img"
      aria-label={
        zh
          ? '苯环 2,4,6 与 1,3,5 共振定位配对以及多取代苯协同定位判别图解'
          : 'Benzene 2,4,6 versus 1,3,5 resonance charge pairing and multi-substituent cooperative directing diagram'
      }
    >
      <defs>
        <marker id={mArrow} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id={mStar} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-ok)" />
        </marker>
      </defs>

      {/* Left Panel: 2,4,6-Pairing vs 1,3,5-Pairing */}
      <rect x="12" y="10" width="356" height="266" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.15" />
      <text x="190" y="31" textAnchor="middle" fontFamily={SANS} fontSize="10.8" fontWeight="700" fill="var(--ink)">
        {zh ? '共振交替分布：2,4,6-配对 vs 1,3,5-配对' : 'Alternating Resonance: 2,4,6 vs 1,3,5 Pairing'}
      </text>

      {/* Sub-card 1: 2,4,6 */}
      <rect x="22" y="42" width="164" height="222" rx="8" fill="var(--bg-solid)" stroke="var(--accent-ok)" strokeOpacity="0.35" />
      <rect x="36" y="50" width="136" height="20" rx="4" fill="var(--accent-ok)" fillOpacity="0.14" />
      <text x="104" y="63.5" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill="var(--accent-ok)">
        2,4,6-{zh ? '配对 (邻/对位)' : 'Pairing (o/p)'}
      </text>
      {renderHex(104, 146, 36, 'edg')}
      <text x="104" y="214" textAnchor="middle" fontFamily={MONO} fontSize="8.1" fontWeight="700" fill="var(--accent-ok)">
        {zh ? '必考: −NH₂, −OH, −R' : 'Core: −NH₂, −OH, −R'}
      </text>
      <text x="104" y="227" textAnchor="middle" fontFamily={MONO} fontSize="7.5" fill="var(--ink-muted)">
        {zh ? '拓展: −OR, −OCOR, −Cl' : 'Ext: −OR, −OCOR, −Cl'}
      </text>
      <text x="104" y="242" textAnchor="middle" fontFamily={SANS} fontSize="8.1" fill="var(--ink-secondary)">
        {zh ? 'C-2, 4, 6 富电子 (δ⁻)' : 'High e⁻ density on C-2, 4, 6'}
      </text>
      <text x="104" y="256" textAnchor="middle" fontFamily={SANS} fontSize="8.1" fontWeight="600" fill="var(--accent-ok)">
        {zh ? '→ 2,4- 或 2,4,6-三取代' : '→ 2,4- or 2,4,6-trisubst.'}
      </text>

      {/* Sub-card 2: 1,3,5 */}
      <rect x="194" y="42" width="164" height="222" rx="8" fill="var(--bg-solid)" stroke="var(--accent)" strokeOpacity="0.35" />
      <rect x="208" y="50" width="136" height="20" rx="4" fill="var(--accent)" fillOpacity="0.14" />
      <text x="276" y="63.5" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill="var(--accent)">
        1,3,5-{zh ? '配对 (间位 3,5)' : 'Pairing (meta 3,5)'}
      </text>
      {renderHex(276, 146, 36, 'ewg')}
      <text x="276" y="214" textAnchor="middle" fontFamily={MONO} fontSize="8.1" fontWeight="700" fill="var(--accent)">
        {zh ? '必考: −NO₂, −COOH, −COR' : 'Core: −NO₂, −COOH, −COR'}
      </text>
      <text x="276" y="227" textAnchor="middle" fontFamily={MONO} fontSize="7.5" fill="var(--ink-muted)">
        {zh ? '拓展: −COOR, −CN, −NH₃⁺' : 'Ext: −COOR, −CN, −NH₃⁺'}
      </text>
      <text x="276" y="242" textAnchor="middle" fontFamily={SANS} fontSize="8.1" fill="var(--ink-secondary)">
        {zh ? 'C-2, 4, 6 缺电子 (δ⁺)' : 'C-2, 4, 6 depleted (δ⁺)'}
      </text>
      <text x="276" y="256" textAnchor="middle" fontFamily={SANS} fontSize="8.1" fontWeight="600" fill="var(--accent)">
        {zh ? '→ 走 C-3, 5 得 1,3,5-产物' : '→ C-3, 5 → 1,3,5-products'}
      </text>

      {/* Right Panel: Multi-Substituent Cooperative Pairing */}
      <rect x="380" y="10" width="288" height="266" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.15" />
      <text x="524" y="31" textAnchor="middle" fontFamily={SANS} fontSize="10.8" fontWeight="700" fill="var(--ink)">
        {zh ? '多取代苯协同定位示例' : 'Multi-Substituent Cooperative Pairing'}
      </text>
      <text x="524" y="47" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fill="var(--ink-secondary)">
        2-chloro-3-nitrobenzoic acid + Cl₂ / AlCl₃
      </text>

      {/* Hexagon for 2-chloro-3-nitrobenzoic acid */}
      <polygon points={mPoly} fill="var(--bg-solid)" stroke="var(--ink)" strokeWidth="1.8" />
      <circle cx="516" cy="134" r="24" fill="none" stroke="var(--ink-secondary)" strokeWidth="1.2" strokeDasharray="3 2" />

      {/* C1 (-COOH), C2 (-Cl), C3 (-NO2) bonds & badges */}
      <line x1={mPts[0][0]} y1={mPts[0][1]} x2={mPts[0][0]} y2={mPts[0][1] - 20} stroke="var(--ink)" strokeWidth="1.7" />
      <text x={mPts[0][0]} y={mPts[0][1] - 25} textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill="var(--accent)">
        −COOH (1)
      </text>

      <line x1={mPts[1][0]} y1={mPts[1][1]} x2={mPts[1][0] + 19} y2={mPts[1][1] - 10} stroke="var(--ink)" strokeWidth="1.7" />
      <text x={mPts[1][0] + 23} y={mPts[1][1] - 9} fontFamily={MONO} fontSize="9.2" fontWeight="700" fill="var(--accent-ok)">
        −Cl (2)
      </text>

      <line x1={mPts[2][0]} y1={mPts[2][1]} x2={mPts[2][0] + 19} y2={mPts[2][1] + 10} stroke="var(--ink)" strokeWidth="1.7" />
      <text x={mPts[2][0] + 23} y={mPts[2][1] + 14} fontFamily={MONO} fontSize="9.2" fontWeight="700" fill="var(--accent-err)">
        −NO₂ (3)
      </text>

      {/* Vertex numbering (opaque discs keep numbers legible over hexagon strokes) */}
      {mPts.map(([x, y], idx) => {
        const isTarget = idx === 4; // C5
        return (
          <g key={idx}>
            {isTarget ? (
              <circle cx={x} cy={y} r="10.5" fill="color-mix(in srgb, var(--accent-ok) 22%, var(--bg-solid))" stroke="var(--accent-ok)" strokeWidth="2" />
            ) : (
              <circle cx={x} cy={y} r="6.8" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="0.9" />
            )}
            <text
              x={x}
              y={y + 3.2}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={isTarget ? '9.5' : '8.2'}
              fontWeight="700"
              fill={isTarget ? 'var(--accent-ok)' : 'var(--ink)'}
            >
              {idx + 1}
            </text>
          </g>
        );
      })}

      {/* Cooperative callout pointing to C5 */}
      <line x1="432" y1="156" x2={mPts[4][0] - 13} y2={mPts[4][1]} stroke="var(--accent-ok)" strokeWidth="2" markerEnd={`url(#${mStar})`} />
      <rect x="388" y="138" width="44" height="36" rx="7" fill="color-mix(in srgb, var(--accent-ok) 15%, var(--bg-solid))" stroke="var(--accent-ok)" />
      <text x="410" y="153" textAnchor="middle" fontFamily={MONO} fontSize="8.8" fontWeight="700" fill="var(--accent-ok)">
        C-5
      </text>
      <text x="410" y="167" textAnchor="middle" fontFamily={SANS} fontSize="7.6" fontWeight="700" fill="var(--accent-ok)">
        {zh ? '3×协同' : '3×Match'}
      </text>

      {/* Mapping legend rows */}
      <rect x="392" y="192" width="264" height="44" rx="6" fill="var(--bg-solid)" stroke="var(--rule)" />
      <text x="402" y="207" fontFamily={MONO} fontSize="8" fill="var(--ink-secondary)">
        • C1 (−COOH, 3-dir) → <tspan fontWeight="700" fill="var(--accent-ok)">C5</tspan>   • C2 (−Cl, 2,4-dir) → <tspan fontWeight="700" fill="var(--accent-ok)">C5</tspan>
      </text>
      <text x="402" y="224" fontFamily={MONO} fontSize="8" fill="var(--ink-secondary)">
        • C3 (−NO₂, 3-dir)  → <tspan fontWeight="700" fill="var(--accent-ok)">C5</tspan>   ({zh ? 'C1/C3 已占 → 主产物落 C5' : 'C1/C3 occupied → major at C5'})
      </text>

      {/* Tie-breaker priority strip */}
      <rect x="392" y="242" width="264" height="24" rx="6" fill="color-mix(in srgb, var(--accent) 11%, var(--bg-solid))" />
      <text x="524" y="257.5" textAnchor="middle" fontFamily={SANS} fontSize="7.9" fontWeight="700" fill="var(--accent)">
        {zh
          ? '优先级(*拓展)：−NH₂/−OH > −OR/−OCOR* > −R > −X* > EWG'
          : 'Priority (*Ext): −NH₂/−OH > −OR/−OCOR* > −R > −X* > EWG'}
      </text>
    </svg>
  );
};

const DIAGRAM_RENDERERS: Record<DiagramId, React.FC<DiagramSvgProps>> = {
  'lattice-charge-density': LatticeChargeDensitySvg,
  'hydration-shell': HydrationShellSvg,
  'entropy-phase-steps': EntropyPhaseStepsSvg,
  'gibbs-quadrants': GibbsQuadrantsSvg,
  'conjugate-proton-transfer': ConjugateProtonTransferSvg,
  'buffer-reservoir': BufferReservoirSvg,
  'basic-buffer-and-exhaustion': BasicBufferExhaustionSvg,
  'partition-funnel': PartitionFunnelSvg,
  'benzene-pi-orbitals': BenzenePiOrbitalsSvg,
  'directing-resonance-pairing': DirectingResonancePairingSvg,
  'phenol-vs-benzene-activation': PhenolActivationSvg,
  'zwitterion-optical-3d': ZwitterionOptical3dSvg,
};

export const ConceptDiagram: React.FC<ConceptDiagramProps> = React.memo(({ diagramId, caption }) => {
  const { lang, pick } = useI18n();
  const zh = lang === 'zh';
  const uid = useId().replace(/:/g, '');
  const meta = DIAGRAM_META[diagramId];
  const SvgRenderer = DIAGRAM_RENDERERS[diagramId];

  return (
    <figure className="diagram-figure">
      <div className="diagram-head">
        <span className="diagram-kicker">
          {zh ? '原理图解' : 'Concept Diagram'} · {meta.tag}
        </span>
        <span className="diagram-title">{pick(meta.title)}</span>
      </div>
      <div className="diagram-canvas">
        <SvgRenderer zh={zh} uid={uid} />
      </div>
      {caption && (
        <figcaption className="diagram-caption">
          <RichText text={caption} />
        </figcaption>
      )}
    </figure>
  );
});
