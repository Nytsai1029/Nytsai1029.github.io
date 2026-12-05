import React, { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { CheckCircle2, Compass, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { useI18n } from '../../../context/I18nContext';
import type { BilingualText } from '../../../types/chemistry';

gsap.registerPlugin(useGSAP);

type NodeId =
  | 'benzene'
  | 'cyclohexane'
  | 'chlorobenzene'
  | 'phenylethanone'
  | 'methylbenzene'
  | 'benzoic-acid'
  | 'benzoyl-chloride'
  | 'amide'
  | 'nitrobenzene'
  | 'phenylamine'
  | 'diazonium'
  | 'phenol'
  | 'azo-dye';

interface SynthNode {
  id: NodeId;
  x: number;
  y: number;
  name: BilingualText;
  formula: string;
  group: 'arene' | 'carbonyl' | 'nitrogen' | 'phenol';
}

interface SynthEdge {
  id: string;
  from: NodeId;
  to: NodeId;
  curve?: number;
  labelOffset?: [number, number];
  reagents: BilingualText;
  conditions: BilingualText;
  reactionType: BilingualText;
  equation: string;
  shortLabel: string;
}

interface ChallengeStep {
  edgeId: string;
  from: NodeId;
  to: NodeId;
  options: {
    id: string;
    label: BilingualText;
  }[];
  correctOptionId: string;
  explanation: BilingualText;
}

interface SynthesisChallenge {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  steps: ChallengeStep[];
}

const NODES: SynthNode[] = [
  { id: 'cyclohexane', x: 86, y: 146, name: { zh: 'Cyclohexane', en: 'Cyclohexane' }, formula: 'C₆H₁₂', group: 'arene' },
  { id: 'chlorobenzene', x: 86, y: 322, name: { zh: 'Chlorobenzene', en: 'Chlorobenzene' }, formula: 'C₆H₅Cl', group: 'arene' },
  { id: 'benzene', x: 252, y: 234, name: { zh: 'Benzene', en: 'Benzene' }, formula: 'C₆H₆', group: 'arene' },
  { id: 'methylbenzene', x: 448, y: 102, name: { zh: 'Methylbenzene', en: 'Methylbenzene' }, formula: 'C₆H₅CH₃', group: 'arene' },
  { id: 'phenylethanone', x: 448, y: 214, name: { zh: 'Phenylethanone', en: 'Phenylethanone' }, formula: 'C₆H₅COCH₃', group: 'carbonyl' },
  { id: 'benzoic-acid', x: 668, y: 102, name: { zh: 'Benzoic Acid', en: 'Benzoic Acid' }, formula: 'C₆H₅COOH', group: 'carbonyl' },
  { id: 'amide', x: 668, y: 226, name: { zh: 'Amide (Benzamide)', en: 'Amide (Benzamide)' }, formula: 'C₆H₅CONH₂', group: 'nitrogen' },
  { id: 'benzoyl-chloride', x: 870, y: 164, name: { zh: 'Benzoyl Chloride', en: 'Benzoyl Chloride' }, formula: 'C₆H₅COCl', group: 'carbonyl' },
  { id: 'nitrobenzene', x: 382, y: 464, name: { zh: 'Nitrobenzene', en: 'Nitrobenzene' }, formula: 'C₆H₅NO₂', group: 'nitrogen' },
  { id: 'phenylamine', x: 612, y: 464, name: { zh: 'Phenylamine', en: 'Phenylamine' }, formula: 'C₆H₅NH₂', group: 'nitrogen' },
  { id: 'diazonium', x: 856, y: 464, name: { zh: 'Diazonium Ion', en: 'Diazonium Ion' }, formula: 'C₆H₅N₂⁺', group: 'nitrogen' },
  { id: 'phenol', x: 612, y: 342, name: { zh: 'Phenol', en: 'Phenol' }, formula: 'C₆H₅OH', group: 'phenol' },
  { id: 'azo-dye', x: 856, y: 342, name: { zh: 'Azo Dye', en: 'Azo Dye' }, formula: 'Ph–N=N–ArOH', group: 'nitrogen' },
];

const EDGES: SynthEdge[] = [
  {
    id: 'b-cyc',
    from: 'benzene',
    to: 'cyclohexane',
    curve: -16,
    labelOffset: [44, -42],
    reagents: { zh: 'H₂(g)，Ni 或 Pt 催化剂', en: 'H₂(g) with Ni or Pt catalyst' },
    conditions: { zh: '高温（~150 °C）、高压', en: 'Heat (~150 °C) and high pressure' },
    reactionType: { zh: '催化加氢 / 加成反应', en: 'Hydrogenation / Addition' },
    equation: 'C₆H₆ + 3H₂ → C₆H₁₂',
    shortLabel: '3H₂ / Ni',
  },
  {
    id: 'b-clb',
    from: 'benzene',
    to: 'chlorobenzene',
    curve: 16,
    labelOffset: [48, 42],
    reagents: { zh: 'Cl₂(g) + 无水 AlCl₃（或 FeCl₃）', en: 'Cl₂(g) + anhydrous AlCl₃ (or FeCl₃)' },
    conditions: { zh: '室温、无水、避光', en: 'Room temperature, anhydrous, dark' },
    reactionType: { zh: '亲电取代 (Electrophilic substitution)', en: 'Electrophilic substitution' },
    equation: 'C₆H₆ + Cl₂ → C₆H₅Cl + HCl',
    shortLabel: 'Cl₂ / AlCl₃',
  },
  {
    id: 'b-ac',
    from: 'benzene',
    to: 'phenylethanone',
    curve: 12,
    labelOffset: [46, 40],
    reagents: { zh: 'CH₃COCl + 无水 AlCl₃', en: 'CH₃COCl + anhydrous AlCl₃' },
    conditions: { zh: '无水条件加热回流', en: 'Heat under reflux (anhydrous)' },
    reactionType: { zh: 'Friedel–Crafts 酰基化 (ES)', en: 'Friedel–Crafts acylation (ES)' },
    equation: 'C₆H₆ + CH₃COCl → C₆H₅COCH₃ + HCl',
    shortLabel: 'CH₃COCl / AlCl₃',
  },
  {
    id: 'b-me',
    from: 'benzene',
    to: 'methylbenzene',
    curve: -20,
    labelOffset: [-28, -22],
    reagents: { zh: 'CH₃Cl + 无水 AlCl₃', en: 'CH₃Cl + anhydrous AlCl₃' },
    conditions: { zh: '无水条件加热回流', en: 'Heat under reflux (anhydrous)' },
    reactionType: { zh: 'Friedel–Crafts 烷基化 (ES)', en: 'Friedel–Crafts alkylation (ES)' },
    equation: 'C₆H₆ + CH₃Cl → C₆H₅CH₃ + HCl',
    shortLabel: 'CH₃Cl / AlCl₃',
  },
  {
    id: 'me-ba',
    from: 'methylbenzene',
    to: 'benzoic-acid',
    curve: 0,
    labelOffset: [0, -42],
    reagents: { zh: '(i) 碱性 KMnO₄(aq)；(ii) 稀酸酸化', en: '(i) alkaline KMnO₄(aq); (ii) dilute acid' },
    conditions: { zh: '加热回流，冷却后加稀 H₂SO₄/HCl', en: 'Heat under reflux, then acidify' },
    reactionType: { zh: '侧链完全氧化 (Oxidation)', en: 'Side-chain oxidation' },
    equation: 'C₆H₅CH₃ + 3[O] → C₆H₅COOH + H₂O',
    shortLabel: 'KMnO₄ / OH⁻ → H⁺',
  },
  {
    id: 'ac-ba',
    from: 'phenylethanone',
    to: 'benzoic-acid',
    curve: 8,
    labelOffset: [6, -6],
    reagents: {
      zh: '(i) I₂ + NaOH(aq)（碘仿反应）；(ii) 稀酸 H⁺ 酸化（注：热碱性 KMnO₄ 亦可经烯醇化断键）',
      en: '(i) I₂ / NaOH(aq) (tri-iodomethane reaction), then (ii) dil. H⁺ (hot KMnO₄ also cleaves methyl ketones via enolisation)',
    },
    conditions: {
      zh: '温热生成淡黄色 CHI₃ 沉淀，再加稀 HCl / H₂SO₄ 酸化得苯甲酸',
      en: 'Warm with alkaline I₂ (yellow CHI₃ ppt), then acidify with dil. H⁺',
    },
    reactionType: {
      zh: '碘仿反应氧化断键 (Tri-iodomethane reaction)',
      en: 'Tri-iodomethane reaction (oxidative cleavage)',
    },
    equation: 'C₆H₅COCH₃ + 3I₂ + 4OH⁻ → C₆H₅COO⁻ + CHI₃↓ + 3I⁻ + 3H₂O  (then H⁺ → C₆H₅COOH)',
    shortLabel: 'I₂ / NaOH → H⁺',
  },
  {
    id: 'ba-bcl',
    from: 'benzoic-acid',
    to: 'benzoyl-chloride',
    curve: -28,
    labelOffset: [22, -24],
    reagents: { zh: 'SOCl₂（或 PCl₅ / PCl₃）', en: 'SOCl₂ (or PCl₅ / PCl₃)' },
    conditions: { zh: 'SOCl₂（室温/微热）、PCl₅（室温）或 PCl₃ + 加热（均需无水条件）', en: 'SOCl₂ (r.t./warm), PCl₅ (r.t.), or PCl₃ + heat (anhydrous)' },
    reactionType: { zh: '酰氯化取代反应', en: 'Chlorination (acyl chloride synthesis)' },
    equation: 'C₆H₅COOH + SOCl₂ → C₆H₅COCl + SO₂ + HCl',
    shortLabel: 'SOCl₂',
  },
  {
    id: 'bcl-ba',
    from: 'benzoyl-chloride',
    to: 'benzoic-acid',
    curve: -24,
    labelOffset: [-16, 18],
    reagents: { zh: 'H₂O(l)', en: 'Cold H₂O(l)' },
    conditions: { zh: '室温剧烈水解', en: 'Room temperature (vigorous)' },
    reactionType: { zh: '亲核加成-消除 (水解)', en: 'Nucleophilic addition–elimination (hydrolysis)' },
    equation: 'C₆H₅COCl + H₂O → C₆H₅COOH + HCl',
    shortLabel: 'H₂O (r.t.)',
  },
  {
    id: 'bcl-am',
    from: 'benzoyl-chloride',
    to: 'amide',
    curve: 24,
    labelOffset: [24, 34],
    reagents: { zh: '浓氨水 conc. NH₃(aq)', en: 'Concentrated NH₃(aq)' },
    conditions: { zh: '室温（过量 NH₃ 生成 NH₄Cl）', en: 'Room temperature (excess NH₃ forms NH₄Cl)' },
    reactionType: { zh: '亲核加成-消除', en: 'Nucleophilic addition–elimination' },
    equation: 'C₆H₅COCl + 2NH₃ → C₆H₅CONH₂ + NH₄Cl',
    shortLabel: 'conc. NH₃',
  },
  {
    id: 'am-ba',
    from: 'amide',
    to: 'benzoic-acid',
    curve: 0,
    labelOffset: [22, 0],
    reagents: { zh: '稀 HCl(aq)（或稀 H₂SO₄）', en: 'Dilute HCl(aq) or H₂SO₄(aq)' },
    conditions: { zh: '加热回流（酸水解生成 NH₄⁺）', en: 'Heat under reflux (acid hydrolysis)' },
    reactionType: { zh: '酰胺酸性水解', en: 'Acid hydrolysis of amide' },
    equation: 'C₆H₅CONH₂ + H₂O + H⁺ → C₆H₅COOH + NH₄⁺',
    shortLabel: 'dil. HCl, reflux',
  },
  {
    id: 'b-no2',
    from: 'benzene',
    to: 'nitrobenzene',
    curve: 20,
    labelOffset: [-48, 14],
    reagents: { zh: '浓 HNO₃ + 浓 H₂SO₄', en: 'Conc. HNO₃ + conc. H₂SO₄' },
    conditions: { zh: '控温 25–60 °C（典型 50–55 °C，防二硝化）', en: '25–60 °C (typical 50–55 °C; prevents dinitration)' },
    reactionType: { zh: '硝化 / 亲电取代 (ES)', en: 'Nitration / Electrophilic substitution' },
    equation: 'C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O',
    shortLabel: 'conc. HNO₃/H₂SO₄',
  },
  {
    id: 'no2-nh2',
    from: 'nitrobenzene',
    to: 'phenylamine',
    curve: 0,
    labelOffset: [0, 42],
    reagents: { zh: '(i) Sn + 浓 HCl；(ii) 过量 NaOH(aq)', en: '(i) Sn + conc. HCl; (ii) excess NaOH(aq)' },
    conditions: { zh: '加热回流，再加碱游离出苯胺', en: 'Heat under reflux, then add NaOH(aq)' },
    reactionType: { zh: '硝基还原 (Reduction)', en: 'Reduction' },
    equation: 'C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O',
    shortLabel: 'Sn / conc. HCl → OH⁻',
  },
  {
    id: 'nh2-n2',
    from: 'phenylamine',
    to: 'diazonium',
    curve: 0,
    labelOffset: [0, 42],
    reagents: { zh: 'NaNO₂(aq) + 稀 HCl(aq)（原位生成 nitrous acid / nitric(III) acid, HNO₂）', en: 'NaNO₂(aq) + dil. HCl(aq) (forms nitrous / nitric(III) acid, HNO₂)' },
    conditions: { zh: '冰浴严格控温 < 10 °C', en: 'Ice bath, strictly below 10 °C' },
    reactionType: { zh: '重氮化反应 (Diazotisation)', en: 'Diazotisation' },
    equation: 'C₆H₅NH₂ + HNO₂ + HCl → C₆H₅N₂⁺Cl⁻ + 2H₂O',
    shortLabel: 'NaNO₂/HCl <10°C',
  },
  {
    id: 'n2-ph',
    from: 'diazonium',
    to: 'phenol',
    curve: 0,
    labelOffset: [0, 0],
    reagents: { zh: 'H₂O(l)', en: 'Water (aqueous diazonium solution)' },
    conditions: { zh: '温热至 > 10 °C（放出 N₂ 气泡）', en: 'Warm above 10 °C (evolves N₂ gas)' },
    reactionType: { zh: '重氮盐热解水解', en: 'Thermal hydrolysis' },
    equation: 'C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂↑ + HCl',
    shortLabel: 'H₂O, warm',
  },
  {
    id: 'n2-azo',
    from: 'diazonium',
    to: 'azo-dye',
    curve: 0,
    labelOffset: [-4, 0],
    reagents: { zh: '溶于 NaOH(aq) 的 Phenol（phenoxide ion）', en: 'Phenol dissolved in NaOH(aq)' },
    conditions: { zh: '冰浴 < 10 °C，碱性介质', en: 'Below 10 °C, alkaline conditions' },
    reactionType: { zh: '重氮偶联 / 亲电取代', en: 'Electrophilic azo coupling' },
    equation: 'C₆H₅N₂⁺ + C₆H₅O⁻ + OH⁻ → C₆H₅–N=N–C₆H₄O⁻ + H₂O',
    shortLabel: 'PhO⁻ / NaOH <10°C',
  },
  {
    id: 'ph-azo',
    from: 'phenol',
    to: 'azo-dye',
    curve: 0,
    labelOffset: [0, -42],
    reagents: { zh: 'C₆H₅N₂⁺Cl⁻(aq) + NaOH(aq)', en: 'Benzenediazonium chloride + NaOH(aq)' },
    conditions: { zh: '冰浴 < 10 °C，4-位优先偶联', en: 'Below 10 °C, couples at 4-position' },
    reactionType: { zh: '偶氮偶联 (Azo coupling)', en: 'Azo coupling (ES)' },
    equation: 'C₆H₅OH + C₆H₅N₂⁺ + OH⁻ → C₆H₅–N=N–C₆H₄OH + H₂O',
    shortLabel: 'PhN₂⁺ / OH⁻ <10°C',
  },
];

const CHALLENGES: SynthesisChallenge[] = [
  {
    id: 'route-phenol',
    title: { zh: '路线 1：Benzene → Phenol (4 步)', en: 'Route 1: Benzene → Phenol (4 Steps)' },
    subtitle: {
      zh: '为何无法直接将 Cl₂/OH⁻ 引入苯环制酚？走硝化—还原—重氮化—温热水解路线。',
      en: 'Synthesise phenol from benzene via nitration, reduction, diazotisation and thermal hydrolysis.',
    },
    steps: [
      {
        edgeId: 'b-no2',
        from: 'benzene',
        to: 'nitrobenzene',
        options: [
          { id: 'a', label: { zh: '稀 HNO₃，室温', en: 'Dilute HNO₃, room temperature' } },
          { id: 'b', label: { zh: '浓 HNO₃ + 浓 H₂SO₄，50–55 °C', en: 'Conc. HNO₃ + conc. H₂SO₄, 50–55 °C' } },
          { id: 'c', label: { zh: 'NaNO₂ + HCl，< 10 °C', en: 'NaNO₂ + HCl, < 10 °C' } },
          { id: 'd', label: { zh: 'NO₂(g) + 无水 AlCl₃，回流', en: 'NO₂(g) + anhydrous AlCl₃, reflux' } },
        ],
        correctOptionId: 'b',
        explanation: {
          zh: '纯苯活性低于苯酚，必须用浓 HNO₃ + 浓 H₂SO₄ 在 50–55 °C 生成 NO₂⁺ 进行单硝化。',
          en: 'Benzene requires conc. HNO₃ and conc. H₂SO₄ at 50–55 °C to generate NO₂⁺ for mono-nitration.',
        },
      },
      {
        edgeId: 'no2-nh2',
        from: 'nitrobenzene',
        to: 'phenylamine',
        options: [
          { id: 'a', label: { zh: 'NaBH₄(aq)，室温', en: 'NaBH₄(aq), room temperature' } },
          { id: 'b', label: { zh: '浓 NH₃，乙醇中加压加热', en: 'Excess ethanolic NH₃, heat under pressure' } },
          { id: 'c', label: { zh: '(i) Sn + 浓 HCl 回流；(ii) 过量 NaOH(aq)', en: '(i) Sn + conc. HCl, reflux; (ii) excess NaOH(aq)' } },
          { id: 'd', label: { zh: '热碱性 KMnO₄，回流', en: 'Hot alkaline KMnO₄, reflux' } },
        ],
        correctOptionId: 'c',
        explanation: {
          zh: 'CIE 标准硝基苯还原条件为 Sn + 浓 HCl 加热回流，再用 NaOH(aq) 中和苯铵盐释放 phenylamine。',
          en: 'Sn and conc. HCl under reflux reduces –NO₂ to –NH₃⁺Cl⁻; adding NaOH(aq) liberates free phenylamine.',
        },
      },
      {
        edgeId: 'nh2-n2',
        from: 'phenylamine',
        to: 'diazonium',
        options: [
          { id: 'a', label: { zh: 'NaNO₂ + 稀 HCl，冰浴 < 10 °C', en: 'NaNO₂ + dil. HCl, ice bath < 10 °C' } },
          { id: 'b', label: { zh: 'NaNO₂ + 稀 HCl，加热回流 80 °C', en: 'NaNO₂ + dil. HCl, reflux at 80 °C' } },
          { id: 'c', label: { zh: '浓 HNO₃ + 浓 H₂SO₄，55 °C', en: 'Conc. HNO₃ + conc. H₂SO₄, 55 °C' } },
          { id: 'd', label: { zh: 'NaNO₃ + H₂O，室温', en: 'NaNO₃ + H₂O, room temperature' } },
        ],
        correctOptionId: 'a',
        explanation: {
          zh: '重氮化必须用 NaNO₂（亚硝酸钠）+ HCl 且控温 < 10 °C，否则重氮盐立即分解失 N₂。',
          en: 'Diazotisation requires NaNO₂ (not NaNO₃) + HCl strictly below 10 °C to prevent premature decomposition.',
        },
      },
      {
        edgeId: 'n2-ph',
        from: 'diazonium',
        to: 'phenol',
        options: [
          { id: 'a', label: { zh: '冷 NaOH(aq)，< 5 °C', en: 'Cold NaOH(aq), < 5 °C' } },
          { id: 'b', label: { zh: '与 H₂O 温热（> 10 °C）', en: 'Warm with water (> 10 °C)' } },
          { id: 'c', label: { zh: 'LiAlH₄ / 无水乙醚', en: 'LiAlH₄ in dry ether' } },
          { id: 'd', label: { zh: '酸化 K₂Cr₂O₇，回流', en: 'Acidified K₂Cr₂O₇, reflux' } },
        ],
        correctOptionId: 'b',
        explanation: {
          zh: '温热苯重氮盐水溶液（> 10 °C）即分解放出 N₂(g) 并直接得到 phenol。',
          en: 'Warming aqueous benzenediazonium chloride above 10 °C evolves N₂(g) and yields phenol.',
        },
      },
    ],
  },
  {
    id: 'route-benzamide',
    title: { zh: '路线 2：Benzene → Benzamide (4 步)', en: 'Route 2: Benzene → Benzamide (4 Steps)' },
    subtitle: {
      zh: '经由 Friedel–Crafts 烷基化、侧链氧化、酰氯化与氨解构建酰胺键。',
      en: 'Chain Friedel–Crafts alkylation, side-chain oxidation, SOCl₂ chlorination and ammonolysis.',
    },
    steps: [
      {
        edgeId: 'b-me',
        from: 'benzene',
        to: 'methylbenzene',
        options: [
          { id: 'a', label: { zh: 'CH₃Cl + 无水 AlCl₃，加热回流', en: 'CH₃Cl + anhydrous AlCl₃, heat under reflux' } },
          { id: 'b', label: { zh: 'CH₃Cl + UV 光照', en: 'CH₃Cl + UV light' } },
          { id: 'c', label: { zh: 'CH₃OH + 浓 H₂SO₄，回流', en: 'CH₃OH + conc. H₂SO₄, reflux' } },
          { id: 'd', label: { zh: 'CH₄ + FeCl₃，室温', en: 'CH₄ + FeCl₃, room temperature' } },
        ],
        correctOptionId: 'a',
        explanation: {
          zh: 'Friedel–Crafts 烷基化用 CH₃Cl 与无水 AlCl₃ 加热回流生成甲基正离子进攻苯环。',
          en: 'Friedel–Crafts alkylation uses CH₃Cl and anhydrous AlCl₃ under reflux.',
        },
      },
      {
        edgeId: 'me-ba',
        from: 'methylbenzene',
        to: 'benzoic-acid',
        options: [
          { id: 'a', label: { zh: '稀 HNO₃，室温', en: 'Dilute HNO₃, room temperature' } },
          { id: 'b', label: { zh: '热碱性 KMnO₄(aq) 回流，随后稀酸酸化', en: 'Hot alkaline KMnO₄(aq) under reflux, then dilute acid' } },
          { id: 'c', label: { zh: 'Tollens 试剂温热', en: 'Warm Tollens’ reagent' } },
          { id: 'd', label: { zh: 'H₂ / Ni 加热加压', en: 'H₂ / Ni, heat and pressure' } },
        ],
        correctOptionId: 'b',
        explanation: {
          zh: '热碱性 KMnO₄ 回流将甲基氧化为苯甲酸钾盐，最后必须加稀酸酸化得 benzoic acid。',
          en: 'Hot alkaline KMnO₄ under reflux oxidises –CH₃ to benzoate, which is then acidified to benzoic acid.',
        },
      },
      {
        edgeId: 'ba-bcl',
        from: 'benzoic-acid',
        to: 'benzoyl-chloride',
        options: [
          { id: 'a', label: { zh: 'Cl₂ + 无水 AlCl₃', en: 'Cl₂ + anhydrous AlCl₃' } },
          { id: 'b', label: { zh: 'NaCl(aq) + 浓 H₂SO₄', en: 'NaCl(aq) + conc. H₂SO₄' } },
          { id: 'c', label: { zh: 'SOCl₂（或 PCl₅）', en: 'SOCl₂ (or PCl₅)' } },
          { id: 'd', label: { zh: 'HCl(g) 加热回流', en: 'HCl(g), heat under reflux' } },
        ],
        correctOptionId: 'c',
        explanation: {
          zh: '羧酸转酰氯需用 SOCl₂、PCl₅ 或 PCl₃；SOCl₂ 最优，因副产物 SO₂ 与 HCl 均为气体逸出。',
          en: 'SOCl₂ (or PCl₅ / PCl₃) converts –COOH into –COCl cleanly.',
        },
      },
      {
        edgeId: 'bcl-am',
        from: 'benzoyl-chloride',
        to: 'amide',
        options: [
          { id: 'a', label: { zh: '浓氨水 conc. NH₃，室温', en: 'Conc. NH₃(aq), room temperature' } },
          { id: 'b', label: { zh: 'Sn + 浓 HCl，回流', en: 'Sn + conc. HCl, reflux' } },
          { id: 'c', label: { zh: 'NaNO₂ + HCl，< 10 °C', en: 'NaNO₂ + HCl, < 10 °C' } },
          { id: 'd', label: { zh: 'KCN / 乙醇回流', en: 'KCN in ethanol, reflux' } },
        ],
        correctOptionId: 'a',
        explanation: {
          zh: 'Benzoyl chloride 与浓氨水在室温下经亲核加成-消除即迅速生成 benzamide。',
          en: 'Benzoyl chloride reacts vigorously with conc. NH₃ at room temperature via nucleophilic addition–elimination.',
        },
      },
    ],
  },
  {
    id: 'route-azo',
    title: { zh: '路线 3：Nitrobenzene → Azo Dye (3 步)', en: 'Route 3: Nitrobenzene → Azo Dye (3 Steps)' },
    subtitle: {
      zh: '经典偶氮染料合成链：精准把控温度窗口是得分命门。',
      en: 'Classic azo dye preparation where temperature control (< 10 °C) is decisive.',
    },
    steps: [
      {
        edgeId: 'no2-nh2',
        from: 'nitrobenzene',
        to: 'phenylamine',
        options: [
          { id: 'a', label: { zh: '(i) Sn + 浓 HCl 回流；(ii) NaOH(aq)', en: '(i) Sn + conc. HCl, reflux; (ii) NaOH(aq)' } },
          { id: 'b', label: { zh: 'NaOH(aq) 加热回流', en: 'NaOH(aq), heat under reflux' } },
          { id: 'c', label: { zh: 'Br₂(aq) 室温', en: 'Br₂(aq), room temperature' } },
          { id: 'd', label: { zh: 'conc. H₂SO₄，170 °C', en: 'Conc. H₂SO₄, 170 °C' } },
        ],
        correctOptionId: 'a',
        explanation: {
          zh: 'Sn + 浓 HCl 回流还原 –NO₂，再加 NaOH(aq) 中和游离出 phenylamine。',
          en: 'Reflux with Sn and conc. HCl followed by NaOH(aq) yields phenylamine.',
        },
      },
      {
        edgeId: 'nh2-n2',
        from: 'phenylamine',
        to: 'diazonium',
        options: [
          { id: 'a', label: { zh: 'NaNO₂ + 稀 HCl，温度 < 10 °C', en: 'NaNO₂ + dil. HCl, < 10 °C' } },
          { id: 'b', label: { zh: 'NaNO₂ + 稀 HCl，60 °C', en: 'NaNO₂ + dil. HCl, 60 °C' } },
          { id: 'c', label: { zh: 'NH₃(aq) + NaOH', en: 'NH₃(aq) + NaOH' } },
          { id: 'd', label: { zh: 'conc. HNO₃，室温', en: 'Conc. HNO₃, room temperature' } },
        ],
        correctOptionId: 'a',
        explanation: {
          zh: '重氮盐必须在 < 10 °C 的冰浴中制备并保持低温，否则分解生成 phenol 和 N₂。',
          en: 'Keep the diazotisation mixture below 10 °C so C₆H₅N₂⁺ stays intact for coupling.',
        },
      },
      {
        edgeId: 'n2-azo',
        from: 'diazonium',
        to: 'azo-dye',
        options: [
          { id: 'a', label: { zh: 'Phenol 溶于稀 HCl，加热至 80 °C', en: 'Phenol in dil. HCl, heat to 80 °C' } },
          { id: 'b', label: { zh: 'Phenol 溶于 NaOH(aq)，冰浴 < 10 °C', en: 'Phenol dissolved in NaOH(aq), < 10 °C' } },
          { id: 'c', label: { zh: 'Benzene + 无水 AlCl₃，回流', en: 'Benzene + anhydrous AlCl₃, reflux' } },
          { id: 'd', label: { zh: 'Ethanoyl chloride，室温', en: 'Ethanoyl chloride, room temperature' } },
        ],
        correctOptionId: 'b',
        explanation: {
          zh: 'NaOH 将 phenol 转为强活化亲核体 phenoxide ion（C₆H₅O⁻），在 < 10 °C 下与重氮离子偶联得鲜艳偶氮染料。',
          en: 'Alkaline NaOH converts phenol to the strongly activated phenoxide ion, which couples with C₆H₅N₂⁺ below 10 °C.',
        },
      },
    ],
  },
  {
    id: 'route-acylation-acid',
    title: { zh: '路线 4：Benzene → Benzoyl Chloride (3 步)', en: 'Route 4: Benzene → Benzoyl Chloride via Acylation (3 Steps)' },
    subtitle: {
      zh: '参照 9701/42/O/N/21 Q7 思路：酰基化避免多烷基化，再氧化为苯甲酸并酰氯化。',
      en: 'Avoid polyalkylation via Friedel–Crafts acylation, then oxidise to benzoic acid and chlorinate.',
    },
    steps: [
      {
        edgeId: 'b-ac',
        from: 'benzene',
        to: 'phenylethanone',
        options: [
          { id: 'a', label: { zh: 'CH₃COCl + 无水 AlCl₃，加热回流', en: 'CH₃COCl + anhydrous AlCl₃, heat under reflux' } },
          { id: 'b', label: { zh: 'CH₃COOH + 浓 H₂SO₄，回流', en: 'CH₃COOH + conc. H₂SO₄, reflux' } },
          { id: 'c', label: { zh: 'CH₃CHO + AlCl₃，室温', en: 'CH₃CHO + AlCl₃, room temperature' } },
          { id: 'd', label: { zh: 'CH₃CH₂Cl + UV 光照', en: 'CH₃CH₂Cl + UV light' } },
        ],
        correctOptionId: 'a',
        explanation: {
          zh: 'Ethanoyl chloride + 无水 AlCl₃ 发生 Friedel–Crafts 酰基化，精准单取代生成 phenylethanone。',
          en: 'CH₃COCl with anhydrous AlCl₃ performs clean mono-acylation to phenylethanone.',
        },
      },
      {
        edgeId: 'ac-ba',
        from: 'phenylethanone',
        to: 'benzoic-acid',
        options: [
          { id: 'a', label: { zh: 'NaBH₄ / 甲醇，室温', en: 'NaBH₄ in methanol, r.t.' } },
          { id: 'b', label: { zh: '(i) I₂ / NaOH(aq)（碘仿反应）；(ii) 稀酸 H⁺ 酸化', en: '(i) I₂ / NaOH(aq) (tri-iodomethane reaction), then dil. H⁺' } },
          { id: 'c', label: { zh: 'dil. HCl 加热回流', en: 'Dilute HCl, heat under reflux' } },
          { id: 'd', label: { zh: '2,4-DNPH 室温', en: '2,4-DNPH, room temperature' } },
        ],
        correctOptionId: 'b',
        explanation: {
          zh: '含 –COCH₃ 甲基酮结构优先使用 I₂ / NaOH(aq) 发生碘仿反应生成 C₆H₅COO⁻ 与淡黄色 CHI₃，随后稀 H⁺ 酸化得 benzoic acid（注：热碱性 KMnO₄ 亦可经烯醇化断键）。',
          en: 'Phenylethanone contains the –COCH₃ methyl ketone group and reacts cleanly with I₂ / NaOH(aq) (tri-iodomethane reaction), then dil. H⁺ to give benzoic acid (hot KMnO₄ also cleaves methyl ketones via enolisation).',
        },
      },
      {
        edgeId: 'ba-bcl',
        from: 'benzoic-acid',
        to: 'benzoyl-chloride',
        options: [
          { id: 'a', label: { zh: 'SOCl₂（或 PCl₅）', en: 'SOCl₂ (or PCl₅)' } },
          { id: 'b', label: { zh: 'Cl₂ + UV 光照', en: 'Cl₂ + UV light' } },
          { id: 'c', label: { zh: '浓 HCl，加热', en: 'Conc. HCl, heat' } },
          { id: 'd', label: { zh: 'NaCl(s) 熔融', en: 'Molten NaCl(s)' } },
        ],
        correctOptionId: 'a',
        explanation: {
          zh: 'SOCl₂ 将 –COOH 转化为高活性 –COCl，副产物 SO₂ 和 HCl 均呈气体挥发。',
          en: 'SOCl₂ (or PCl₅) converts benzoic acid into benzoyl chloride cleanly.',
        },
      },
    ],
  },
];

const NODE_MAP: Record<NodeId, SynthNode> = NODES.reduce(
  (acc, n) => {
    acc[n.id] = n;
    return acc;
  },
  {} as Record<NodeId, SynthNode>
);

const BOX_W = 134;
const BOX_H = 48;

function computePillWidth(text: string): number {
  return Math.max(66, Math.round(text.length * 6.2 + 22));
}

function computeEdgePath(edge: SynthEdge): { d: string; midX: number; midY: number; pillX: number; pillY: number } {
  const a = NODE_MAP[edge.from];
  const b = NODE_MAP[edge.to];
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;

  // Clip start/end onto rounded-rectangle boundary cleanly
  const clipDist = (vx: number, vy: number) => {
    const hw = BOX_W / 2 + 5;
    const hh = BOX_H / 2 + 5;
    const tx = Math.abs(vx) > 0.001 ? hw / Math.abs(vx) : Infinity;
    const ty = Math.abs(vy) > 0.001 ? hh / Math.abs(vy) : Infinity;
    return Math.min(tx, ty);
  };

  const cStart = clipDist(ux, uy);
  const cEnd = clipDist(-ux, -uy);

  const sx = a.x + ux * cStart;
  const sy = a.y + uy * cStart;
  const ex = b.x - ux * cEnd;
  const ey = b.y - uy * cEnd;

  const curve = edge.curve ?? 0;
  const nx = -uy;
  const ny = ux;
  const cx = (sx + ex) / 2 + nx * curve;
  const cy = (sy + ey) / 2 + ny * curve;

  // Quadratic midpoint at t = 0.5
  const midX = 0.25 * sx + 0.5 * cx + 0.25 * ex;
  const midY = 0.25 * sy + 0.5 * cy + 0.25 * ey;
  const [ox, oy] = edge.labelOffset ?? [0, 0];

  return {
    d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
    midX,
    midY,
    pillX: midX + ox,
    pillY: midY + oy,
  };
}

export const OrganicSynthesisMap: React.FC = () => {
  const { lang, pick } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<'explore' | 'challenge'>('explore');
  const [selectedNode, setSelectedNode] = useState<NodeId | null>('benzene');
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>('b-no2');

  // Challenge state
  const [challengeIdx, setChallengeIdx] = useState<number>(0);
  const [challengeStep, setChallengeStep] = useState<number>(0);
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [solvedSteps, setSolvedSteps] = useState<Record<number, boolean>>({});

  const activeChallenge = CHALLENGES[challengeIdx];
  const activeStepObj = activeChallenge.steps[challengeStep];
  const allSolved = activeChallenge.steps.every((_, i) => solvedSteps[i]);

  const edgeGeometry = useMemo(
    () =>
      EDGES.map((e) => ({
        edge: e,
        ...computeEdgePath(e),
      })),
    []
  );

  const selectedEdge = EDGES.find((e) => e.id === selectedEdgeId) ?? null;

  const connectedEdges = useMemo(() => {
    if (!selectedNode) return { incoming: [] as SynthEdge[], outgoing: [] as SynthEdge[] };
    return {
      incoming: EDGES.filter((e) => e.to === selectedNode),
      outgoing: EDGES.filter((e) => e.from === selectedNode),
    };
  }, [selectedNode]);

  // GSAP animated highlight along active edge(s)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
          normal: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const reduce = Boolean(context.conditions?.reduceMotion);
          const activePaths = containerRef.current?.querySelectorAll<SVGPathElement>('.gsap-active-edge');
          activePaths?.forEach((p) => {
            const len = p.getTotalLength ? p.getTotalLength() : 120;
            gsap.fromTo(
              p,
              { strokeDasharray: len, strokeDashoffset: reduce ? 0 : len },
              { strokeDashoffset: 0, duration: reduce ? 0 : 0.65, ease: 'power2.out' }
            );
          });

          const cards = containerRef.current?.querySelectorAll('.gsap-info-card');
          if (cards && cards.length > 0) {
            gsap.fromTo(
              cards,
              { y: reduce ? 0 : 6, opacity: reduce ? 1 : 0 },
              { y: 0, opacity: 1, duration: reduce ? 0 : 0.3, ease: 'power2.out' }
            );
          }
        }
      );
      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [mode, selectedNode, selectedEdgeId, challengeIdx, challengeStep, solvedSteps] }
  );

  const handleSelectChallenge = (idx: number) => {
    setChallengeIdx(idx);
    setChallengeStep(0);
    setPickedOption(null);
    setSolvedSteps({});
  };

  const handleChooseOption = (optionId: string) => {
    setPickedOption(optionId);
    if (optionId === activeStepObj.correctOptionId) {
      setSolvedSteps((prev) => ({ ...prev, [challengeStep]: true }));
    }
  };

  const isEdgeHighlighted = (edge: SynthEdge): 'active' | 'solved' | 'related' | 'dim' => {
    if (mode === 'challenge') {
      const idxInRoute = activeChallenge.steps.findIndex((s) => s.edgeId === edge.id);
      if (idxInRoute === -1) return 'dim';
      if (solvedSteps[idxInRoute]) return 'solved';
      if (idxInRoute === challengeStep) return 'active';
      return 'related';
    }
    if (selectedEdgeId === edge.id) return 'active';
    if (selectedNode && (edge.from === selectedNode || edge.to === selectedNode)) return 'related';
    return 'dim';
  };

  const isNodeHighlighted = (nodeId: NodeId): 'active' | 'solved' | 'related' | 'dim' => {
    if (mode === 'challenge') {
      const routeNodes = new Set<NodeId>();
      activeChallenge.steps.forEach((s) => {
        routeNodes.add(s.from);
        routeNodes.add(s.to);
      });
      if (nodeId === activeStepObj.from || nodeId === activeStepObj.to) return 'active';
      if (routeNodes.has(nodeId)) return 'related';
      return 'dim';
    }
    if (selectedNode === nodeId) return 'active';
    if (selectedEdge && (selectedEdge.from === nodeId || selectedEdge.to === nodeId)) return 'related';
    if (
      selectedNode &&
      EDGES.some(
        (e) => (e.from === selectedNode && e.to === nodeId) || (e.to === selectedNode && e.from === nodeId)
      )
    ) {
      return 'related';
    }
    return 'dim';
  };

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Top Mode Bar */}
      <div className="lab-preset-row">
        <button
          type="button"
          aria-pressed={mode === 'explore'}
          className={`lab-pill${mode === 'explore' ? ' is-active' : ''}`}
          onClick={() => setMode('explore')}
        >
          <Compass size={13} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 5 }} />
          {lang === 'zh' ? '反应网络探索模式' : 'Explore Synthesis Network'}
        </button>
        <button
          type="button"
          aria-pressed={mode === 'challenge'}
          className={`lab-pill${mode === 'challenge' ? ' is-active' : ''}`}
          onClick={() => setMode('challenge')}
        >
          <Trophy size={13} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 5 }} />
          {lang === 'zh' ? 'Paper 4 多步合成挑战 (4 路线)' : 'Paper 4 Synthesis Challenge (4 Routes)'}
        </button>
      </div>

      {/* Interactive SVG Map — 5 Strict Z-Layers (Zones -> Dim Edges -> Active Edges -> Opaque Nodes -> Reagent Pills) */}
      <div className="lab-stage" style={{ padding: 10 }}>
        <svg
          viewBox="0 0 960 540"
          role="group"
          aria-label={lang === 'zh' ? 'A2 有机合成全链路反应网络图' : 'A2 Organic Synthesis Route Map'}
        >
          <defs>
            <marker id="sm-arr-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--ink-faint)" />
            </marker>
            <marker id="sm-arr-rel" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--ink-secondary)" />
            </marker>
            <marker id="sm-arr-act" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent)" />
            </marker>
            <marker id="sm-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent-ok)" />
            </marker>
          </defs>

          {/* LAYER 1: Subtle Zone Frames & Zone Caption Badges */}
          <g aria-hidden="true">
            {/* Zone 1: Direct Arene Products */}
            <rect
              x="10"
              y="76"
              width="152"
              height="282"
              rx="14"
              fill="var(--bg-subtle)"
              fillOpacity="0.55"
              stroke="var(--rule)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <rect x="20" y="86" width="132" height="20" rx="10" fill="var(--bg-solid)" stroke="var(--rule)" strokeWidth="0.9" />
            <text x="86" y="99.5" textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9.2" fontWeight="600">
              {lang === 'zh' ? '苯环直接取代 / 加成' : 'DIRECT ARENE'}
            </text>

            {/* Zone 2: Carbonyl · Acyl · Amide Branch */}
            <rect
              x="368"
              y="14"
              width="582"
              height="254"
              rx="14"
              fill="var(--bg-subtle)"
              fillOpacity="0.45"
              stroke="var(--rule)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <rect x="380" y="23" width="212" height="20" rx="10" fill="var(--bg-solid)" stroke="var(--rule)" strokeWidth="0.9" />
            <text x="486" y="36.5" textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9.2" fontWeight="600">
              {lang === 'zh' ? '羧酸 · 酰氯 · 酰胺分支' : 'CARBONYL · ACYL · AMIDE'}
            </text>

            {/* Zone 3: Nitro · Phenylamine · Diazonium · Azo Branch */}
            <rect
              x="302"
              y="280"
              width="648"
              height="248"
              rx="14"
              fill="var(--bg-subtle)"
              fillOpacity="0.45"
              stroke="var(--rule)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <rect x="314" y="290" width="248" height="20" rx="10" fill="var(--bg-solid)" stroke="var(--rule)" strokeWidth="0.9" />
            <text x="438" y="303.5" textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9.2" fontWeight="600">
              {lang === 'zh' ? '硝基 · 苯胺 · 重氮盐 · 偶氮染料分支' : 'NITRO · AMINE · DIAZONIUM · AZO'}
            </text>
          </g>

          {/* LAYER 2: Dim & Related Edge Paths (Back Layer) */}
          <g>
            {edgeGeometry.map(({ edge, d }) => {
              const state = isEdgeHighlighted(edge);
              if (state === 'active' || state === 'solved') return null;
              const stroke = state === 'related' ? 'var(--ink-secondary)' : 'var(--ink-faint)';
              const marker = state === 'related' ? 'url(#sm-arr-rel)' : 'url(#sm-arr-dim)';
              const strokeW = state === 'related' ? 1.85 : 1.3;
              return (
                <g
                  key={edge.id}
                  role={mode === 'explore' ? 'button' : undefined}
                  tabIndex={mode === 'explore' ? 0 : undefined}
                  aria-label={
                    mode === 'explore'
                      ? `${pick(NODE_MAP[edge.from].name)} → ${pick(NODE_MAP[edge.to].name)} (${edge.shortLabel})`
                      : undefined
                  }
                  style={{ cursor: mode === 'explore' ? 'pointer' : 'default' }}
                  onClick={() => {
                    if (mode === 'explore') {
                      setSelectedEdgeId(edge.id);
                      setSelectedNode(null);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (mode === 'explore' && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedEdgeId(edge.id);
                      setSelectedNode(null);
                    }
                  }}
                >
                  <path d={d} fill="none" stroke="transparent" strokeWidth="16" />
                  <path
                    d={d}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={strokeW}
                    strokeDasharray={state === 'dim' ? '3.5 3.5' : undefined}
                    opacity={state === 'dim' ? 0.52 : 0.9}
                    markerEnd={marker}
                  />
                </g>
              );
            })}
          </g>

          {/* LAYER 3: Active & Solved Highlighted Edge Paths */}
          <g>
            {edgeGeometry.map(({ edge, d }) => {
              const state = isEdgeHighlighted(edge);
              if (state !== 'active' && state !== 'solved') return null;
              const stroke = state === 'active' ? 'var(--accent)' : 'var(--accent-ok)';
              const marker = state === 'active' ? 'url(#sm-arr-act)' : 'url(#sm-arr-ok)';
              return (
                <g
                  key={edge.id}
                  role={mode === 'explore' ? 'button' : undefined}
                  tabIndex={mode === 'explore' ? 0 : undefined}
                  aria-label={
                    mode === 'explore'
                      ? `${pick(NODE_MAP[edge.from].name)} → ${pick(NODE_MAP[edge.to].name)} (${edge.shortLabel})`
                      : undefined
                  }
                  style={{ cursor: mode === 'explore' ? 'pointer' : 'default' }}
                  onClick={() => {
                    if (mode === 'explore') {
                      setSelectedEdgeId(edge.id);
                      setSelectedNode(null);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (mode === 'explore' && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedEdgeId(edge.id);
                      setSelectedNode(null);
                    }
                  }}
                >
                  <path d={d} fill="none" stroke="transparent" strokeWidth="16" />
                  <path
                    className={state === 'active' ? 'gsap-active-edge' : undefined}
                    d={d}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={2.7}
                    strokeLinecap="round"
                    markerEnd={marker}
                  />
                </g>
              );
            })}
          </g>

          {/* LAYER 4: All 13 Compound Node Cards (100% Opaque Solid Fills) */}
          <g>
            {NODES.map((node) => {
              const state = isNodeHighlighted(node.id);
              const isAct = state === 'active';
              const isDim = state === 'dim';
              const isHub = node.id === 'benzene';
              const cardFill = isAct
                ? 'color-mix(in srgb, var(--accent) 13%, var(--bg-solid))'
                : 'var(--bg-solid)';
              const cardStroke = isAct
                ? 'var(--accent)'
                : isDim
                  ? 'var(--rule)'
                  : 'var(--rule-strong)';
              return (
                <g
                  key={node.id}
                  role={mode === 'explore' ? 'button' : undefined}
                  tabIndex={mode === 'explore' ? 0 : undefined}
                  aria-label={mode === 'explore' ? `${pick(node.name)} (${node.formula})` : undefined}
                  transform={`translate(${node.x - BOX_W / 2}, ${node.y - BOX_H / 2})`}
                  style={{ cursor: mode === 'explore' ? 'pointer' : 'default' }}
                  onClick={() => {
                    if (mode === 'explore') {
                      setSelectedNode(node.id);
                      const firstOut = EDGES.find((e) => e.from === node.id) ?? EDGES.find((e) => e.to === node.id);
                      setSelectedEdgeId(firstOut?.id ?? null);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (mode === 'explore' && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedNode(node.id);
                      const firstOut = EDGES.find((e) => e.from === node.id) ?? EDGES.find((e) => e.to === node.id);
                      setSelectedEdgeId(firstOut?.id ?? null);
                    }
                  }}
                >
                  {!isDim && (
                    <rect
                      x="0"
                      y="2.5"
                      width={BOX_W}
                      height={BOX_H}
                      rx="11"
                      fill="#000000"
                      opacity="0.065"
                    />
                  )}
                  <rect
                    width={BOX_W}
                    height={BOX_H}
                    rx="11"
                    fill={cardFill}
                    stroke={cardStroke}
                    strokeWidth={isAct ? 2.1 : isHub ? 1.7 : 1.3}
                  />
                  {/* Subtle top accent bar on active node */}
                  {isAct && (
                    <rect x="24" y="1" width={BOX_W - 48} height="2.4" rx="1.2" fill="var(--accent)" />
                  )}
                  <text
                    x={BOX_W / 2}
                    y="20"
                    textAnchor="middle"
                    fill={isAct ? 'var(--accent)' : 'var(--ink)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11.5"
                    fontWeight={isAct || isHub ? '700' : '600'}
                    opacity={isDim ? 0.5 : 1}
                  >
                    {pick(node.name)}
                  </text>
                  <text
                    x={BOX_W / 2}
                    y="37"
                    textAnchor="middle"
                    fill={isAct ? 'var(--ink)' : 'var(--ink-secondary)'}
                    fontFamily="var(--font-mono)"
                    fontSize="10.4"
                    fontWeight={isAct ? '600' : '500'}
                    opacity={isDim ? 0.48 : 1}
                  >
                    {node.formula}
                  </text>
                </g>
              );
            })}
          </g>

          {/* LAYER 5 (TOPMOST): Active & Solved Edge Reagent Pills (100% Opaque Capsules) */}
          <g>
            {edgeGeometry.map(({ edge, midX, midY, pillX, pillY }) => {
              const state = isEdgeHighlighted(edge);
              if (state !== 'active' && state !== 'solved') return null;
              const labelText = mode === 'challenge' && state === 'active' ? '???' : edge.shortLabel;
              const pillW = computePillWidth(labelText);
              const pillH = 22;
              const stroke = state === 'active' ? 'var(--accent)' : 'var(--accent-ok)';
              const pillFill =
                state === 'active'
                  ? 'color-mix(in srgb, var(--accent) 9%, var(--bg-solid))'
                  : 'color-mix(in srgb, var(--accent-ok) 10%, var(--bg-solid))';
              const offsetDist = Math.hypot(pillX - midX, pillY - midY);

              return (
                <g
                  key={`pill-${edge.id}`}
                  role={mode === 'explore' ? 'button' : undefined}
                  tabIndex={mode === 'explore' ? 0 : undefined}
                  aria-label={mode === 'explore' ? edge.shortLabel : undefined}
                  style={{ cursor: mode === 'explore' ? 'pointer' : 'default' }}
                  onClick={() => {
                    if (mode === 'explore') {
                      setSelectedEdgeId(edge.id);
                      setSelectedNode(null);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (mode === 'explore' && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedEdgeId(edge.id);
                      setSelectedNode(null);
                    }
                  }}
                >
                  {offsetDist > 20 && (
                    <line
                      x1={midX}
                      y1={midY}
                      x2={pillX}
                      y2={pillY}
                      stroke={stroke}
                      strokeOpacity="0.45"
                      strokeWidth="1.1"
                      strokeDasharray="2.5 2.5"
                    />
                  )}
                  <rect
                    x={pillX - pillW / 2}
                    y={pillY - pillH / 2 + 2}
                    width={pillW}
                    height={pillH}
                    rx="11"
                    fill="#000000"
                    opacity="0.09"
                  />
                  <rect
                    x={pillX - pillW / 2}
                    y={pillY - pillH / 2}
                    width={pillW}
                    height={pillH}
                    rx="11"
                    fill={pillFill}
                    stroke={stroke}
                    strokeWidth="1.35"
                  />
                  <text
                    x={pillX}
                    y={pillY + 3.5}
                    textAnchor="middle"
                    fill={stroke}
                    fontFamily="var(--font-mono)"
                    fontSize="9.8"
                    fontWeight="700"
                  >
                    {labelText}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Bottom Inspector / Challenge Panel */}
      {mode === 'explore' ? (
        <div className="lab-split lab-split--inspector">
          {/* Selected Transformation Details */}
          <div className="lab-control-group gsap-info-card">
            <div className="lab-control-row">
              <span className="lab-control-label">
                {lang === 'zh' ? '当前选中反应箭头' : 'Selected Transformation'}
              </span>
              {selectedEdge && (
                <span className="lab-control-val" style={{ color: 'var(--accent)' }}>
                  {NODE_MAP[selectedEdge.from].name.en} → {NODE_MAP[selectedEdge.to].name.en}
                </span>
              )}
            </div>

            {selectedEdge ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '13px' }}>
                <div>
                  <strong style={{ color: 'var(--ink)' }}>{lang === 'zh' ? '试剂：' : 'Reagents: '}</strong>
                  <span style={{ color: 'var(--ink-secondary)' }}>{pick(selectedEdge.reagents)}</span>
                </div>
                <div>
                  <strong style={{ color: 'var(--ink)' }}>{lang === 'zh' ? '条件：' : 'Conditions: '}</strong>
                  <span style={{ color: 'var(--ink-secondary)' }}>{pick(selectedEdge.conditions)}</span>
                </div>
                <div>
                  <strong style={{ color: 'var(--ink)' }}>{lang === 'zh' ? '反应类型：' : 'Reaction Type: '}</strong>
                  <span style={{ color: 'var(--accent)' }}>{pick(selectedEdge.reactionType)}</span>
                </div>
                <div className="lab-equation-box">
                  {selectedEdge.equation}
                </div>
              </div>
            ) : (
              <div style={{ fontSize: '13px', color: 'var(--ink-muted)' }}>
                {lang === 'zh' ? '点击图中任意箭头或节点查看 CIE 标准试剂与方程式。' : 'Click any arrow or compound node above to inspect CIE reagents, conditions and equations.'}
              </div>
            )}
          </div>

          {/* Connected Node Shortcuts */}
          <div className="lab-control-group gsap-info-card">
            <div className="lab-control-row">
              <span className="lab-control-label">
                {selectedNode
                  ? `${pick(NODE_MAP[selectedNode].name)} (${NODE_MAP[selectedNode].formula})`
                  : lang === 'zh'
                    ? '快速跳转节点'
                    : 'Connected Routes'}
              </span>
            </div>

            {selectedNode ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {connectedEdges.outgoing.length > 0 && (
                  <div>
                    <div style={{ fontSize: '11.5px', fontFamily: 'var(--font-mono)', color: 'var(--ink-muted)', marginBottom: 4 }}>
                      {lang === 'zh' ? '出发反应 (OUTGOING)' : 'OUTGOING'}
                    </div>
                    <div className="lab-preset-row">
                      {connectedEdges.outgoing.map((e) => (
                        <button
                          key={e.id}
                          type="button"
                          className={`lab-pill${selectedEdgeId === e.id ? ' is-active' : ''}`}
                          onClick={() => setSelectedEdgeId(e.id)}
                        >
                          → {NODE_MAP[e.to].name.en}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {connectedEdges.incoming.length > 0 && (
                  <div>
                    <div style={{ fontSize: '11.5px', fontFamily: 'var(--font-mono)', color: 'var(--ink-muted)', marginBottom: 4 }}>
                      {lang === 'zh' ? '来源制备 (INCOMING)' : 'INCOMING'}
                    </div>
                    <div className="lab-preset-row">
                      {connectedEdges.incoming.map((e) => (
                        <button
                          key={e.id}
                          type="button"
                          className={`lab-pill${selectedEdgeId === e.id ? ' is-active' : ''}`}
                          onClick={() => setSelectedEdgeId(e.id)}
                        >
                          {NODE_MAP[e.from].name.en} →
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="lab-preset-row">
                {(['benzene', 'phenol', 'phenylamine', 'benzoyl-chloride'] as NodeId[]).map((nid) => (
                  <button
                    key={nid}
                    type="button"
                    className="lab-pill"
                    onClick={() => {
                      setSelectedNode(nid);
                      const first = EDGES.find((e) => e.from === nid) ?? EDGES.find((e) => e.to === nid);
                      setSelectedEdgeId(first?.id ?? null);
                    }}
                  >
                    {NODE_MAP[nid].name.en}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Paper 4 Synthesis Challenge UI */
        <div className="lab-control-group gsap-info-card">
          <div className="lab-preset-row">
            {CHALLENGES.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                aria-pressed={challengeIdx === idx}
                className={`lab-pill${challengeIdx === idx ? ' is-active' : ''}`}
                onClick={() => handleSelectChallenge(idx)}
              >
                {pick(ch.title)}
              </button>
            ))}
          </div>

          <div style={{ fontSize: '12.8px', color: 'var(--ink-secondary)' }}>{pick(activeChallenge.subtitle)}</div>

          {/* Step Breadcrumb Pills */}
          <div className="lab-preset-row">
            {activeChallenge.steps.map((st, idx) => {
              const isDone = Boolean(solvedSteps[idx]);
              return (
                <button
                  key={st.edgeId}
                  type="button"
                  aria-pressed={challengeStep === idx}
                  className={`lab-pill${challengeStep === idx ? ' is-active' : ''}`}
                  style={isDone ? { borderColor: 'var(--accent-ok)', color: 'var(--accent-ok)' } : undefined}
                  onClick={() => {
                    setChallengeStep(idx);
                    setPickedOption(isDone ? st.correctOptionId : null);
                  }}
                >
                  {isDone ? '✓ ' : ''}
                  {lang === 'zh' ? `第 ${idx + 1} 步：` : `Step ${idx + 1}: `}
                  {NODE_MAP[st.from].formula} → {NODE_MAP[st.to].formula}
                </button>
              );
            })}
            <button
              type="button"
              className="lab-pill"
              onClick={() => handleSelectChallenge(challengeIdx)}
              title={lang === 'zh' ? '重置本路线' : 'Reset route'}
              aria-label={lang === 'zh' ? '重置本路线' : 'Reset route'}
            >
              <RotateCcw size={12} aria-hidden="true" style={{ verticalAlign: 'middle' }} />
            </button>
          </div>

          {/* Current Step Question */}
          <div className="lab-quiz-card">
            <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--ink)' }}>
              {lang === 'zh'
                ? `第 ${challengeStep + 1}/${activeChallenge.steps.length} 步：选择将 ${NODE_MAP[activeStepObj.from].name.en} 转化为 ${NODE_MAP[activeStepObj.to].name.en} 的精确 CIE 试剂与条件：`
                : `Step ${challengeStep + 1}/${activeChallenge.steps.length}: Select exact CIE reagents & conditions for ${NODE_MAP[activeStepObj.from].name.en} → ${NODE_MAP[activeStepObj.to].name.en}:`}
            </div>

            <div className="lab-option-grid">
              {activeStepObj.options.map((opt) => {
                const isPicked = pickedOption === opt.id;
                const isCorrect = opt.id === activeStepObj.correctOptionId;
                const showResult = pickedOption !== null;
                const stateClass =
                  showResult && isPicked && isCorrect
                    ? ' is-correct'
                    : showResult && isPicked && !isCorrect
                      ? ' is-wrong'
                      : '';

                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`lab-option-btn${stateClass}`}
                    onClick={() => handleChooseOption(opt.id)}
                  >
                    {showResult && isPicked && isCorrect && <CheckCircle2 size={15} aria-hidden="true" color="var(--accent-ok)" style={{ flexShrink: 0 }} />}
                    {showResult && isPicked && !isCorrect && <XCircle size={15} aria-hidden="true" color="var(--accent-err)" style={{ flexShrink: 0 }} />}
                    <span>{pick(opt.label)}</span>
                  </button>
                );
              })}
            </div>

            {pickedOption && (
              <div
                className={`lab-feedback-banner${pickedOption === activeStepObj.correctOptionId ? ' is-ok' : ' is-err'}`}
              >
                <span>
                  <strong>
                    {pickedOption === activeStepObj.correctOptionId
                      ? lang === 'zh'
                        ? '正确！'
                        : 'Correct! '
                      : lang === 'zh'
                        ? '再检查试剂/温度条件：'
                        : 'Check reagent/condition: '}
                  </strong>
                  {pick(activeStepObj.explanation)}
                </span>
                {pickedOption === activeStepObj.correctOptionId && challengeStep < activeChallenge.steps.length - 1 && (
                  <button
                    type="button"
                    className="lab-pill is-active"
                    onClick={() => {
                      const next = challengeStep + 1;
                      setChallengeStep(next);
                      setPickedOption(solvedSteps[next] ? activeChallenge.steps[next].correctOptionId : null);
                    }}
                  >
                    {lang === 'zh' ? '进入下一步 →' : 'Next Step →'}
                  </button>
                )}
              </div>
            )}

            {allSolved && (
              <div className="lab-caption is-ok">
                <strong>{lang === 'zh' ? '路线通关！' : 'Route Completed! '}</strong>
                {lang === 'zh'
                  ? '上方合成网络已全程高亮所有步骤，可切换下一条 Paper 4 挑战路线继续演练。'
                  : 'All steps on this route are highlighted in green above. Try the next Paper 4 synthesis challenge!'}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
