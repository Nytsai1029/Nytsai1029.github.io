import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MinusCircle,
  Pause,
  Play,
  RotateCcw,
  Thermometer,
} from 'lucide-react';
import { useI18n } from '../../../context/I18nContext';
import type { BilingualText } from '../../../types/chemistry';

gsap.registerPlugin(useGSAP);

type DiazoniumTab = 'diazotisation' | 'coupling' | 'acid-base';
type AcidBaseMode = 'acidity' | 'basicity';

interface CouplingStepSpec {
  title: BilingualText;
  hybridisation: BilingualText;
  equation: string;
  electronFlow: BilingualText;
  markCue: BilingualText;
}

const COUPLING_STEPS: CouplingStepSpec[] = [
  {
    title: { zh: '第 1 步 · 碱性苯酚转苯氧负离子活化 4-位', en: 'Step 1 · Phenoxide Ring Activation (4-Position)' },
    hybridisation: { zh: 'C-4：sp²（富电子活化）', en: 'C-4: sp² (strongly activated)' },
    equation: 'C₆H₅OH + OH⁻ → C₆H₅O⁻ + H₂O',
    electronFlow: {
      zh: 'Phenol 溶于 NaOH(aq) 生成苯氧负离子 C₆H₅O⁻；氧上孤对电子强离域入苯环，大幅提高 2,4,6-位电子云密度，使弱亲电试剂 C₆H₅N₂⁺ 优先进攻空间阻力更小的 4-位（para）。',
      en: 'Dissolving phenol in NaOH(aq) forms phenoxide (C₆H₅O⁻). Delocalisation of the oxygen lone pair into the π ring strongly activates the sterically accessible 4-position towards the weak electrophile C₆H₅N₂⁺.',
    },
    markCue: {
      zh: 'CIE 关键：碱性介质将苯酚转为更强活化的 C₆H₅O⁻，并全程保持冰浴 < 10 °C 以维持重氮离子完整。',
      en: 'CIE cue: NaOH(aq) generates the strongly activating phenoxide ion (C₆H₅O⁻), while keeping T < 10 °C preserves C₆H₅N₂⁺.',
    },
  },
  {
    title: { zh: '第 2 步 · 苯环 π 电子进攻重氮末端 N', en: 'Step 2 · π-Ring Attack on Terminal Nitrogen' },
    hybridisation: { zh: 'C-4：sp² → sp³', en: 'C-4: sp² → sp³' },
    equation: 'C₆H₅O⁻ + C₆H₅–N⁺≡N → ⁻O–C₆H₄(H)⁺–N=N–C₆H₅',
    electronFlow: {
      zh: '弯箭头 1 从苯氧负离子的离域 π 环出发，直接指向 C₆H₅–N⁺≡N 的末端 N 原子；弯箭头 2 同步将 N≡N 的一根 π 键电子对推向中央 N⁺，使其呈中性并形成 –N=N– 偶氮桥。生成的两性芳正中间体中，苯环带正电荷（+）而氧原子带负电荷（⁻），整体电中性（电荷守恒：(−1) + (+1) = 0）。',
      en: 'Curly arrow 1 leaves the phenoxide π ring to attack the terminal N of C₆H₅–N⁺≡N, while arrow 2 shifts one N≡N π bond onto the central N⁺ to form the –N=N– azo bridge. In the resulting zwitterionic arenium intermediate, the ring carries + while the phenoxide oxygen carries −, giving zero net charge ((−1) + (+1) = 0).',
    },
    markCue: {
      zh: 'CIE 关键：进攻位点是重氮离子的末端中性 N（而非直接连苯环的中央 N⁺），同时一条 N≡N π 键转至中央 N⁺。',
      en: 'CIE cue: the π ring attacks the terminal N atom as one N≡N π pair moves onto the central N⁺.',
    },
  },
  {
    title: { zh: '第 3 步 · 马蹄形中间体与 OH⁻ 碱性去质子', en: 'Step 3 · Horseshoe Intermediate & OH⁻ Deprotonation' },
    hybridisation: { zh: '5 sp² + 1 sp³（C-4 高亮）', en: '5 sp² + 1 sp³ (C-4 highlighted)' },
    equation: '⁻O–C₆H₄(H)⁺–N=N–C₆H₅ + OH⁻ → ⁻O–C₆H₄–N=N–C₆H₅ + H₂O',
    electronFlow: {
      zh: '受进攻的 C-4 变为 sp³ 碳（同时连接 H 与 –N=N–C₆H₅），马蹄形正离域弧开口正对 C-4；中间体因环上 + 与氧上 ⁻ 相互抵消而整体呈电中性。碱性溶液中的 OH⁻ 孤对电子夺取 C-4 上的 H 生成 H₂O，C–H 键电子回流恢复芳香环（电荷守恒：0 + (−1) = (−1) + 0）。',
      en: 'C-4 becomes tetrahedral sp³ with the horseshoe arc open directly towards C-4; the ring + and phenoxide oxygen − cancel so the zwitterionic intermediate is electrically neutral overall. In alkaline solution, OH⁻ abstracts the proton from C-4 to form H₂O while the C–H bond pair restores the aromatic π ring (charge conserved: 0 + (−1) = (−1) + 0).',
    },
    markCue: {
      zh: 'CIE 关键：马蹄缺口正对 sp³ 的 C-4 碳；碱性条件下由 OH⁻ 接受质子生成 H₂O，方程式保持电荷与介质一致。',
      en: 'CIE cue: orient the horseshoe open directly towards the sp³ C-4 carbon and show OH⁻ abstracting H to yield H₂O in alkaline solution.',
    },
  },
  {
    title: { zh: '第 4 步 · 延伸共轭偶氮发色团（橙黄色染料）', en: 'Step 4 · Extended Conjugated Azo Chromophore' },
    hybridisation: { zh: '双苯环 + –N=N– 全平面 sp² 共轭', en: 'Planar sp² conjugation across both rings + –N=N–' },
    equation: 'C₆H₅N₂⁺ + C₆H₅O⁻ → HO–C₆H₄–N=N–C₆H₅   (in OH⁻: C₆H₅N₂⁺ + C₆H₅O⁻ + OH⁻ → ⁻O–C₆H₄–N=N–C₆H₅ + H₂O)',
    electronFlow: {
      zh: '两座苯环通过平面 –N=N– 偶氮桥连成贯穿全分子的延伸离域 π 体系（4-hydroxyphenylazobenzene），缩小电子跃迁能隙使其吸收蓝紫光，呈现鲜艳橙黄色。',
      en: 'Both benzene rings link through the planar –N=N– bridge into one extended delocalised π system (4-hydroxyphenylazobenzene), absorbing visible blue-violet light to appear vivid orange-yellow.',
    },
    markCue: {
      zh: 'CIE 关键：延伸离域体系（extended delocalised π system）通过 –N=N– 桥连接两个苯环，正是偶氮染料显色与热稳定的根本原因。',
      en: 'CIE cue: cite the extended delocalised π system spanning both rings through the –N=N– azo chromophore to explain vivid colour and stability.',
    },
  },
];

interface ReagentBadge {
  reagent: string;
  reacts: boolean;
  detail: BilingualText;
}

interface AcidBaseSpec {
  id: string;
  formula: string;
  name: BilingualText;
  metricLabel: string;
  metricValue: string | BilingualText;
  strengthPct: number;
  effectTag: BilingualText;
  effectTone: 'ok' | 'warn' | 'err' | 'accent';
  conjugateSummary: BilingualText;
  explanation: BilingualText;
  tests: ReagentBadge[];
}

const ACID_SPECIES: AcidBaseSpec[] = [
  {
    id: 'ch2clcooh',
    formula: 'CH₂ClCOOH',
    name: { zh: 'Chloroethanoic acid（氯乙酸）', en: 'Chloroethanoic acid' },
    metricLabel: 'pKa',
    metricValue: '2.86',
    strengthPct: 98,
    effectTag: { zh: '强 −I 吸电子 + 羧酸根共振', en: 'Strong −I + COO⁻ delocalisation' },
    effectTone: 'accent',
    conjugateSummary: { zh: 'CH₂ClCOO⁻ 电荷高度分散（最稳定）', en: 'CH₂ClCOO⁻ most stabilised' },
    explanation: {
      zh: '高电负性 Cl 通过强烈的负诱导效应（−I）拉走电子云，一方面削弱 O–H 键，另一方面显著分散 CH₂ClCOO⁻ 上的负电荷，使电离平衡右移最明显。',
      en: 'Electronegative Cl exerts a strong negative inductive effect (−I), weakening the O–H bond and dispersing negative charge across CH₂ClCOO⁻.',
    },
    tests: [
      { reagent: 'Na(s)', reacts: true, detail: { zh: '剧烈放出 H₂(g)', en: 'Vigorous H₂(g)' } },
      { reagent: 'NaOH(aq)', reacts: true, detail: { zh: '完全中和成盐', en: 'Neutralises' } },
      { reagent: 'Na₂CO₃(aq)', reacts: true, detail: { zh: '剧烈冒泡放出 CO₂(g)', en: 'Rapid CO₂(g) fizz' } },
    ],
  },
  {
    id: 'c6h5cooh',
    formula: 'C₆H₅COOH',
    name: { zh: 'Benzoic acid（苯甲酸）', en: 'Benzoic acid' },
    metricLabel: 'pKa',
    metricValue: '4.20',
    strengthPct: 84,
    effectTag: { zh: 'sp² 苯环弱 −I + COO⁻ 共振', en: 'sp² phenyl slight −I + COO⁻ resonance' },
    effectTone: 'accent',
    conjugateSummary: { zh: 'C₆H₅COO⁻ 负电荷均分于两 O 原子', en: 'C₆H₅COO⁻ charge shared on 2 O' },
    explanation: {
      zh: '苯甲酸根 C₆H₅COO⁻ 具有双氧等价离域稳定化，且 sp² 杂化的苯环碳电负性高于甲基 sp³ 碳（弱 −I 效应），因此酸性强于乙酸。',
      en: 'Benzoate shares its negative charge equally over two oxygens, and the sp² phenyl carbon is slightly electron-withdrawing compared with a +I methyl group.',
    },
    tests: [
      { reagent: 'Na(s)', reacts: true, detail: { zh: '迅速放出 H₂(g)', en: 'Brisk H₂(g)' } },
      { reagent: 'NaOH(aq)', reacts: true, detail: { zh: '中和溶解为苯甲酸钠', en: 'Forms soluble benzoate' } },
      { reagent: 'Na₂CO₃(aq)', reacts: true, detail: { zh: '冒泡放出 CO₂(g)', en: 'Evolves CO₂(g)' } },
    ],
  },
  {
    id: 'ch3cooh',
    formula: 'CH₃COOH',
    name: { zh: 'Ethanoic acid（乙酸）', en: 'Ethanoic acid' },
    metricLabel: 'pKa',
    metricValue: '4.76',
    strengthPct: 74,
    effectTag: { zh: 'COO⁻ 双氧共振（略受 CH₃ +I 削弱）', en: 'COO⁻ resonance (mild CH₃ +I)' },
    effectTone: 'ok',
    conjugateSummary: { zh: 'CH₃COO⁻ 两个 C–O 键等价离域', en: 'CH₃COO⁻ delocalised across 2 O' },
    explanation: {
      zh: '乙酸根 CH₃COO⁻ 的负电荷均匀离域到两个高电负性氧原子上，使其酸性远强于苯酚；但甲基的弱 +I 推电子效应使其略弱于苯甲酸与氯乙酸。',
      en: 'Delocalisation of negative charge equally over two electronegative oxygens makes CH₃COOH far stronger than phenol, though the +I methyl group weakens it relative to CH₂ClCOOH.',
    },
    tests: [
      { reagent: 'Na(s)', reacts: true, detail: { zh: '放出 H₂(g)', en: 'Evolves H₂(g)' } },
      { reagent: 'NaOH(aq)', reacts: true, detail: { zh: '中和生成 CH₃COONa', en: 'Forms CH₃COONa' } },
      { reagent: 'Na₂CO₃(aq)', reacts: true, detail: { zh: '冒泡放出 CO₂(g)', en: 'Evolves CO₂(g)' } },
    ],
  },
  {
    id: 'c6h5oh',
    formula: 'C₆H₅OH',
    name: { zh: 'Phenol（苯酚）', en: 'Phenol' },
    metricLabel: 'pKa',
    metricValue: '10.0',
    strengthPct: 44,
    effectTag: { zh: 'O 孤对电子部分离域入苯环 π 体系', en: 'O lone pair delocalises into π ring' },
    effectTone: 'warn',
    conjugateSummary: { zh: 'C₆H₅O⁻ 稳定于水/醇，但弱于羧酸根', en: 'C₆H₅O⁻ stabilised > OH⁻ / RO⁻' },
    explanation: {
      zh: '苯氧负离子 C₆H₅O⁻ 中氧的孤对电子可离域进入苯环 π 体系，分散部分负电荷，使酸性强于水与乙醇；但负电荷主要仍集中在单个氧与碳上，故无法与 Na₂CO₃ 反应。',
      en: 'In phenoxide (C₆H₅O⁻), an oxygen lone pair delocalises into the benzene π ring, stabilising the anion beyond OH⁻ and ethoxide, yet still too weak to react with Na₂CO₃(aq).',
    },
    tests: [
      { reagent: 'Na(s)', reacts: true, detail: { zh: '缓慢放出 H₂(g)', en: 'Gentle H₂(g)' } },
      { reagent: 'NaOH(aq)', reacts: true, detail: { zh: '溶解生成 C₆H₅O⁻Na⁺', en: 'Dissolves as C₆H₅O⁻Na⁺' } },
      { reagent: 'Na₂CO₃(aq)', reacts: false, detail: { zh: '无反应（区分羧酸与酚）', en: 'No CO₂ (distinguishes acid/phenol)' } },
    ],
  },
  {
    id: 'h2o',
    formula: 'H₂O',
    name: { zh: 'Water（水 · 中性基准）', en: 'Water (Reference)' },
    metricLabel: 'pKa',
    metricValue: '15.7',
    strengthPct: 22,
    effectTag: { zh: '中性参照（无诱导推拉与 π 离域）', en: 'Neutral baseline (no +I / π deloc.)' },
    effectTone: 'warn',
    conjugateSummary: { zh: 'OH⁻ 电荷局域于氧原子', en: 'OH⁻ charge localised on O' },
    explanation: {
      zh: '纯水既无苯环离域稳定化，亦无烷基 +I 推电子增强负电荷密度，作为对比苯酚（更强酸）与乙醇（更弱酸）的中性参考点。',
      en: 'Water lacks both π delocalisation and an electron-donating alkyl group, serving as the neutral midpoint between phenol (stronger acid) and ethanol (weaker acid).',
    },
    tests: [
      { reagent: 'Na(s)', reacts: true, detail: { zh: '迅速反应生成 NaOH + H₂(g)', en: 'Reacts → NaOH + H₂(g)' } },
      { reagent: 'NaOH(aq)', reacts: false, detail: { zh: '无中和反应', en: 'No neutralisation' } },
      { reagent: 'Na₂CO₃(aq)', reacts: false, detail: { zh: '仅溶解，无 CO₂ 产生', en: 'Dissolves only, no CO₂' } },
    ],
  },
  {
    id: 'ch3ch2oh',
    formula: 'CH₃CH₂OH',
    name: { zh: 'Ethanol（乙醇）', en: 'Ethanol' },
    metricLabel: 'pKa',
    metricValue: '16.0',
    strengthPct: 12,
    effectTag: { zh: '乙基 +I 推电子加剧 O⁻ 负电荷集中', en: 'Ethyl +I intensifies charge on O⁻' },
    effectTone: 'err',
    conjugateSummary: { zh: 'CH₃CH₂O⁻ 极易重新夺回 H⁺（最弱酸）', en: 'CH₃CH₂O⁻ strongly re-protonates' },
    explanation: {
      zh: '乙基的正诱导效应（+I）向氧原子推送电子云，使乙氧负离子 CH₃CH₂O⁻ 上负电荷密度更高、更不稳定且极易重新结合 H⁺，故酸性弱于水。',
      en: 'The positive inductive effect (+I) of the ethyl group pushes electron density onto oxygen, intensifying the charge on CH₃CH₂O⁻ so it readily accepts H⁺ back.',
    },
    tests: [
      { reagent: 'Na(s)', reacts: true, detail: { zh: '温和冒泡生成 CH₃CH₂ONa + H₂(g)', en: 'Steady H₂(g) with Na(s)' } },
      { reagent: 'NaOH(aq)', reacts: false, detail: { zh: '不发生中和反应', en: 'No neutralisation' } },
      { reagent: 'Na₂CO₃(aq)', reacts: false, detail: { zh: '无反应', en: 'No reaction' } },
    ],
  },
];

const BASE_SPECIES: AcidBaseSpec[] = [
  {
    id: 'et2nh',
    formula: '(C₂H₅)₂NH',
    name: { zh: 'Diethylamine（二乙胺 · 2° 胺）', en: 'Diethylamine (2° amine)' },
    metricLabel: 'pKa (BH⁺)',
    metricValue: '11.0',
    strengthPct: 98,
    effectTag: { zh: '双乙基 2×(+I) 强推电子，N 孤对电子最富集', en: 'Two +I ethyl groups maximise N lone-pair density' },
    effectTone: 'ok',
    conjugateSummary: { zh: '(C₂H₅)₂NH₂⁺ 共轭酸 pKa = 11.0（最强碱）', en: '(C₂H₅)₂NH₂⁺ conjugate-acid pKa = 11.0 (strongest)' },
    explanation: {
      zh: '二乙胺为仲胺（2°），两个乙基共同施加正诱导效应（+I），比单乙基乙胺更强烈地提高 N 孤对电子云密度与可得性（共轭酸 pKa = 11.0 > 乙胺 10.7）。',
      en: 'As a secondary (2°) amine, two electron-donating (+I) ethyl groups push even more electron density onto N than in ethylamine, giving the highest conjugate-acid pKa (11.0).',
    },
    tests: [
      { reagent: 'dil. HCl(aq)', reacts: true, detail: { zh: '瞬间中和生成 (C₂H₅)₂NH₂⁺Cl⁻', en: 'Forms (C₂H₅)₂NH₂⁺Cl⁻ immediately' } },
      { reagent: 'H₂O (pH)', reacts: true, detail: { zh: '强弱碱中最强（pH ≈ 12）', en: 'Most alkaline (pH ≈ 12)' } },
      { reagent: 'Conj. Acid pKa', reacts: true, detail: { zh: 'pKa = 11.0（数值最大 = 碱性最强）', en: 'pKa = 11.0 (highest = strongest base)' } },
    ],
  },
  {
    id: 'ch3ch2nh2',
    formula: 'CH₃CH₂NH₂',
    name: { zh: 'Ethylamine（乙胺 · 1° 胺）', en: 'Ethylamine (1° amine)' },
    metricLabel: 'pKa (BH⁺)',
    metricValue: '10.7',
    strengthPct: 86,
    effectTag: { zh: '单乙基 +I 推电子增强 N 孤对电子可得性', en: 'Single ethyl +I increases N lone-pair availability' },
    effectTone: 'ok',
    conjugateSummary: { zh: 'CH₃CH₂NH₃⁺ 共轭酸 pKa = 10.7（强于 NH₃）', en: 'CH₃CH₂NH₃⁺ conjugate-acid pKa = 10.7' },
    explanation: {
      zh: '乙基通过正诱导效应（+I）向 N 推送电子密度，提高氮原子孤对电子捕获 H⁺ 形成配位键的能力，并稳定生成的 CH₃CH₂NH₃⁺ 离子，碱性显著强于氨。',
      en: 'The +I ethyl group pushes electron density towards N, increasing lone-pair availability to form a dative bond with H⁺ and stabilising CH₃CH₂NH₃⁺.',
    },
    tests: [
      { reagent: 'dil. HCl(aq)', reacts: true, detail: { zh: '瞬间生成 CH₃CH₂NH₃⁺Cl⁻', en: 'Forms CH₃CH₂NH₃⁺Cl⁻' } },
      { reagent: 'H₂O (pH)', reacts: true, detail: { zh: '明显碱性（pH ≈ 11.5–12）', en: 'Alkaline (pH ≈ 11.5–12)' } },
      { reagent: 'Conj. Acid pKa', reacts: true, detail: { zh: 'pKa = 10.7（高于 NH₄⁺ 的 9.25）', en: 'pKa = 10.7 (above NH₄⁺ at 9.25)' } },
    ],
  },
  {
    id: 'nh3',
    formula: 'NH₃',
    name: { zh: 'Ammonia（氨 · 基准）', en: 'Ammonia (Reference)' },
    metricLabel: 'pKa (BH⁺)',
    metricValue: '9.25',
    strengthPct: 68,
    effectTag: { zh: '局域 N 孤对电子（无 +I 或 π 离域）', en: 'Localised N lone pair (baseline)' },
    effectTone: 'accent',
    conjugateSummary: { zh: 'NH₄⁺ 共轭酸 pKa = 9.25（基准参照）', en: 'NH₄⁺ conjugate-acid pKa = 9.25 (baseline)' },
    explanation: {
      zh: '氨分子氮上的孤对电子完全局域于氮原子（无烷基 +I 增强，亦无苯环/羰基离域分散），碱性介于乙胺与苯胺之间。',
      en: 'Ammonia has a localised nitrogen lone pair with neither +I alkyl donation nor π delocalisation, placing its basicity between ethylamine and phenylamine.',
    },
    tests: [
      { reagent: 'dil. HCl(aq)', reacts: true, detail: { zh: '中和生成 NH₄Cl(aq)', en: 'Forms NH₄Cl(aq)' } },
      { reagent: 'H₂O (pH)', reacts: true, detail: { zh: '弱碱性（pH ≈ 11）', en: 'Weakly alkaline (pH ≈ 11)' } },
      { reagent: 'Conj. Acid pKa', reacts: true, detail: { zh: 'pKa(NH₄⁺) = 9.25（基准值）', en: 'pKa(NH₄⁺) = 9.25 (reference)' } },
    ],
  },
  {
    id: 'c6h5nh2',
    formula: 'C₆H₅NH₂',
    name: { zh: 'Phenylamine（苯胺）', en: 'Phenylamine' },
    metricLabel: 'pKa (BH⁺)',
    metricValue: '4.6',
    strengthPct: 34,
    effectTag: { zh: 'N 孤对电子离域入苯环 π 电子云', en: 'N lone pair delocalises into benzene π ring' },
    effectTone: 'warn',
    conjugateSummary: { zh: 'C₆H₅NH₃⁺ 共轭酸 pKa = 4.6（弱碱）', en: 'C₆H₅NH₃⁺ conjugate-acid pKa = 4.6 (weak base)' },
    explanation: {
      zh: '苯胺中 N 原子的孤对电子与苯环离域 π 体系发生 p–π 重叠而分散入环，显著降低 N 上电子云密度与孤对电子接受 H⁺ 的可得性，碱性远弱于氨。',
      en: 'The nitrogen lone pair overlaps and delocalises into the benzene π system, strongly lowering lone-pair availability to accept a proton compared with NH₃.',
    },
    tests: [
      { reagent: 'dil. HCl(aq)', reacts: true, detail: { zh: '与强酸成盐 C₆H₅NH₃⁺Cl⁻', en: 'Dissolves as C₆H₅NH₃⁺Cl⁻' } },
      { reagent: 'Br₂(aq)', reacts: true, detail: { zh: '鉴别特征：室温褪色 + 白色沉淀', en: 'Diagnostic: r.t. white ppt + decolourises' } },
      { reagent: 'Conj. Acid pKa', reacts: false, detail: { zh: 'pKa = 4.6（远低于 NH₄⁺）', en: 'pKa = 4.6 (much lower than NH₄⁺)' } },
    ],
  },
  {
    id: 'ch3conh2',
    formula: 'CH₃CONH₂',
    name: { zh: 'Ethanamide（乙酰胺）', en: 'Ethanamide' },
    metricLabel: 'pKa (BH⁺)',
    metricValue: { zh: '≈ −0.5 (中性)', en: '≈ −0.5 (neutral)' },
    strengthPct: 10,
    effectTag: { zh: 'N 孤对电子强离域入 C=O + O 的 −I', en: 'N lone pair delocalises into C=O + O (−I)' },
    effectTone: 'err',
    conjugateSummary: { zh: '室温水溶液呈中性，酰胺键呈平面构型', en: 'Neutral in water; planar C–N partial double bond' },
    explanation: {
      zh: '酰胺中氮原子孤对电子强烈离域进入相邻的高电负性羰基 C=O π 体系，叠加氧原子的 −I 吸电子效应，使 N 孤对电子几乎失去结合 H⁺ 的能力，呈现中性且酰胺键呈平面构型。',
      en: 'The nitrogen lone pair delocalises heavily into the electronegative C=O π bond alongside −I withdrawal by oxygen, making ethanamide neutral and its –CONH– linkage planar.',
    },
    tests: [
      { reagent: 'dil. HCl(aq)', reacts: false, detail: { zh: '室温不成盐（加热回流才水解）', en: 'No r.t. salt (hydrolyses on reflux)' } },
      { reagent: 'H₂O (pH)', reacts: false, detail: { zh: '中性（pH ≈ 7，石蕊不变色）', en: 'Neutral (pH ≈ 7)' } },
      { reagent: 'Conj. Acid pKa', reacts: false, detail: { zh: 'pKa ≈ −0.5（几乎无碱性）', en: 'pKa ≈ −0.5 (virtually non-basic)' } },
    ],
  },
];

// Horizontal hexagon helper centered at (cx, cy) with C-1 on the LEFT (180 deg) and C-4 on the RIGHT (0 deg)
function makeHorizHexPoints(cx: number, cy: number, r: number): string {
  return [180, -120, -60, 0, 60, 120]
    .map((deg) => {
      const rad = (deg * Math.PI) / 180;
      return `${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`;
    })
    .join(' ');
}

export const DiazoniumAzoMechanismLab: React.FC = () => {
  const { lang, pick } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);

  const [tab, setTab] = useState<DiazoniumTab>('diazotisation');

  // Tab 1 state
  const [tempC, setTempC] = useState<number>(5);

  // Tab 2 state
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Tab 3 state
  const [abMode, setAbMode] = useState<AcidBaseMode>('acidity');
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<string>('ch2clcooh');

  const isStable = tempC < 10;
  const isThreshold = tempC === 10;
  const isDecomposing = tempC > 10;

  const currentStep = COUPLING_STEPS[stepIdx];
  const speciesList = abMode === 'acidity' ? ACID_SPECIES : BASE_SPECIES;
  const selectedSpecies =
    speciesList.find((s) => s.id === selectedSpeciesId) ?? speciesList[0];

  // Auto-play stepping for Tab 2
  useEffect(() => {
    if (!isPlaying || tab !== 'coupling') return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= 3) {
          setIsPlaying(false);
          return 3;
        }
        return prev + 1;
      });
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isPlaying, tab]);

  const bubbleTweensRef = useRef<gsap.core.Tween[]>([]);

  // Pause infinite N2 bubble tweens when scrolled out of view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const paused = !entry.isIntersecting;
        bubbleTweensRef.current.forEach((tw) => tw.paused(paused));
      },
      { threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // GSAP animations for Tab 1 (N2 bubbles), Tab 2 (curly arrows + chromophore), Tab 3 (bars + orbital arrows)
  useGSAP(
    () => {
      bubbleTweensRef.current = [];
      const mm = gsap.matchMedia();
      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
          normal: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const reduce = Boolean(context.conditions?.reduceMotion);

          // Tab 1: N2 bubble rise when T > 10 C
          if (tab === 'diazotisation' && isDecomposing) {
            const bubbles = containerRef.current?.querySelectorAll('.diazo-n2-bubble');
            if (bubbles && bubbles.length > 0) {
              if (reduce) {
                gsap.set(bubbles, { opacity: 0.78, y: 0 });
              } else {
                const speed = Math.max(0.75, 1.9 - (tempC - 10) * 0.02);
                bubbles.forEach((b, i) => {
                  bubbleTweensRef.current.push(
                    gsap.fromTo(
                      b,
                      { y: 12, opacity: 0 },
                      {
                        y: -74,
                        opacity: 0.9,
                        duration: speed + (i % 3) * 0.2,
                        delay: i * 0.17,
                        repeat: -1,
                        ease: 'sine.out',
                      }
                    )
                  );
                });
              }
            }
          }

          // Tab 2 & Tab 3: Curly arrows
          const arrows = containerRef.current?.querySelectorAll<SVGPathElement>('.diazo-curly-arrow');
          arrows?.forEach((path, idx) => {
            const len = path.getTotalLength ? path.getTotalLength() : 120;
            gsap.set(path, { strokeDasharray: len, strokeDashoffset: reduce ? 0 : len, opacity: 1 });
            if (!reduce) {
              gsap.to(path, {
                strokeDashoffset: 0,
                duration: 0.72,
                delay: idx * 0.2,
                ease: 'power2.out',
              });
            }
          });

          // Tab 2: Chromophore highlight pulse
          const chromophore = containerRef.current?.querySelector('.azo-chromophore-glow');
          if (chromophore) {
            gsap.fromTo(
              chromophore,
              { opacity: reduce ? 0.85 : 0.2 },
              { opacity: 0.9, duration: reduce ? 0 : 0.65, ease: 'power2.out' }
            );
          }

          // Tab 3: Strength bar animation on mode switch
          const bars = containerRef.current?.querySelectorAll('.ab-strength-bar');
          if (bars && bars.length > 0 && !reduce) {
            gsap.fromTo(
              bars,
              { scaleX: 0.25, transformOrigin: '0% 50%' },
              { scaleX: 1, duration: 0.42, stagger: 0.04, ease: 'power2.out' }
            );
          }

          const fades = containerRef.current?.querySelectorAll('.diazo-fade');
          if (fades && fades.length > 0) {
            gsap.fromTo(
              fades,
              { y: reduce ? 0 : 5, opacity: reduce ? 1 : 0 },
              { y: 0, opacity: 1, duration: reduce ? 0 : 0.3, ease: 'power2.out' }
            );
          }
        }
      );
      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [tab, isDecomposing, stepIdx, abMode, selectedSpeciesId] }
  );

  // Tab 1 SVG: Ice/Warm Flask + Thermometer + Structural Fate
  const renderDiazotisationSvg = () => {
    // Thermometer column geometry: y=214 (0 C) up to y=64 (60 C) => 2.5 px per deg C
    const thermoBottom = 214;
    const thermoTop = 64;
    const mercuryY = thermoBottom - (tempC / 60) * (thermoBottom - thermoTop);
    const thresholdY = thermoBottom - (10 / 60) * (thermoBottom - thermoTop); // 189

    const bathColor = isStable
      ? 'var(--accent-energetics-cool)'
      : isThreshold
        ? 'var(--accent-warn)'
        : 'var(--accent-err)';

    const hexPts = makeHorizHexPoints(294, 128, 36);

    return (
      <svg
        viewBox="0 0 520 264"
        role="img"
        aria-label={lang === 'zh' ? '重氮化反应与温度稳定阈值实验台' : 'Diazotisation and temperature stability bench'}
      >
        {/* Left Reaction Bath + Flask */}
        <g>
          {/* Ice Bath / Water Bath Vessel */}
          <rect
            x="24"
            y="148"
            width="136"
            height="84"
            rx="12"
            fill={bathColor}
            fillOpacity="0.13"
            stroke={bathColor}
            strokeWidth="1.4"
          />
          {/* Ice Cubes when T < 10 C */}
          {isStable && (
            <g opacity="0.85">
              <rect x="34" y="160" width="18" height="14" rx="3" fill="var(--bg-solid)" stroke="var(--accent-energetics-cool)" strokeWidth="1.1" transform="rotate(-10 43 167)" />
              <rect x="130" y="162" width="18" height="14" rx="3" fill="var(--bg-solid)" stroke="var(--accent-energetics-cool)" strokeWidth="1.1" transform="rotate(12 139 169)" />
              <rect x="38" y="204" width="16" height="13" rx="3" fill="var(--bg-solid)" stroke="var(--accent-energetics-cool)" strokeWidth="1.1" transform="rotate(8 46 210)" />
              <rect x="132" y="202" width="16" height="13" rx="3" fill="var(--bg-solid)" stroke="var(--accent-energetics-cool)" strokeWidth="1.1" transform="rotate(-8 140 208)" />
            </g>
          )}
          {/* Thermal Heat Waves when T > 10 C */}
          {isDecomposing && (
            <g stroke="var(--accent-err)" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.72">
              <path d="M 54 244 Q 60 238 66 244 T 78 244" />
              <path d="M 86 244 Q 92 238 98 244 T 110 244" />
              <path d="M 118 244 Q 124 238 130 244 T 142 244" />
            </g>
          )}

          {/* Conical Flask Silhouette */}
          <path
            d="M 80 76 L 80 120 L 50 198 Q 48 214 64 214 L 120 214 Q 136 214 134 198 L 104 120 L 104 76 Z"
            fill="var(--bg-solid)"
            fillOpacity="0.86"
            stroke="var(--rule-strong)"
            strokeWidth="1.8"
          />
          {/* Solution inside flask */}
          <path
            d="M 62 168 L 52 198 Q 51 211 64 211 L 120 211 Q 133 211 132 198 L 122 168 Z"
            fill={isStable ? 'var(--accent-soft)' : 'var(--accent-warn-soft)'}
            stroke={isStable ? 'var(--accent)' : 'var(--accent-warn)'}
            strokeWidth="0.9"
          />
          {/* Flask Rim */}
          <rect x="74" y="72" width="36" height="6" rx="3" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.3" />

          {/* Rising N2(g) Bubbles when T > 10 C */}
          {isDecomposing && (
            <g>
              {[
                { cx: 78, cy: 196, r: 3.4 },
                { cx: 92, cy: 186, r: 4.1 },
                { cx: 106, cy: 198, r: 3.2 },
                { cx: 88, cy: 162, r: 3.8 },
                { cx: 96, cy: 144, r: 3.5 },
              ].map((b, i) => (
                <circle
                  key={i}
                  className="diazo-n2-bubble"
                  cx={b.cx}
                  cy={b.cy}
                  r={b.r}
                  fill="var(--accent-err-soft)"
                  stroke="var(--accent-err)"
                  strokeWidth="1.3"
                />
              ))}
              <text
                x="92"
                y="56"
                textAnchor="middle"
                fill="var(--accent-err)"
                fontFamily="var(--font-mono)"
                fontSize="11.5"
                fontWeight="700"
              >
                N₂(g) ↑
              </text>
            </g>
          )}

          {/* Bath Label */}
          <text x="92" y="256" textAnchor="middle" fill={bathColor} fontFamily="var(--font-mono)" fontSize="10.2" fontWeight="700">
            {isStable
              ? lang === 'zh'
                ? '冰浴控温 (< 10 °C)'
                : 'ICE BATH (< 10 °C)'
              : isThreshold
                ? lang === 'zh'
                  ? '10 °C 临界阈值'
                  : '10 °C THRESHOLD'
                : lang === 'zh'
                  ? '升温热解 (> 10 °C)'
                  : 'THERMAL DECOMPOSITION'}
          </text>

          {/* Thermometer Column */}
          <rect x="176" y={thermoTop - 6} width="12" height={thermoBottom - thermoTop + 12} rx="6" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.3" />
          <rect
            x="179"
            y={mercuryY}
            width="6"
            height={thermoBottom - mercuryY + 4}
            rx="3"
            fill={bathColor}
          />
          <circle cx="182" cy={thermoBottom + 10} r="9" fill={bathColor} stroke="var(--bg-solid)" strokeWidth="1.5" />

          {/* 10 °C Threshold Marker */}
          <line x1="168" y1={thresholdY} x2="206" y2={thresholdY} stroke="var(--accent-warn)" strokeWidth="1.6" strokeDasharray="3 2" />
          <text x="208" y={thresholdY + 3} fill="var(--accent-warn)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
            10°C
          </text>
          <text x="182" y="46" textAnchor="middle" fill={bathColor} fontFamily="var(--font-mono)" fontSize="12.5" fontWeight="700">
            {tempC} °C
          </text>
        </g>

        {/* Right Molecular Fate Box */}
        <g>
          <rect
            x="234"
            y="18"
            width="274"
            height="226"
            rx="12"
            fill="var(--bg-solid)"
            stroke={bathColor}
            strokeWidth="1.35"
          />
          <text
            x="371"
            y="40"
            textAnchor="middle"
            fill={bathColor}
            fontFamily="var(--font-mono)"
            fontSize="10.6"
            fontWeight="700"
          >
            {isStable
              ? lang === 'zh'
                ? '稳定苯重氮盐 · 可直接偶联'
                : 'INTACT DIAZONIUM ION · READY TO COUPLE'
              : isThreshold
                ? lang === 'zh'
                  ? '10 °C 稳定极限 · 需降温保活'
                  : '10 °C LIMIT · COOL TO PRESERVE N⁺≡N'
                : lang === 'zh'
                  ? '热解失氮 · 生成苯酚 + N₂(g) + HCl'
                  : 'DECOMPOSED · PHENOL + N₂(g) + HCl'}
          </text>

          {/* Benzene Ring */}
          <polygon points={hexPts} fill="none" stroke="var(--ink)" strokeWidth="2.1" />
          <circle cx="294" cy="128" r="21" fill="none" stroke="var(--ink)" strokeWidth="1.8" />

          {!isDecomposing ? (
            <g className="diazo-fade">
              {/* Intact C-N+≡N triple bond */}
              <line
                x1="330"
                y1="128"
                x2="362"
                y2="128"
                stroke={isThreshold ? 'var(--accent-warn)' : 'var(--ink)'}
                strokeWidth="2.1"
                strokeDasharray={isThreshold ? '4 3' : undefined}
              />
              <text x="374" y="133" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">
                N⁺
              </text>
              {/* Triple bond N≡N */}
              <line x1="388" y1="121" x2="424" y2="121" stroke="var(--accent)" strokeWidth="2.1" />
              <line x1="388" y1="128" x2="424" y2="128" stroke="var(--accent)" strokeWidth="2.1" />
              <line x1="388" y1="135" x2="424" y2="135" stroke="var(--accent)" strokeWidth="2.1" />
              <text x="436" y="133" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">
                N
              </text>
              <text x="474" y="133" textAnchor="middle" fill="var(--ink-secondary)" fontFamily="var(--font-mono)" fontSize="14" fontWeight="600">
                Cl⁻
              </text>
              <text x="406" y="106" textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
                {lang === 'zh' ? '完整三键 N⁺≡N' : 'Intact N⁺≡N'}
              </text>
              <text x="371" y="198" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11.2" fontWeight="600">
                C₆H₅NH₂ + HNO₂ + HCl → C₆H₅N₂⁺Cl⁻ + 2H₂O
              </text>
              <text x="371" y="220" textAnchor="middle" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11">
                {lang === 'zh'
                  ? '原位反应：NaNO₂ + HCl → HNO₂ + NaCl'
                  : 'In situ nitrous acid: NaNO₂ + HCl → HNO₂ + NaCl'}
              </text>
            </g>
          ) : (
            <g className="diazo-fade">
              {/* Phenol C6H5-OH */}
              <line x1="330" y1="128" x2="362" y2="128" stroke="var(--ink)" strokeWidth="2.1" />
              <text x="368" y="134" fill="var(--accent-warn)" fontFamily="var(--font-mono)" fontSize="16" fontWeight="700">
                OH
              </text>
              <text x="314" y="182" textAnchor="middle" fill="var(--accent-warn)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
                {lang === 'zh' ? 'Phenol (苯酚)' : 'Phenol'}
              </text>

              {/* Escaping N≡N gas */}
              <rect x="406" y="78" width="88" height="36" rx="9" fill="color-mix(in srgb, var(--accent-err) 12%, var(--bg-solid))" stroke="var(--accent-err)" strokeWidth="1.25" />
              <text x="450" y="101" textAnchor="middle" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="13.5" fontWeight="700">
                + N≡N(g) ↑
              </text>
              {/* HCl(aq) */}
              <text x="450" y="142" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="13" fontWeight="600">
                + HCl(aq)
              </text>

              <text x="371" y="206" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10.8" fontWeight="600">
                C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂↑ + HCl
              </text>
              <text x="371" y="226" textAnchor="middle" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="10.8">
                {lang === 'zh'
                  ? '强放热释放极稳定 N≡N 三键气体，无法再偶联'
                  : 'Stable N≡N gas escapes rapidly; diazonium salt is consumed'}
              </text>
            </g>
          )}
        </g>
      </svg>
    );
  };

  // Tab 2 SVG: 4-Step Electrophilic Azo Coupling Curly-Arrow Studio
  const renderCouplingSvg = () => {
    const cx1 = 132;
    const cy1 = 134;
    const r1 = 44;
    const ring1Pts = makeHorizHexPoints(cx1, cy1, r1);
    // C-1 is left vertex (88, 134), C-4 is right vertex (176, 134)
    const c1x = cx1 - r1;
    const c4x = cx1 + r1;

    // Horseshoe arc centered at (132, 134), radius 26, open directly toward C-4 (right, 0 deg)
    // Start +42 deg -> clockwise -> -42 deg
    const hsR = 26;
    const hsDx = Number((hsR * Math.cos((42 * Math.PI) / 180)).toFixed(1));
    const hsDy = Number((hsR * Math.sin((42 * Math.PI) / 180)).toFixed(1));
    const horseshoeD = `M ${(cx1 + hsDx).toFixed(1)} ${(cy1 + hsDy).toFixed(1)} A ${hsR} ${hsR} 0 1 1 ${(cx1 + hsDx).toFixed(1)} ${(cy1 - hsDy).toFixed(1)}`;

    // Second phenyl ring (right)
    const cx2 = stepIdx === 3 ? 392 : 416;
    const cy2 = stepIdx === 3 ? 134 : 128;
    const r2 = 38;
    const ring2Pts = makeHorizHexPoints(cx2, cy2, r2);

    return (
      <svg viewBox="0 0 510 264" role="img" aria-label={pick(currentStep.title)}>
        <defs>
          <marker
            id="azo-curly-head"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent)" />
          </marker>
          <marker
            id="azo-ok-head"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent-ok)" />
          </marker>
        </defs>

        {/* Top Condition Tag */}
        <rect x="14" y="10" width="212" height="24" rx="12" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1" />
        <text x="120" y="26" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="10.2" fontWeight="700">
          {lang === 'zh' ? 'NaOH(aq) 碱性 · 冰浴 < 10 °C' : 'NaOH(aq) alkaline · Ice bath < 10 °C'}
        </text>

        {/* Step 4 Extended Conjugated Chromophore Highlight */}
        {stepIdx === 3 && (
          <g className="azo-chromophore-glow">
            <rect
              x="76"
              y="76"
              width="368"
              height="116"
              rx="58"
              fill="var(--accent-warn-soft)"
              stroke="var(--accent-warn)"
              strokeWidth="1.6"
              strokeDasharray="6 4"
            />
          </g>
        )}

        {/* Left Phenoxide / Phenol Benzene Ring */}
        <polygon points={ring1Pts} fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />

        {/* C-1 Oxygen Substituent on Left */}
        <line x1={c1x} y1={cy1} x2={c1x - 28} y2={cy1} stroke="var(--ink)" strokeWidth="2.1" />
        <text
          x={c1x - 34}
          y={cy1 + 5}
          textAnchor="end"
          fill={stepIdx === 3 ? 'var(--accent-warn)' : 'var(--accent-ok)'}
          fontFamily="var(--font-mono)"
          fontSize="15"
          fontWeight="700"
        >
          {stepIdx === 3 ? 'HO' : '⁻O'}
        </text>

        {/* Full π Circle (Steps 1, 2, 4) vs Open Horseshoe (Step 3) */}
        {stepIdx !== 2 ? (
          <circle
            cx={cx1}
            cy={cy1}
            r="26"
            fill="none"
            stroke={stepIdx === 3 ? 'var(--accent-warn)' : 'var(--ink)'}
            strokeWidth="2.1"
          />
        ) : (
          <g>
            <path d={horseshoeD} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
            <text x={cx1 - 2} y={cy1 + 7} textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="20" fontWeight="700">
              +
            </text>
          </g>
        )}

        {/* C-4 Highlight Halo */}
        <circle
          cx={c4x}
          cy={cy1}
          r="10.5"
          fill={
            stepIdx === 2
              ? 'color-mix(in srgb, var(--accent-warn) 15%, var(--bg-solid))'
              : 'color-mix(in srgb, var(--accent-ok) 15%, var(--bg-solid))'
          }
          stroke={stepIdx === 2 ? 'var(--accent-warn)' : 'var(--accent-ok)'}
          strokeWidth="1.6"
        />
        <text
          x={c4x + 6}
          y={cy1 - 17}
          textAnchor="start"
          fill={stepIdx === 2 ? 'var(--accent-warn)' : 'var(--accent-ok)'}
          stroke="var(--bg-solid)"
          strokeWidth={3}
          paintOrder="stroke"
          strokeLinejoin="round"
          fontFamily="var(--font-mono)"
          fontSize="10.5"
          fontWeight="700"
        >
          {stepIdx === 2 ? 'C-4 (sp³)' : 'C-4'}
        </text>

        {/* STEP 1: Phenoxide Activation + Approaching Diazonium */}
        {stepIdx === 0 && (
          <g>
            {/* O- lone pair dots */}
            <circle cx={c1x - 42} cy={cy1 - 16} r="2.3" fill="var(--accent-ok)" />
            <circle cx={c1x - 34} cy={cy1 - 16} r="2.3" fill="var(--accent-ok)" />
            {/* Delocalisation push arrow from O- into ring */}
            <path
              className="diazo-curly-arrow"
              d={`M ${c1x - 32} ${cy1 - 20} Q ${c1x - 6} ${cy1 - 44} ${cx1 - 14} ${cy1 - 18}`}
              fill="none"
              stroke="var(--accent-ok)"
              strokeWidth="2.1"
              markerEnd="url(#azo-ok-head)"
            />
            <text
              x={c4x + 6}
              y={cy1 + 26}
              textAnchor="start"
              fill="var(--accent-ok)"
              stroke="var(--bg-solid)"
              strokeWidth={3}
              paintOrder="stroke"
              strokeLinejoin="round"
              fontFamily="var(--font-mono)"
              fontSize="10.8"
              fontWeight="700"
            >
              δ⁻ (para)
            </text>

            {/* Approaching N≡N+-Ph on right */}
            <text x="278" y="133" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">
              N
            </text>
            <line x1="290" y1="122" x2="322" y2="122" stroke="var(--accent)" strokeWidth="2.1" />
            <line x1="290" y1="128" x2="322" y2="128" stroke="var(--accent)" strokeWidth="2.1" />
            <line x1="290" y1="134" x2="322" y2="134" stroke="var(--accent)" strokeWidth="2.1" />
            <text x="336" y="133" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">
              N⁺
            </text>
            <line x1="348" y1="128" x2={cx2 - r2} y2={cy2} stroke="var(--ink)" strokeWidth="2" />
            <polygon points={ring2Pts} fill="none" stroke="var(--ink)" strokeWidth="2" />
            <circle cx={cx2} cy={cy2} r="22" fill="none" stroke="var(--ink)" strokeWidth="1.8" />

            <text x="292" y="218" textAnchor="middle" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.5">
              {lang === 'zh'
                ? 'O⁻ 孤对电子入环活化 4-位，吸引弱亲电试剂 C₆H₅–N⁺≡N'
                : 'O⁻ lone pair activates C-4 so weak electrophile C₆H₅–N⁺≡N can couple'}
            </text>
          </g>
        )}

        {/* STEP 2: π Ring Attacks Terminal N + One N≡N π Bond Moves to Central N+ */}
        {stepIdx === 1 && (
          <g>
            {/* Diazonium ion positioned for attack */}
            <text x="266" y="133" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="16" fontWeight="700">
              N
            </text>
            <line x1="278" y1="122" x2="314" y2="122" stroke="var(--accent)" strokeWidth="2.1" />
            <line x1="278" y1="128" x2="314" y2="128" stroke="var(--accent)" strokeWidth="2.1" />
            <line x1="278" y1="134" x2="314" y2="134" stroke="var(--accent)" strokeWidth="2.1" />
            <text x="328" y="133" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="16" fontWeight="700">
              N⁺
            </text>
            <line x1="341" y1="128" x2={cx2 - r2} y2={cy2} stroke="var(--ink)" strokeWidth="2" />
            <polygon points={ring2Pts} fill="none" stroke="var(--ink)" strokeWidth="2" />
            <circle cx={cx2} cy={cy2} r="22" fill="none" stroke="var(--ink)" strokeWidth="1.8" />

            {/* Arrow 1: Phenoxide π ring to terminal N */}
            <path
              className="diazo-curly-arrow"
              d="M 152 120 Q 204 78 256 122"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.4"
              strokeLinecap="round"
              markerEnd="url(#azo-curly-head)"
            />
            {/* Arrow 2: Top N≡N π bond onto central N+ */}
            <path
              className="diazo-curly-arrow"
              d="M 296 120 Q 312 94 326 114"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.4"
              strokeLinecap="round"
              markerEnd="url(#azo-curly-head)"
            />

            <text x="266" y="164" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="10.2" fontWeight="700">
              {lang === 'zh' ? '末端 N 受进攻' : 'Terminal N'}
            </text>
            <text x="278" y="218" textAnchor="middle" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.5">
              {lang === 'zh'
                ? '弯箭头 1：π 环 → 末端 N；弯箭头 2：N≡N π 键 → 中央 N⁺'
                : 'Arrow 1: π ring → terminal N; Arrow 2: N≡N π bond → central N⁺'}
            </text>
          </g>
        )}

        {/* STEP 3: Horseshoe Intermediate Open Toward C-4 + Alkaline OH- Deprotonation */}
        {stepIdx === 2 && (
          <g>
            {/* C-4 to N=N-Ph upper-right bond */}
            <line x1={c4x} y1={cy1} x2="220" y2="112" stroke="var(--ink)" strokeWidth="2.1" />
            <text x="230" y="114" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">
              N
            </text>
            {/* N=N double bond */}
            <line x1="242" y1="108" x2="278" y2="124" stroke="var(--accent)" strokeWidth="2.1" />
            <line x1="239" y1="115" x2="275" y2="131" stroke="var(--accent)" strokeWidth="2.1" />
            <text x="288" y="134" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">
              N
            </text>
            {/* N to second phenyl ring */}
            <line x1="300" y1="128" x2={cx2 - r2} y2={cy2} stroke="var(--ink)" strokeWidth="2" />
            <polygon points={ring2Pts} fill="none" stroke="var(--ink)" strokeWidth="2" />
            <circle cx={cx2} cy={cy2} r="22" fill="none" stroke="var(--ink)" strokeWidth="1.8" />

            {/* C-4 to H lower-right bond */}
            <line x1={c4x} y1={cy1} x2="210" y2="174" stroke="var(--ink)" strokeWidth="2.1" />
            <text x="220" y="185" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="700">
              H
            </text>

            {/* OH- base abstracting H -> H2O */}
            <circle cx="256" cy="206" r="2.3" fill="var(--accent-ok)" />
            <circle cx="256" cy="214" r="2.3" fill="var(--accent-ok)" />
            <text x="278" y="216" textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="700">
              OH⁻
            </text>

            {/* Arrow 3: OH- lone pair abstracts H */}
            <path
              className="diazo-curly-arrow"
              d="M 251 208 Q 246 190 230 184"
              fill="none"
              stroke="var(--accent-ok)"
              strokeWidth="2.3"
              strokeLinecap="round"
              markerEnd="url(#azo-ok-head)"
            />
            {/* Arrow 4: C-H bond flows back into horseshoe ring */}
            <path
              className="diazo-curly-arrow"
              d="M 193 154 Q 178 172 155 144"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.4"
              strokeLinecap="round"
              markerEnd="url(#azo-curly-head)"
            />

            {/* H2O Product Cue */}
            <rect x="334" y="196" width="158" height="30" rx="9" fill="color-mix(in srgb, var(--accent-ok) 12%, var(--bg-solid))" stroke="var(--accent-ok)" strokeWidth="1.2" />
            <text x="413" y="215" textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
              {lang === 'zh' ? '碱性去质子 → + H₂O' : 'Alkaline step → + H₂O'}
            </text>
          </g>
        )}

        {/* STEP 4: Final Conjugated Azo Dye */}
        {stepIdx === 3 && (
          <g className="diazo-fade">
            {/* Trans -N=N- bridge */}
            <line x1={c4x} y1={cy1} x2="220" y2="118" stroke="var(--accent-warn)" strokeWidth="2.3" />
            <text x="232" y="121" textAnchor="middle" fill="var(--accent-warn)" fontFamily="var(--font-mono)" fontSize="16" fontWeight="700">
              N
            </text>
            <line x1="244" y1="117" x2="286" y2="143" stroke="var(--accent-warn)" strokeWidth="2.3" />
            <line x1="240" y1="124" x2="282" y2="150" stroke="var(--accent-warn)" strokeWidth="2.3" />
            <text x="296" y="156" textAnchor="middle" fill="var(--accent-warn)" fontFamily="var(--font-mono)" fontSize="16" fontWeight="700">
              N
            </text>
            <line x1="308" y1="149" x2={cx2 - r2} y2={cy2} stroke="var(--accent-warn)" strokeWidth="2.3" />

            <polygon points={ring2Pts} fill="none" stroke="var(--ink)" strokeWidth="2.2" />
            <circle cx={cx2} cy={cy2} r="22" fill="none" stroke="var(--accent-warn)" strokeWidth="2.1" />

            {/* Dye Chromophore Label */}
            <rect x="66" y="206" width="378" height="44" rx="10" fill="color-mix(in srgb, var(--accent-warn) 12%, var(--bg-solid))" stroke="var(--accent-warn)" strokeWidth="1.35" />
            <text x="255" y="224" textAnchor="middle" fill="var(--accent-warn)" fontFamily="var(--font-mono)" fontSize="12.5" fontWeight="700">
              4-hydroxyphenylazobenzene · HO–C₆H₄–N=N–C₆H₅
            </text>
            <text x="255" y="241" textAnchor="middle" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="10.8">
              {lang === 'zh'
                ? '贯穿双苯环与 –N=N– 的延伸共轭发色团 · 鲜艳橙黄色偶氮染料'
                : 'Extended conjugated π chromophore across both rings & –N=N– · Vivid orange-yellow dye'}
            </text>
          </g>
        )}
      </svg>
    );
  };

  // Tab 3 SVG: Orbital / Inductive Arrow Diagram for selected acid or base
  const renderElectronicOrbitalSvg = () => {
    const hexPts = makeHorizHexPoints(124, 84, 34);
    const id = selectedSpecies.id;

    return (
      <svg viewBox="0 0 500 156" role="img" aria-label={pick(selectedSpecies.name)}>
        <defs>
          <marker id="ab-arr-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent-err)" />
          </marker>
          <marker id="ab-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent-ok)" />
          </marker>
          <marker id="ab-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        <rect x="6" y="6" width="488" height="144" rx="10" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.15" />
        <text x="20" y="26" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="10.4" fontWeight="700">
          {lang === 'zh'
            ? `电子效应与轨道图解 · ${selectedSpecies.formula}`
            : `ELECTRONIC EFFECT & ORBITAL DIAGRAM · ${selectedSpecies.formula}`}
        </text>

        {/* Acidity species SVGs */}
        {id === 'ch2clcooh' && (
          <g className="diazo-fade">
            <text x="48" y="92" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">Cl</text>
            <line x1="74" y1="87" x2="112" y2="87" stroke="var(--ink)" strokeWidth="2.1" />
            <text x="120" y="92" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="600">CH₂</text>
            <line x1="158" y1="87" x2="196" y2="87" stroke="var(--ink)" strokeWidth="2.1" />
            <text x="206" y="92" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">C</text>
            <line x1="218" y1="78" x2="246" y2="60" stroke="var(--accent)" strokeWidth="2" />
            <line x1="218" y1="96" x2="246" y2="114" stroke="var(--accent)" strokeWidth="2" />
            <path d="M 248 64 Q 258 87 248 110" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" />
            <text x="256" y="60" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="14.5" fontWeight="700">O</text>
            <text x="256" y="122" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="14.5" fontWeight="700">O⁻</text>
            {/* Strong -I arrows towards Cl */}
            <line x1="190" y1="103" x2="156" y2="103" stroke="var(--accent-err)" strokeWidth="2.1" markerEnd="url(#ab-arr-err)" />
            <line x1="112" y1="103" x2="72" y2="103" stroke="var(--accent-err)" strokeWidth="2.3" markerEnd="url(#ab-arr-err)" />
            <text x="132" y="122" textAnchor="middle" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">strong −I pull</text>
            <text x="304" y="76" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
              {lang === 'zh' ? 'Cl 强 −I 吸电子分散负电荷' : 'Strong −I disperses anion charge'}
            </text>
            <text x="304" y="98" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.2">
              {lang === 'zh' ? '• COO⁻ 共振 + Cl 强拉电子' : '• COO⁻ delocalisation + Cl (−I)'}
            </text>
            <text x="304" y="118" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.2">
              {lang === 'zh' ? '• 削弱 O–H，pKa 降至 2.86' : '• Weakens O–H → pKa = 2.86'}
            </text>
          </g>
        )}

        {id === 'c6h5cooh' && (
          <g className="diazo-fade">
            <polygon points={hexPts} fill="color-mix(in srgb, var(--accent) 11%, var(--bg-solid))" stroke="var(--ink)" strokeWidth="2" />
            <circle cx="124" cy="84" r="19" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
            <line x1="158" y1="84" x2="196" y2="84" stroke="var(--ink)" strokeWidth="2.1" />
            <text x="206" y="89" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">C</text>
            <line x1="218" y1="76" x2="246" y2="58" stroke="var(--accent)" strokeWidth="2" />
            <line x1="218" y1="92" x2="246" y2="110" stroke="var(--accent)" strokeWidth="2" />
            <path d="M 248 62 Q 258 84 248 106" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" />
            <text x="256" y="58" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="14.5" fontWeight="700">O</text>
            <text x="256" y="118" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="14.5" fontWeight="700">O⁻</text>
            <line x1="192" y1="98" x2="162" y2="98" stroke="var(--accent-err)" strokeWidth="1.9" markerEnd="url(#ab-arr-err)" />
            <text x="178" y="114" textAnchor="middle" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="9.8" fontWeight="700">slight −I</text>
            <text x="304" y="76" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
              {lang === 'zh' ? 'sp² 苯环弱 −I + 双氧等价离域' : 'sp² phenyl slight −I + COO⁻ resonance'}
            </text>
            <text x="304" y="98" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.2">
              {lang === 'zh' ? '• 比 CH₃COOH 少 +I 干扰，pKa 4.20' : '• Stronger than CH₃COOH (pKa 4.20)'}
            </text>
          </g>
        )}

        {id === 'ch3cooh' && (
          <g className="diazo-fade">
            <text x="72" y="90" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="600">CH₃</text>
            <line x1="112" y1="85" x2="174" y2="85" stroke="var(--ink)" strokeWidth="2.1" />
            <line x1="118" y1="98" x2="164" y2="98" stroke="var(--accent-ok)" strokeWidth="2" markerEnd="url(#ab-arr-ok)" />
            <text x="142" y="115" textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">mild +I</text>
            <text x="184" y="90" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">C</text>
            <line x1="196" y1="76" x2="228" y2="58" stroke="var(--accent)" strokeWidth="2" />
            <line x1="196" y1="94" x2="228" y2="112" stroke="var(--accent)" strokeWidth="2" />
            <path d="M 230 62 Q 242 85 230 108" fill="none" stroke="var(--accent)" strokeWidth="1.9" strokeDasharray="3 2" />
            <text x="238" y="58" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="14.5" fontWeight="700">O</text>
            <text x="238" y="120" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="14.5" fontWeight="700">O⁻</text>
            <text x="290" y="76" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
              {lang === 'zh' ? '羧酸根双氧等价共振稳定' : 'Equivalent 2-oxygen COO⁻ delocalisation'}
            </text>
            <text x="290" y="98" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.2">
              {lang === 'zh' ? '• 酸性远强于苯酚（可与 Na₂CO₃ 冒泡）' : '• Much stronger than phenol (fizzes Na₂CO₃)'}
            </text>
          </g>
        )}

        {id === 'c6h5oh' && (
          <g className="diazo-fade">
            <polygon points={hexPts} fill="color-mix(in srgb, var(--accent-warn) 12%, var(--bg-solid))" stroke="var(--ink)" strokeWidth="2" />
            <circle cx="124" cy="84" r="19" fill="none" stroke="var(--accent-warn)" strokeWidth="1.8" />
            <line x1="158" y1="84" x2="204" y2="84" stroke="var(--ink)" strokeWidth="2.1" />
            <text x="216" y="90" fill="var(--accent-warn)" fontFamily="var(--font-mono)" fontSize="16" fontWeight="700">O⁻</text>
            <circle cx="218" cy="66" r="2.3" fill="var(--accent)" />
            <circle cx="227" cy="66" r="2.3" fill="var(--accent)" />
            <path
              className="diazo-curly-arrow"
              d="M 216 61 Q 180 42 138 66"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.1"
              markerEnd="url(#ab-arr-acc)"
            />
            <text x="278" y="74" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
              {lang === 'zh' ? 'O⁻ 孤对电子部分离域入苯环 π 环' : 'O⁻ lone pair delocalises into benzene π ring'}
            </text>
            <text x="278" y="96" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.2">
              {lang === 'zh' ? '• 稳定度：CH₃COO⁻ > C₆H₅O⁻ > OH⁻' : '• Stability: RCOO⁻ > C₆H₅O⁻ > OH⁻'}
            </text>
            <text x="278" y="116" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.2">
              {lang === 'zh' ? '• 与 NaOH 反应，与 Na₂CO₃ 无气泡' : '• Reacts with NaOH; no CO₂ with Na₂CO₃'}
            </text>
          </g>
        )}

        {id === 'h2o' && (
          <g className="diazo-fade">
            <text x="108" y="92" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="16" fontWeight="600">H</text>
            <line x1="126" y1="86" x2="176" y2="86" stroke="var(--ink)" strokeWidth="2.2" />
            <circle cx="194" cy="86" r="16" fill="color-mix(in srgb, var(--accent-warn) 13%, var(--bg-solid))" stroke="var(--accent-warn)" strokeWidth="1.5" />
            <text x="194" y="92" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">O⁻</text>
            <text x="260" y="76" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
              {lang === 'zh' ? '中性参照体系（无额外推拉电子效应）' : 'Neutral reference (no +I or π delocalisation)'}
            </text>
            <text x="260" y="98" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.2">
              {lang === 'zh' ? '• OH⁻ 负电荷局域于氧，酸性介于苯酚与乙醇之间' : '• Localised OH⁻ places H₂O between phenol & ethanol'}
            </text>
          </g>
        )}

        {id === 'ch3ch2oh' && (
          <g className="diazo-fade">
            <text x="48" y="92" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="600">CH₃—CH₂</text>
            <line x1="138" y1="86" x2="192" y2="86" stroke="var(--ink)" strokeWidth="2.2" />
            <line x1="142" y1="100" x2="188" y2="100" stroke="var(--accent-ok)" strokeWidth="2.2" markerEnd="url(#ab-arr-ok)" />
            <text x="165" y="118" textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="10.2" fontWeight="700">+I push</text>
            <circle cx="212" cy="86" r="17" fill="color-mix(in srgb, var(--accent-err) 12%, var(--bg-solid))" stroke="var(--accent-err)" strokeWidth="1.7" />
            <text x="212" y="92" textAnchor="middle" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">O⁻</text>
            <text x="268" y="74" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
              {lang === 'zh' ? '乙基 +I 推电子使 O⁻ 负电荷更集中' : 'Ethyl +I intensifies negative charge on O⁻'}
            </text>
            <text x="268" y="96" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.2">
              {lang === 'zh' ? '• CH₃CH₂O⁻ 不稳定、极易夺回 H⁺ → 酸性弱于水' : '• Destabilised ethoxide re-protonates → weaker than H₂O'}
            </text>
          </g>
        )}

        {/* Basicity species SVGs */}
        {id === 'et2nh' && (
          <g className="diazo-fade">
            <text x="64" y="64" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="13.5" fontWeight="600">C₂H₅</text>
            <line x1="112" y1="62" x2="174" y2="82" stroke="var(--ink)" strokeWidth="2.1" />
            <line x1="118" y1="73" x2="164" y2="88" stroke="var(--accent-ok)" strokeWidth="2" markerEnd="url(#ab-arr-ok)" />
            <text x="64" y="114" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="13.5" fontWeight="600">C₂H₅</text>
            <line x1="112" y1="108" x2="174" y2="90" stroke="var(--ink)" strokeWidth="2.1" />
            <line x1="118" y1="120" x2="164" y2="104" stroke="var(--accent-ok)" strokeWidth="2" markerEnd="url(#ab-arr-ok)" />
            <text x="142" y="132" textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">2× (+I)</text>
            <circle cx="198" cy="86" r="19" fill="color-mix(in srgb, var(--accent-ok) 13%, var(--bg-solid))" stroke="var(--accent-ok)" strokeWidth="1.9" />
            <text x="198" y="92" textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="700">NH</text>
            <circle cx="193" cy="60" r="2.8" fill="var(--accent-ok)" />
            <circle cx="203" cy="60" r="2.8" fill="var(--accent-ok)" />
            <text x="256" y="72" fill="var(--accent-ok)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
              {lang === 'zh' ? '双乙基 +I 叠加富集 N 孤对电子（2° 胺最强）' : 'Two +I ethyl groups maximise N lone-pair density (2° strongest)'}
            </text>
            <text x="256" y="94" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.2">
              {lang === 'zh' ? '• 共轭酸 pKa = 11.0 > 乙胺 (10.7) > NH₃ (9.25)' : '• Conjugate-acid pKa 11.0 > EtNH₂ (10.7) > NH₃ (9.25)'}
            </text>
            <text x="256" y="114" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.2">
              {lang === 'zh' ? '• CIE 高频排序：Et₂NH > EtNH₂ > EtCONH₂' : '• CIE Paper 4 ranking: Et₂NH > EtNH₂ > EtCONH₂'}
            </text>
          </g>
        )}

        {id === 'ch3ch2nh2' && (
          <g className="diazo-fade">
            <text x="46" y="92" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="600">CH₃—CH₂</text>
            <line x1="136" y1="86" x2="188" y2="86" stroke="var(--ink)" strokeWidth="2.2" />
            <line x1="140" y1="100" x2="184" y2="100" stroke="var(--accent-ok)" strokeWidth="2.3" markerEnd="url(#ab-arr-ok)" />
            <text x="162" y="118" textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="10.2" fontWeight="700">+I push</text>
            <circle cx="212" cy="86" r="18" fill="color-mix(in srgb, var(--accent-ok) 13%, var(--bg-solid))" stroke="var(--accent-ok)" strokeWidth="1.7" />
            <text x="212" y="92" textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="700">NH₂</text>
            <circle cx="207" cy="61" r="2.7" fill="var(--accent-ok)" />
            <circle cx="217" cy="61" r="2.7" fill="var(--accent-ok)" />
            <text x="246" y="62" fill="var(--accent-ok)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
              {lang === 'zh' ? '单乙基 +I 富集 N 孤对电子' : 'Single ethyl +I enriches N lone pair'}
            </text>
            <text x="246" y="78" fill="var(--accent-ok)" fontFamily="var(--font-sans)" fontSize="10.6" fontWeight="600">
              {lang === 'zh' ? '（1° 胺，强于 NH₃、弱于 Et₂NH）' : '(1° amine, stronger than NH₃, weaker than Et₂NH)'}
            </text>
            <text x="246" y="100" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11">
              {lang === 'zh' ? '• 孤对电子比 NH₃ 更易与 H⁺ 形成配位键' : '• Lone pair more available than NH₃ for H⁺'}
            </text>
            <text x="246" y="119" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11">
              {lang === 'zh' ? '• 同时分散稳定 CH₃CH₂NH₃⁺ 正电荷' : '• Also stabilises CH₃CH₂NH₃⁺ cation'}
            </text>
          </g>
        )}

        {id === 'nh3' && (
          <g className="diazo-fade">
            <text x="130" y="94" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="16" fontWeight="700">H₃N</text>
            <circle cx="164" cy="82" r="2.6" fill="var(--accent)" />
            <circle cx="164" cy="92" r="2.6" fill="var(--accent)" />
            <text x="218" y="76" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
              {lang === 'zh' ? '局域孤对电子基准碱（pKa(NH₄⁺) = 9.25）' : 'Localised lone-pair baseline (pKa(NH₄⁺) = 9.25)'}
            </text>
            <text x="218" y="98" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.2">
              {lang === 'zh' ? '• 无烷基 +I 加强，也无 π 离域削弱' : '• Neither enhanced by +I nor depleted by π overlap'}
            </text>
          </g>
        )}

        {id === 'c6h5nh2' && (
          <g className="diazo-fade">
            <polygon points={hexPts} fill="color-mix(in srgb, var(--accent-warn) 12%, var(--bg-solid))" stroke="var(--ink)" strokeWidth="2" />
            <circle cx="124" cy="84" r="19" fill="none" stroke="var(--accent-warn)" strokeWidth="1.8" />
            <line x1="158" y1="84" x2="196" y2="84" stroke="var(--ink)" strokeWidth="2.1" />
            <text x="204" y="90" fill="var(--accent-warn)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">NH₂</text>
            <circle cx="209" cy="65" r="2.3" fill="var(--accent-err)" />
            <circle cx="218" cy="65" r="2.3" fill="var(--accent-err)" />
            <path
              className="diazo-curly-arrow"
              d="M 208 60 Q 176 42 138 66"
              fill="none"
              stroke="var(--accent-err)"
              strokeWidth="2.1"
              markerEnd="url(#ab-arr-err)"
            />
            <text x="268" y="74" fill="var(--accent-warn)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
              {lang === 'zh' ? 'N 孤对电子离域进入苯环 π 电子云' : 'N lone pair delocalises into benzene π ring'}
            </text>
            <text x="268" y="96" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.2">
              {lang === 'zh' ? '• N 上电子密度下降 → 更难接受 H⁺' : '• Lower electron density on N → weak base'}
            </text>
            <text x="268" y="116" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.2">
              {lang === 'zh' ? '• 同时强烈活化苯环（Br₂(aq) 室温立得白沉）' : '• Simultaneously activates ring to Br₂(aq)'}
            </text>
          </g>
        )}

        {id === 'ch3conh2' && (
          <g className="diazo-fade">
            <text x="44" y="96" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="600">CH₃</text>
            <line x1="80" y1="90" x2="118" y2="90" stroke="var(--ink)" strokeWidth="2.1" />
            <text x="128" y="96" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">C</text>
            <line x1="126" y1="78" x2="126" y2="52" stroke="var(--ink)" strokeWidth="2" />
            <line x1="133" y1="78" x2="133" y2="52" stroke="var(--ink)" strokeWidth="2" />
            <text x="130" y="45" textAnchor="middle" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="700">O</text>
            <line x1="142" y1="90" x2="184" y2="90" stroke="var(--ink)" strokeWidth="2.1" />
            <text x="192" y="96" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">NH₂</text>
            <circle cx="198" cy="70" r="2.3" fill="var(--accent-err)" />
            <circle cx="207" cy="70" r="2.3" fill="var(--accent-err)" />
            {/* Delocalisation from N lone pair into C=O */}
            <path
              className="diazo-curly-arrow"
              d="M 196 66 Q 172 46 144 62"
              fill="none"
              stroke="var(--accent-err)"
              strokeWidth="2.2"
              markerEnd="url(#ab-arr-err)"
            />
            <text x="256" y="74" fill="var(--accent-err)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
              {lang === 'zh' ? 'N 孤对电子强离域入 C=O（中性）' : 'N lone pair delocalises into C=O (neutral)'}
            </text>
            <text x="256" y="96" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.2">
              {lang === 'zh' ? '• 叠加电负性 O 的 −I 抽电子效应' : '• Combined with −I withdrawal by O'}
            </text>
            <text x="256" y="116" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.2">
              {lang === 'zh' ? '• 孤对电子几乎无法捕获 H⁺，水溶液呈中性' : '• Lone pair unavailable to accept H⁺'}
            </text>
          </g>
        )}
      </svg>
    );
  };

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* 3-Tab Mode Switcher */}
      <div className="lab-preset-row">
        <button
          type="button"
          className={`lab-pill${tab === 'diazotisation' ? ' is-active' : ''}`}
          onClick={() => {
            setTab('diazotisation');
            setIsPlaying(false);
          }}
        >
          <Thermometer size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
          {lang === 'zh' ? '1 · 重氮化与 10 °C 温度命运' : '1 · Diazotisation & 10 °C Fate'}
        </button>
        <button
          type="button"
          className={`lab-pill${tab === 'coupling' ? ' is-active' : ''}`}
          onClick={() => setTab('coupling')}
        >
          {lang === 'zh' ? '2 · 偶氮偶联弯箭头工作室' : '2 · Azo Coupling Curly-Arrow Studio'}
        </button>
        <button
          type="button"
          className={`lab-pill${tab === 'acid-base' ? ' is-active' : ''}`}
          onClick={() => {
            setTab('acid-base');
            setIsPlaying(false);
          }}
        >
          {lang === 'zh' ? '3 · 电子效应与酸碱强弱排序' : '3 · Electronic Effects & Acid–Base Strength'}
        </button>
      </div>

      {/* TAB 1: Diazotisation & Temperature Fate */}
      {tab === 'diazotisation' && (
        <div className="lab-split">
          <div className="lab-stage">{renderDiazotisationSvg()}</div>

          <div className="lab-controls">
            <div className="lab-control-group">
              <div className="lab-control-row">
                <span className="lab-control-label">
                  {lang === 'zh' ? '反应体系温度 (0–60 °C)' : 'Reaction Temperature (0–60 °C)'}
                </span>
                <span
                  className="lab-control-val"
                  style={{
                    fontSize: '15px',
                    color: isStable
                      ? 'var(--accent-energetics-cool)'
                      : isThreshold
                        ? 'var(--accent-warn)'
                        : 'var(--accent-err)',
                  }}
                >
                  {tempC} °C
                </span>
              </div>
              <input
                type="range"
                className="chem-slider"
                min={0}
                max={60}
                step={1}
                value={tempC}
                onChange={(e) => setTempC(parseInt(e.target.value, 10))}
                aria-label={lang === 'zh' ? '反应温度' : 'Reaction temperature'}
              />
              <div className="lab-preset-row">
                {[
                  { val: 5, label: lang === 'zh' ? '5 °C（冰浴安全区）' : '5 °C (Ice bath)' },
                  { val: 10, label: lang === 'zh' ? '10 °C（临界阈值）' : '10 °C (Threshold)' },
                  { val: 25, label: lang === 'zh' ? '25 °C（室温分解）' : '25 °C (Room temp)' },
                  { val: 50, label: lang === 'zh' ? '50 °C（温热制酚）' : '50 °C (Warm → Phenol)' },
                ].map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    className={`lab-pill${tempC === preset.val ? ' is-active' : ''}`}
                    onClick={() => setTempC(preset.val)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-readout-grid">
              <div className="lab-readout">
                <span className="lab-readout-label">
                  {lang === 'zh' ? '当前主要物种' : 'Dominant Product'}
                </span>
                <span
                  className="lab-readout-val"
                  style={{
                    fontSize: '12.8px',
                    color: isStable ? 'var(--accent-ok)' : 'var(--accent-err)',
                  }}
                >
                  {isStable ? 'C₆H₅–N⁺≡N Cl⁻' : isThreshold ? 'C₆H₅N₂⁺ (borderline)' : 'C₆H₅OH + N₂(g) + HCl'}
                </span>
              </div>
              <div className="lab-readout">
                <span className="lab-readout-label">
                  {lang === 'zh' ? '偶氮偶联就绪度' : 'Coupling Readiness'}
                </span>
                <span
                  className="lab-readout-val"
                  style={{
                    fontSize: '12.5px',
                    color: isStable ? 'var(--accent-ok)' : isThreshold ? 'var(--accent-warn)' : 'var(--accent-err)',
                  }}
                >
                  {isStable
                    ? lang === 'zh'
                      ? '可进行偶氮偶联'
                      : 'Ready for azo coupling'
                    : isThreshold
                      ? lang === 'zh'
                        ? '处于 10 °C 临界线'
                        : 'At 10 °C limit'
                      : lang === 'zh'
                        ? '已热解逸出 N₂(g)'
                        : 'Decomposed (N₂ lost)'}
                </span>
              </div>
            </div>

            <div className="lab-control-group">
              <div style={{ fontSize: '12.4px', color: 'var(--ink-secondary)', lineHeight: 1.56 }}>
                <strong style={{ color: 'var(--ink)' }}>
                  {lang === 'zh' ? '标准试剂：' : 'Reagents: '}
                </strong>
                {lang === 'zh'
                  ? 'C₆H₅NH₂ + NaNO₂(aq) + 稀 HCl(aq)（原位生成不稳定的 nitrous acid / nitric(III) acid, HNO₂）。'
                  : 'C₆H₅NH₂ + NaNO₂(aq) + dil. HCl(aq) (generates unstable nitrous acid / nitric(III) acid, HNO₂, in situ).'}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--accent)', marginTop: 6, lineHeight: 1.5 }}>
                <strong>{lang === 'zh' ? 'Sandmeyer 卤代延伸 [拓展 · CIE 9701 不作必考要求]：' : 'Sandmeyer Substitution [Extension · Beyond CIE 9701]: '}</strong>
                {lang === 'zh'
                  ? 'C₆H₅N₂⁺Cl⁻ + CuCl (微热) → C₆H₅Cl + N₂↑；+ KI → C₆H₅I + N₂↑。'
                  : 'C₆H₅N₂⁺Cl⁻ + CuCl (warm) → C₆H₅Cl + N₂↑; + KI → C₆H₅I + N₂↑.'}
              </div>
            </div>

            <div className="lab-caption">
              <strong>{lang === 'zh' ? 'CIE 温控法则：' : 'CIE Temperature Rule: '}</strong>
              {isStable
                ? lang === 'zh'
                  ? '维持 T < 10 °C 使 benzenediazonium chloride（C₆H₅N₂⁺Cl⁻）稳定存留于溶液中，可直接加入碱性苯酚合成鲜艳偶氮染料。'
                  : 'Maintaining T < 10 °C keeps benzenediazonium chloride (C₆H₅N₂⁺Cl⁻) intact for electrophilic coupling with alkaline phenol.'
                : lang === 'zh'
                  ? '温度升至 10 °C 以上时，重氮盐迅速与水反应释放极稳定的 N₂(g) 气泡并生成 phenol 与 HCl(aq)——这正是从 benzene 经硝化、还原、重氮化制备 phenol 的标准路线。'
                  : 'Above 10 °C, aqueous C₆H₅N₂⁺Cl⁻ rapidly hydrolyses to phenol, evolving N₂(g) bubbles and HCl(aq) — the standard synthetic route from phenylamine to phenol.'}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Electrophilic Azo Coupling Curly-Arrow Studio */}
      {tab === 'coupling' && (
        <div className="lab-split">
          <div className="lab-stage">
            {renderCouplingSvg()}
            <div
              className="diazo-fade"
              style={{
                marginTop: 10,
                padding: '10px 12px',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--rule)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11.8px',
                  fontWeight: 600,
                  color: 'var(--accent)',
                  marginBottom: 4,
                }}
              >
                {currentStep.equation}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--ink)', lineHeight: 1.56 }}>
                {pick(currentStep.electronFlow)}
              </div>
            </div>
          </div>

          <div className="lab-controls">
            <div className="lab-control-group">
              <div className="lab-control-row">
                <span className="lab-control-label">
                  {lang === 'zh' ? '偶联机理分步播放' : 'Coupling Step Playback'}
                </span>
                <span className="lab-control-val">{stepIdx + 1} / 4</span>
              </div>
              <div className="lab-preset-row">
                {[0, 1, 2, 3].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`lab-pill${stepIdx === idx ? ' is-active' : ''}`}
                    onClick={() => {
                      setStepIdx(idx);
                      setIsPlaying(false);
                    }}
                  >
                    {lang === 'zh' ? `第 ${idx + 1} 步` : `Step ${idx + 1}`}
                  </button>
                ))}
              </div>
              <div className="lab-preset-row" style={{ marginTop: 4 }}>
                <button
                  type="button"
                  className="lab-pill"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx((s) => Math.max(0, s - 1));
                  }}
                  disabled={stepIdx === 0}
                >
                  <ChevronLeft size={13} style={{ verticalAlign: 'middle' }} />
                  {lang === 'zh' ? '上一步' : 'Prev'}
                </button>
                <button
                  type="button"
                  className={`lab-pill${isPlaying ? ' is-active' : ''}`}
                  onClick={() => {
                    if (stepIdx === 3 && !isPlaying) setStepIdx(0);
                    setIsPlaying((p) => !p);
                  }}
                >
                  {isPlaying ? (
                    <Pause size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  ) : (
                    <Play size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  )}
                  {isPlaying ? (lang === 'zh' ? '暂停' : 'Pause') : lang === 'zh' ? '自动播放' : 'Play'}
                </button>
                <button
                  type="button"
                  className="lab-pill"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx((s) => Math.min(3, s + 1));
                  }}
                  disabled={stepIdx === 3}
                >
                  {lang === 'zh' ? '下一步' : 'Next'}
                  <ChevronRight size={13} style={{ verticalAlign: 'middle' }} />
                </button>
                <button
                  type="button"
                  className="lab-pill"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx(0);
                  }}
                  aria-label={lang === 'zh' ? '重置' : 'Reset'}
                >
                  <RotateCcw size={13} style={{ verticalAlign: 'middle' }} />
                </button>
              </div>
            </div>

            <div className="lab-readout-grid">
              <div className="lab-readout">
                <span className="lab-readout-label">
                  {lang === 'zh' ? '当前阶段' : 'Stage'}
                </span>
                <span className="lab-readout-val" style={{ fontSize: '12.2px' }}>
                  {pick(currentStep.title)}
                </span>
              </div>
              <div className="lab-readout">
                <span className="lab-readout-label">
                  {lang === 'zh' ? 'C-4 杂化与共轭' : 'C-4 Hybridisation'}
                </span>
                <span
                  className="lab-readout-val"
                  style={{
                    fontSize: '12.2px',
                    color: stepIdx === 2 ? 'var(--accent-warn)' : 'var(--accent-ok)',
                  }}
                >
                  {pick(currentStep.hybridisation)}
                </span>
              </div>
            </div>

            <div className="lab-caption">
              <strong>{lang === 'zh' ? 'CIE Paper 4 得分要点：' : 'CIE Mark-Scheme Cue: '}</strong>
              {pick(currentStep.markCue)}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Electronic Effects & Acid-Base Strength Comparator */}
      {tab === 'acid-base' && (
        <div className="lab-split">
          {/* Interactive Bar Ranking + Orbital Arrow SVG */}
          <div className="lab-stage" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700, color: 'var(--accent)' }}>
                {abMode === 'acidity'
                  ? lang === 'zh'
                    ? '相对酸性排序（强 → 弱 · 点击任一条目查看轨道图）'
                    : 'RELATIVE ACIDITY (STRONGEST → WEAKEST · CLICK ANY BAR)'
                  : lang === 'zh'
                    ? '相对碱性排序（强 → 弱 · 点击任一条目查看轨道图）'
                    : 'RELATIVE BASICITY (STRONGEST → WEAKEST · CLICK ANY BAR)'}
              </span>
            </div>

            {/* Interactive Strength Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              {speciesList.map((sp) => {
                const isSel = sp.id === selectedSpecies.id;
                const barColor =
                  sp.effectTone === 'ok'
                    ? 'var(--accent-ok)'
                    : sp.effectTone === 'warn'
                      ? 'var(--accent-warn)'
                      : sp.effectTone === 'err'
                        ? 'var(--accent-err)'
                        : 'var(--accent)';
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => setSelectedSpeciesId(sp.id)}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '94px minmax(0, 1fr) 82px',
                      alignItems: 'center',
                      gap: 10,
                      padding: '7px 10px',
                      borderRadius: 'var(--radius-xs)',
                      background: isSel ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      border: `1.4px solid ${isSel ? 'var(--accent)' : 'var(--rule)'}`,
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        fontWeight: 700,
                        color: isSel ? 'var(--accent)' : 'var(--ink)',
                      }}
                    >
                      {sp.formula}
                    </span>
                    <div
                      style={{
                        height: 11,
                        borderRadius: 999,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--rule)',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        className="ab-strength-bar"
                        style={{
                          width: `${sp.strengthPct}%`,
                          height: '100%',
                          borderRadius: 999,
                          background: barColor,
                          opacity: isSel ? 1 : 0.78,
                        }}
                      />
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10.8px',
                        fontWeight: 600,
                        color: 'var(--ink-secondary)',
                        textAlign: 'right',
                      }}
                    >
                      {sp.metricLabel} {typeof sp.metricValue === 'string' ? sp.metricValue : pick(sp.metricValue)}
                    </span>
                  </button>
                );
              })}
            </div>

            {renderElectronicOrbitalSvg()}
          </div>

          {/* Right Controls & Reagent Test Badges */}
          <div className="lab-controls">
            <div className="lab-control-group">
              <div className="lab-control-row">
                <span className="lab-control-label">
                  {lang === 'zh' ? '切换比较维度' : 'Comparison Scale'}
                </span>
              </div>
              <div className="lab-preset-row">
                <button
                  type="button"
                  className={`lab-pill${abMode === 'acidity' ? ' is-active' : ''}`}
                  onClick={() => {
                    setAbMode('acidity');
                    setSelectedSpeciesId(ACID_SPECIES[0].id);
                  }}
                >
                  {lang === 'zh' ? '酸性排序 (6 种)' : 'Acidity (6 species)'}
                </button>
                <button
                  type="button"
                  className={`lab-pill${abMode === 'basicity' ? ' is-active' : ''}`}
                  onClick={() => {
                    setAbMode('basicity');
                    setSelectedSpeciesId(BASE_SPECIES[0].id);
                  }}
                >
                  {lang === 'zh' ? '碱性排序 (5 种)' : 'Basicity (5 species)'}
                </button>
              </div>
            </div>

            <div className="lab-readout-grid">
              <div className="lab-readout">
                <span className="lab-readout-label">
                  {lang === 'zh' ? '当前选中' : 'Selected'}
                </span>
                <span className="lab-readout-val" style={{ fontSize: '12.5px', color: 'var(--accent)' }}>
                  {pick(selectedSpecies.name)}
                </span>
              </div>
              <div className="lab-readout">
                <span className="lab-readout-label">
                  {selectedSpecies.metricLabel} (298 K)
                </span>
                <span className="lab-readout-val" style={{ fontSize: '13.5px' }}>
                  {typeof selectedSpecies.metricValue === 'string' ? selectedSpecies.metricValue : pick(selectedSpecies.metricValue)}
                </span>
              </div>
            </div>

            {/* Live Reagent Test Badges */}
            <div className="lab-control-group">
              <div className="lab-control-row">
                <span className="lab-control-label">
                  {abMode === 'acidity'
                    ? lang === 'zh'
                      ? '特征试剂鉴别（Na · NaOH · Na₂CO₃）'
                      : 'Diagnostic Reagent Tests (Na · NaOH · Na₂CO₃)'
                    : lang === 'zh'
                      ? '碱性与质子化检验'
                      : 'Basicity & Protonation Tests'}
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {selectedSpecies.tests.map((test) => (
                  <div
                    key={test.reagent}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      padding: '7px 10px',
                      borderRadius: 'var(--radius-xs)',
                      background: test.reacts ? 'var(--accent-ok-soft)' : 'var(--bg-elevated)',
                      border: `1px solid ${test.reacts ? 'var(--accent-ok)' : 'var(--rule)'}`,
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11.8px',
                        fontWeight: 700,
                        color: test.reacts ? 'var(--accent-ok)' : 'var(--ink-muted)',
                      }}
                    >
                      {test.reacts ? <CheckCircle2 size={14} /> : <MinusCircle size={14} />}
                      {test.reagent}
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--ink)', textAlign: 'right' }}>
                      {pick(test.detail)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lab-control-group">
              <div style={{ fontSize: '12.4px', color: 'var(--ink-secondary)', lineHeight: 1.56 }}>
                <strong style={{ color: 'var(--ink)' }}>
                  {lang === 'zh' ? '主导电子效应：' : 'Electronic Effect: '}
                </strong>
                {pick(selectedSpecies.effectTag)}
              </div>
              <div style={{ fontSize: '12.4px', color: 'var(--ink-secondary)', lineHeight: 1.56 }}>
                <strong style={{ color: 'var(--ink)' }}>
                  {lang === 'zh' ? '机理解析：' : 'Explanation: '}
                </strong>
                {pick(selectedSpecies.explanation)}
              </div>
            </div>

            <div className="lab-caption">
              <strong>{lang === 'zh' ? 'CIE 排序口诀：' : 'CIE Ranking Summary: '}</strong>
              {abMode === 'acidity'
                ? 'CH₂ClCOOH > C₆H₅COOH > CH₃COOH > C₆H₅OH > H₂O > CH₃CH₂OH'
                : '(C₂H₅)₂NH > CH₃CH₂NH₂ > NH₃ > C₆H₅NH₂ > CH₃CONH₂'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
