import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useI18n } from '../../../context/I18nContext';
import type { BilingualText } from '../../../types/chemistry';

gsap.registerPlugin(useGSAP);

type AcylMode = 'mechanism' | 'hydrolysis';
type NucleophileId = 'water' | 'methanol' | 'phenol' | 'ammonia' | 'methylamine' | 'dimethylamine';
type HydrolysisCompoundId = 'ch3cocl' | 'c6h5ch2cl' | 'ch3ch2cl' | 'c6h5cl';

interface NucleophileSpec {
  id: NucleophileId;
  formula: string;
  label: BilingualText;
  donorAtom: 'O' | 'N';
  rightGroup: string;
  hasThirdH: boolean;
  thirdGroup?: string;
  productFormula: string;
  productSubstituent: string;
  productName: BilingualText;
  reactionType: BilingualText;
  overallEquation: string;
  excessBaseEquation?: string;
  byproductShort: string;
  observation: BilingualText;
  stepEquations: [string, string, string, string];
  stepDescriptions: [BilingualText, BilingualText, BilingualText, BilingualText];
}

const NUCLEOPHILES: NucleophileSpec[] = [
  {
    id: 'water',
    formula: 'H₂O',
    label: { zh: 'H₂O（水解）', en: 'H₂O (Hydrolysis)' },
    donorAtom: 'O',
    rightGroup: 'H',
    hasThirdH: false,
    productFormula: 'CH₃COOH',
    productSubstituent: 'OH',
    productName: { zh: 'Ethanoic acid（乙酸）', en: 'Ethanoic acid' },
    reactionType: { zh: '室温剧烈水解', en: 'Vigorous hydrolysis at r.t.' },
    overallEquation: 'CH₃COCl + H₂O → CH₃COOH + HCl(g)',
    byproductShort: 'HCl(g) ↑',
    observation: {
      zh: '室温剧烈反应放热，立即产生白雾状 HCl(g) 气体。',
      en: 'Vigorous exothermic reaction at r.t. evolving steamy white fumes of HCl(g).',
    },
    stepEquations: [
      'CH₃C(δ⁺)(=Oδ⁻)Cl(δ⁻)  +  :OH₂',
      'CH₃COCl + H₂O → CH₃C(O⁻)(Cl)(⁺OH₂)',
      'CH₃C(O⁻)(Cl)(⁺OH₂) → CH₃COOH + HCl(g)',
      'CH₃COCl + H₂O → CH₃COOH + HCl(g)',
    ],
    stepDescriptions: [
      {
        zh: '羰基碳同时连接高电负性 =O 与 –Cl，带有强 δ⁺ 偶极；水分子氧原子携带孤对电子作为亲核试剂接近。',
        en: 'Bonded to both electronegative =O and –Cl, the carbonyl C carries a large δ⁺ charge and attracts the lone pair on the oxygen of H₂O.',
      },
      {
        zh: '弯箭头 1 从水分子 O 孤对电子直接指向羰基 C(δ⁺)；弯箭头 2 同步将 C=O 的 π 电子对推至氧原子上形成 O⁻，生成四面体中间体。',
        en: 'Curly arrow 1 goes from the O lone pair directly to carbonyl C(δ⁺) while arrow 2 moves the C=O π bond onto O to form the tetrahedral intermediate.',
      },
      {
        zh: '四面体 sp³ 中间体同步消除：O⁻ 孤对电子回落重建 C=O 双键，C–Cl 键异裂释放 Cl⁻，O–H 键断裂电子对归还 O⁺ 并脱去 H⁺。',
        en: 'In the tetrahedral sp³ intermediate, O⁻ reforms C=O, the C–Cl bond breaks heterolytically to expel Cl⁻, and an O–H bond breaks onto O⁺.',
      },
      {
        zh: '羰基碳恢复平面 sp² 构型，不可逆生成 ethanoic acid（CH₃COOH）与大量白雾状 HCl(g)。',
        en: 'The carbonyl carbon returns to trigonal planar sp², yielding ethanoic acid (CH₃COOH) and steamy white fumes of HCl(g).',
      },
    ],
  },
  {
    id: 'methanol',
    formula: 'CH₃OH',
    label: { zh: 'CH₃OH（酯化）', en: 'CH₃OH (Esterification)' },
    donorAtom: 'O',
    rightGroup: 'CH₃',
    hasThirdH: false,
    productFormula: 'CH₃COOCH₃',
    productSubstituent: 'OCH₃',
    productName: { zh: 'Methyl ethanoate（乙酸甲酯）', en: 'Methyl ethanoate' },
    reactionType: { zh: '室温不可逆酯化', en: 'Irreversible esterification at r.t.' },
    overallEquation: 'CH₃COCl + CH₃OH → CH₃COOCH₃ + HCl(g)',
    byproductShort: 'HCl(g) ↑',
    observation: {
      zh: '室温快速且完全转化，放出白雾状 HCl(g) 并产生果香味酯。',
      en: 'Rapid, complete reaction at r.t. producing fruity methyl ethanoate and steamy white HCl(g) fumes.',
    },
    stepEquations: [
      'CH₃C(δ⁺)(=Oδ⁻)Cl(δ⁻)  +  :O(H)CH₃',
      'CH₃COCl + CH₃OH → CH₃C(O⁻)(Cl)(⁺OHCH₃)',
      'CH₃C(O⁻)(Cl)(⁺OHCH₃) → CH₃COOCH₃ + HCl(g)',
      'CH₃COCl + CH₃OH → CH₃COOCH₃ + HCl(g)',
    ],
    stepDescriptions: [
      {
        zh: 'Ethanoyl chloride 的 C(δ⁺)=O(δ⁻) 与 C(δ⁺)–Cl(δ⁻) 双重吸电子使羰基碳极度缺电子；甲醇 O 孤对电子对准羰基碳接近。',
        en: 'Dual inductive withdrawal by =O and –Cl creates a strongly δ⁺ carbonyl carbon; the methanol oxygen lone pair approaches.',
      },
      {
        zh: '甲醇 O 孤对电子进攻羰基碳形成新的 C–O σ 键，同时 C=O π 键电子对转移到 O 上生成氧负离子四面体中间体。',
        en: 'The methanol O lone pair attacks carbonyl C as the C=O π bond breaks onto O, giving the sp³ tetrahedral intermediate.',
      },
      {
        zh: '三条 CIE 消除弯箭头同步完成：O⁻ 孤对电子重构 C=O，C–Cl 异裂离去 Cl⁻，O–H 键电子对回流至 O⁺ 完成去质子。',
        en: 'Three elimination curly arrows act cleanly: O⁻ lone pair reforms C=O, C–Cl breaks onto Cl, and O–H breaks onto O⁺.',
      },
      {
        zh: '羰基恢复 sp² 杂化，直接得到高产率 methyl ethanoate（CH₃COOCH₃）与白雾 HCl(g)，无需酸催化回流。',
        en: 'Carbonyl sp² geometry is restored in methyl ethanoate (CH₃COOCH₃) alongside HCl(g) fumes, proceeding to completion at r.t.',
      },
    ],
  },
  {
    id: 'phenol',
    formula: 'C₆H₅OH',
    label: { zh: 'C₆H₅OH（中性苯酚制苯酯）', en: 'C₆H₅OH (Neutral Phenol)' },
    donorAtom: 'O',
    rightGroup: 'C₆H₅',
    hasThirdH: false,
    productFormula: 'CH₃COOC₆H₅',
    productSubstituent: 'OC₆H₅',
    productName: { zh: 'Phenyl ethanoate（乙酸苯酯）', en: 'Phenyl ethanoate' },
    reactionType: { zh: '室温直接成苯酯（无需 NaOH）', en: 'Direct phenyl esterification at r.t.' },
    overallEquation: 'CH₃COCl + C₆H₅OH → CH₃COOC₆H₅ + HCl(g)',
    byproductShort: 'HCl(g) ↑',
    observation: {
      zh: '室温直接反应生成 phenyl ethanoate 并放出白雾 HCl(g)（若预先加 NaOH 转为 C₆H₅O⁻ 速率更快且副产 NaCl）。',
      en: 'Reacts directly with neutral phenol at r.t. evolving steamy HCl(g) fumes (converting phenol to C₆H₅O⁻ in NaOH speeds it up further).',
    },
    stepEquations: [
      'CH₃C(δ⁺)(=Oδ⁻)Cl(δ⁻)  +  :O(H)C₆H₅',
      'CH₃COCl + C₆H₅OH → CH₃C(O⁻)(Cl)(⁺OHC₆H₅)',
      'CH₃C(O⁻)(Cl)(⁺OHC₆H₅) → CH₃COOC₆H₅ + HCl(g)',
      'CH₃COCl + C₆H₅OH → CH₃COOC₆H₅ + HCl(g)',
    ],
    stepDescriptions: [
      {
        zh: '虽因苯环共轭使苯酚亲核性弱于脂肪醇，但酰氯羰基碳 δ⁺ 极强，室温仍可直接吸引中性苯酚 O 孤对电子。',
        en: 'Although ring delocalisation weakens phenol as a nucleophile, the strongly δ⁺ acyl carbonyl carbon still attracts the neutral phenol O lone pair.',
      },
      {
        zh: '中性苯酚 O 孤对电子沿弯箭头进攻羰基 C(δ⁺)，C=O π 电子对移向氧生成四面体中间体（9701/41/O/N/23 Q9(b) 真题机理）。',
        en: 'The neutral phenol O lone pair attacks carbonyl C(δ⁺) while the C=O π bond breaks onto O (9701/41/O/N/23 Q9(b) mechanism).',
      },
      {
        zh: 'O⁻ 孤对回落重建 C=O，C–Cl 异裂离去 Cl⁻，同时 O–H 键断裂电子对归还 O⁺ 脱去 H⁺。',
        en: 'O⁻ lone pair reforms C=O, C–Cl breaks heterolytically to Cl⁻, and O–H breaks onto O⁺ to lose H⁺.',
      },
      {
        zh: '生成乙酸苯酯（CH₃COOC₆H₅）与白雾状 HCl(g)（对比羧酸无法直接与苯酚成酯）。',
        en: 'Yields phenyl ethanoate (CH₃COOC₆H₅) and steamy HCl(g) fumes—whereas carboxylic acids cannot esterify phenol directly.',
      },
    ],
  },
  {
    id: 'ammonia',
    formula: 'NH₃',
    label: { zh: 'NH₃（制一级酰胺）', en: 'NH₃ (Primary Amide)' },
    donorAtom: 'N',
    rightGroup: 'H',
    hasThirdH: true,
    productFormula: 'CH₃CONH₂',
    productSubstituent: 'NH₂',
    productName: { zh: 'Ethanamide（乙酰胺）', en: 'Ethanamide' },
    reactionType: { zh: '室温氨解制酰胺', en: 'Ammonolysis at r.t.' },
    overallEquation: 'CH₃COCl + 2NH₃ → CH₃CONH₂ + NH₄Cl(s)',
    excessBaseEquation: 'NH₃ + HCl → NH₄Cl(s)',
    byproductShort: 'HCl → NH₄Cl(s)',
    observation: {
      zh: '剧烈反应生成白色晶体 ethanamide，同时过量 NH₃ 中和 HCl 形成致密白烟 NH₄Cl(s)。',
      en: 'Vigorous reaction forming ethanamide; excess NH₃ immediately neutralises HCl to produce dense white smoke of NH₄Cl(s).',
    },
    stepEquations: [
      'CH₃C(δ⁺)(=Oδ⁻)Cl(δ⁻)  +  :NH₃',
      'CH₃COCl + NH₃ → CH₃C(O⁻)(Cl)(⁺NH₃)',
      'CH₃C(O⁻)(Cl)(⁺NH₃) → CH₃CONH₂ + HCl',
      'CH₃COCl + 2NH₃ → CH₃CONH₂ + NH₄Cl(s)',
    ],
    stepDescriptions: [
      {
        zh: '氨分子中氮原子电负性低于氧原子，孤对电子更易给出，作为强亲核试剂迅速靠近强 δ⁺ 羰基碳。',
        en: 'Ammonia carries an available lone pair on nitrogen and approaches the strongly δ⁺ carbonyl carbon of ethanoyl chloride.',
      },
      {
        zh: 'N 孤对电子沿弯箭头进攻羰基 C(δ⁺) 形成 C–N 键，同时 C=O π 键电子对转移至 O 形成带 O⁻ 与 ⁺NH₃ 的四面体中间体。',
        en: 'The N lone pair attacks carbonyl C while the C=O π pair moves onto O, producing the zwitterionic sp³ intermediate bearing O⁻ and ⁺NH₃.',
      },
      {
        zh: 'O⁻ 孤对电子回落重建 C=O 双键，C–Cl 异裂离去 Cl⁻，N–H 键断裂将电子对归还 N⁺ 释放 H⁺。',
        en: 'O⁻ reforms C=O, the C–Cl bond breaks heterolytically to Cl⁻, and an N–H bond breaks onto N⁺.',
      },
      {
        zh: '产物为一级酰胺 ethanamide（CH₃CONH₂）；消除产生的 HCl 迅速被第二分子过量 NH₃ 中和为白色固体盐 NH₄Cl(s)。',
        en: 'Ethanamide (CH₃CONH₂) is formed; the eliminated HCl is neutralised by excess NH₃ to give white ammonium chloride (NH₄Cl).',
      },
    ],
  },
  {
    id: 'methylamine',
    formula: 'CH₃NH₂',
    label: { zh: 'CH₃NH₂（N-取代酰胺）', en: 'CH₃NH₂ (N-Sub. Amide)' },
    donorAtom: 'N',
    rightGroup: 'CH₃',
    hasThirdH: true,
    productFormula: 'CH₃CONHCH₃',
    productSubstituent: 'NHCH₃',
    productName: { zh: 'N-Methylethanamide（N-甲基乙酰胺）', en: 'N-Methylethanamide' },
    reactionType: { zh: '室温胺解制 N-取代酰胺', en: 'Aminolysis to N-substituted amide' },
    overallEquation: 'CH₃COCl + 2CH₃NH₂ → CH₃CONHCH₃ + CH₃NH₃⁺Cl⁻(s)',
    excessBaseEquation: 'CH₃NH₂ + HCl → CH₃NH₃⁺Cl⁻(s)',
    byproductShort: 'HCl → CH₃NH₃⁺Cl⁻',
    observation: {
      zh: '室温剧烈放热生成 N-methylethanamide，过量 CH₃NH₂ 中和 HCl 生成白色 CH₃NH₃⁺Cl⁻ 盐。',
      en: 'Vigorous reaction at r.t. yielding N-methylethanamide; excess CH₃NH₂ neutralises HCl to form white CH₃NH₃⁺Cl⁻.',
    },
    stepEquations: [
      'CH₃C(δ⁺)(=Oδ⁻)Cl(δ⁻)  +  :NH₂CH₃',
      'CH₃COCl + CH₃NH₂ → CH₃C(O⁻)(Cl)(⁺NH₂CH₃)',
      'CH₃C(O⁻)(Cl)(⁺NH₂CH₃) → CH₃CONHCH₃ + HCl',
      'CH₃COCl + 2CH₃NH₂ → CH₃CONHCH₃ + CH₃NH₃⁺Cl⁻(s)',
    ],
    stepDescriptions: [
      {
        zh: '甲胺受甲基 +I 推电子效应增强，氮孤对电子亲核性比氨更强，直接对准强极化羰基碳 C(δ⁺)。',
        en: 'Methylamine is an even stronger nucleophile than NH₃ due to the +I methyl push; its N lone pair targets carbonyl C(δ⁺).',
      },
      {
        zh: '甲胺 N 孤对电子进攻羰基碳，C=O π 键电子对同步转移到 O 上，生成含 O⁻ 与 ⁺NH₂CH₃ 的 sp³ 四面体中间体。',
        en: 'The N lone pair forms a C–N bond while the C=O π bond moves onto O, creating the sp³ tetrahedral intermediate.',
      },
      {
        zh: 'O⁻ 孤对电子重建 C=O 双键，C–Cl 键异裂释放 Cl⁻，同时 N–H 键断裂将电子对归还 N⁺。',
        en: 'O⁻ reforms the C=O double bond, C–Cl breaks heterolytically to Cl⁻, and an N–H bond breaks onto N⁺.',
      },
      {
        zh: '生成 N-methylethanamide（CH₃CONHCH₃）；释放的 HCl 与第二分子过量 CH₃NH₂ 反应生成甲基氯化铵盐 CH₃NH₃⁺Cl⁻。',
        en: 'N-Methylethanamide (CH₃CONHCH₃) forms; excess CH₃NH₂ neutralises HCl to produce methylammonium chloride (CH₃NH₃⁺Cl⁻).',
      },
    ],
  },
  {
    id: 'dimethylamine',
    formula: '(CH₃)₂NH',
    label: { zh: '(CH₃)₂NH（N,N-二取代酰胺）', en: '(CH₃)₂NH (N,N-Disub. Amide)' },
    donorAtom: 'N',
    rightGroup: 'CH₃',
    hasThirdH: true,
    thirdGroup: 'CH₃',
    productFormula: 'CH₃CON(CH₃)₂',
    productSubstituent: 'N(CH₃)₂',
    productName: { zh: 'N,N-Dimethylethanamide（N,N-二甲基乙酰胺）', en: 'N,N-Dimethylethanamide' },
    reactionType: { zh: '室温仲胺胺解制 N,N-二取代酰胺', en: '2° amine aminolysis to N,N-disub. amide' },
    overallEquation: 'CH₃COCl + 2(CH₃)₂NH → CH₃CON(CH₃)₂ + (CH₃)₂NH₂⁺Cl⁻',
    excessBaseEquation: '(CH₃)₂NH + HCl → (CH₃)₂NH₂⁺Cl⁻',
    byproductShort: 'HCl → (CH₃)₂NH₂⁺Cl⁻',
    observation: {
      zh: '仲胺带两个 +I 甲基，亲核性极强；室温剧烈生成 N,N-dimethylethanamide，过量仲胺中和 HCl 成盐。',
      en: 'Two +I methyl groups make dimethylamine a potent nucleophile, vigorously yielding N,N-dimethylethanamide plus (CH₃)₂NH₂⁺Cl⁻.',
    },
    stepEquations: [
      'CH₃C(δ⁺)(=Oδ⁻)Cl(δ⁻)  +  :NH(CH₃)₂',
      'CH₃COCl + (CH₃)₂NH → CH₃C(O⁻)(Cl)(⁺NH(CH₃)₂)',
      'CH₃C(O⁻)(Cl)(⁺NH(CH₃)₂) → CH₃CON(CH₃)₂ + HCl',
      'CH₃COCl + 2(CH₃)₂NH → CH₃CON(CH₃)₂ + (CH₃)₂NH₂⁺Cl⁻',
    ],
    stepDescriptions: [
      {
        zh: '二甲胺（2° 胺）受两个甲基 +I 推电子作用，N 孤对电子云密度最高，迅速靠近羰基碳 C(δ⁺)。',
        en: 'Dimethylamine (2° amine) has two +I methyl groups enriching the N lone pair as it approaches carbonyl C(δ⁺).',
      },
      {
        zh: 'N 孤对电子进攻羰基 C(δ⁺) 形成 C–N 键，C=O π 键移至 O 形成四面体中间体（氮上仅剩 1 个可脱去的 H）。',
        en: 'The N lone pair attacks carbonyl C(δ⁺) while C=O breaks onto O, forming the tetrahedral intermediate (one N–H remains to eliminate).',
      },
      {
        zh: 'O⁻ 重建 C=O 双键，C–Cl 异裂离去 Cl⁻，N 唯一的 N–H 键断裂完成去质子（叔胺无 N–H 故无法完成此消除）。',
        en: 'O⁻ reforms C=O, Cl⁻ leaves, and the sole N–H bond cleaves onto N⁺ (tertiary amines lack N–H and cannot form amides).',
      },
      {
        zh: '生成 N,N-dimethylethanamide（CH₃CON(CH₃)₂），副产 HCl 被过量二甲胺中和为 (CH₃)₂NH₂⁺Cl⁻。',
        en: 'Produces N,N-dimethylethanamide (CH₃CON(CH₃)₂); excess dimethylamine traps HCl as (CH₃)₂NH₂⁺Cl⁻.',
      },
    ],
  },
];

const STEP_META: {
  title: BilingualText;
  hybridisation: BilingualText;
  markCue: BilingualText;
}[] = [
  {
    title: { zh: '第 1 步 · 亲核接近与偶极标注', en: 'Step 1 · Nucleophilic Approach & Dipoles' },
    hybridisation: { zh: '羰基碳：sp²（平面三角 120°）', en: 'Carbonyl C: sp² (trigonal planar)' },
    markCue: {
      zh: 'CIE 评分点：清晰标注 C(δ⁺)=O(δ⁻) 与 C(δ⁺)–Cl(δ⁻) 偶极，以及亲核原子（:O 或 :N）上的孤对电子。',
      en: 'CIE mark cue: display the C(δ⁺)=O(δ⁻) and C(δ⁺)–Cl(δ⁻) dipoles together with the lone pair on :O or :N.',
    },
  },
  {
    title: { zh: '第 2 步 · 亲核加成（sp² → sp³）', en: 'Step 2 · Nucleophilic Addition (sp² → sp³)' },
    hybridisation: { zh: 'sp² → sp³（亲核加成）', en: 'sp² → sp³ (addition)' },
    markCue: {
      zh: 'CIE 评分点：弯箭头 1 起于 :Nu 孤对电子并直指羰基 C；弯箭头 2 起于 C=O 键并指向 O 原子。',
      en: 'CIE mark cue: arrow 1 starts at the :Nu lone pair and points directly to carbonyl C; arrow 2 starts on the C=O bond and points to O.',
    },
  },
  {
    title: { zh: '第 3 步 · 四面体中间体消除与去质子', en: 'Step 3 · Elimination & Proton Transfer' },
    hybridisation: { zh: 'sp³ 四面体中间体（109.5°）', en: 'sp³ tetrahedral intermediate (109.5°)' },
    markCue: {
      zh: 'CIE 评分点：中间体完整标注 O⁻ 与 Nu⁺ 电荷，三条弯箭头分别为 O⁻ 孤对电子→C–O 键、C–Cl 键→Cl、Nu–H 键→Nu⁺。',
      en: 'CIE mark cue: include both O⁻ and Nu⁺ formal charges plus all three curly arrows (O⁻ lone pair → C=O, C–Cl → Cl, Nu–H → Nu⁺).',
    },
  },
  {
    title: { zh: '第 4 步 · 产物与宏观现象', en: 'Step 4 · Products & Observation' },
    hybridisation: { zh: 'sp³ → sp²（恢复平面羰基）', en: 'sp³ → sp² (carbonyl restored)' },
    markCue: {
      zh: 'CIE 评分点：水/醇反应记白雾 HCl(g)；氨/胺反应写出 1:2 化学计量并指出过量碱中和 HCl 得铵盐白烟。',
      en: 'CIE mark cue: quote steamy HCl(g) fumes for H₂O/ROH, and 1:2 stoichiometry forming an ammonium chloride salt for excess NH₃/RNH₂.',
    },
  },
];

interface HydrolysisSpec {
  id: HydrolysisCompoundId;
  formula: string;
  name: BilingualText;
  rank: string;
  rateLabel: BilingualText;
  pptHeight: number;
  pptOpacity: number;
  animDuration: number;
  animDelay: number;
  hasFumes: boolean;
  observation: BilingualText;
  mechanismLabel: BilingualText;
  electronicReason: BilingualText;
  bondStrength: BilingualText;
  colorVar: string;
}

const HYDROLYSIS_COMPOUNDS: HydrolysisSpec[] = [
  {
    id: 'ch3cocl',
    formula: 'CH₃COCl',
    name: { zh: 'Ethanoyl chloride（乙酰氯）', en: 'Ethanoyl chloride' },
    rank: '#1',
    rateLabel: { zh: '瞬间剧烈（室温）', en: 'Instant (r.t.)' },
    pptHeight: 54,
    pptOpacity: 0.94,
    animDuration: 0.35,
    animDelay: 0,
    hasFumes: true,
    observation: {
      zh: '瞬间生成致密白色 AgCl 沉淀，同时放出大量白雾状 HCl(g)。',
      en: 'Instant dense white AgCl precipitate accompanied by steamy white HCl(g) fumes.',
    },
    mechanismLabel: { zh: '亲核加成-消除（低活化能）', en: 'Nucleophilic addition–elimination' },
    electronicReason: {
      zh: '羰基碳同时受高电负性 =O 与 –Cl 双重吸电子（−I），呈现极强 δ⁺，且平面 sp² 构型无空间阻碍，亲核试剂易于快速加成后消除 Cl⁻。',
      en: 'Carbonyl C is bonded to two strongly electronegative atoms (=O and –Cl), creating an intense δ⁺ charge on an accessible sp² carbon that reacts via rapid addition–elimination.',
    },
    bondStrength: { zh: '极易断裂（最快）', en: 'Cleaves instantaneously (fastest)' },
    colorVar: 'var(--accent)',
  },
  {
    id: 'c6h5ch2cl',
    formula: 'C₆H₅CH₂Cl',
    name: { zh: '(Chloromethyl)benzene（苄基氯 · 拓展）', en: '(Chloromethyl)benzene (Extension)' },
    rank: '#2',
    rateLabel: { zh: '迅速（拓展对比）', en: 'Rapid (Extension)' },
    pptHeight: 40,
    pptOpacity: 0.84,
    animDuration: 0.72,
    animDelay: 0.35,
    hasFumes: false,
    observation: {
      zh: '数秒内迅速析出白色 AgCl 沉淀，速率明显快于普通卤代烷。',
      en: 'Rapid white AgCl precipitate within seconds, noticeably faster than chloroethane.',
    },
    mechanismLabel: { zh: 'SN1（苄基碳正离子共轭稳定）', en: 'SN1 (resonance-stabilised carbocation)' },
    electronicReason: {
      zh: '[拓展 · CIE 33.3.4 必考三类为酰氯、氯代烷与氯苯] –CH₂– 间隔使 Cl 孤对电子独立于苯环，C–Cl 为纯单键；离解生成的苄基碳正离子 C₆H₅CH₂⁺ 正电荷可离域分散至苯环 π 体系，显著降低活化能。',
      en: '[Extension · CIE 33.3.4 core 3 classes: acyl chlorides, chloroalkanes & aryl chlorides] The –CH₂– linker keeps C–Cl a normal single bond; heterolysis forms the benzylic carbocation C₆H₅CH₂⁺, stabilised by delocalisation into the benzene π ring.',
    },
    bondStrength: { zh: '纯 C–Cl 单键，正离子稳定', en: 'Pure C–Cl single bond; stabilised carbocation' },
    colorVar: 'var(--accent-energetics-cool)',
  },
  {
    id: 'ch3ch2cl',
    formula: 'CH₃CH₂Cl',
    name: { zh: 'Chloroethane（氯乙烷）', en: 'Chloroethane' },
    rank: '#3',
    rateLabel: { zh: '缓慢（需加热）', en: 'Slow (requires warming)' },
    pptHeight: 28,
    pptOpacity: 0.68,
    animDuration: 1.45,
    animDelay: 0.9,
    hasFumes: false,
    observation: {
      zh: '在乙醇/AgNO₃(aq) 中加热数分钟后缓慢出现白色 AgCl 沉淀。',
      en: 'Slow white AgCl precipitate develops after warming in aqueous ethanolic AgNO₃.',
    },
    mechanismLabel: { zh: 'SN2 亲核取代（较高活化能）', en: 'SN2 nucleophilic substitution' },
    electronicReason: {
      zh: '碳仅连有一个吸电子 Cl（单重 −I 极化，δ⁺ 远弱于酰氯），且需直接断裂较强的 C–Cl 键经高能五配位过渡态完成取代。',
      en: 'Carbon experiences inductive withdrawal from only one electronegative Cl atom (much smaller δ⁺ than RCOCl), requiring warming to overcome the SN2 barrier.',
    },
    bondStrength: { zh: '普通 C–Cl 单键（~340 kJ mol⁻¹）', en: 'Standard C–Cl single bond (~340 kJ mol⁻¹)' },
    colorVar: 'var(--accent-warn)',
  },
  {
    id: 'c6h5cl',
    formula: 'C₆H₅Cl',
    name: { zh: 'Chlorobenzene（氯苯）', en: 'Chlorobenzene' },
    rank: '#4',
    rateLabel: { zh: '无反应（加热亦无沉淀）', en: 'No precipitate (even hot)' },
    pptHeight: 0,
    pptOpacity: 0,
    animDuration: 0.3,
    animDelay: 0,
    hasFumes: false,
    observation: {
      zh: '溶液保持澄清透明，即使加热回流亦无任何 AgCl 白色沉淀。',
      en: 'Solution remains completely clear with zero AgCl precipitate even on prolonged heating.',
    },
    mechanismLabel: { zh: '抗亲核水解（部分双键 + π 排斥）', en: 'Resistant (partial double bond + π repulsion)' },
    electronicReason: {
      zh: 'Cl 的 3p 孤对电子离域进入苯环 π 体系，使 C–Cl 键获得部分双键性（键长缩短、键能增强）；同时富电子苯环静电排斥来犯亲核试剂。',
      en: 'A 3p lone pair on Cl delocalises into the benzene π ring, giving the C–Cl bond partial double-bond character (shorter and stronger) while the electron-rich ring repels nucleophiles.',
    },
    bondStrength: { zh: '部分双键特征（最强、最短）', en: 'Partial double-bond character (strongest)' },
    colorVar: 'var(--accent-err)',
  },
];

export const AcylAdditionEliminationLab: React.FC = () => {
  const { lang, pick } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<AcylMode>('mechanism');
  const [nucId, setNucId] = useState<NucleophileId>('water');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const [selectedHydro, setSelectedHydro] = useState<HydrolysisCompoundId>('ch3cocl');
  const [hydroRunSerial, setHydroRunSerial] = useState<number>(0);
  const [hydroHasRun, setHydroHasRun] = useState<boolean>(false);

  const nuc = NUCLEOPHILES.find((n) => n.id === nucId) ?? NUCLEOPHILES[0];
  const stepMeta = STEP_META[stepIdx];
  const hydroSpec =
    HYDROLYSIS_COMPOUNDS.find((c) => c.id === selectedHydro) ?? HYDROLYSIS_COMPOUNDS[0];

  // Auto-play stepping for Mode A
  useEffect(() => {
    if (!isPlaying || mode !== 'mechanism') return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= 3) {
          setIsPlaying(false);
          return 3;
        }
        return prev + 1;
      });
    }, 2500);
    return () => window.clearInterval(timer);
  }, [isPlaying, mode]);

  // Mode A & electronic structure GSAP animations respecting prefers-reduced-motion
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
          const dur = reduce ? 0 : 0.7;

          const arrows = containerRef.current?.querySelectorAll<SVGPathElement>('.acyl-curly-arrow');
          arrows?.forEach((path, idx) => {
            const len = path.getTotalLength ? path.getTotalLength() : 120;
            gsap.set(path, { strokeDasharray: len, strokeDashoffset: reduce ? 0 : len, opacity: 1 });
            if (!reduce) {
              gsap.to(path, {
                strokeDashoffset: 0,
                duration: dur,
                delay: idx * 0.22,
                ease: 'power2.out',
              });
            }
          });

          const halos = containerRef.current?.querySelectorAll('.acyl-carbon-halo');
          if (halos && halos.length > 0) {
            gsap.fromTo(
              halos,
              { scale: reduce ? 1 : 0.76, opacity: reduce ? 1 : 0.35, transformOrigin: '50% 50%' },
              { scale: 1, opacity: 1, duration: reduce ? 0 : 0.45, ease: 'back.out(1.6)' }
            );
          }

          const fades = containerRef.current?.querySelectorAll('.acyl-fade-in');
          if (fades && fades.length > 0) {
            gsap.fromTo(
              fades,
              { y: reduce ? 0 : 6, opacity: reduce ? 1 : 0 },
              { y: 0, opacity: 1, duration: reduce ? 0 : 0.34, ease: 'power2.out' }
            );
          }
        }
      );
      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [mode, nucId, stepIdx, selectedHydro] }
  );

  // Mode B test-tube precipitate race animation
  useGSAP(
    () => {
      if (mode !== 'hydrolysis') return;
      const mm = gsap.matchMedia();
      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
          normal: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const reduce = Boolean(context.conditions?.reduceMotion);
          const fumeObservers: IntersectionObserver[] = [];

          HYDROLYSIS_COMPOUNDS.forEach((comp) => {
            const ppt = containerRef.current?.querySelector(`.hydro-ppt-${comp.id}`);
            const cloud = containerRef.current?.querySelector(`.hydro-cloud-${comp.id}`);
            const fumes = containerRef.current?.querySelectorAll(`.hydro-fume-${comp.id}`);

            if (!hydroHasRun) {
              if (ppt) gsap.set(ppt, { scaleY: 0, opacity: 0, transformOrigin: '50% 100%' });
              if (cloud) gsap.set(cloud, { opacity: 0 });
              if (fumes && fumes.length > 0) gsap.set(fumes, { opacity: 0, y: 0 });
              return;
            }

            if (ppt) {
              gsap.fromTo(
                ppt,
                { scaleY: 0, opacity: 0, transformOrigin: '50% 100%' },
                {
                  scaleY: comp.pptHeight > 0 ? 1 : 0,
                  opacity: comp.pptOpacity,
                  duration: reduce ? 0 : comp.animDuration,
                  delay: reduce ? 0 : comp.animDelay,
                  ease: 'power2.out',
                }
              );
            }

            if (cloud) {
              gsap.fromTo(
                cloud,
                { opacity: 0 },
                {
                  opacity: comp.pptHeight > 0 ? comp.pptOpacity * 0.42 : 0,
                  duration: reduce ? 0 : comp.animDuration * 0.9,
                  delay: reduce ? 0 : comp.animDelay,
                  ease: 'power1.out',
                }
              );
            }

            if (fumes && fumes.length > 0) {
              if (reduce) {
                gsap.set(fumes, { opacity: 0.72, y: -6 });
              } else {
                const fumeTween = gsap.fromTo(
                  fumes,
                  { opacity: 0, y: 4 },
                  {
                    opacity: 0.78,
                    y: -14,
                    duration: 1.1,
                    stagger: 0.16,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                  }
                );
                const el = containerRef.current;
                if (el && typeof IntersectionObserver !== 'undefined') {
                  const io = new IntersectionObserver(
                    ([entry]) => fumeTween.paused(!entry.isIntersecting),
                    { threshold: 0.01 }
                  );
                  io.observe(el);
                  fumeObservers.push(io);
                }
              }
            }
          });

          return () => {
            fumeObservers.forEach((io) => io.disconnect());
          };
        }
      );
      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [mode, hydroHasRun, hydroRunSerial] }
  );

  const renderMechanismSvg = () => {
    const cx = 228;
    const cy = 122;

    return (
      <svg viewBox="0 0 500 278" role="img" aria-label={pick(nuc.label)}>
        <defs>
          <marker
            id="acyl-lab-curly"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Top-left reaction badge */}
        <rect
          x="14"
          y="12"
          width="172"
          height="26"
          rx="13"
          fill="var(--bg-solid)"
          stroke="var(--rule-strong)"
          strokeWidth="1"
        />
        <text
          x="100"
          y="29"
          textAnchor="middle"
          fill="var(--accent)"
          fontFamily="var(--font-mono)"
          fontSize="10.8"
          fontWeight="700"
        >
          CH₃COCl + {nuc.formula}
        </text>

        {/* Central Carbon Atom + Hybridisation Halo */}
        <g className="acyl-carbon-halo">
          <circle
            cx={cx}
            cy={cy}
            r="16"
            fill={
              stepIdx === 2
                ? 'color-mix(in srgb, var(--accent-warn) 14%, var(--bg-solid))'
                : 'color-mix(in srgb, var(--accent-ok) 14%, var(--bg-solid))'
            }
            stroke={stepIdx === 2 ? 'var(--accent-warn)' : 'var(--accent-ok)'}
            strokeWidth="1.7"
          />
          <text
            x={cx}
            y={cy + 5}
            textAnchor="middle"
            fill="var(--ink)"
            fontFamily="var(--font-mono)"
            fontSize="15.5"
            fontWeight="700"
          >
            C
          </text>
          <text
            x={cx - 26}
            y={cy - 18}
            textAnchor="end"
            fill={stepIdx === 2 ? 'var(--accent-warn)' : 'var(--accent-ok)'}
            fontFamily="var(--font-mono)"
            fontSize="11.5"
            fontWeight="700"
          >
            {stepIdx === 2 ? 'sp³' : 'sp²'}
          </text>
        </g>

        {/* CH3 group on left (constant across all 4 steps) */}
        <line x1={cx - 17} y1={cy + 6} x2={cx - 64} y2={cy + 26} stroke="var(--ink)" strokeWidth="2.2" />
        <text
          x={cx - 72}
          y={cy + 33}
          textAnchor="end"
          fill="var(--ink)"
          fontFamily="var(--font-mono)"
          fontSize="15.5"
          fontWeight="600"
        >
          CH₃
        </text>

        {/* STEPS 1 & 2: Polarised CH3COCl + Approaching Nucleophile */}
        {(stepIdx === 0 || stepIdx === 1) && (
          <g>
            {/* C=O vertical double bond */}
            <line x1={cx - 4} y1={cy - 17} x2={cx - 4} y2={cy - 58} stroke="var(--ink)" strokeWidth="2.2" />
            <line x1={cx + 4} y1={cy - 17} x2={cx + 4} y2={cy - 58} stroke="var(--ink)" strokeWidth="2.2" />
            <text
              x={cx}
              y={cy - 67}
              textAnchor="middle"
              fill="var(--ink)"
              fontFamily="var(--font-mono)"
              fontSize="16.5"
              fontWeight="700"
            >
              O
            </text>

            {/* Explicit Dipoles */}
            <text x={cx + 15} y={cy - 68} fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="12.5" fontWeight="700">
              δ⁻
            </text>
            <text x={cx + 19} y={cy - 10} fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="12.5" fontWeight="700">
              δ⁺
            </text>

            {/* C-Cl right bond */}
            <line x1={cx + 17} y1={cy + 6} x2={cx + 66} y2={cy + 26} stroke="var(--ink)" strokeWidth="2.2" />
            <text
              x={cx + 73}
              y={cy + 33}
              fill="var(--ink)"
              fontFamily="var(--font-mono)"
              fontSize="15.5"
              fontWeight="600"
            >
              Cl
            </text>
            <text x={cx + 95} y={cy + 22} fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="12.5" fontWeight="700">
              δ⁻
            </text>

            {/* Approaching Nucleophile with lone pair */}
            <circle cx={cx - 5} cy={cy + 67} r="2.4" fill="var(--accent)" />
            <circle cx={cx + 5} cy={cy + 67} r="2.4" fill="var(--accent)" />
            <text
              x={cx}
              y={cy + 88}
              textAnchor="middle"
              fill="var(--accent)"
              fontFamily="var(--font-mono)"
              fontSize="16"
              fontWeight="700"
            >
              {nuc.donorAtom}
            </text>
            {/* Left Nu-H bond */}
            <line x1={cx - 12} y1={cy + 87} x2={cx - 42} y2={cy + 104} stroke="var(--ink)" strokeWidth="1.9" />
            <text
              x={cx - 49}
              y={cy + 111}
              textAnchor="end"
              fill="var(--ink)"
              fontFamily="var(--font-mono)"
              fontSize="14.5"
              fontWeight="600"
            >
              H
            </text>
            {/* Right Nu-R/H bond */}
            <line x1={cx + 12} y1={cy + 87} x2={cx + 42} y2={cy + 104} stroke="var(--ink)" strokeWidth="1.9" />
            <text
              x={cx + 48}
              y={cy + 111}
              fill="var(--ink)"
              fontFamily="var(--font-mono)"
              fontSize="14.5"
              fontWeight="600"
            >
              {nuc.rightGroup}
            </text>
            {/* Bottom third N-H / N-CH3 bond for NH3, CH3NH2 and (CH3)2NH */}
            {nuc.hasThirdH && (
              <>
                <line x1={cx} y1={cy + 95} x2={cx} y2={cy + 125} stroke="var(--ink)" strokeWidth="1.9" />
                <text
                  x={cx}
                  y={cy + 141}
                  textAnchor="middle"
                  fill="var(--ink)"
                  fontFamily="var(--font-mono)"
                  fontSize="14"
                  fontWeight="600"
                >
                  {nuc.thirdGroup ?? 'H'}
                </text>
              </>
            )}

            {/* Right-side Dipole / Arrow Legend */}
            {stepIdx === 0 ? (
              <g className="acyl-fade-in">
                <rect
                  x="334"
                  y="56"
                  width="158"
                  height="96"
                  rx="10"
                  fill="var(--bg-solid)"
                  stroke="var(--rule-strong)"
                  strokeWidth="1.15"
                />
                <text x="346" y="77" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
                  {lang === 'zh' ? '极化与亲核中心' : 'POLARITY CUES'}
                </text>
                <text x="346" y="98" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11.5">
                  C(δ⁺)=O(δ⁻)
                </text>
                <text x="346" y="116" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11.5">
                  C(δ⁺)–Cl(δ⁻)
                </text>
                <text x="346" y="138" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="10.8">
                  :{nuc.donorAtom} → {lang === 'zh' ? '孤对电子亲核进攻' : 'lone-pair donor'}
                </text>
              </g>
            ) : (
              <>
                {/* Arrow 1: Nucleophile lone pair directly to carbonyl C */}
                <path
                  className="acyl-curly-arrow"
                  d={`M ${cx} ${cy + 61} Q ${cx - 26} ${cy + 40} ${cx - 5} ${cy + 19}`}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  markerEnd="url(#acyl-lab-curly)"
                />
                {/* Arrow 2: C=O pi bond to O */}
                <path
                  className="acyl-curly-arrow"
                  d={`M ${cx + 6} ${cy - 36} Q ${cx + 31} ${cy - 49} ${cx + 12} ${cy - 67}`}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  markerEnd="url(#acyl-lab-curly)"
                />
                <g className="acyl-fade-in">
                  <rect
                    x="338"
                    y="62"
                    width="152"
                    height="82"
                    rx="10"
                    fill="var(--bg-solid)"
                    stroke="var(--rule-strong)"
                    strokeWidth="1.15"
                  />
                  <text x="354" y="83" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
                    {lang === 'zh' ? '第 1 步 · 加成弯箭头' : 'STEP 1 · ADDITION'}
                  </text>
                  <text x="354" y="104" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11">
                    1. :{nuc.donorAtom} → C(δ⁺)
                  </text>
                  <text x="354" y="124" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11">
                    2. C=O (π) → O
                  </text>
                </g>
              </>
            )}
          </g>
        )}

        {/* STEP 3: Tetrahedral Intermediate + 3 CIE Elimination Curly Arrows */}
        {stepIdx === 2 && (
          <g>
            {/* C-O- single bond */}
            <line x1={cx} y1={cy - 17} x2={cx} y2={cy - 58} stroke="var(--ink)" strokeWidth="2.2" />
            <text
              x={cx}
              y={cy - 66}
              textAnchor="middle"
              fill="var(--accent-err)"
              fontFamily="var(--font-mono)"
              fontSize="16.5"
              fontWeight="700"
            >
              O⁻
            </text>
            {/* Lone pair on O- */}
            <circle cx={cx - 17} cy={cy - 72} r="2.3" fill="var(--accent)" />
            <circle cx={cx - 17} cy={cy - 64} r="2.3" fill="var(--accent)" />

            {/* C-Cl leaving bond */}
            <line x1={cx + 17} y1={cy + 4} x2={cx + 72} y2={cy + 20} stroke="var(--ink)" strokeWidth="2.2" />
            <text
              x={cx + 79}
              y={cy + 26}
              fill="var(--ink)"
              fontFamily="var(--font-mono)"
              fontSize="15.5"
              fontWeight="600"
            >
              Cl
            </text>

            {/* C-Nu+ single bond */}
            <line x1={cx} y1={cy + 17} x2={cx} y2={cy + 61} stroke="var(--ink)" strokeWidth="2.2" />
            <text
              x={cx + 3}
              y={cy + 79}
              textAnchor="middle"
              fill="var(--accent-ok)"
              fontFamily="var(--font-mono)"
              fontSize="16"
              fontWeight="700"
            >
              {nuc.donorAtom}⁺
            </text>

            {/* Left Nu-H bond (deprotonated) */}
            <line x1={cx - 13} y1={cy + 78} x2={cx - 48} y2={cy + 98} stroke="var(--ink)" strokeWidth="2" />
            <text
              x={cx - 56}
              y={cy + 105}
              textAnchor="end"
              fill="var(--ink)"
              fontFamily="var(--font-mono)"
              fontSize="14.5"
              fontWeight="600"
            >
              H
            </text>

            {/* Right substituent */}
            <line x1={cx + 15} y1={cy + 78} x2={cx + 48} y2={cy + 98} stroke="var(--ink)" strokeWidth="2" />
            <text
              x={cx + 54}
              y={cy + 105}
              fill="var(--ink)"
              fontFamily="var(--font-mono)"
              fontSize="14.5"
              fontWeight="600"
            >
              {nuc.rightGroup}
            </text>

            {/* Bottom N-H / N-CH3 for NH3 / CH3NH2 / (CH3)2NH */}
            {nuc.hasThirdH && (
              <>
                <line x1={cx} y1={cy + 87} x2={cx} y2={cy + 118} stroke="var(--ink)" strokeWidth="2" />
                <text
                  x={cx}
                  y={cy + 134}
                  textAnchor="middle"
                  fill="var(--ink)"
                  fontFamily="var(--font-mono)"
                  fontSize="14"
                  fontWeight="600"
                >
                  {nuc.thirdGroup ?? 'H'}
                </text>
              </>
            )}

            {/* Arrow 3: O- lone pair reforms C=O */}
            <path
              className="acyl-curly-arrow"
              d={`M ${cx - 21} ${cy - 67} Q ${cx - 38} ${cy - 48} ${cx - 6} ${cy - 36}`}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.35"
              strokeLinecap="round"
              markerEnd="url(#acyl-lab-curly)"
            />
            {/* Arrow 4: C-Cl bond breaks heterolytically to Cl */}
            <path
              className="acyl-curly-arrow"
              d={`M ${cx + 45} ${cy + 11} Q ${cx + 66} ${cy - 12} ${cx + 84} ${cy + 8}`}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.35"
              strokeLinecap="round"
              markerEnd="url(#acyl-lab-curly)"
            />
            {/* Arrow 5: Nu-H bond breaks onto Nu+ */}
            <path
              className="acyl-curly-arrow"
              d={`M ${cx - 31} ${cy + 88} Q ${cx - 30} ${cy + 62} ${cx - 10} ${cy + 71}`}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.35"
              strokeLinecap="round"
              markerEnd="url(#acyl-lab-curly)"
            />

            {/* Right-side 3-arrow legend */}
            <g className="acyl-fade-in">
              <rect
                x="338"
                y="56"
                width="152"
                height="108"
                rx="10"
                fill="var(--bg-solid)"
                stroke="var(--rule-strong)"
                strokeWidth="1.15"
              />
              <text x="354" y="77" fill="var(--accent-warn)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
                {lang === 'zh' ? '四面体中间体 · 3 箭头' : 'ELIMINATION · 3 ARROWS'}
              </text>
              <text x="354" y="99" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11">
                1. :O⁻ → C=O
              </text>
              <text x="354" y="121" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11">
                2. C–Cl → Cl⁻
              </text>
              <text x="354" y="143" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11">
                3. {nuc.donorAtom}–H → {nuc.donorAtom}⁺
              </text>
            </g>
          </g>
        )}

        {/* STEP 4: Final Product + HCl / Excess Base Salt */}
        {stepIdx === 3 && (
          <g className="acyl-fade-in">
            {/* Restored C=O double bond */}
            <line x1={cx - 4} y1={cy - 17} x2={cx - 4} y2={cy - 58} stroke="var(--ink)" strokeWidth="2.2" />
            <line x1={cx + 4} y1={cy - 17} x2={cx + 4} y2={cy - 58} stroke="var(--ink)" strokeWidth="2.2" />
            <text
              x={cx}
              y={cy - 67}
              textAnchor="middle"
              fill="var(--ink)"
              fontFamily="var(--font-mono)"
              fontSize="16.5"
              fontWeight="700"
            >
              O
            </text>
            {/* New C-Nu group */}
            <line x1={cx + 17} y1={cy + 6} x2={cx + 66} y2={cy + 26} stroke="var(--ink)" strokeWidth="2.2" />
            <text
              x={cx + 73}
              y={cy + 33}
              fill="var(--accent-ok)"
              fontFamily="var(--font-mono)"
              fontSize="16"
              fontWeight="700"
            >
              {nuc.productSubstituent}
            </text>

            {/* By-product badge */}
            <rect
              x="362"
              y="84"
              width="126"
              height={nuc.excessBaseEquation ? 84 : 54}
              rx="10"
              fill="color-mix(in srgb, var(--accent) 10%, var(--bg-solid))"
              stroke="var(--accent)"
              strokeWidth="1.25"
            />
            <text
              x="424"
              y="108"
              textAnchor="middle"
              fill="var(--accent)"
              fontFamily="var(--font-mono)"
              fontSize="13.5"
              fontWeight="700"
            >
              + HCl(g) ↑
            </text>
            {nuc.excessBaseEquation ? (
              <>
                <text
                  x="424"
                  y="130"
                  textAnchor="middle"
                  fill="var(--ink-secondary)"
                  fontFamily="var(--font-sans)"
                  fontSize="10.2"
                >
                  {lang === 'zh' ? '过量碱立即中和：' : 'Excess base neutralises:'}
                </text>
                <text
                  x="424"
                  y="150"
                  textAnchor="middle"
                  fill="var(--ink)"
                  fontFamily="var(--font-mono)"
                  fontSize="10.2"
                  fontWeight="600"
                >
                  {nuc.excessBaseEquation}
                </text>
              </>
            ) : (
              <text
                x="424"
                y="126"
                textAnchor="middle"
                fill="var(--ink-secondary)"
                fontFamily="var(--font-sans)"
                fontSize="10.5"
              >
                {lang === 'zh' ? '白雾状氯化氢气体' : 'Steamy white fumes'}
              </text>
            )}

            {/* Product Summary Pill */}
            <rect
              x="82"
              y="206"
              width="336"
              height="44"
              rx="10"
              fill="color-mix(in srgb, var(--accent-ok) 11%, var(--bg-solid))"
              stroke="var(--accent-ok)"
              strokeWidth="1.25"
            />
            <text
              x="250"
              y="225"
              textAnchor="middle"
              fill="var(--accent-ok)"
              fontFamily="var(--font-mono)"
              fontSize="13"
              fontWeight="700"
            >
              {nuc.productFormula} · {pick(nuc.productName)}
            </text>
            <text
              x="250"
              y="242"
              textAnchor="middle"
              fill="var(--ink-secondary)"
              fontFamily="var(--font-sans)"
              fontSize="11"
            >
              {pick(nuc.reactionType)}
            </text>
          </g>
        )}
      </svg>
    );
  };

  const renderHydrolysisElectronicSvg = () => {
    // Shows tailored electronic-structure mechanism rationale for the selected C-Cl compound
    const hexCx = 132;
    const hexCy = 84;
    const hexR = 36;
    const verts = [0, 1, 2, 3, 4, 5].map((i) => {
      const a = (i * 60 * Math.PI) / 180;
      return `${(hexCx + hexR * Math.cos(a)).toFixed(1)},${(hexCy + hexR * Math.sin(a)).toFixed(1)}`;
    });
    const hexPts = verts.join(' ');

    return (
      <svg viewBox="0 0 520 156" role="img" aria-label={pick(hydroSpec.name)}>
        <defs>
          <marker
            id="hydro-pull-err"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent-err)" />
          </marker>
          <marker
            id="hydro-deloc-ok"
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

        <rect
          x="8"
          y="6"
          width="504"
          height="144"
          rx="10"
          fill="var(--bg-solid)"
          stroke="var(--rule-strong)"
          strokeWidth="1.15"
        />
        <text
          x="24"
          y="26"
          fill="var(--accent)"
          fontFamily="var(--font-mono)"
          fontSize="10.5"
          fontWeight="700"
        >
          {lang === 'zh'
            ? `电子结构与断键机制 · ${hydroSpec.formula}`
            : `ELECTRONIC STRUCTURE · ${hydroSpec.formula}`}
        </text>

        {selectedHydro === 'ch3cocl' && (
          <g className="acyl-fade-in">
            {/* CH3 - C(=O) - Cl with double -I arrows */}
            <text x="64" y="96" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="600">
              CH₃
            </text>
            <line x1="100" y1="91" x2="146" y2="91" stroke="var(--ink)" strokeWidth="2.1" />
            <circle cx="162" cy="91" r="15" fill="color-mix(in srgb, var(--accent) 13%, var(--bg-solid))" stroke="var(--accent)" strokeWidth="1.6" />
            <text x="162" y="96" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="700">
              C
            </text>
            <text x="162" y="122" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="12" fontWeight="700">
              δ⁺ (strong)
            </text>
            {/* C=O */}
            <line x1="158" y1="74" x2="158" y2="46" stroke="var(--ink)" strokeWidth="2.1" />
            <line x1="166" y1="74" x2="166" y2="46" stroke="var(--ink)" strokeWidth="2.1" />
            <text x="162" y="40" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="700">
              O
            </text>
            <text x="178" y="40" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="700">
              δ⁻
            </text>
            {/* -I arrow 1 along C=O */}
            <line x1="175" y1="72" x2="175" y2="48" stroke="var(--accent-err)" strokeWidth="2" markerEnd="url(#hydro-pull-err)" />
            <text x="184" y="64" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              −I
            </text>
            {/* C-Cl */}
            <line x1="178" y1="91" x2="232" y2="91" stroke="var(--ink)" strokeWidth="2.1" />
            <text x="242" y="96" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="700">
              Cl
            </text>
            <text x="264" y="88" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="700">
              δ⁻
            </text>
            {/* -I arrow 2 along C-Cl */}
            <line x1="186" y1="102" x2="228" y2="102" stroke="var(--accent-err)" strokeWidth="2" markerEnd="url(#hydro-pull-err)" />
            <text x="207" y="116" textAnchor="middle" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              −I
            </text>
            {/* Right annotation */}
            <text x="304" y="66" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
              {lang === 'zh' ? '双重 −I 强吸电子 + sp² 平面碳' : 'Dual −I withdrawal + planar sp² C'}
            </text>
            <text x="304" y="88" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.5">
              {lang === 'zh' ? '• C 携带极大 δ⁺，强吸引 :OH₂' : '• Large δ⁺ strongly attracts :OH₂'}
            </text>
            <text x="304" y="108" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.5">
              {lang === 'zh' ? '• 经加成-消除途径瞬间水解' : '• Instant addition–elimination'}
            </text>
          </g>
        )}

        {selectedHydro === 'c6h5ch2cl' && (
          <g className="acyl-fade-in">
            <polygon points={hexPts} fill="color-mix(in srgb, var(--accent-ok) 11%, var(--bg-solid))" stroke="var(--ink)" strokeWidth="2" />
            <circle cx={hexCx} cy={hexCy} r="21" fill="none" stroke="var(--accent-energetics-cool)" strokeWidth="1.9" />
            {/* C-CH2-Cl */}
            <line x1={hexCx + hexR} y1={hexCy} x2={hexCx + hexR + 30} y2={hexCy} stroke="var(--ink)" strokeWidth="2.1" />
            <circle cx={hexCx + hexR + 46} cy={hexCy} r="15" fill="color-mix(in srgb, var(--accent-ok) 11%, var(--bg-solid))" stroke="var(--accent-energetics-cool)" strokeWidth="1.6" />
            <text x={hexCx + hexR + 46} y={hexCy + 5} textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="12.5" fontWeight="700">
              CH₂
            </text>
            <line x1={hexCx + hexR + 62} y1={hexCy} x2={hexCx + hexR + 94} y2={hexCy} stroke="var(--ink)" strokeWidth="2" strokeDasharray="4 3" />
            <text x={hexCx + hexR + 102} y={hexCy + 5} fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="14.5" fontWeight="700">
              Cl
            </text>
            {/* Delocalisation stabilisation arrow into benzylic CH2+ */}
            <path
              className="acyl-curly-arrow"
              d={`M ${hexCx + 16} ${hexCy - 12} Q ${hexCx + 48} ${hexCy - 40} ${hexCx + hexR + 40} ${hexCy - 17}`}
              fill="none"
              stroke="var(--accent-ok)"
              strokeWidth="2.1"
              markerEnd="url(#hydro-deloc-ok)"
            />
            <text x="312" y="66" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
              {lang === 'zh' ? '苄基碳正离子 [C₆H₅CH₂]⁺ 离域稳定' : 'Benzylic [C₆H₅CH₂]⁺ stabilised by π ring'}
            </text>
            <text x="312" y="88" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.5">
              {lang === 'zh' ? '• CH₂ 阻断 Cl 孤对电子入环' : '• CH₂ prevents Cl–ring overlap'}
            </text>
            <text x="312" y="108" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.5">
              {lang === 'zh' ? '• C–Cl 易异裂形成共振稳定碳正离子' : '• Fast SN1 cleavage → rapid AgCl'}
            </text>
          </g>
        )}

        {selectedHydro === 'ch3ch2cl' && (
          <g className="acyl-fade-in">
            <text x="48" y="92" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="600">
              CH₃—CH₂
            </text>
            <text x="115" y="72" fill="var(--accent-warn)" fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="700">
              δ⁺ (mild)
            </text>
            <line x1="138" y1="87" x2="210" y2="87" stroke="var(--ink)" strokeWidth="2.2" />
            <text x="220" y="92" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">
              Cl
            </text>
            <text x="242" y="82" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="700">
              δ⁻
            </text>
            <line x1="150" y1="100" x2="202" y2="100" stroke="var(--accent-err)" strokeWidth="2" markerEnd="url(#hydro-pull-err)" />
            <text x="176" y="116" textAnchor="middle" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              single −I
            </text>
            <text x="288" y="66" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
              {lang === 'zh' ? '单一 −I 极化 + sp³ 四面体碳' : 'Single −I polarity + tetrahedral sp³ C'}
            </text>
            <text x="288" y="88" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.5">
              {lang === 'zh' ? '• 碳正电性较弱，须加热越过 SN2 能垒' : '• Weaker δ⁺; warming needed for SN2'}
            </text>
            <text x="288" y="108" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.5">
              {lang === 'zh' ? '• 纯 C–Cl 单键，水解速率慢于苄基氯' : '• Pure C–Cl single bond; slow AgCl'}
            </text>
          </g>
        )}

        {selectedHydro === 'c6h5cl' && (
          <g className="acyl-fade-in">
            <polygon points={hexPts} fill="color-mix(in srgb, var(--accent-err) 11%, var(--bg-solid))" stroke="var(--ink)" strokeWidth="2" />
            <circle cx={hexCx} cy={hexCy} r="21" fill="none" stroke="var(--accent-err)" strokeWidth="1.9" />
            {/* Partial double bond C...Cl */}
            <line x1={hexCx + hexR} y1={hexCy - 2} x2={hexCx + hexR + 54} y2={hexCy - 2} stroke="var(--ink)" strokeWidth="2.2" />
            <line
              x1={hexCx + hexR + 2}
              y1={hexCy + 5}
              x2={hexCx + hexR + 52}
              y2={hexCy + 5}
              stroke="var(--accent-err)"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <text x={hexCx + hexR + 62} y={hexCy + 6} fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">
              Cl
            </text>
            {/* Cl lone pair dots */}
            <circle cx={hexCx + hexR + 66} cy={hexCy - 16} r="2.3" fill="var(--accent-err)" />
            <circle cx={hexCx + hexR + 75} cy={hexCy - 16} r="2.3" fill="var(--accent-err)" />
            {/* Lone pair delocalisation arrow into benzene ring */}
            <path
              className="acyl-curly-arrow"
              d={`M ${hexCx + hexR + 64} ${hexCy - 21} Q ${hexCx + hexR + 22} ${hexCy - 42} ${hexCx + 16} ${hexCy - 16}`}
              fill="none"
              stroke="var(--accent-err)"
              strokeWidth="2.1"
              markerEnd="url(#hydro-pull-err)"
            />
            <text x="278" y="64" fill="var(--accent-err)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
              {lang === 'zh' ? 'Cl 孤对电子离域入苯环 → 部分双键性' : 'Cl lone pair delocalises → partial C=Cl bond'}
            </text>
            <text x="278" y="87" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.5">
              {lang === 'zh' ? '• C–Cl 键更短、更强，极难异裂' : '• Shorter, stronger C–Cl bond resists cleavage'}
            </text>
            <text x="278" y="108" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="11.5">
              {lang === 'zh' ? '• 富电子苯环排斥进攻的亲核试剂' : '• Electron-rich π ring repels nucleophiles'}
            </text>
          </g>
        )}
      </svg>
    );
  };

  const renderTestTubeBenchSvg = () => {
    const tubeCenters = [84, 198, 312, 426];

    return (
      <svg
        viewBox="0 0 510 226"
        role="group"
        aria-label={lang === 'zh' ? 'AgNO3 乙醇溶液水解速率对比试管台' : 'Ease of hydrolysis AgNO3 test-tube bench'}
      >
        {/* Top Bench Header */}
        <defs>
          {HYDROLYSIS_COMPOUNDS.map((comp, idx) => {
            const tx = tubeCenters[idx];
            return (
              <clipPath key={comp.id} id={`tube-clip-${comp.id}`}>
                <rect x={tx - 22} y={98} width={44} height={78} rx="18" />
              </clipPath>
            );
          })}
        </defs>
        <text x="255" y="20" textAnchor="middle" fill="var(--ink-secondary)" fontFamily="var(--font-mono)" fontSize="10.8" fontWeight="600">
          {lang === 'zh'
            ? 'AgNO₃(aq) / 乙醇 水解速率对比实验台（点击任意试管查看电子结构）'
            : 'AgNO₃(aq) / ETHANOL HYDROLYSIS BENCH — CLICK ANY TUBE TO INSPECT'}
        </text>

        {/* Layer 1: Selection Spotlight Card (opaque, BEHIND rack rails & test tubes) */}
        {HYDROLYSIS_COMPOUNDS.map((comp, idx) => {
          if (comp.id !== selectedHydro) return null;
          const tx = tubeCenters[idx];
          return (
            <rect
              key={`spot-${comp.id}`}
              x={tx - 44}
              y="32"
              width="88"
              height="186"
              rx="12"
              fill="color-mix(in srgb, var(--accent) 9%, var(--bg-solid))"
              stroke="var(--accent)"
              strokeWidth="1.4"
            />
          );
        })}

        {/* Layer 2: Glass Rack Rails */}
        <rect x="24" y="68" width="462" height="7" rx="3.5" fill="var(--rule-strong)" opacity="0.55" />
        <rect x="24" y="176" width="462" height="9" rx="4.5" fill="var(--rule-strong)" opacity="0.7" />

        {/* Layer 3: Test Tubes & Labels */}
        {HYDROLYSIS_COMPOUNDS.map((comp, idx) => {
          const tx = tubeCenters[idx];
          const isSel = comp.id === selectedHydro;
          const tubeTop = 44;
          const tubeH = 136;
          const tubeW = 48;
          const liquidY = 98;
          const liquidBottom = tubeTop + tubeH - 4; // 176

          return (
            <g
              key={comp.id}
              role="button"
              tabIndex={0}
              aria-label={`${comp.formula} ${pick(comp.rateLabel)}`}
              style={{ cursor: 'pointer' }}
              onClick={() => setSelectedHydro(comp.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedHydro(comp.id);
                }
              }}
            >
              {/* Invisible full-column hit target */}
              <rect x={tx - 44} y="32" width="88" height="186" rx="12" fill="transparent" />

              {/* Steamy HCl fumes for CH3COCl */}
              {comp.hasFumes && (
                <g>
                  <path
                    className={`hydro-fume-${comp.id}`}
                    d={`M ${tx - 10} 42 Q ${tx - 15} 30 ${tx - 6} 22`}
                    fill="none"
                    stroke="var(--ink-secondary)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0"
                  />
                  <path
                    className={`hydro-fume-${comp.id}`}
                    d={`M ${tx + 2} 42 Q ${tx + 8} 29 ${tx + 1} 20`}
                    fill="none"
                    stroke="var(--ink-secondary)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    opacity="0"
                  />
                  <path
                    className={`hydro-fume-${comp.id}`}
                    d={`M ${tx + 12} 42 Q ${tx + 17} 31 ${tx + 10} 23`}
                    fill="none"
                    stroke="var(--ink-secondary)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    opacity="0"
                  />
                </g>
              )}

              {/* Test Tube Glass Shell */}
              <rect
                x={tx - tubeW / 2}
                y={tubeTop}
                width={tubeW}
                height={tubeH}
                rx="22"
                fill="var(--bg-solid)"
                fillOpacity="0.65"
                stroke={isSel ? 'var(--accent)' : 'var(--rule-strong)'}
                strokeWidth={isSel ? 2 : 1.5}
              />
              {/* Tube Rim */}
              <rect
                x={tx - tubeW / 2 - 4}
                y={tubeTop - 3}
                width={tubeW + 8}
                height="6"
                rx="3"
                fill="var(--bg-solid)"
                stroke={isSel ? 'var(--accent)' : 'var(--rule-strong)'}
                strokeWidth="1.3"
              />

              {/* Clear Ethanolic AgNO3 Liquid */}
              <rect
                x={tx - tubeW / 2 + 2}
                y={liquidY}
                width={tubeW - 4}
                height={liquidBottom - liquidY}
                rx="18"
                fill="var(--accent-energetics-cool)"
                fillOpacity="0.12"
              />

              {/* Suspended milky cloud */}
              <rect
                className={`hydro-cloud-${comp.id}`}
                x={tx - tubeW / 2 + 2}
                y={liquidY}
                width={tubeW - 4}
                height={liquidBottom - liquidY}
                clipPath={`url(#tube-clip-${comp.id})`}
                fill="var(--bg-solid)"
                opacity="0"
              />

              {/* Dense White AgCl Precipitate Sediment */}
              {comp.pptHeight > 0 && (
                <rect
                  className={`hydro-ppt-${comp.id}`}
                  x={tx - tubeW / 2 + 2}
                  y={liquidBottom - comp.pptHeight}
                  width={tubeW - 4}
                  height={comp.pptHeight}
                  clipPath={`url(#tube-clip-${comp.id})`}
                  fill="#f8fafc"
                  stroke="var(--rule-strong)"
                  strokeWidth="0.7"
                  opacity="0"
                />
              )}

              {/* Subtle Glass Highlight */}
              <line
                x1={tx - tubeW / 2 + 8}
                y1={tubeTop + 14}
                x2={tx - tubeW / 2 + 8}
                y2={tubeTop + tubeH - 22}
                stroke="#ffffff"
                strokeOpacity="0.45"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Clear Status Marker Inside Tube */}
              {hydroHasRun && comp.pptHeight === 0 && (
                <text
                  x={tx}
                  y="142"
                  textAnchor="middle"
                  fill="var(--accent-err)"
                  fontFamily="var(--font-mono)"
                  fontSize="9.5"
                  fontWeight="700"
                >
                  {lang === 'zh' ? '无沉淀' : 'Clear'}
                </text>
              )}

              {/* Rank Badge */}
              <text
                x={tx}
                y="62"
                textAnchor="middle"
                fill={comp.colorVar}
                fontFamily="var(--font-mono)"
                fontSize="10.5"
                fontWeight="700"
              >
                {comp.rank}
              </text>

              {/* Compound Formula Label */}
              <text
                x={tx}
                y="198"
                textAnchor="middle"
                fill={isSel ? 'var(--accent)' : 'var(--ink)'}
                fontFamily="var(--font-mono)"
                fontSize="11.5"
                fontWeight="700"
              >
                {comp.formula}
              </text>
              <text
                x={tx}
                y="213"
                textAnchor="middle"
                fill={comp.colorVar}
                fontFamily="var(--font-sans)"
                fontSize="9.8"
                fontWeight="600"
              >
                {pick(comp.rateLabel)}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Mode Switcher */}
      <div className="lab-preset-row">
        <button
          type="button"
          className={`lab-pill${mode === 'mechanism' ? ' is-active' : ''}`}
          onClick={() => setMode('mechanism')}
        >
          {lang === 'zh' ? 'A · 亲核加成-消除弯箭头工作室' : 'A · Nucleophilic Addition–Elimination Studio'}
        </button>
        <button
          type="button"
          className={`lab-pill${mode === 'hydrolysis' ? ' is-active' : ''}`}
          onClick={() => {
            setMode('hydrolysis');
            setIsPlaying(false);
          }}
        >
          <FlaskConical size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
          {lang === 'zh' ? 'B · 氯代物水解速率对比台（CIE 三类 + 拓展）' : 'B · Ease of Hydrolysis Comparator (3 Core + Ext)'}
        </button>
      </div>

      {mode === 'mechanism' ? (
        <div className="lab-split">
          {/* Mechanism Visual Stage */}
          <div className="lab-stage">
            {renderMechanismSvg()}
            <div
              className="acyl-fade-in"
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
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'var(--accent)',
                  marginBottom: 4,
                }}
              >
                {nuc.stepEquations[stepIdx]}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--ink)', lineHeight: 1.56 }}>
                {pick(nuc.stepDescriptions[stepIdx])}
              </div>
            </div>
          </div>

          {/* Mechanism Controls */}
          <div className="lab-controls">
            <div className="lab-control-group">
              <div className="lab-control-row">
                <span className="lab-control-label">
                  {lang === 'zh' ? '选择亲核试剂（与 CH₃COCl 反应）' : 'Select Nucleophile (+ CH₃COCl)'}
                </span>
                <span className="lab-control-val">{nuc.formula}</span>
              </div>
              <div className="lab-preset-row">
                {NUCLEOPHILES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`lab-pill${nucId === item.id ? ' is-active' : ''}`}
                    onClick={() => {
                      setNucId(item.id);
                      setStepIdx(0);
                      setIsPlaying(false);
                    }}
                  >
                    {pick(item.label)}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-control-group">
              <div className="lab-control-row">
                <span className="lab-control-label">
                  {lang === 'zh' ? '机理分步播放' : 'Mechanism Steps'}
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
                  title={lang === 'zh' ? '重置' : 'Reset'}
                  aria-label={lang === 'zh' ? '重置' : 'Reset'}
                >
                  <RotateCcw size={13} style={{ verticalAlign: 'middle' }} />
                </button>
              </div>
            </div>

            <div className="lab-readout-grid">
              <div className="lab-readout">
                <span className="lab-readout-label">
                  {lang === 'zh' ? '中心碳杂化演变' : 'Hybridisation'}
                </span>
                <span
                  className="lab-readout-val"
                  style={{
                    fontSize: '12.5px',
                    color: stepIdx === 2 ? 'var(--accent-warn)' : 'var(--accent-ok)',
                  }}
                >
                  {pick(stepMeta.hybridisation)}
                </span>
              </div>
              <div className="lab-readout">
                <span className="lab-readout-label">
                  {lang === 'zh' ? '副产物 / 现象' : 'By-product / Obs.'}
                </span>
                <span className="lab-readout-val" style={{ fontSize: '12.5px', color: 'var(--accent)' }}>
                  {nuc.byproductShort}
                </span>
              </div>
            </div>

            <div className="lab-control-group">
              <div style={{ fontSize: '12.4px', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                <strong style={{ color: 'var(--ink)' }}>
                  {lang === 'zh' ? '宏观现象：' : 'Observation: '}
                </strong>
                {pick(nuc.observation)}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11.5px',
                  color: 'var(--ink)',
                  padding: '6px 9px',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--rule)',
                }}
              >
                {nuc.overallEquation}
              </div>
            </div>

            <div className="lab-caption">
              <strong>{lang === 'zh' ? 'CIE Paper 4 得分要点：' : 'CIE Paper 4 Scoring Cue: '}</strong>
              {pick(stepMeta.markCue)}
            </div>
          </div>
        </div>
      ) : (
        <div className="lab-split">
          {/* Hydrolysis Test-Tube Bench + Electronic Structure Stage */}
          <div className="lab-stage" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {renderTestTubeBenchSvg()}
            {renderHydrolysisElectronicSvg()}
          </div>

          {/* Hydrolysis Comparator Controls */}
          <div className="lab-controls">
            <div className="lab-control-group">
              <div className="lab-control-row">
                <span className="lab-control-label">
                  {lang === 'zh' ? '水解速率对比实验' : 'Hydrolysis Rate Race'}
                </span>
                <span className="lab-control-val">AgNO₃(aq) / EtOH</span>
              </div>
              <div className="lab-preset-row">
                <button
                  type="button"
                  className="lab-pill is-active"
                  style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '8px 12px' }}
                  onClick={() => {
                    setHydroHasRun(true);
                    setHydroRunSerial((s) => s + 1);
                  }}
                >
                  <Play size={13} />
                  <span>
                    {lang === 'zh'
                      ? hydroHasRun
                        ? '重新运行对比'
                        : '运行对比实验 (Run Comparison)'
                      : hydroHasRun
                        ? 'Re-Run Comparison'
                        : 'Run Comparison'}
                  </span>
                </button>
                <button
                  type="button"
                  className="lab-pill"
                  onClick={() => setHydroHasRun(false)}
                  aria-label={lang === 'zh' ? '重置试管' : 'Reset tubes'}
                >
                  <RotateCcw size={13} style={{ verticalAlign: 'middle' }} />
                </button>
              </div>
            </div>

            <div className="lab-control-group">
              <div className="lab-control-row">
                <span className="lab-control-label">
                  {lang === 'zh' ? '选择化合物剖析电子结构' : 'Inspect Compound'}
                </span>
                <span className="lab-control-val" style={{ color: hydroSpec.colorVar }}>
                  {hydroSpec.formula}
                </span>
              </div>
              <div className="lab-preset-row">
                {HYDROLYSIS_COMPOUNDS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`lab-pill${selectedHydro === c.id ? ' is-active' : ''}`}
                    onClick={() => setSelectedHydro(c.id)}
                  >
                    {c.rank} {c.formula}
                    {c.id === 'c6h5ch2cl' ? (lang === 'zh' ? ' (拓展)' : ' (Ext)') : ''}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-readout-grid">
              <div className="lab-readout">
                <span className="lab-readout-label">
                  {lang === 'zh' ? '相对水解速率' : 'Hydrolysis Rate'}
                </span>
                <span className="lab-readout-val" style={{ fontSize: '12.5px', color: hydroSpec.colorVar }}>
                  {pick(hydroSpec.rateLabel)}
                </span>
              </div>
              <div className="lab-readout">
                <span className="lab-readout-label">
                  {lang === 'zh' ? 'C–Cl 键特征' : 'C–Cl Bond Character'}
                </span>
                <span className="lab-readout-val" style={{ fontSize: '12px' }}>
                  {pick(hydroSpec.bondStrength)}
                </span>
              </div>
            </div>

            <div className="lab-control-group">
              <div style={{ fontSize: '12.5px', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                <strong style={{ color: 'var(--ink)' }}>
                  {lang === 'zh' ? '现象（AgNO₃/EtOH）：' : 'Observation: '}
                </strong>
                {pick(hydroSpec.observation)}
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                <strong style={{ color: 'var(--ink)' }}>
                  {lang === 'zh' ? '电子效应解析：' : 'Electronic Rationale: '}
                </strong>
                {pick(hydroSpec.electronicReason)}
              </div>
            </div>

            <div className="lab-caption">
              <strong>{lang === 'zh' ? 'CIE 33.3.4 速率排序总律：' : 'CIE 33.3.4 Hydrolysis Ranking: '}</strong>
              {lang === 'zh'
                ? '必考三类：CH₃COCl（双重 −I 加成-消除）> CH₃CH₂Cl（单一 −I 的 SN2）≫ C₆H₅Cl（Cl 孤对电子入环赋予部分双键性，不水解）；拓展对比：C₆H₅CH₂Cl（苄基碳正离子离域稳定）介于酰氯与氯乙烷之间。'
                : 'Core 3 classes: CH₃COCl (dual −I, addition–elimination) > CH₃CH₂Cl (single −I, SN2) ≫ C₆H₅Cl (Cl lone-pair delocalisation gives partial double-bond character). Extension: C₆H₅CH₂Cl (delocalised benzylic carbocation) sits between RCOCl and RCl.'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
