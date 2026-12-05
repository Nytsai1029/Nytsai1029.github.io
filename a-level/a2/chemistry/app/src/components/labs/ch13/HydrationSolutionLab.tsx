import React, { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Beaker, Sliders } from 'lucide-react';
import { useI18n } from '../../../context/I18nContext';
import type { BilingualText } from '../../../types/chemistry';

gsap.registerPlugin(useGSAP);

type LabMode = 'salts' | 'sandbox';
type SaltId =
  | 'NaF'
  | 'NaCl'
  | 'NaBr'
  | 'NaI'
  | 'CaF2'
  | 'MgCl2'
  | 'MgSO4'
  | 'CaSO4'
  | 'SrSO4'
  | 'BaSO4'
  | 'Mg(OH)2'
  | 'Ba(OH)2';

interface SaltSpec {
  id: SaltId;
  group: 'halide' | 'sulfate' | 'hydroxide';
  formula: string;
  gaseousIons: string;
  aqueousIons: string;
  cation: string;
  anion: string;
  zPlus: number;
  zMinus: number;
  nAnion: number;
  rPlusPm: number;
  rMinusPm: number;
  dHlatt: number; // negative, kJ mol-1
  dHhydCat: number; // negative
  dHhydAn: number; // negative (per mol anion)
  solubilityTag: 'high' | 'moderate' | 'low';
  solubilityLabel: BilingualText;
  explanation: BilingualText;
}

const SALTS: Record<SaltId, SaltSpec> = {
  NaF: {
    id: 'NaF',
    group: 'halide',
    formula: 'NaF',
    gaseousIons: 'Na⁺(g) + F⁻(g)',
    aqueousIons: 'Na⁺(aq) + F⁻(aq)',
    cation: 'Na⁺',
    anion: 'F⁻',
    zPlus: 1,
    zMinus: 1,
    nAnion: 1,
    rPlusPm: 102,
    rMinusPm: 133,
    dHlatt: -925,
    dHhydCat: -418,
    dHhydAn: -506,
    solubilityTag: 'moderate',
    solubilityLabel: { zh: '微溶（小 F⁻ 极强水合与强晶格）', en: 'Moderately soluble (compact F⁻)' },
    explanation: {
      zh: '最小卤离子 F⁻ (133 pm) 电荷密度最高，ΔH⊖hyd(F⁻) = −506 kJ mol⁻¹ 在卤离子中最放热；但高晶格能 (−925) 与总水合焓 (−924) 几乎抵消，ΔH⊖sol = +1 kJ mol⁻¹。',
      en: 'Smallest halide F⁻ (133 pm) has the highest charge density and most exothermic ΔH⊖hyd (−506 kJ mol⁻¹); its strong lattice (−925) nearly balances ΣΔH⊖hyd (−924), giving ΔH⊖sol = +1 kJ mol⁻¹.',
    },
  },
  NaCl: {
    id: 'NaCl',
    group: 'halide',
    formula: 'NaCl',
    gaseousIons: 'Na⁺(g) + Cl⁻(g)',
    aqueousIons: 'Na⁺(aq) + Cl⁻(aq)',
    cation: 'Na⁺',
    anion: 'Cl⁻',
    zPlus: 1,
    zMinus: 1,
    nAnion: 1,
    rPlusPm: 102,
    rMinusPm: 181,
    dHlatt: -786,
    dHhydCat: -418,
    dHhydAn: -364,
    solubilityTag: 'high',
    solubilityLabel: { zh: '易溶（微吸热，熵增驱动）', en: 'Soluble (slightly endo, entropy-driven)' },
    explanation: {
      zh: '−ΔH⊖latt (+786) 与 ΣΔH⊖hyd (−782) 几乎抵消，ΔH⊖sol = +4 kJ mol⁻¹ 极小，溶解时离子自由度剧增（ΔS > 0）使其极易溶于水。',
      en: '−ΔH⊖latt (+786) and ΣΔH⊖hyd (−782) nearly cancel (ΔH⊖sol = +4 kJ mol⁻¹); favourable ΔS > 0 readily drives dissolution.',
    },
  },
  NaBr: {
    id: 'NaBr',
    group: 'halide',
    formula: 'NaBr',
    gaseousIons: 'Na⁺(g) + Br⁻(g)',
    aqueousIons: 'Na⁺(aq) + Br⁻(aq)',
    cation: 'Na⁺',
    anion: 'Br⁻',
    zPlus: 1,
    zMinus: 1,
    nAnion: 1,
    rPlusPm: 102,
    rMinusPm: 196,
    dHlatt: -753,
    dHhydCat: -418,
    dHhydAn: -336,
    solubilityTag: 'high',
    solubilityLabel: { zh: '易溶（Br⁻ 水合焓弱于 Cl⁻）', en: 'Soluble (ΔHhyd(Br⁻) less exo than Cl⁻)' },
    explanation: {
      zh: 'Br⁻ (196 pm) 比同电荷的 Cl⁻ 更大，电荷密度下降使 ΔH⊖hyd(Br⁻) 减弱至 −336 kJ mol⁻¹，同时晶格能降至 −753，ΣΔH⊖hyd (−754) 略胜出，ΔH⊖sol = −1 kJ mol⁻¹。',
      en: 'Larger Br⁻ (196 pm, same charge) lowers charge density so ΔH⊖hyd weakens to −336 kJ mol⁻¹ while lattice energy drops to −753, giving ΔH⊖sol = −1 kJ mol⁻¹.',
    },
  },
  NaI: {
    id: 'NaI',
    group: 'halide',
    formula: 'NaI',
    gaseousIons: 'Na⁺(g) + I⁻(g)',
    aqueousIons: 'Na⁺(aq) + I⁻(aq)',
    cation: 'Na⁺',
    anion: 'I⁻',
    zPlus: 1,
    zMinus: 1,
    nAnion: 1,
    rPlusPm: 102,
    rMinusPm: 220,
    dHlatt: -705,
    dHhydCat: -418,
    dHhydAn: -295,
    solubilityTag: 'high',
    solubilityLabel: { zh: '易溶（大 I⁻ 水合焓最弱）', en: 'Soluble (largest halide I⁻, weakest ΔHhyd)' },
    explanation: {
      zh: '沿 F⁻ → Cl⁻ → Br⁻ → I⁻ 离子半径递增（133 → 220 pm），与水分子离子–偶极吸引渐弱，ΔH⊖hyd 由 −506 降至 −295 kJ mol⁻¹，而晶格能降至 −705 使 ΔH⊖sol = −8 kJ mol⁻¹（放热易溶）。',
      en: 'Down F⁻ → Cl⁻ → Br⁻ → I⁻ (133 → 220 pm), weaker ion–dipole attractions make ΔH⊖hyd fall from −506 to −295 kJ mol⁻¹, while lattice energy drops to −705 giving exothermic ΔH⊖sol = −8 kJ mol⁻¹.',
    },
  },
  CaF2: {
    id: 'CaF2',
    group: 'halide',
    formula: 'CaF₂',
    gaseousIons: 'Ca²⁺(g) + 2F⁻(g)',
    aqueousIons: 'Ca²⁺(aq) + 2F⁻(aq)',
    cation: 'Ca²⁺',
    anion: 'F⁻',
    zPlus: 2,
    zMinus: 1,
    nAnion: 2,
    rPlusPm: 100,
    rMinusPm: 133,
    dHlatt: -2675,
    dHhydCat: -1650,
    dHhydAn: -506,
    solubilityTag: 'low',
    solubilityLabel: { zh: '难溶（强晶格占优）', en: 'Sparingly soluble (lattice wins)' },
    explanation: {
      zh: '小半径 F⁻（−506 kJ mol⁻¹）与 Ca²⁺（−1650 kJ mol⁻¹）构筑出极强晶格（−2675 kJ mol⁻¹），总水合焓（−2662）不足以完全补偿，ΔH⊖sol = +13 kJ mol⁻¹，萤石难溶于水（与典例 13.2B 溶解焓一致）。',
      en: 'Compact F⁻ (−506 kJ mol⁻¹) and Ca²⁺ (−1650 kJ mol⁻¹) build an intense lattice (−2675 kJ mol⁻¹) that exceeds ΣΔH⊖hyd (−2662), leaving ΔH⊖sol = +13 kJ mol⁻¹ (sparingly soluble; matches Worked Example 13.2B).',
    },
  },
  MgCl2: {
    id: 'MgCl2',
    group: 'halide',
    formula: 'MgCl₂',
    gaseousIons: 'Mg²⁺(g) + 2Cl⁻(g)',
    aqueousIons: 'Mg²⁺(aq) + 2Cl⁻(aq)',
    cation: 'Mg²⁺',
    anion: 'Cl⁻',
    zPlus: 2,
    zMinus: 1,
    nAnion: 2,
    rPlusPm: 72,
    rMinusPm: 181,
    dHlatt: -2493,
    dHhydCat: -1920,
    dHhydAn: -364,
    solubilityTag: 'high',
    solubilityLabel: { zh: '极易溶（强烈放热）', en: 'Very soluble (strongly exothermic)' },
    explanation: {
      zh: '高电荷密度 Mg²⁺ 释放巨额水合焓（−1920），叠加 2×(−364) 达 −2648 kJ mol⁻¹，远超晶格拆散能耗 +2493，ΔH⊖sol = −155 kJ mol⁻¹（与 2024 O/N Q2 数据一致）。',
      en: 'High charge-density Mg²⁺ yields ΣΔH⊖hyd = −2648 kJ mol⁻¹, far exceeding +2493 to break the lattice (ΔH⊖sol = −155 kJ mol⁻¹; matches 9701/42/O/N/24 Q2).',
    },
  },
  MgSO4: {
    id: 'MgSO4',
    group: 'sulfate',
    formula: 'MgSO₄',
    gaseousIons: 'Mg²⁺(g) + SO₄²⁻(g)',
    aqueousIons: 'Mg²⁺(aq) + SO₄²⁻(aq)',
    cation: 'Mg²⁺',
    anion: 'SO₄²⁻',
    zPlus: 2,
    zMinus: 2,
    nAnion: 1,
    rPlusPm: 72,
    rMinusPm: 242,
    dHlatt: -2864,
    dHhydCat: -1920,
    dHhydAn: -1035,
    solubilityTag: 'high',
    solubilityLabel: { zh: '易溶（第 2 族硫酸盐最易溶）', en: 'Soluble (most soluble Group 2 sulfate)' },
    explanation: {
      zh: 'Mg²⁺ 半径极小（72 pm），水合焓 −1920 极其放热，使 ΣΔH⊖hyd (−2955) 胜过晶格拆散能耗 (+2864)，ΔH⊖sol = −91 kJ mol⁻¹。',
      en: 'Compact Mg²⁺ (72 pm) has a huge ΔH⊖hyd (−1920), making ΣΔH⊖hyd (−2955) outweigh lattice energy (+2864): ΔH⊖sol = −91 kJ mol⁻¹.',
    },
  },
  CaSO4: {
    id: 'CaSO4',
    group: 'sulfate',
    formula: 'CaSO₄',
    gaseousIons: 'Ca²⁺(g) + SO₄²⁻(g)',
    aqueousIons: 'Ca²⁺(aq) + SO₄²⁻(aq)',
    cation: 'Ca²⁺',
    anion: 'SO₄²⁻',
    zPlus: 2,
    zMinus: 2,
    nAnion: 1,
    rPlusPm: 100,
    rMinusPm: 242,
    dHlatt: -2667,
    dHhydCat: -1650,
    dHhydAn: -1035,
    solubilityTag: 'moderate',
    solubilityLabel: { zh: '微溶（水合焓下降更快）', en: 'Sparingly soluble (ΔHhyd drops faster)' },
    explanation: {
      zh: '相比 MgSO₄：|ΔH⊖hyd| 骤降 270 kJ mol⁻¹，而因 SO₄²⁻ 体积庞大，|ΔH⊖latt| 仅降 197 kJ mol⁻¹；ΔH⊖sol 恶化至 −18 kJ mol⁻¹，溶解度显著下降。',
      en: 'Relative to MgSO₄, |ΔH⊖hyd| drops by 270 kJ mol⁻¹ whereas |ΔH⊖latt| drops only 197 kJ mol⁻¹ due to large SO₄²⁻ — ΔH⊖sol shifts sharply less exothermic (−18).',
    },
  },
  SrSO4: {
    id: 'SrSO4',
    group: 'sulfate',
    formula: 'SrSO₄',
    gaseousIons: 'Sr²⁺(g) + SO₄²⁻(g)',
    aqueousIons: 'Sr²⁺(aq) + SO₄²⁻(aq)',
    cation: 'Sr²⁺',
    anion: 'SO₄²⁻',
    zPlus: 2,
    zMinus: 2,
    nAnion: 1,
    rPlusPm: 118,
    rMinusPm: 242,
    dHlatt: -2514,
    dHhydCat: -1480,
    dHhydAn: -1035,
    solubilityTag: 'low',
    solubilityLabel: { zh: '极难溶', en: 'Very low solubility' },
    explanation: {
      zh: 'Sr²⁺ 半径继续增大（118 pm），水合焓持续大幅减弱，ΔH⊖sol 逼近 0（−1 kJ mol⁻¹），加之 +2/−2 水合熵减，SrSO₄ 极难溶于水。',
      en: 'Larger Sr²⁺ (118 pm) weakens ΔH⊖hyd further faster than ΔH⊖latt, pushing ΔH⊖sol to −1 kJ mol⁻¹ and very low solubility.',
    },
  },
  BaSO4: {
    id: 'BaSO4',
    group: 'sulfate',
    formula: 'BaSO₄',
    gaseousIons: 'Ba²⁺(g) + SO₄²⁻(g)',
    aqueousIons: 'Ba²⁺(aq) + SO₄²⁻(aq)',
    cation: 'Ba²⁺',
    anion: 'SO₄²⁻',
    zPlus: 2,
    zMinus: 2,
    nAnion: 1,
    rPlusPm: 135,
    rMinusPm: 242,
    dHlatt: -2421,
    dHhydCat: -1360,
    dHhydAn: -1035,
    solubilityTag: 'low',
    solubilityLabel: { zh: '几乎不溶（吸热 +26）', en: 'Insoluble (endothermic +26)' },
    explanation: {
      zh: '从 MgSO₄ → BaSO₄：|ΣΔH⊖hyd| 累计下降 560，而 |ΔH⊖latt| 仅下降 443（ΔH⊖hyd 占主导），ΔH⊖sol 转为明显吸热 +26 kJ mol⁻¹，成为典型白色难溶沉淀。',
      en: 'From MgSO₄ to BaSO₄, |ΣΔH⊖hyd| drops 560 while |ΔH⊖latt| drops only 443 (ΔH⊖hyd dominates), turning ΔH⊖sol endothermic (+26 kJ mol⁻¹) — insoluble.',
    },
  },
  'Mg(OH)2': {
    id: 'Mg(OH)2',
    group: 'hydroxide',
    formula: 'Mg(OH)₂',
    gaseousIons: 'Mg²⁺(g) + 2OH⁻(g)',
    aqueousIons: 'Mg²⁺(aq) + 2OH⁻(aq)',
    cation: 'Mg²⁺',
    anion: 'OH⁻',
    zPlus: 2,
    zMinus: 1,
    nAnion: 2,
    rPlusPm: 72,
    rMinusPm: 137,
    dHlatt: -2961,
    dHhydCat: -1920,
    dHhydAn: -519,
    solubilityTag: 'low',
    solubilityLabel: { zh: '难溶（第 2 族氢氧化物起点）', en: 'Sparingly soluble (small OH⁻ tight lattice)' },
    explanation: {
      zh: 'OH⁻ 半径小（137 pm）且 Mg²⁺ 极小，两者形成极高晶格能（−2961 kJ mol⁻¹），略高于总水合焓（−2958），ΔH⊖sol = +3 kJ mol⁻¹，难溶。',
      en: 'Both Mg²⁺ and OH⁻ are small, creating a very exothermic lattice (−2961) that slightly exceeds ΣΔH⊖hyd (−2958), giving ΔH⊖sol = +3 kJ mol⁻¹.',
    },
  },
  'Ba(OH)2': {
    id: 'Ba(OH)2',
    group: 'hydroxide',
    formula: 'Ba(OH)₂',
    gaseousIons: 'Ba²⁺(g) + 2OH⁻(g)',
    aqueousIons: 'Ba²⁺(aq) + 2OH⁻(aq)',
    cation: 'Ba²⁺',
    anion: 'OH⁻',
    zPlus: 2,
    zMinus: 1,
    nAnion: 2,
    rPlusPm: 135,
    rMinusPm: 137,
    dHlatt: -2346,
    dHhydCat: -1360,
    dHhydAn: -519,
    solubilityTag: 'high',
    solubilityLabel: { zh: '易溶（晶格能骤降占主导）', en: 'Soluble (lattice drop dominates)' },
    explanation: {
      zh: '从 Mg(OH)₂ → Ba(OH)₂：因 OH⁻ 较小，|ΔH⊖latt| 暴跌 615 kJ mol⁻¹，超过 |ΣΔH⊖hyd| 的 560 kJ mol⁻¹ 降幅（晶格能占主导），ΔH⊖sol 变为显著放热 −52 kJ mol⁻¹！',
      en: 'From Mg(OH)₂ to Ba(OH)₂, small OH⁻ makes |ΔH⊖latt| plunge by 615 vs only 560 for |ΣΔH⊖hyd| (lattice dominates), shifting ΔH⊖sol to −52 kJ mol⁻¹!',
    },
  },
};

const SALT_GROUPS: { key: 'halide' | 'sulfate' | 'hydroxide'; label: BilingualText; ids: SaltId[] }[] = [
  { key: 'halide', label: { zh: '卤化物 (F⁻ → I⁻)', en: 'Halides (F⁻ → I⁻)' }, ids: ['NaF', 'NaCl', 'NaBr', 'NaI', 'CaF2', 'MgCl2'] },
  { key: 'sulfate', label: { zh: '第 2 族硫酸盐 (↓)', en: 'Group 2 Sulfates (↓)' }, ids: ['MgSO4', 'CaSO4', 'SrSO4', 'BaSO4'] },
  { key: 'hydroxide', label: { zh: '第 2 族氢氧化物 (↑)', en: 'Group 2 Hydroxides (↑)' }, ids: ['Mg(OH)2', 'Ba(OH)2'] },
];

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

/** Kapustinskii + Born qualitative scaling model for Mode B sandbox */
function modelEnthalpies(zPlus: number, rPlus: number, zMinus: number, rMinus: number) {
  const g = gcd(zPlus, zMinus);
  const nCat = zMinus / g;
  const nAn = zPlus / g;
  const nu = nCat + nAn;
  const latticeMag = (106000 * nu * zPlus * zMinus) / (rPlus + rMinus);
  const hydCatMag = (nCat * 108000 * zPlus * zPlus) / (rPlus + 115);
  const hydAnMag = (nAn * 52000 * zMinus * zMinus) / (rMinus + 12);
  const hydMag = hydCatMag + hydAnMag;
  const dHsol = latticeMag - hydMag;
  return { nCat, nAn, latticeMag, hydCatMag, hydAnMag, hydMag, dHsol };
}

export const HydrationSolutionLab: React.FC = () => {
  const { lang, pick } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<LabMode>('salts');
  const [saltId, setSaltId] = useState<SaltId>('MgSO4');

  // Mode B sandbox state
  const [zPlus, setZPlus] = useState<number>(2);
  const [rPlus, setRPlus] = useState<number>(95);
  const [zMinus, setZMinus] = useState<number>(2);
  const [rMinus, setRMinus] = useState<number>(242);

  const salt = SALTS[saltId];
  const sumHyd = salt.dHhydCat + salt.nAnion * salt.dHhydAn;
  const dHsol = -salt.dHlatt + sumHyd;
  const chargeDensityCat = (salt.zPlus / (salt.rPlusPm / 100)).toFixed(2);
  const chargeDensityAn = (salt.zMinus / (salt.rMinusPm / 100)).toFixed(2);

  // Subtle GSAP transition on salt or mode change
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const bars = containerRef.current?.querySelectorAll('[data-anim-bar]');
        if (bars && bars.length > 0) {
          gsap.fromTo(bars, { scaleX: 0.72, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.36, ease: 'power2.out', stagger: 0.05 });
        }
        const cycle = containerRef.current?.querySelector('[data-cycle-dynamic]');
        if (cycle) {
          gsap.fromTo(cycle, { opacity: 0.55, y: 5 }, { opacity: 1, y: 0, duration: 0.34, ease: 'power2.out' });
        }
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('[data-anim-bar], [data-cycle-dynamic]', { opacity: 1, y: 0, scaleX: 1 });
      });
      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [saltId, mode] }
  );

  // Mode A triangle geometry: aqueous level sits below solid if exothermic, above solid if endothermic
  const solidY = 236;
  const clampedShift = Math.max(-52, Math.min(52, dHsol * 0.42));
  const aqY = solidY - clampedShift; // dHsol < 0 -> aqY > solidY (lower enthalpy); dHsol > 0 -> aqY < solidY (higher enthalpy)

  const solColor =
    dHsol <= -10
      ? 'var(--accent-ok)'
      : dHsol <= 8
        ? 'var(--accent-warn)'
        : 'var(--accent)';

  const maxBar = Math.max(Math.abs(salt.dHlatt), Math.abs(sumHyd), 1000);

  // Mode B curves across rPlus = 55..170 pm
  const sandboxData = useMemo(() => {
    const cur = modelEnthalpies(zPlus, rPlus, zMinus, rMinus);
    const step = 2;
    const prev = modelEnthalpies(zPlus, rPlus - step, zMinus, rMinus);
    const next = modelEnthalpies(zPlus, rPlus + step, zMinus, rMinus);
    const dLattDr = (next.latticeMag - prev.latticeMag) / (2 * step); // negative
    const dHydDr = (next.hydMag - prev.hydMag) / (2 * step); // negative
    const latticeDominates = Math.abs(dLattDr) > Math.abs(dHydDr);

    const pts: { r: number; latt: number; hyd: number }[] = [];
    for (let r = 55; r <= 170; r += 5) {
      const m = modelEnthalpies(zPlus, r, zMinus, rMinus);
      pts.push({ r, latt: m.latticeMag, hyd: m.hydMag });
    }
    const maxVal = Math.max(...pts.map((p) => Math.max(p.latt, p.hyd))) * 1.08;
    const minVal = Math.min(...pts.map((p) => Math.min(p.latt, p.hyd))) * 0.88;
    return { cur, dLattDr, dHydDr, latticeDominates, pts, maxVal, minVal };
  }, [zPlus, rPlus, zMinus, rMinus]);

  // SVG mapping helpers for Mode B
  const plotL = 62;
  const plotR = 576;
  const plotT = 34;
  const plotB = 274;
  const xForR = (r: number) => plotL + ((r - 55) / (170 - 55)) * (plotR - plotL);
  const yForE = (val: number) =>
    plotB - ((val - sandboxData.minVal) / Math.max(1, sandboxData.maxVal - sandboxData.minVal)) * (plotB - plotT);

  const lattPath = sandboxData.pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xForR(p.r).toFixed(1)} ${yForE(p.latt).toFixed(1)}`)
    .join(' ');
  const hydPath = sandboxData.pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xForR(p.r).toFixed(1)} ${yForE(p.hyd).toFixed(1)}`)
    .join(' ');

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Dual-mode switcher */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <div className="lab-preset-row" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'salts'}
            className={`lab-pill${mode === 'salts' ? ' is-active' : ''}`}
            onClick={() => setMode('salts')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Beaker size={13} />
            <span>{lang === 'zh' ? '模式 A · 真实离子盐循环' : 'Mode A · Real Salts Explorer'}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'sandbox'}
            className={`lab-pill${mode === 'sandbox' ? ' is-active' : ''}`}
            onClick={() => setMode('sandbox')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Sliders size={13} />
            <span>{lang === 'zh' ? '模式 B · 电荷与半径沙盒' : 'Mode B · Charge & Radius Sandbox'}</span>
          </button>
        </div>

        <span className="mono" style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
          ΔH⊖sol = −ΔH⊖latt + ΣΔH⊖hyd
        </span>
      </div>

      {mode === 'salts' ? (
        <>
          {/* Grouped real salt buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            {SALT_GROUPS.map((grp) => (
              <div key={grp.key} style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <span className="lab-readout-label" style={{ marginRight: 2 }}>
                  {pick(grp.label)}:
                </span>
                {grp.ids.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={`lab-pill${saltId === id ? ' is-active' : ''}`}
                    onClick={() => setSaltId(id)}
                  >
                    {SALTS[id].formula}
                  </button>
                ))}
              </div>
            ))}
          </div>

          <div className="lab-split">
            {/* Live Triangle Energy Cycle SVG */}
            <div className="lab-stage" style={{ padding: 14 }}>
              <svg
                viewBox="0 0 600 340"
                role="img"
                aria-label={lang === 'zh' ? `${salt.formula} 晶格能与水合溶解循环图` : `${salt.formula} hydration and solution enthalpy cycle`}
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                <defs>
                  <marker id="hs-endo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                  <marker id="hs-hyd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-energetics-cool)" />
                  </marker>
                  <marker id="hs-sol-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-ok)" />
                  </marker>
                  <marker id="hs-sol-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-warn)" />
                  </marker>
                </defs>

                {/* Faint horizontal reference lines */}
                <line x1={34} y1={52} x2={566} y2={52} stroke="var(--rule)" strokeDasharray="3 4" />
                <line x1={34} y1={solidY} x2={566} y2={solidY} stroke="var(--rule)" strokeDasharray="3 4" />

                <g data-cycle-dynamic="">
                  {/* Layer 1: Enthalpy transition arrows & side labels */}
                  {/* Left arrow UP: -ΔHlatt (breaking lattice) */}
                  <line
                    x1={142}
                    y1={solidY - 24}
                    x2={236}
                    y2={68}
                    stroke="var(--accent)"
                    strokeWidth={2.2}
                    markerEnd="url(#hs-endo)"
                  />
                  <text x={175} y={128} textAnchor="end" fontSize={11.5} fontWeight={700} fontFamily="var(--font-mono)" fill="var(--accent)">
                    −ΔH⊖latt
                  </text>
                  <text x={175} y={144} textAnchor="end" fontSize={12} fontWeight={700} fontFamily="var(--font-mono)" fill="var(--accent)">
                    +{-salt.dHlatt} kJ mol⁻¹
                  </text>
                  <text x={175} y={159} textAnchor="end" fontSize={10} fill="var(--ink-muted)">
                    {lang === 'zh' ? '拆散晶格（吸热 ↑）' : 'Break lattice (endo ↑)'}
                  </text>

                  {/* Right arrow DOWN: ΣΔHhyd (hydrating ions) */}
                  <line
                    x1={364}
                    y1={68}
                    x2={456}
                    y2={aqY - 26}
                    stroke="var(--accent-energetics-cool)"
                    strokeWidth={2.2}
                    markerEnd="url(#hs-hyd)"
                  />
                  <text x={428} y={122} textAnchor="start" fontSize={11.5} fontWeight={700} fontFamily="var(--font-mono)" fill="var(--accent-energetics-cool)">
                    ΣΔH⊖hyd
                  </text>
                  <text x={428} y={138} textAnchor="start" fontSize={12} fontWeight={700} fontFamily="var(--font-mono)" fill="var(--accent-energetics-cool)">
                    {sumHyd} kJ mol⁻¹
                  </text>
                  <text x={428} y={154} textAnchor="start" fontSize={9.8} fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
                    ({salt.dHhydCat} + {salt.nAnion > 1 ? `${salt.nAnion}×` : ''}({salt.dHhydAn}))
                  </text>

                  {/* Bottom net arrow: Solid -> Aqueous (ΔHsol) */}
                  <line
                    x1={216}
                    y1={solidY}
                    x2={362}
                    y2={aqY}
                    stroke={solColor}
                    strokeWidth={2.4}
                    markerEnd={
                      dHsol <= -10
                        ? 'url(#hs-sol-ok)'
                        : dHsol <= 8
                          ? 'url(#hs-sol-warn)'
                          : 'url(#hs-endo)'
                    }
                  />

                  {/* Layer 2: Opaque Energy-State Vertex Cards */}
                  {/* Top vertex: Gaseous ions */}
                  <rect
                    x={185}
                    y={24}
                    width={230}
                    height={40}
                    rx={9}
                    fill="var(--bg-solid)"
                    stroke="var(--rule-strong)"
                    strokeWidth={1.4}
                  />
                  <text x={300} y={40} textAnchor="middle" fontSize={10} fontFamily="var(--font-mono)" fill="var(--ink-muted)">
                    {lang === 'zh' ? '气态离子态 · GASEOUS IONS' : 'GASEOUS IONS'}
                  </text>
                  <text x={300} y={56} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="var(--ink)">
                    {salt.gaseousIons}
                  </text>

                  {/* Bottom-left vertex: Ionic solid */}
                  <rect
                    x={36}
                    y={solidY - 22}
                    width={176}
                    height={44}
                    rx={9}
                    fill="var(--bg-solid)"
                    stroke="var(--rule-strong)"
                    strokeWidth={1.4}
                  />
                  <text x={124} y={solidY - 6} textAnchor="middle" fontSize={10} fontFamily="var(--font-mono)" fill="var(--ink-muted)">
                    {lang === 'zh' ? '离子晶体 · SOLID' : 'IONIC SOLID'}
                  </text>
                  <text x={124} y={solidY + 11} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="var(--ink)">
                    {salt.formula}(s) + aq
                  </text>

                  {/* Right vertex: Aqueous ions (height shifts with ΔHsol!) */}
                  <rect
                    x={368}
                    y={aqY - 22}
                    width={200}
                    height={44}
                    rx={9}
                    fill="var(--bg-solid)"
                    stroke={solColor}
                    strokeWidth={1.7}
                  />
                  <text x={468} y={aqY - 6} textAnchor="middle" fontSize={10} fontFamily="var(--font-mono)" fill={solColor}>
                    {lang === 'zh' ? '无限稀释水溶液 · AQUEOUS' : 'AQUEOUS SOLUTION'}
                  </text>
                  <text x={468} y={aqY + 11} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--ink)">
                    {salt.aqueousIons}
                  </text>

                  {/* Layer 3 (Topmost): Opaque ΔHsol Readout Badge */}
                  <rect
                    x={240}
                    y={(solidY + aqY) / 2 + 12}
                    width={114}
                    height={36}
                    rx={8}
                    fill="var(--bg-solid)"
                    stroke={solColor}
                    strokeWidth={1.3}
                  />
                  <text
                    x={297}
                    y={(solidY + aqY) / 2 + 27}
                    textAnchor="middle"
                    fontSize={10.5}
                    fontWeight={700}
                    fontFamily="var(--font-mono)"
                    fill={solColor}
                  >
                    ΔH⊖sol
                  </text>
                  <text
                    x={297}
                    y={(solidY + aqY) / 2 + 42}
                    textAnchor="middle"
                    fontSize={12}
                    fontWeight={700}
                    fontFamily="var(--font-mono)"
                    fill={solColor}
                  >
                    {dHsol > 0 ? `+${dHsol}` : dHsol} kJ mol⁻¹
                  </text>
                </g>
              </svg>
            </div>

            {/* Right Panel: Readouts, Balance Bars, Charge Density & Verdict */}
            <div className="lab-controls">
              {/* Verdict badge */}
              <div
                className="lab-control-group"
                style={{
                  borderColor:
                    salt.solubilityTag === 'high'
                      ? 'var(--accent-ok)'
                      : salt.solubilityTag === 'moderate'
                        ? 'var(--accent-warn)'
                        : 'var(--accent)',
                  background:
                    salt.solubilityTag === 'high'
                      ? 'var(--accent-ok-soft)'
                      : salt.solubilityTag === 'moderate'
                        ? 'var(--accent-warn-soft)'
                        : 'var(--accent-soft)',
                }}
              >
                <div className="lab-control-row">
                  <span className="lab-readout-label" style={{ color: 'var(--ink)' }}>
                    {lang === 'zh' ? '溶解度判定' : 'Solubility Verdict'}
                  </span>
                  <span className="mono" style={{ fontWeight: 700, fontSize: 13, color: solColor }}>
                    ΔH⊖sol = {dHsol > 0 ? `+${dHsol}` : dHsol} kJ mol⁻¹
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--ink)' }}>
                  {salt.formula} — {pick(salt.solubilityLabel)}
                </div>
                <div style={{ fontSize: 12.6, lineHeight: 1.55, color: 'var(--ink-secondary)' }}>
                  {pick(salt.explanation)}
                </div>
              </div>

              {/* Magnitude balance bars */}
              <div className="lab-control-group">
                <span className="lab-readout-label">
                  {lang === 'zh' ? '能量抗衡对比（绝对值）' : 'Energetic Balance (Magnitudes)'}
                </span>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div>
                    <div className="lab-control-row" style={{ fontSize: 12 }}>
                      <span>|−ΔH⊖latt| ({lang === 'zh' ? '拆晶格' : 'Lattice break'})</span>
                      <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                        {Math.abs(salt.dHlatt)} kJ mol⁻¹
                      </span>
                    </div>
                    <div style={{ height: 8, background: 'var(--bg-recessed)', borderRadius: 99, overflow: 'hidden', marginTop: 3 }}>
                      <div
                        data-anim-bar=""
                        style={{
                          width: `${Math.min(100, (Math.abs(salt.dHlatt) / maxBar) * 100)}%`,
                          height: '100%',
                          background: 'var(--accent)',
                          borderRadius: 99,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="lab-control-row" style={{ fontSize: 12 }}>
                      <span>|ΣΔH⊖hyd| ({lang === 'zh' ? '水合放热' : 'Hydration'})</span>
                      <span className="mono" style={{ color: 'var(--accent-energetics-cool)', fontWeight: 700 }}>
                        {Math.abs(sumHyd)} kJ mol⁻¹
                      </span>
                    </div>
                    <div style={{ height: 8, background: 'var(--bg-recessed)', borderRadius: 99, overflow: 'hidden', marginTop: 3 }}>
                      <div
                        data-anim-bar=""
                        style={{
                          width: `${Math.min(100, (Math.abs(sumHyd) / maxBar) * 100)}%`,
                          height: '100%',
                          background: 'var(--accent-energetics-cool)',
                          borderRadius: 99,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Ionic radius & charge density bars */}
              <div className="lab-control-group">
                <span className="lab-readout-label">
                  {lang === 'zh' ? '离子半径与电荷密度' : 'Ionic Radius & Charge Density'}
                </span>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div className="lab-readout" style={{ background: 'var(--bg-elevated)' }}>
                    <span className="lab-readout-label">{salt.cation} ({lang === 'zh' ? '阳离子' : 'Cation'})</span>
                    <span className="mono" style={{ fontSize: 13.5, fontWeight: 700 }}>
                      r = {salt.rPlusPm} pm
                    </span>
                    <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                      z/r ≈ {chargeDensityCat} ×10⁻² pm⁻¹
                    </span>
                  </div>
                  <div className="lab-readout" style={{ background: 'var(--bg-elevated)' }}>
                    <span className="lab-readout-label">{salt.anion} ({lang === 'zh' ? '阴离子' : 'Anion'})</span>
                    <span className="mono" style={{ fontSize: 13.5, fontWeight: 700 }}>
                      r = {salt.rMinusPm} pm
                    </span>
                    <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                      z/r ≈ {chargeDensityAn} ×10⁻² pm⁻¹
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* ===================== MODE B: INTERACTIVE CHARGE & RADIUS SANDBOX ===================== */
        <div className="lab-split">
          <div className="lab-stage" style={{ padding: 14 }}>
            <svg
              viewBox="0 0 600 320"
              role="img"
              aria-label={lang === 'zh' ? '晶格能与水合焓随阳离子半径变化的定性曲线' : 'Qualitative scaling of lattice energy and hydration enthalpy with cation radius'}
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {/* Grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const y = plotB - frac * (plotB - plotT);
                const val = Math.round(sandboxData.minVal + frac * (sandboxData.maxVal - sandboxData.minVal));
                return (
                  <g key={frac}>
                    <line x1={plotL} y1={y} x2={plotR} y2={y} stroke="var(--rule)" strokeDasharray="3 4" />
                    <text x={plotL - 8} y={y + 4} textAnchor="end" fontSize={10} fontFamily="var(--font-mono)" fill="var(--ink-muted)">
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Axes */}
              <line x1={plotL} y1={plotT - 6} x2={plotL} y2={plotB} stroke="var(--ink-secondary)" strokeWidth={1.3} />
              <line x1={plotL} y1={plotB} x2={plotR} y2={plotB} stroke="var(--ink-secondary)" strokeWidth={1.3} />

              {/* X ticks */}
              {[60, 80, 100, 120, 140, 160].map((r) => (
                <g key={r}>
                  <line x1={xForR(r)} y1={plotB} x2={xForR(r)} y2={plotB + 5} stroke="var(--ink-secondary)" />
                  <text x={xForR(r)} y={plotB + 18} textAnchor="middle" fontSize={10.5} fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
                    {r}
                  </text>
                </g>
              ))}
              <text x={(plotL + plotR) / 2} y={310} textAnchor="middle" fontSize={11} fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
                {lang === 'zh' ? '阳离子半径 r₊ / pm（沿族向下增大 →）' : 'Cation ionic radius r₊ / pm (increases down group →)'}
              </text>
              <text
                x={16}
                y={(plotT + plotB) / 2}
                textAnchor="middle"
                fontSize={10.5}
                fontFamily="var(--font-mono)"
                fill="var(--ink-secondary)"
                transform={`rotate(-90 16 ${(plotT + plotB) / 2})`}
              >
                |ΔH⊖| / kJ mol⁻¹
              </text>

              {/* Curves */}
              <path d={lattPath} fill="none" stroke="var(--accent)" strokeWidth={2.4} />
              <path d={hydPath} fill="none" stroke="var(--accent-energetics-cool)" strokeWidth={2.4} />

              {/* Vertical cursor at current rPlus */}
              <line
                x1={xForR(rPlus)}
                y1={plotT}
                x2={xForR(rPlus)}
                y2={plotB}
                stroke="var(--ink-muted)"
                strokeWidth={1.2}
                strokeDasharray="4 3"
              />
              <circle cx={xForR(rPlus)} cy={yForE(sandboxData.cur.latticeMag)} r={5.5} fill="var(--accent)" stroke="var(--bg-solid)" strokeWidth={1.8} />
              <circle cx={xForR(rPlus)} cy={yForE(sandboxData.cur.hydMag)} r={5.5} fill="var(--accent-energetics-cool)" stroke="var(--bg-solid)" strokeWidth={1.8} />

              {/* Opaque Floating Legend Card (Topmost) */}
              <g transform="translate(342, 10)">
                <rect x={-10} y={-4} width={232} height={42} rx={9} fill="var(--bg-solid)" stroke="var(--rule)" strokeWidth={1} />
                <line x1={0} y1={9} x2={18} y2={9} stroke="var(--accent)" strokeWidth={2.5} />
                <text x={24} y={13} fontSize={10.8} fill="var(--ink)">
                  |ΔH⊖latt| ∝ q₊q₋/(r₊+r₋)
                </text>
                <line x1={0} y1={26} x2={18} y2={26} stroke="var(--accent-energetics-cool)" strokeWidth={2.5} />
                <text x={24} y={30} fontSize={10.8} fill="var(--ink)">
                  |ΣΔH⊖hyd| ∝ Σ q²/r
                </text>
              </g>
            </svg>
          </div>

          <div className="lab-controls">
            {/* Quick anion comparison buttons */}
            <div className="lab-control-group">
              <span className="lab-readout-label">
                {lang === 'zh' ? '一键模拟第 2 族阴离子场景' : 'Quick Group 2 Anion Scenarios'}
              </span>
              <div className="lab-preset-row">
                <button
                  type="button"
                  className={`lab-pill${zPlus === 2 && zMinus === 2 && rMinus >= 230 ? ' is-active' : ''}`}
                  onClick={() => {
                    setZPlus(2);
                    setZMinus(2);
                    setRMinus(242);
                  }}
                >
                  {lang === 'zh' ? '大阴离子 SO₄²⁻ (242 pm)' : 'Large Anion SO₄²⁻ (242 pm)'}
                </button>
                <button
                  type="button"
                  className={`lab-pill${zPlus === 2 && zMinus === 1 && rMinus <= 145 ? ' is-active' : ''}`}
                  onClick={() => {
                    setZPlus(2);
                    setZMinus(1);
                    setRMinus(137);
                  }}
                >
                  {lang === 'zh' ? '小阴离子 OH⁻ (137 pm)' : 'Small Anion OH⁻ (137 pm)'}
                </button>
              </div>
            </div>

            {/* Sliders */}
            <div className="lab-control-group">
              <div className="lab-control-row">
                <span className="lab-control-label">{lang === 'zh' ? '阳离子电荷 z₊' : 'Cation charge z₊'}</span>
                <div className="lab-preset-row">
                  {[1, 2, 3].map((z) => (
                    <button
                      key={z}
                      type="button"
                      className={`lab-pill${zPlus === z ? ' is-active' : ''}`}
                      onClick={() => setZPlus(z)}
                    >
                      +{z}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lab-control-row">
                <span className="lab-control-label">{lang === 'zh' ? '阳离子半径 r₊' : 'Cation radius r₊'}</span>
                <span className="lab-control-val">{rPlus} pm</span>
              </div>
              <input
                type="range"
                className="chem-slider"
                min={55}
                max={170}
                step={1}
                value={rPlus}
                onChange={(e) => setRPlus(Number(e.target.value))}
                aria-label={lang === 'zh' ? '阳离子半径' : 'Cation radius'}
              />

              <div className="lab-control-row" style={{ marginTop: 4 }}>
                <span className="lab-control-label">{lang === 'zh' ? '阴离子电荷 z₋' : 'Anion charge z₋'}</span>
                <div className="lab-preset-row">
                  {[1, 2].map((z) => (
                    <button
                      key={z}
                      type="button"
                      className={`lab-pill${zMinus === z ? ' is-active' : ''}`}
                      onClick={() => setZMinus(z)}
                    >
                      −{z}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lab-control-row">
                <span className="lab-control-label">{lang === 'zh' ? '阴离子半径 r₋' : 'Anion radius r₋'}</span>
                <span className="lab-control-val">{rMinus} pm</span>
              </div>
              <input
                type="range"
                className="chem-slider"
                min={115}
                max={260}
                step={1}
                value={rMinus}
                onChange={(e) => setRMinus(Number(e.target.value))}
                aria-label={lang === 'zh' ? '阴离子半径' : 'Anion radius'}
              />
            </div>

            {/* Slope / dominant-factor diagnostic */}
            <div className="lab-readout-grid">
              <div className="lab-readout">
                <span className="lab-readout-label">|ΔH⊖latt| ({lang === 'zh' ? '模型' : 'Model'})</span>
                <span className="lab-readout-val" style={{ color: 'var(--accent)' }}>
                  {Math.round(sandboxData.cur.latticeMag)}
                </span>
                <span className="mono" style={{ fontSize: 10.5, color: 'var(--ink-muted)' }}>
                  {lang === 'zh' ? '斜率：' : 'slope: '}{sandboxData.dLattDr.toFixed(1)} /pm
                </span>
              </div>
              <div className="lab-readout">
                <span className="lab-readout-label">|ΣΔH⊖hyd| ({lang === 'zh' ? '模型' : 'Model'})</span>
                <span className="lab-readout-val" style={{ color: 'var(--accent-energetics-cool)' }}>
                  {Math.round(sandboxData.cur.hydMag)}
                </span>
                <span className="mono" style={{ fontSize: 10.5, color: 'var(--ink-muted)' }}>
                  {lang === 'zh' ? '斜率：' : 'slope: '}{sandboxData.dHydDr.toFixed(1)} /pm
                </span>
              </div>
            </div>

            <div
              className="lab-control-group"
              style={{
                borderColor: sandboxData.latticeDominates ? 'var(--accent-ok)' : 'var(--accent)',
                background: sandboxData.latticeDominates ? 'var(--accent-ok-soft)' : 'var(--accent-soft)',
                fontSize: 12.6,
                lineHeight: 1.55,
              }}
            >
              <strong style={{ color: 'var(--ink)' }}>
                {sandboxData.latticeDominates
                  ? lang === 'zh'
                    ? '主导项：晶格能变化更陡（类似氢氧化物 → 增大 r₊ 溶解度上升）'
                    : 'Dominant: |ΔH⊖latt| falls steeper (Hydroxide-like → solubility rises down group)'
                  : lang === 'zh'
                    ? '主导项：水合焓变化更陡（类似硫酸盐 → 增大 r₊ 溶解度下降）'
                    : 'Dominant: |ΣΔH⊖hyd| falls steeper (Sulfate-like → solubility drops down group)'}
              </strong>
              <span style={{ color: 'var(--ink-secondary)' }}>
                {lang === 'zh'
                  ? `在 r₊ = ${rPlus} pm 处，每增大 1 pm，|ΔH⊖latt| 变化 ${sandboxData.dLattDr.toFixed(1)} 而 |ΣΔH⊖hyd| 变化 ${sandboxData.dHydDr.toFixed(1)} kJ mol⁻¹。`
                  : `At r₊ = ${rPlus} pm, increasing r₊ by 1 pm changes |ΔH⊖latt| by ${sandboxData.dLattDr.toFixed(1)} vs ${sandboxData.dHydDr.toFixed(1)} kJ mol⁻¹ for |ΣΔH⊖hyd|.`}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
