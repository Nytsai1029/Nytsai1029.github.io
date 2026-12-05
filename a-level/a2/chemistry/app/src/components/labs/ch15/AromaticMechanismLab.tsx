import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { useI18n } from '../../../context/I18nContext';
import type { BilingualText } from '../../../types/chemistry';

gsap.registerPlugin(useGSAP);

type LabMode = 'mechanism' | 'directing';
type MechanismId = 'nitration' | 'bromination' | 'acylation' | 'acyl-ethanol';
type SubstituentId = 'OH' | 'NH2' | 'OCH3' | 'CH3' | 'Cl' | 'COOCH3' | 'NO2' | 'COOH' | 'COCH3';

interface MechanismStepInfo {
  title: BilingualText;
  hybridisation: BilingualText;
  electronFlow: BilingualText;
  equation: BilingualText;
  markCue: BilingualText;
}

interface MechanismSpec {
  id: MechanismId;
  label: BilingualText;
  shortTag: string;
  electrophileLabel: string;
  substituentLabel: string;
  reagentText: BilingualText;
  catalystText: string;
  byproduct: string;
  isAromatic: boolean;
  steps: [MechanismStepInfo, MechanismStepInfo, MechanismStepInfo, MechanismStepInfo];
}

const MECHANISMS: MechanismSpec[] = [
  {
    id: 'nitration',
    label: { zh: '硝化反应 (NO₂⁺)', en: 'Nitration (NO₂⁺)' },
    shortTag: 'NO₂⁺',
    electrophileLabel: 'NO₂⁺',
    substituentLabel: 'NO₂',
    reagentText: {
      zh: '浓 HNO₃ + 浓 H₂SO₄（25–60 °C，典型 50–55 °C）',
      en: 'conc. HNO₃ + conc. H₂SO₄ (25–60 °C; typical 50–55 °C)',
    },
    catalystText: 'HSO₄⁻ → H₂SO₄',
    byproduct: 'H⁺ (+ HSO₄⁻ → H₂SO₄)',
    isAromatic: true,
    steps: [
      {
        title: { zh: '第 1 步 · 亲电试剂 NO₂⁺ 生成', en: 'Step 1 · Electrophile Generation' },
        hybridisation: { zh: '6 × sp²', en: '6 × sp²' },
        electronFlow: {
          zh: '浓 H₂SO₄ 作为强酸向浓 HNO₃ 提供质子，脱水生成线性强亲电试剂 nitronium ion（NO₂⁺）。',
          en: 'Concentrated H₂SO₄ protonates HNO₃, which dehydrates to generate the strongly electrophilic nitronium ion (NO₂⁺).',
        },
        equation: {
          zh: 'HNO₃ + 2H₂SO₄ → NO₂⁺ + 2HSO₄⁻ + H₃O⁺',
          en: 'HNO₃ + 2H₂SO₄ → NO₂⁺ + 2HSO₄⁻ + H₃O⁺',
        },
        markCue: {
          zh: 'CIE 亦接受一步式：HNO₃ + H₂SO₄ → NO₂⁺ + HSO₄⁻ + H₂O；CIE 30.1.1(b) 温区为 25–60 °C（典型 50–55 °C）以防二硝化。',
          en: 'CIE also accepts HNO₃ + H₂SO₄ → NO₂⁺ + HSO₄⁻ + H₂O. Keep temperature within CIE 30.1.1(b) 25–60 °C (typical 50–55 °C) to prevent dinitration.',
        },
      },
      {
        title: { zh: '第 2 步 · 苯环 π 电子进攻 NO₂⁺', en: 'Step 2 · π-System Attack on NO₂⁺' },
        hybridisation: { zh: '6 × sp² → 5 sp² + 1 sp³', en: '6 × sp² → 5 sp² + 1 sp³' },
        electronFlow: {
          zh: '弯箭头从苯环离域 π 电子云内部出发指向 NO₂⁺ 的 N 原子，提供一对电子形成新的 C–N σ 键。',
          en: 'A curly arrow starts from inside the delocalised π ring to the positively charged N of NO₂⁺, forming a new C–N σ bond.',
        },
        equation: {
          zh: 'C₆H₆ + NO₂⁺ → [C₆H₆NO₂]⁺（慢，决速步）',
          en: 'C₆H₆ + NO₂⁺ → [C₆H₆NO₂]⁺ (slow, rate-determining)',
        },
        markCue: {
          zh: '弯箭头起于苯环内离域 π 电子云，并直接指向 NO₂⁺ 的 N 原子。',
          en: 'Start the curly arrow inside the delocalised π ring and point it directly to the N atom of NO₂⁺.',
        },
      },
      {
        title: { zh: '第 3 步 · 马蹄形 Arenium 中间体与去质子', en: 'Step 3 · Arenium Horseshoe Intermediate' },
        hybridisation: { zh: '5 × sp² + 1 × sp³（高亮碳）', en: '5 × sp² + 1 × sp³ (highlighted)' },
        electronFlow: {
          zh: '受进攻碳转为四面体 sp³ 碳（同时连有 H 与 NO₂）；其余 5 个 sp² 碳共享 4 个 π 电子构成带 `+` 的马蹄弧。C–H 键电子对流回环内。',
          en: 'The attacked carbon becomes tetrahedral sp³ (bonded to H and NO₂). The horseshoe spans the remaining five sp² carbons; electrons from the C–H bond move back into the ring.',
        },
        equation: {
          zh: '[C₆H₆NO₂]⁺ → C₆H₅NO₂ + H⁺（快）',
          en: '[C₆H₆NO₂]⁺ → C₆H₅NO₂ + H⁺ (fast)',
        },
        markCue: {
          zh: '马蹄缺口必须正对 sp³ 碳原子，正号放在马蹄内部；弯箭头从 C–H 键中央指向环内。',
          en: 'Leave the horseshoe open towards the sp³ carbon with “+” inside; start the curly arrow on the C–H bond.',
        },
      },
      {
        title: { zh: '第 4 步 · 脱去 H⁺ 恢复芳香稳定化', en: 'Step 4 · Proton Loss & Aromaticity Restored' },
        hybridisation: { zh: '6 × sp²（恢复芳香性）', en: '6 × sp² (aromaticity restored)' },
        electronFlow: {
          zh: '受进攻碳重新变回平面 sp² 杂化，6 电子离域 π 环完整恢复，得到 nitrobenzene；脱出的 H⁺ 与 HSO₄⁻ 结合再生 H₂SO₄ 催化剂。',
          en: 'The carbon re-hybridises to sp², restoring the stabilised 6-electron delocalised π ring in nitrobenzene. H⁺ combines with HSO₄⁻ to regenerate H₂SO₄.',
        },
        equation: {
          zh: 'C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O   (H⁺ + HSO₄⁻ → H₂SO₄)',
          en: 'C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O   (H⁺ + HSO₄⁻ → H₂SO₄)',
        },
        markCue: {
          zh: '芳香稳定化能的恢复正是苯环优先取代而非加成的热力学驱动力。',
          en: 'Restoring aromatic stabilisation explains why substitution predominates over addition.',
        },
      },
    ],
  },
  {
    id: 'bromination',
    label: { zh: '溴化反应 (Br⁺)', en: 'Bromination (Br⁺)' },
    shortTag: 'Br⁺',
    electrophileLabel: 'Br⁺',
    substituentLabel: 'Br',
    reagentText: {
      zh: 'Br₂ + 无水 AlBr₃（或 FeBr₃），室温',
      en: 'Br₂ + anhydrous AlBr₃ (or FeBr₃), r.t.',
    },
    catalystText: 'AlBr₄⁻ → AlBr₃ + HBr',
    byproduct: 'H⁺ (+ AlBr₄⁻ → HBr + AlBr₃)',
    isAromatic: true,
    steps: [
      {
        title: { zh: '第 1 步 · 卤素载体 AlBr₃ 极化生成 Br⁺', en: 'Step 1 · Electrophile Generation via AlBr₃' },
        hybridisation: { zh: '6 × sp²', en: '6 × sp²' },
        electronFlow: {
          zh: '缺电子 Lewis acid 催化剂 AlBr₃ 接受 Br–Br 一对电子，使 Br–Br 异裂生成强亲电试剂 Br⁺ 与 AlBr₄⁻。',
          en: 'Anhydrous AlBr₃ (a halogen carrier / Lewis acid) polarises Br₂ until the Br–Br bond breaks heterolytically, forming Br⁺ and AlBr₄⁻.',
        },
        equation: {
          zh: 'Br₂ + AlBr₃ → Br⁺ + AlBr₄⁻',
          en: 'Br₂ + AlBr₃ → Br⁺ + AlBr₄⁻',
        },
        markCue: {
          zh: '纯苯需借助无水 AlBr₃ 或 FeBr₃ 极化非极性 Br₂；干燥条件可保持卤素载体催化活性。',
          en: 'Benzene requires anhydrous AlBr₃ or FeBr₃ to polarise Br₂ and preserve Lewis-acid catalyst activity.',
        },
      },
      {
        title: { zh: '第 2 步 · 苯环 π 电子云进攻 Br⁺', en: 'Step 2 · π-Attack on Br⁺' },
        hybridisation: { zh: '6 × sp² → 5 sp² + 1 sp³', en: '6 × sp² → 5 sp² + 1 sp³' },
        electronFlow: {
          zh: '离域 π 体系提供一对电子进攻 Br⁺，在受进攻碳原子上形成新的 C–Br 共价键。',
          en: 'A pair of electrons from the delocalised π system attacks Br⁺ to form a new C–Br covalent bond.',
        },
        equation: {
          zh: 'C₆H₆ + Br⁺ → [C₆H₆Br]⁺',
          en: 'C₆H₆ + Br⁺ → [C₆H₆Br]⁺',
        },
        markCue: {
          zh: '反应中该电子对由 delocalised π system 转移至新形成的 C–Br 键中。',
          en: 'Before step 2 the electron pair is in the π ring; afterwards it forms the C–Br bond.',
        },
      },
      {
        title: { zh: '第 3 步 · Arenium 马蹄形中间体（1 个 sp³ 碳）', en: 'Step 3 · Arenium Horseshoe Intermediate' },
        hybridisation: { zh: '5 × sp² + 1 × sp³（高亮碳）', en: '5 × sp² + 1 × sp³ (highlighted)' },
        electronFlow: {
          zh: '中间体含 5 个 sp² 碳与 1 个连有 H、Br 的 sp³ 碳；C–H 键的电子对经弯箭头回流至苯环以消除正电荷。',
          en: 'The intermediate contains five sp² carbons and one sp³ carbon bonded to H and Br. The C–H bond breaks heterolytically, returning its electron pair to the ring.',
        },
        equation: {
          zh: '[C₆H₆Br]⁺ → C₆H₅Br + H⁺',
          en: '[C₆H₆Br]⁺ → C₆H₅Br + H⁺',
        },
        markCue: {
          zh: 'Paper 4 高频考点：该中间体中碳杂化统计必为 0 sp, 5 sp², 1 sp³。',
          en: 'Paper 4 favourite: hybridisation count in the intermediate is 0 sp, 5 sp², 1 sp³.',
        },
      },
      {
        title: { zh: '第 4 步 · 释放 HBr 并再生 AlBr₃', en: 'Step 4 · Proton Loss & Catalyst Regeneration' },
        hybridisation: { zh: '6 × sp²（恢复芳香性）', en: '6 × sp² (aromaticity restored)' },
        electronFlow: {
          zh: '苯环完全恢复 6 电子离域芳香性得到 bromobenzene；H⁺ 与 AlBr₄⁻ 反应释放白雾 HBr 并再生 AlBr₃。',
          en: 'Aromaticity is restored in bromobenzene; H⁺ reacts with AlBr₄⁻ to form steamy HBr fumes and regenerate AlBr₃.',
        },
        equation: {
          zh: 'H⁺ + AlBr₄⁻ → HBr + AlBr₃（总反应：C₆H₆ + Br₂ → C₆H₅Br + HBr）',
          en: 'H⁺ + AlBr₄⁻ → HBr + AlBr₃   (overall: C₆H₆ + Br₂ → C₆H₅Br + HBr)',
        },
        markCue: {
          zh: 'AlBr₃ 反应前后化学性质与质量不变，完整再生。',
          en: 'AlBr₃ acts strictly as a catalyst and is regenerated in the final step.',
        },
      },
    ],
  },
  {
    id: 'acylation',
    label: { zh: '傅克酰基化 (CH₃CO⁺)', en: 'Friedel–Crafts Acylation (CH₃CO⁺)' },
    shortTag: 'CH₃CO⁺',
    electrophileLabel: '⁺C(=O)CH₃',
    substituentLabel: 'COCH₃',
    reagentText: {
      zh: 'CH₃COCl + 无水 AlCl₃，加热回流',
      en: 'CH₃COCl + anhydrous AlCl₃, heat under reflux',
    },
    catalystText: 'AlCl₄⁻ → AlCl₃ + HCl',
    byproduct: 'H⁺ (+ AlCl₄⁻ → HCl + AlCl₃)',
    isAromatic: true,
    steps: [
      {
        title: { zh: '第 1 步 · 生成酰基正离子 CH₃C⁺=O', en: 'Step 1 · Acylium Ion Generation' },
        hybridisation: { zh: '6 × sp²', en: '6 × sp²' },
        electronFlow: {
          zh: '无水 AlCl₃ 从 ethanoyl chloride（CH₃COCl）中夺取 Cl⁻，产生强亲电的 acylium ion（CH₃C⁺=O）与 AlCl₄⁻。',
          en: 'Anhydrous AlCl₃ abstracts Cl⁻ from ethanoyl chloride to produce the electrophilic acylium ion (CH₃C⁺=O) and AlCl₄⁻.',
        },
        equation: {
          zh: 'CH₃COCl + AlCl₃ → CH₃C⁺=O + AlCl₄⁻',
          en: 'CH₃COCl + AlCl₃ → CH₃C⁺=O + AlCl₄⁻',
        },
        markCue: {
          zh: '正电荷必须标在酰基的羰基碳原子上（CH₃C⁺=O），这是 π 电子真正进攻的位点。',
          en: 'Place the positive charge on the carbonyl carbon of CH₃C⁺=O — that is the site attacked by the π ring.',
        },
      },
      {
        title: { zh: '第 2 步 · 苯环 π 电子进攻羰基碳', en: 'Step 2 · π-Attack on Carbonyl Carbon' },
        hybridisation: { zh: '6 × sp² → 5 sp² + 1 sp³', en: '6 × sp² → 5 sp² + 1 sp³' },
        electronFlow: {
          zh: '苯环 π 电子云沿弯箭头指向 CH₃C⁺=O 的缺电子碳原子，构筑新的芳香 C–C 键。',
          en: 'The benzene π ring donates an electron pair to the positively charged carbon of CH₃C⁺=O, forging a new C–C bond.',
        },
        equation: {
          zh: 'C₆H₆ + CH₃C⁺=O → [C₆H₆COCH₃]⁺',
          en: 'C₆H₆ + CH₃C⁺=O → [C₆H₆COCH₃]⁺',
        },
        markCue: {
          zh: '相比烷基化，酰基化引入的 –COCH₃ 为吸电子钝化基，产物不会过度多取代，合成更纯净。',
          en: 'Unlike alkylation, the –COCH₃ product deactivates the ring and cleanly stops at mono-acylation.',
        },
      },
      {
        title: { zh: '第 3 步 · 马蹄形中间体 C–H 键回流', en: 'Step 3 · Arenium Horseshoe Deprotonation' },
        hybridisation: { zh: '5 × sp² + 1 × sp³（高亮碳）', en: '5 × sp² + 1 × sp³ (highlighted)' },
        electronFlow: {
          zh: '受进攻碳呈 sp³ 杂化（连接 H 与 –COCH₃）；C–H 键电子对回流至五碳马蹄弧内消除正电荷。',
          en: 'The attacked carbon is sp³-hybridised (bearing H and –COCH₃); the C–H bond electron pair returns into the ring.',
        },
        equation: {
          zh: '[C₆H₆COCH₃]⁺ → C₆H₅COCH₃ + H⁺',
          en: '[C₆H₆COCH₃]⁺ → C₆H₅COCH₃ + H⁺',
        },
        markCue: {
          zh: '检查中间体中 –COCH₃ 通过羰基碳直接连在苯环顶点上。',
          en: 'Verify that the carbonyl carbon (not O or CH₃) is bonded directly to the ring carbon.',
        },
      },
      {
        title: { zh: '第 4 步 · 生成 Phenylethanone 与 HCl', en: 'Step 4 · Phenylethanone & Catalyst Regenerated' },
        hybridisation: { zh: '6 × sp²（恢复芳香性）', en: '6 × sp² (aromaticity restored)' },
        electronFlow: {
          zh: '苯环重新恢复平面 6×sp² 芳香性得到芳香酮 phenylethanone（C₆H₅COCH₃），同时放出 HCl 气体并再生 AlCl₃。',
          en: 'Aromaticity is restored in phenylethanone (C₆H₅COCH₃); H⁺ combines with AlCl₄⁻ to give HCl gas and regenerate AlCl₃.',
        },
        equation: {
          zh: 'C₆H₆ + CH₃COCl → C₆H₅COCH₃ + HCl',
          en: 'C₆H₆ + CH₃COCl → C₆H₅COCH₃ + HCl',
        },
        markCue: {
          zh: '若在干燥条件下进行，可避免 AlCl₃ 与水剧烈水解失去催化活性。',
          en: 'Strictly anhydrous conditions prevent water from hydrolysing both CH₃COCl and AlCl₃.',
        },
      },
    ],
  },
  {
    id: 'acyl-ethanol',
    label: { zh: '酰氯 + 乙醇 (加成-消除)', en: 'Acyl Chloride + Ethanol (Add–Elim)' },
    shortTag: 'RCOCl',
    electrophileLabel: 'CH₃COCl',
    substituentLabel: 'OC₂H₅',
    reagentText: {
      zh: 'CH₃COCl + C₂H₅OH（室温剧烈反应）',
      en: 'CH₃COCl + C₂H₅OH (room temp, vigorous)',
    },
    catalystText: 'No catalyst required',
    byproduct: 'HCl (steamy white fumes)',
    isAromatic: false,
    steps: [
      {
        title: { zh: '第 1 步 · 强极化羰基碳与亲核试剂接近', en: 'Step 1 · Polarised Carbonyl & Nucleophile' },
        hybridisation: { zh: '羰基碳：sp² (120°)', en: 'Carbonyl C: sp² (120°)' },
        electronFlow: {
          zh: 'Ethanoyl chloride 羰基碳同时连接两个高电负性原子（=O 与 –Cl），呈现极强 δ⁺；乙醇氧原子携带两对孤对电子作为亲核试剂靠近。',
          en: 'Bonded to two strongly electronegative atoms (=O and –Cl), the carbonyl carbon carries a strong δ+ dipole, attracting the lone pair on the oxygen of ethanol.',
        },
        equation: {
          zh: 'CH₃C(δ+)(=Oδ−)Cl  +  :O(H)C₂H₅',
          en: 'CH₃C(δ+)(=Oδ−)Cl  +  :O(H)C₂H₅',
        },
        markCue: {
          zh: '必须清晰标出 C(δ+)=O(δ−) 偶极以及乙醇氧原子上的孤对电子！',
          en: 'CIE mark schemes award dedicated credit for the C(δ+)=O(δ−) dipole and the lone pair on O.',
        },
      },
      {
        title: { zh: '第 2 步 · 亲核加成（π 键打开，sp² → sp³）', en: 'Step 2 · Nucleophilic Addition (sp² → sp³)' },
        hybridisation: { zh: '羰基碳：sp² → sp³', en: 'Carbonyl C: sp² → sp³' },
        electronFlow: {
          zh: '弯箭头 1：乙醇 O 孤对电子进攻 δ⁺ 羰基碳；弯箭头 2：C=O 双键中 π 电子对同步转移至氧原子上形成 O⁻。',
          en: 'Curly arrow 1 from the ethanol O lone pair to the δ+ carbonyl C; curly arrow 2 pushes the C=O π electron pair onto oxygen.',
        },
        equation: {
          zh: 'CH₃COCl + C₂H₅OH → CH₃C(O⁻)(Cl)(⁺OHC₂H₅)',
          en: 'CH₃COCl + C₂H₅OH → CH₃C(O⁻)(Cl)(⁺OHC₂H₅)',
        },
        markCue: {
          zh: '两个弯箭头同步发生，羰基碳在加成过程中始终保持四价。',
          en: 'Both arrows occur synchronously, maintaining four bonds to carbon throughout addition.',
        },
      },
      {
        title: { zh: '第 3 步 · 四面体氧负离子中间体消除 HCl', en: 'Step 3 · Tetrahedral Intermediate Elimination' },
        hybridisation: { zh: '中心碳：sp³（四面体）', en: 'Central C: sp³ (tetrahedral)' },
        electronFlow: {
          zh: '中间体中心碳为 sp³ 四面体构型。弯箭头 3：O⁻ 孤对电子回落重建 C=O 双键；弯箭头 4：C–Cl 键断裂释放 Cl⁻；弯箭头 5：O–H 键断裂脱去 H⁺。',
          en: 'In the sp³ tetrahedral intermediate, O⁻ reforms C=O, the C–Cl bond breaks to expel Cl⁻, and O–H breaks to release H⁺.',
        },
        equation: {
          zh: 'CH₃C(O⁻)(Cl)(⁺OHC₂H₅) → CH₃COOC₂H₅ + HCl',
          en: 'CH₃C(O⁻)(Cl)(⁺OHC₂H₅) → CH₃COOC₂H₅ + HCl',
        },
        markCue: {
          zh: '四面体中间体需完整标出氧负离子（O⁻）与质子化氧（O⁺）两个形式电荷，以对应 CIE 完整评分点。',
          en: 'Show both formal charges (O⁻ and O⁺) on the tetrahedral intermediate for full CIE credit.',
        },
      },
      {
        title: { zh: '第 4 步 · 不可逆生成酯与白雾 HCl', en: 'Step 4 · Ester Formed & HCl Eliminated' },
        hybridisation: { zh: '酯羰基碳：sp²（恢复平面）', en: 'Ester carbonyl C: sp² (restored)' },
        electronFlow: {
          zh: '羰基碳恢复平面 sp² 杂化，室温下快速且完全不可逆地生成香甜气味的 ethyl ethanoate（CH₃COOC₂H₅）与白雾状 HCl 气体。',
          en: 'The ester carbonyl returns to sp², giving ethyl ethanoate (CH₃COOC₂H₅) rapidly and irreversibly at room temperature with steamy white fumes of HCl.',
        },
        equation: {
          zh: 'CH₃COCl + C₂H₅OH → CH₃COOC₂H₅ + HCl',
          en: 'CH₃COCl + C₂H₅OH → CH₃COOC₂H₅ + HCl',
        },
        markCue: {
          zh: '比羧酸 + 醇酯化（可逆、需浓 H₂SO₄ 加热回流）转化率高得多，是工业/合成制酯首选。',
          en: 'Far faster and higher-yielding than carboxylic acid esterification because it goes to completion at r.t.',
        },
      },
    ],
  },
];

interface SubstituentSpec {
  id: SubstituentId;
  formula: string;
  name: BilingualText;
  syllabusScope: 'core' | 'extension';
  directing: '2,4' | '3';
  reactivity: 'strong-act' | 'mod-act' | 'weak-deact' | 'strong-deact';
  reactivityLabel: BilingualText;
  electronicEffect: BilingualText;
  arrowDir: 'into-ring' | 'out-of-ring';
  hasLonePair: boolean;
  exampleProduct: BilingualText;
  examSummary: BilingualText;
}

const SUBSTITUENTS: SubstituentSpec[] = [
  {
    id: 'OH',
    formula: '–OH',
    name: { zh: 'Phenol (羟基)', en: 'Phenol (–OH)' },
    syllabusScope: 'core',
    directing: '2,4',
    reactivity: 'strong-act',
    reactivityLabel: { zh: '强活化 (Strongly Activating)', en: 'Strongly Activating' },
    electronicEffect: { zh: 'O 孤对电子强 +M 共振入环（压倒 –I）', en: 'O lone-pair +M delocalisation into ring (dominates –I)' },
    arrowDir: 'into-ring',
    hasLonePair: true,
    exampleProduct: {
      zh: 'Br₂(aq) 室温直接生成 2,4,6-tribromophenol 白色沉淀；稀 HNO₃ 得 2- 与 4-nitrophenol',
      en: 'Br₂(aq) at r.t. → 2,4,6-tribromophenol (white ppt); dil. HNO₃ → 2- & 4-nitrophenol',
    },
    examSummary: {
      zh: '无需卤素载体催化剂即可剧烈溴化与硝化；O 孤对电子显著提高 2,4,6-位电子云密度。注意：与无水 AlCl₃ 会形成路易斯酸碱配合物 PhOH⁺–AlCl₃⁻，故不发生 Friedel–Crafts 环取代。',
      en: 'Reacts rapidly without a halogen carrier; O lone pair enriches C-2, 4, 6. Complexes with AlCl₃ (PhOH⁺–AlCl₃⁻), so phenol fails Friedel–Crafts ring substitution.',
    },
  },
  {
    id: 'NH2',
    formula: '–NH₂',
    name: { zh: 'Phenylamine (氨基)', en: 'Phenylamine (–NH₂)' },
    syllabusScope: 'core',
    directing: '2,4',
    reactivity: 'strong-act',
    reactivityLabel: { zh: '强活化 (Strongly Activating)', en: 'Strongly Activating' },
    electronicEffect: { zh: 'N 孤对电子强 +M 离域入环（同时削弱碱性）', en: 'N lone-pair +M delocalisation into ring (also lowers basicity)' },
    arrowDir: 'into-ring',
    hasLonePair: true,
    exampleProduct: {
      zh: 'Br₂(aq) 室温立得 2,4,6-tribromophenylamine 白色沉淀',
      en: 'Br₂(aq) at r.t. → 2,4,6-tribromophenylamine (white ppt)',
    },
    examSummary: {
      zh: '同一个电子效应解释两道高频题：苯环更易被 Br₂ 亲电取代，且 N 孤对电子更难结合 H⁺（弱碱）；另外 N 孤对与 AlCl₃ 配位使苯胺不发生 Friedel–Crafts 反应。',
      en: 'Explains super-activated Br₂(aq) substitution AND weaker basicity than NH₃; N lone pair also complexes with AlCl₃ so phenylamine fails Friedel–Crafts.',
    },
  },
  {
    id: 'OCH3',
    formula: '–OCH₃',
    name: { zh: 'Methoxybenzene (烷氧基 –OR · 拓展)', en: 'Methoxybenzene (–OR · Extension)' },
    syllabusScope: 'extension',
    directing: '2,4',
    reactivity: 'strong-act',
    reactivityLabel: { zh: '强活化 (Strongly Activating)', en: 'Strongly Activating' },
    electronicEffect: { zh: 'O 原子直接连苯环，孤对电子强 +M 离域（同 –OCOR 酯氧端）', en: 'O bonded to ring donates lone pair via +M (same as –OCOR ester oxygen)' },
    arrowDir: 'into-ring',
    hasLonePair: true,
    exampleProduct: {
      zh: 'Br₂ → 2- 与 4-bromomethoxybenzene；苯甲酸苯酯中 –OCOPh 所在苯环更具活性',
      en: 'Br₂ → 2- & 4-bromomethoxybenzene; in phenyl benzoate, the O-linked ring reacts selectively',
    },
    examSummary: {
      zh: '[拓展 · CIE 30.1.4 不作必考要求] 凡氧原子直接连苯环的基团（–OH, –OR, –OCOR）均通过 +M 活化苯环并走 2,4,6-配对定位。',
      en: '[Extension · beyond CIE 30.1.4] Any substituent bonded to the ring through oxygen (–OH, –OR, –OCOR) activates the ring via +M and directs via 2,4,6-pairing.',
    },
  },
  {
    id: 'CH3',
    formula: '–CH₃',
    name: { zh: 'Methylbenzene (甲基)', en: 'Methylbenzene (–CH₃)' },
    syllabusScope: 'core',
    directing: '2,4',
    reactivity: 'mod-act',
    reactivityLabel: { zh: '中等活化 (Moderately Activating)', en: 'Moderately Activating' },
    electronicEffect: { zh: '烷基正诱导效应（+I）向苯环推电子', en: 'Electron-donating alkyl positive inductive effect (+I)' },
    arrowDir: 'into-ring',
    hasLonePair: false,
    exampleProduct: {
      zh: '硝化（<30 °C）得 1-methyl-2-nitrobenzene 与 1-methyl-4-nitrobenzene；Cl₂/AlCl₃ 得 2- 与 4-氯甲苯',
      en: 'Nitration (<30 °C) → 2- and 4-nitromethylbenzene; Cl₂/AlCl₃ → 2- and 4-chloromethylbenzene',
    },
    examSummary: {
      zh: '比纯苯更易发生亲电取代，硝化温度须压低至 <30 °C 以避免多硝化（TNT）。',
      en: 'More reactive than benzene; keep nitration below 30 °C to control mono-substitution.',
    },
  },
  {
    id: 'Cl',
    formula: '–Cl',
    name: { zh: 'Chlorobenzene (氯基 · 拓展)', en: 'Chlorobenzene (–Cl · Extension)' },
    syllabusScope: 'extension',
    directing: '2,4',
    reactivity: 'weak-deact',
    reactivityLabel: { zh: '弱钝化但 2,4-定位 (Deactivating, 2,4-Directing)', en: 'Weakly Deactivating (Yet 2,4-Directing)' },
    electronicEffect: { zh: '高电负性 –I 降低环总密度，但 Cl 孤对电子稳定 2,4-中间体', en: 'Strong –I lowers overall ring density, while Cl lone pair stabilises 2,4-arenium ions' },
    arrowDir: 'out-of-ring',
    hasLonePair: true,
    exampleProduct: {
      zh: 'CH₃Cl / AlCl₃ → 1-chloro-2-methylbenzene 与 1-chloro-4-methylbenzene（主产物）',
      en: 'CH₃Cl / AlCl₃ → 1-chloro-2-methylbenzene and 1-chloro-4-methylbenzene',
    },
    examSummary: {
      zh: '[拓展 · CIE 30.1.4 不作必考要求] 唯一“钝化却 2,4-定位”的常见取代基（Cl 3p 与 C 2p 轨道尺寸失配使 +M 弱于 –I）；同时 Cl 孤对离域赋予 C–Cl 部分双键性，使其不与 NaOH 水解。',
      en: '[Extension · beyond CIE 30.1.4] Classic exception: 3p–2p orbital mismatch makes +M weaker than –I (overall deactivating), yet Cl lone pair stabilises 2,4-intermediates and strengthens C–Cl against hydrolysis.',
    },
  },
  {
    id: 'COOCH3',
    formula: '–COOCH₃',
    name: { zh: 'Methyl Benzoate (酯羰基 –COOR · 拓展)', en: 'Methyl Benzoate (–COOR · Extension)' },
    syllabusScope: 'extension',
    directing: '3',
    reactivity: 'strong-deact',
    reactivityLabel: { zh: '钝化 (Deactivating)', en: 'Deactivating' },
    electronicEffect: { zh: 'C=O 碳直接连苯环，–I 与 –M 拉电子（与 –OCOR 方向相反！）', en: 'Carbonyl C bonded to ring withdraws via –I / –M (opposite to –OCOR!)' },
    arrowDir: 'out-of-ring',
    hasLonePair: false,
    exampleProduct: {
      zh: '浓 HNO₃ / 浓 H₂SO₄ → methyl 3-nitrobenzoate（3,5-定位）',
      en: 'Conc. HNO₃ / conc. H₂SO₄ → methyl 3-nitrobenzoate (1,3,5-pairing)',
    },
    examSummary: {
      zh: '[拓展 · CIE 30.1.4 不作必考要求] 辨析酯基朝向：–COOR 以羰基碳连环呈钝化 3-定位，而 –OCOR 以氧连环呈活化 2,4-定位。',
      en: '[Extension · beyond CIE 30.1.4] Inspect ester orientation: –COOR (C=O on ring) is deactivating 3-directing, whereas –OCOR (O on ring) is activating 2,4-directing.',
    },
  },
  {
    id: 'NO2',
    formula: '–NO₂',
    name: { zh: 'Nitrobenzene (硝基)', en: 'Nitrobenzene (–NO₂)' },
    syllabusScope: 'core',
    directing: '3',
    reactivity: 'strong-deact',
    reactivityLabel: { zh: '强钝化 (Strongly Deactivating)', en: 'Strongly Deactivating' },
    electronicEffect: { zh: '极强吸电子效应（–I 与 –M）抽走 2,4,6-位电子云', en: 'Powerful electron-withdrawing (–I and –M) depletes positions 2, 4 and 6' },
    arrowDir: 'out-of-ring',
    hasLonePair: false,
    exampleProduct: {
      zh: '浓 HNO₃/H₂SO₄ 强加热（~100 °C）→ 1,3-dinitrobenzene；无法进行 Friedel–Crafts 反应',
      en: 'Conc. HNO₃/H₂SO₄ at ~100 °C → 1,3-dinitrobenzene; fails Friedel–Crafts reactions',
    },
    examSummary: {
      zh: '2,4,6-位严重缺电子，亲电试剂被迫进攻相对阻力最小的 3-（及 5-）位。',
      en: 'Because positions 2, 4 and 6 are strongly deactivated, electrophiles attack positions 3 (and 5).',
    },
  },
  {
    id: 'COOH',
    formula: '–COOH',
    name: { zh: 'Benzoic Acid (羧基)', en: 'Benzoic Acid (–COOH)' },
    syllabusScope: 'core',
    directing: '3',
    reactivity: 'strong-deact',
    reactivityLabel: { zh: '钝化 (Deactivating)', en: 'Deactivating' },
    electronicEffect: { zh: '强吸电子羰基 C=O 通过 –I 与 –M 降低苯环电子云密度', en: 'Electron-withdrawing C=O withdraws π density via –I and –M' },
    arrowDir: 'out-of-ring',
    hasLonePair: false,
    exampleProduct: {
      zh: '浓 HNO₃ / 浓 H₂SO₄（加热）→ 3-nitrobenzoic acid；Br₂ / FeBr₃（加热）→ 3-bromobenzoic acid',
      en: 'Conc. HNO₃ / conc. H₂SO₄ (heat) → 3-nitrobenzoic acid; Br₂ / FeBr₃ (heat) → 3-bromobenzoic acid',
    },
    examSummary: {
      zh: '合成 3-取代苯甲酸时须先氧化侧链制 –COOH，再执行亲电取代。',
      en: 'Install –COOH before electrophilic substitution whenever a 1,3-disubstituted product is targeted.',
    },
  },
  {
    id: 'COCH3',
    formula: '–COCH₃',
    name: { zh: 'Phenylethanone (酰基)', en: 'Phenylethanone (–COCH₃)' },
    syllabusScope: 'core',
    directing: '3',
    reactivity: 'strong-deact',
    reactivityLabel: { zh: '钝化 (Deactivating)', en: 'Deactivating' },
    electronicEffect: { zh: '吸电子酰基（–COR）拉电子钝化苯环，3-位定位', en: 'Electron-withdrawing acyl group (–COR) deactivates ring and directs to position 3' },
    arrowDir: 'out-of-ring',
    hasLonePair: false,
    exampleProduct: {
      zh: 'Br₂ / FeBr₃ → 1-(3-bromophenyl)ethanone（间位溴代）',
      en: 'Br₂ / FeBr₃ → 1-(3-bromophenyl)ethanone (3-substituted product)',
    },
    examSummary: {
      zh: '正因 –COR 钝化苯环，Friedel–Crafts 酰基化天然停留在单取代阶段。',
      en: 'Because –COR deactivates the ring, Friedel–Crafts acylation cleanly stops after a single substitution.',
    },
  },
];

// Regular hexagon geometry (center 190, 130, radius 52) with top vertex at (190,78)
const HEX_CX = 190;
const HEX_CY = 130;
const HEX_R = 52;
const HEX_VERTS = [0, 1, 2, 3, 4, 5].map((i) => {
  const rad = ((-90 + i * 60) * Math.PI) / 180;
  return {
    x: Number((HEX_CX + HEX_R * Math.cos(rad)).toFixed(1)),
    y: Number((HEX_CY + HEX_R * Math.sin(rad)).toFixed(1)),
  };
});
const HEX_POINTS = HEX_VERTS.map((v) => `${v.x},${v.y}`).join(' ');
// Vertices: 0 = top (C1), 1 = top-right (C2), 2 = bottom-right (C3), 3 = bottom (C4), 4 = bottom-left (C5), 5 = top-left (C6)

export const AromaticMechanismLab: React.FC = () => {
  const { lang, pick } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<LabMode>('mechanism');
  const [mechId, setMechId] = useState<MechanismId>('nitration');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [subId, setSubId] = useState<SubstituentId>('OH');

  const mech = MECHANISMS.find((m) => m.id === mechId) ?? MECHANISMS[0];
  const currentStep = mech.steps[stepIdx];
  const sub = SUBSTITUENTS.find((s) => s.id === subId) ?? SUBSTITUENTS[0];

  // Auto-play timer for stepping through the 4 mechanism phases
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
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying, mode]);

  // GSAP strokeDashoffset curly-arrow & highlight animations respecting prefers-reduced-motion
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
          const dur = reduce ? 0 : 0.72;

          // Draw curly arrows smoothly using strokeDashoffset
          const arrows = containerRef.current?.querySelectorAll<SVGPathElement>('.gsap-curly-arrow');
          arrows?.forEach((path, idx) => {
            const len = path.getTotalLength ? path.getTotalLength() : 120;
            gsap.set(path, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
            gsap.to(path, {
              strokeDashoffset: 0,
              duration: dur,
              delay: reduce ? 0 : idx * 0.18,
              ease: 'power2.out',
            });
          });

          // Highlight reactive carbon (sp2 -> sp3 -> sp2)
          const carbonHalo = containerRef.current?.querySelectorAll('.gsap-carbon-halo');
          if (carbonHalo && carbonHalo.length > 0) {
            gsap.fromTo(
              carbonHalo,
              { scale: 0.72, opacity: 0.25, transformOrigin: '50% 50%' },
              {
                scale: 1,
                opacity: 1,
                duration: reduce ? 0 : 0.5,
                ease: 'back.out(1.7)',
              }
            );
          }

          // Directing-mode active ring sites pulse
          const activeSites = containerRef.current?.querySelectorAll('.gsap-site-glow');
          if (activeSites && activeSites.length > 0) {
            gsap.fromTo(
              activeSites,
              { scale: 0.6, opacity: 0, transformOrigin: '50% 50%' },
              {
                scale: 1,
                opacity: 1,
                duration: reduce ? 0 : 0.45,
                stagger: reduce ? 0 : 0.08,
                ease: 'back.out(1.6)',
              }
            );
          }

          // Subtle stage text fade
          const stageNotes = containerRef.current?.querySelectorAll('.gsap-step-fade');
          if (stageNotes && stageNotes.length > 0) {
            gsap.fromTo(
              stageNotes,
              { y: reduce ? 0 : 6, opacity: reduce ? 1 : 0 },
              { y: 0, opacity: 1, duration: reduce ? 0 : 0.35, ease: 'power2.out' }
            );
          }
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [mode, mechId, stepIdx, subId] }
  );

  const handleSelectMechanism = (id: MechanismId) => {
    setMechId(id);
    setStepIdx(0);
    setIsPlaying(false);
  };

  // Horseshoe path open towards top-right vertex (index 1, angle -30 deg)
  // Center (190,130), radius 31: from +15 deg clockwise to -75 deg
  const horseshoePath = 'M 219.9 138.0 A 31 31 0 1 1 198.0 100.1';

  const renderAromaticMechanismSvg = () => {
    // Vertex 1 (top-right) is the attacked carbon: (235.0, 104.0)
    const cAttack = HEX_VERTS[1];

    return (
      <svg viewBox="0 0 480 250" role="img" aria-label={pick(mech.label)}>
        <defs>
          <marker
            id="am-curly-head"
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
            id="am-arrow-head"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--ink-secondary)" />
          </marker>
        </defs>

        {/* Subtle grid backdrop */}
        <rect x="0" y="0" width="480" height="250" fill="none" />

        {/* Step 1: Electrophile Generation Box */}
        {stepIdx === 0 && (
          <g className="gsap-step-fade">
            <rect
              x="28"
              y="34"
              width="424"
              height="168"
              rx="10"
              fill="var(--bg-solid)"
              stroke="var(--rule-strong)"
              strokeWidth="1.2"
            />
            <text
              x="240"
              y="62"
              textAnchor="middle"
              fill="var(--accent)"
              fontFamily="var(--font-mono)"
              fontSize="11.5"
              fontWeight="600"
            >
              {lang === 'zh' ? '亲电试剂生成步骤 (ELECTROPHILE GENERATION)' : 'ELECTROPHILE GENERATION'}
            </text>

            {mech.id === 'nitration' && (
              <>
                <text x="50" y="106" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="14.5" fontWeight="600">
                  HNO₃ + 2H₂SO₄
                </text>
                <line x1="184" y1="101" x2="220" y2="101" stroke="var(--ink-secondary)" strokeWidth="1.8" markerEnd="url(#am-arrow-head)" />
                <rect x="230" y="82" width="84" height="36" rx="8" fill="color-mix(in srgb, var(--accent) 12%, var(--bg-solid))" stroke="var(--accent)" strokeWidth="1.6" />
                <text x="272" y="105" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">
                  O=N⁺=O
                </text>
                <text x="326" y="105" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="13.5">
                  + 2HSO₄⁻ + H₃O⁺
                </text>
                <text x="240" y="146" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11.5">
                  HO–NO₂ + H₂SO₄ ⇌ H₂O⁺–NO₂ + HSO₄⁻  →  NO₂⁺ + H₂O
                </text>
                <text x="240" y="176" textAnchor="middle" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="12">
                  {lang === 'zh'
                    ? 'H₂SO₄ 作为更强酸将 HNO₃ 质子化并脱水，生成线性强亲电试剂 O=N⁺=O'
                    : 'H₂SO₄ acts as a stronger acid, protonating HNO₃ to lose H₂O and form linear O=N⁺=O'}
                </text>
              </>
            )}

            {mech.id === 'bromination' && (
              <>
                {/* Explicit Br-Br bond + dipoles + lone pair on right Br coordinating to AlBr3 */}
                <text x="54" y="122" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="16" fontWeight="700">
                  Br
                </text>
                <text x="58" y="99" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
                  δ⁺
                </text>
                <line x1="78" y1="117" x2="116" y2="117" stroke="var(--ink)" strokeWidth="2.1" />
                <text x="122" y="122" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="16" fontWeight="700">
                  Br
                </text>
                <text x="126" y="99" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
                  δ⁻
                </text>
                <circle cx="147" cy="112" r="2.1" fill="var(--accent)" />
                <circle cx="147" cy="120" r="2.1" fill="var(--accent)" />
                <text x="180" y="122" fill="var(--ink-secondary)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="600">
                  AlBr₃
                </text>
                {/* Arrow 1: Br-Br bond heterolytically onto right Br */}
                <path
                  className="gsap-curly-arrow"
                  d="M 97 114 Q 112 90 128 104"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.1"
                  markerEnd="url(#am-curly-head)"
                />
                {/* Arrow 2: Right Br lone pair to Al of AlBr3 */}
                <path
                  className="gsap-curly-arrow"
                  d="M 151 112 Q 166 92 183 107"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.1"
                  markerEnd="url(#am-curly-head)"
                />
                <line x1="234" y1="116" x2="270" y2="116" stroke="var(--ink-secondary)" strokeWidth="1.8" markerEnd="url(#am-arrow-head)" />
                <rect x="280" y="97" width="58" height="36" rx="8" fill="color-mix(in srgb, var(--accent) 12%, var(--bg-solid))" stroke="var(--accent)" strokeWidth="1.6" />
                <text x="309" y="120" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="16" fontWeight="700">
                  Br⁺
                </text>
                <text x="350" y="120" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15">
                  + AlBr₄⁻
                </text>
                <text x="240" y="174" textAnchor="middle" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="12">
                  {lang === 'zh'
                    ? 'Br 孤对电子配位至 Lewis 酸 AlBr₃，促使 Br–Br 键异裂生成强亲电试剂 Br⁺'
                    : 'A Br lone pair coordinates to AlBr₃ while the Br–Br bond breaks heterolytically to form Br⁺'}
                </text>
              </>
            )}

            {mech.id === 'acylation' && (
              <>
                {/* Explicit CH3-C(=O)-Cl with lone pair on Cl coordinating to AlCl3 */}
                <text x="44" y="126" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="13.5" fontWeight="600">
                  CH₃
                </text>
                <line x1="74" y1="121" x2="90" y2="121" stroke="var(--ink)" strokeWidth="1.9" />
                <text x="98" y="126" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="14.5" fontWeight="700">
                  C
                </text>
                <line x1="95" y1="111" x2="95" y2="91" stroke="var(--ink)" strokeWidth="1.8" />
                <line x1="101" y1="111" x2="101" y2="91" stroke="var(--ink)" strokeWidth="1.8" />
                <text x="98" y="85" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="14" fontWeight="700">
                  O
                </text>
                <line x1="106" y1="121" x2="134" y2="121" stroke="var(--ink)" strokeWidth="2.1" />
                <text x="144" y="126" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="14.5" fontWeight="700">
                  Cl
                </text>
                <circle cx="158" cy="116" r="2.1" fill="var(--accent)" />
                <circle cx="158" cy="124" r="2.1" fill="var(--accent)" />
                <text x="184" y="126" fill="var(--ink-secondary)" fontFamily="var(--font-mono)" fontSize="14.5" fontWeight="600">
                  AlCl₃
                </text>
                {/* Arrow 1: C-Cl bond breaks heterolytically to Cl */}
                <path
                  className="gsap-curly-arrow"
                  d="M 120 118 Q 130 96 142 108"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.1"
                  markerEnd="url(#am-curly-head)"
                />
                {/* Arrow 2: Cl lone pair coordinates to Al of AlCl3 */}
                <path
                  className="gsap-curly-arrow"
                  d="M 161 116 Q 174 96 188 110"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.1"
                  markerEnd="url(#am-curly-head)"
                />
                <line x1="232" y1="120" x2="262" y2="120" stroke="var(--ink-secondary)" strokeWidth="1.8" markerEnd="url(#am-arrow-head)" />
                <rect x="270" y="100" width="100" height="36" rx="8" fill="color-mix(in srgb, var(--accent) 12%, var(--bg-solid))" stroke="var(--accent)" strokeWidth="1.6" />
                <text x="320" y="123" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="14.5" fontWeight="700">
                  ⁺C(=O)CH₃
                </text>
                <text x="378" y="123" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="14">
                  + AlCl₄⁻
                </text>
                <text x="240" y="176" textAnchor="middle" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="12">
                  {lang === 'zh'
                    ? 'Cl 孤对电子配位至 AlCl₃ 且 C–Cl 键异裂，生成正电荷位于羰基碳的 acylium ion'
                    : 'Cl coordinates to AlCl₃ as C–Cl breaks heterolytically, forming the acylium ion with + on carbonyl C'}
                </text>
              </>
            )}
          </g>
        )}

        {/* Steps 2, 3, 4: Benzene Ring Evolution */}
        {stepIdx >= 1 && (
          <g>
            {/* Ring Hexagon */}
            <polygon
              points={HEX_POINTS}
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />

            {/* Delocalised full circle (Steps 2 & 4) OR Arenium horseshoe (Step 3) */}
            {stepIdx !== 2 ? (
              <circle cx={HEX_CX} cy={HEX_CY} r="31" fill="none" stroke="var(--ink)" strokeWidth="2.1" />
            ) : (
              <>
                <path d={horseshoePath} fill="none" stroke="var(--accent)" strokeWidth="2.3" strokeLinecap="round" />
                <text
                  x={HEX_CX}
                  y={HEX_CY + 7}
                  textAnchor="middle"
                  fill="var(--accent)"
                  fontFamily="var(--font-mono)"
                  fontSize="20"
                  fontWeight="700"
                >
                  +
                </text>
              </>
            )}

            {/* Reactive carbon hybridisation halo (sp2 -> sp3 -> sp2) */}
            <g className="gsap-carbon-halo">
              <circle
                cx={cAttack.x}
                cy={cAttack.y}
                r="11"
                fill={
                  stepIdx === 2
                    ? 'color-mix(in srgb, var(--accent-warn) 15%, var(--bg-solid))'
                    : 'color-mix(in srgb, var(--accent-ok) 15%, var(--bg-solid))'
                }
                stroke={stepIdx === 2 ? 'var(--accent-warn)' : 'var(--accent-ok)'}
                strokeWidth="1.6"
              />
              <text
                x={cAttack.x}
                y={cAttack.y - 16}
                textAnchor="middle"
                fill={stepIdx === 2 ? 'var(--accent-warn)' : 'var(--accent-ok)'}
                fontFamily="var(--font-mono)"
                fontSize="11"
                fontWeight="700"
              >
                {stepIdx === 2 ? 'sp³' : 'sp²'}
              </text>
            </g>

            {/* Step 2: Electrophile approaching + curly arrow from π ring */}
            {stepIdx === 1 && (
              <g>
                {mech.id === 'acylation' ? (
                  <>
                    {/* Oriented acylium ion: C+ on left directly at curly-arrow tip, =O above, -CH3 to the right */}
                    <rect
                      x="292"
                      y="30"
                      width="118"
                      height="68"
                      rx="10"
                      fill="color-mix(in srgb, var(--accent) 12%, var(--bg-solid))"
                      stroke="var(--accent)"
                      strokeWidth="1.6"
                    />
                    <text x="314" y="49" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="700">
                      O
                    </text>
                    <line x1="311" y1="53" x2="311" y2="68" stroke="var(--accent)" strokeWidth="2" />
                    <line x1="317" y1="53" x2="317" y2="68" stroke="var(--accent)" strokeWidth="2" />
                    <text x="314" y="84" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="16" fontWeight="700">
                      C
                    </text>
                    <text x="326" y="74" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="12" fontWeight="700">
                      +
                    </text>
                    <line x1="327" y1="79" x2="352" y2="79" stroke="var(--accent)" strokeWidth="2" />
                    <text x="357" y="84" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="14.5" fontWeight="700">
                      CH₃
                    </text>
                    <path
                      className="gsap-curly-arrow"
                      d="M 213 111 Q 248 68 302 78"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      markerEnd="url(#am-curly-head)"
                    />
                  </>
                ) : (
                  <>
                    <rect
                      x="292"
                      y="56"
                      width="66"
                      height="34"
                      rx="8"
                      fill="color-mix(in srgb, var(--accent) 12%, var(--bg-solid))"
                      stroke="var(--accent)"
                      strokeWidth="1.6"
                    />
                    <text
                      x="325"
                      y="78"
                      textAnchor="middle"
                      fill="var(--accent)"
                      fontFamily="var(--font-mono)"
                      fontSize="15.5"
                      fontWeight="700"
                    >
                      {mech.electrophileLabel}
                    </text>
                    <path
                      className="gsap-curly-arrow"
                      d="M 213 111 Q 246 72 287 74"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      markerEnd="url(#am-curly-head)"
                    />
                  </>
                )}
                <text x="342" y="148" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="12">
                  {lang === 'zh' ? 'π 电子对进攻亲电试剂' : 'π electron pair attacks E⁺'}
                </text>
                <text x="342" y="166" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="11">
                  {lang === 'zh' ? '决速步 (slow step)' : 'Rate-determining step'}
                </text>
              </g>
            )}

            {/* Step 3: Both E and H attached to sp3 carbon + curly arrow from C-H into ring */}
            {stepIdx === 2 && (
              <g>
                {/* C-E bond */}
                <line x1={cAttack.x} y1={cAttack.y} x2={cAttack.x + 38} y2={cAttack.y - 24} stroke="var(--ink)" strokeWidth="2.1" />
                <text
                  x={cAttack.x + 44}
                  y={cAttack.y - 22}
                  fill="var(--accent)"
                  fontFamily="var(--font-mono)"
                  fontSize="15"
                  fontWeight="700"
                >
                  {mech.substituentLabel}
                </text>
                {/* C-H bond */}
                <line x1={cAttack.x} y1={cAttack.y} x2={cAttack.x + 42} y2={cAttack.y + 18} stroke="var(--ink)" strokeWidth="2.1" />
                <text
                  x={cAttack.x + 48}
                  y={cAttack.y + 24}
                  fill="var(--ink)"
                  fontFamily="var(--font-mono)"
                  fontSize="15"
                  fontWeight="700"
                >
                  H
                </text>
                {/* Curly arrow from C-H bond midpoint back into ring */}
                <path
                  className="gsap-curly-arrow"
                  d="M 258 116 Q 244 148 214 136"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  markerEnd="url(#am-curly-head)"
                />
                <text x="315" y="168" fill="var(--accent-warn)" fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="600">
                  5 sp² + 1 sp³
                </text>
                <text x="315" y="186" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="12">
                  {lang === 'zh' ? 'C–H 键电子回流恢复芳香环' : 'C–H bond pair restores π ring'}
                </text>
              </g>
            )}

            {/* Step 4: Final substituted arene + H+ */}
            {stepIdx === 3 && (
              <g>
                <line x1={cAttack.x} y1={cAttack.y} x2={cAttack.x + 40} y2={cAttack.y - 22} stroke="var(--ink)" strokeWidth="2.2" />
                <text
                  x={cAttack.x + 46}
                  y={cAttack.y - 19}
                  fill="var(--accent-ok)"
                  fontFamily="var(--font-mono)"
                  fontSize="16"
                  fontWeight="700"
                >
                  {mech.substituentLabel}
                </text>
                <text
                  x="312"
                  y="138"
                  fill="var(--ink)"
                  fontFamily="var(--font-mono)"
                  fontSize="14.5"
                  fontWeight="600"
                >
                  + {mech.byproduct}
                </text>
                <text x="312" y="162" fill="var(--accent-ok)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
                  {lang === 'zh' ? '✓ 离域 π 体系完整恢复' : '✓ Delocalised π system restored'}
                </text>
              </g>
            )}

            {/* Bottom step badge */}
            <text x="190" y="220" textAnchor="middle" fill="var(--ink-secondary)" fontFamily="var(--font-mono)" fontSize="11.5">
              {pick(mech.reagentText)}
            </text>
          </g>
        )}
      </svg>
    );
  };

  const renderAcylMechanismSvg = () => {
    // Carbonyl carbon center at (220, 118)
    const cx = 220;
    const cy = 118;

    return (
      <svg viewBox="0 0 480 250" role="img" aria-label={pick(mech.label)}>
        <defs>
          <marker
            id="acyl-curly"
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

        {/* Carbonyl / Central Carbon Highlight */}
        <g className="gsap-carbon-halo">
          <circle
            cx={cx}
            cy={cy}
            r="15"
            fill={
              stepIdx === 2
                ? 'color-mix(in srgb, var(--accent-warn) 15%, var(--bg-solid))'
                : 'color-mix(in srgb, var(--accent-ok) 15%, var(--bg-solid))'
            }
            stroke={stepIdx === 2 ? 'var(--accent-warn)' : 'var(--accent-ok)'}
            strokeWidth="1.6"
          />
          <text
            x={cx}
            y={cy + 5}
            textAnchor="middle"
            fill="var(--ink)"
            fontFamily="var(--font-mono)"
            fontSize="15"
            fontWeight="700"
          >
            C
          </text>
          <text
            x={cx - 28}
            y={cy - 18}
            textAnchor="end"
            fill={stepIdx === 2 ? 'var(--accent-warn)' : 'var(--accent-ok)'}
            fontFamily="var(--font-mono)"
            fontSize="11"
            fontWeight="700"
          >
            {stepIdx === 2 ? 'sp³' : 'sp²'}
          </text>
        </g>

        {/* CH3 left group (always present) */}
        <line x1={cx - 16} y1={cy + 6} x2={cx - 64} y2={cy + 26} stroke="var(--ink)" strokeWidth="2.1" />
        <text x={cx - 104} y={cy + 34} fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="600">
          CH₃
        </text>

        {/* Steps 1 & 2: C=O double bond + C-Cl + EtOH approaching */}
        {(stepIdx === 0 || stepIdx === 1) && (
          <g>
            {/* C=O double bond */}
            <line x1={cx - 4} y1={cy - 16} x2={cx - 4} y2={cy - 56} stroke="var(--ink)" strokeWidth="2.1" />
            <line x1={cx + 4} y1={cy - 16} x2={cx + 4} y2={cy - 56} stroke="var(--ink)" strokeWidth="2.1" />
            <text x={cx} y={cy - 64} textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="16" fontWeight="700">
              O
            </text>
            {/* Dipoles */}
            <text x={cx + 16} y={cy - 66} fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="12" fontWeight="700">
              δ−
            </text>
            <text x={cx + 18} y={cy - 6} fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="12" fontWeight="700">
              δ+
            </text>

            {/* C-Cl right bond */}
            <line x1={cx + 16} y1={cy + 6} x2={cx + 64} y2={cy + 26} stroke="var(--ink)" strokeWidth="2.1" />
            <text x={cx + 70} y={cy + 34} fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="600">
              Cl
            </text>
            <text x={cx + 90} y={cy + 24} fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="700">
              δ−
            </text>

            {/* Ethanol nucleophile below */}
            <circle cx={cx - 4} cy={cy + 68} r="2.2" fill="var(--accent)" />
            <circle cx={cx + 4} cy={cy + 68} r="2.2" fill="var(--accent)" />
            <text x={cx} y={cy + 88} textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">
              O
            </text>
            <line x1={cx - 10} y1={cy + 88} x2={cx - 34} y2={cy + 104} stroke="var(--ink)" strokeWidth="1.8" />
            <text x={cx - 48} y={cy + 112} fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="14">
              H
            </text>
            <line x1={cx + 10} y1={cy + 88} x2={cx + 34} y2={cy + 104} stroke="var(--ink)" strokeWidth="1.8" />
            <text x={cx + 38} y={cy + 112} fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="14">
              C₂H₅
            </text>

            {stepIdx === 1 && (
              <>
                {/* Arrow 1: O lone pair to carbonyl C */}
                <path
                  className="gsap-curly-arrow"
                  d={`M ${cx} ${cy + 62} Q ${cx - 24} ${cy + 40} ${cx - 4} ${cy + 18}`}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                  markerEnd="url(#acyl-curly)"
                />
                {/* Arrow 2: C=O pi bond to O */}
                <path
                  className="gsap-curly-arrow"
                  d={`M ${cx + 6} ${cy - 34} Q ${cx + 28} ${cy - 46} ${cx + 12} ${cy - 68}`}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                  markerEnd="url(#acyl-curly)"
                />
              </>
            )}
          </g>
        )}

        {/* Step 3: Tetrahedral Oxyanion Intermediate */}
        {stepIdx === 2 && (
          <g>
            {/* Single C-O- */}
            <line x1={cx} y1={cy - 16} x2={cx} y2={cy - 56} stroke="var(--ink)" strokeWidth="2.1" />
            <text x={cx} y={cy - 64} textAnchor="middle" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="16" fontWeight="700">
              O⁻
            </text>
            <circle cx={cx - 14} cy={cy - 70} r="2.1" fill="var(--accent)" />
            <circle cx={cx - 14} cy={cy - 62} r="2.1" fill="var(--accent)" />

            {/* C-Cl leaving */}
            <line x1={cx + 16} y1={cy + 4} x2={cx + 68} y2={cy + 18} stroke="var(--ink)" strokeWidth="2.1" />
            <text x={cx + 74} y={cy + 25} fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="600">
              Cl
            </text>

            {/* C-O+(H)C2H5 */}
            <line x1={cx} y1={cy + 16} x2={cx} y2={cy + 58} stroke="var(--ink)" strokeWidth="2.1" />
            <text x={cx + 2} y={cy + 76} textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">
              O⁺
            </text>
            <line x1={cx - 12} y1={cy + 76} x2={cx - 42} y2={cy + 94} stroke="var(--ink)" strokeWidth="1.9" />
            <text x={cx - 56} y={cy + 102} fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="14">
              H
            </text>
            <line x1={cx + 14} y1={cy + 76} x2={cx + 42} y2={cy + 94} stroke="var(--ink)" strokeWidth="1.9" />
            <text x={cx + 46} y={cy + 102} fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="14">
              C₂H₅
            </text>

            {/* Arrow 3: O- lone pair back to C-O bond */}
            <path
              className="gsap-curly-arrow"
              d={`M ${cx - 18} ${cy - 65} Q ${cx - 32} ${cy - 44} ${cx - 6} ${cy - 34}`}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.3"
              markerEnd="url(#acyl-curly)"
            />
            {/* Arrow 4: C-Cl bond to Cl */}
            <path
              className="gsap-curly-arrow"
              d={`M ${cx + 42} ${cy + 11} Q ${cx + 62} ${cy - 8} ${cx + 76} ${cy + 8}`}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.3"
              markerEnd="url(#acyl-curly)"
            />
            {/* Arrow 5: O-H bond to O+ */}
            <path
              className="gsap-curly-arrow"
              d={`M ${cx - 28} ${cy + 86} Q ${cx - 18} ${cy + 62} ${cx - 6} ${cy + 68}`}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.1"
              markerEnd="url(#acyl-curly)"
            />
          </g>
        )}

        {/* Step 4: Ethyl ethanoate + HCl */}
        {stepIdx === 3 && (
          <g>
            <line x1={cx - 4} y1={cy - 16} x2={cx - 4} y2={cy - 56} stroke="var(--ink)" strokeWidth="2.1" />
            <line x1={cx + 4} y1={cy - 16} x2={cx + 4} y2={cy - 56} stroke="var(--ink)" strokeWidth="2.1" />
            <text x={cx} y={cy - 64} textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="16" fontWeight="700">
              O
            </text>
            <line x1={cx + 16} y1={cy + 6} x2={cx + 62} y2={cy + 26} stroke="var(--ink)" strokeWidth="2.1" />
            <text x={cx + 68} y={cy + 34} fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="15.5" fontWeight="700">
              OC₂H₅
            </text>
            <text x={cx + 144} y={cy + 14} fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="15" fontWeight="600">
              + HCl↑
            </text>
            <text x={cx} y={cy + 84} textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-sans)" fontSize="12.5" fontWeight="600">
              {lang === 'zh' ? '✓ 不可逆生成 Ethyl Ethanoate + 白雾 HCl' : '✓ Irreversible formation of ethyl ethanoate + HCl fumes'}
            </text>
          </g>
        )}
      </svg>
    );
  };

  const renderDirectingSvg = () => {
    const c1 = HEX_VERTS[0]; // top vertex (190, 78)
    const activeIndices = sub.directing === '2,4' ? [1, 3, 5] : [2, 4]; // C2, C4, C6 OR C3, C5
    const posNumbers = ['1', '2', '3', '4', '5', '6'];
    const isActivating = sub.reactivity === 'strong-act' || sub.reactivity === 'mod-act';
    const flowColor = sub.arrowDir === 'into-ring' ? 'var(--accent-ok)' : 'var(--accent-err)';

    return (
      <svg viewBox="0 0 480 265" role="img" aria-label={pick(sub.name)}>
        <defs>
          <marker
            id="dir-push"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 9 5 L 0 9 z" fill={flowColor} />
          </marker>
        </defs>

        {/* Left Side: Substituted Benzene with electron density */}
        <g transform="translate(-30, 12)">
          <polygon points={HEX_POINTS} fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
          <circle
            cx={HEX_CX}
            cy={HEX_CY}
            r="31"
            fill={isActivating ? 'var(--accent-ok-soft)' : 'var(--accent-err-soft)'}
            stroke={isActivating ? 'var(--accent-ok)' : 'var(--accent-err)'}
            strokeWidth="1.9"
          />

          {/* Substituent at C1 */}
          <line x1={c1.x} y1={c1.y} x2={c1.x} y2={c1.y - 34} stroke="var(--ink)" strokeWidth="2.1" />
          <text
            x={c1.x}
            y={c1.y - 42}
            textAnchor="middle"
            fill="var(--accent)"
            fontFamily="var(--font-mono)"
            fontSize="15.5"
            fontWeight="700"
          >
            {sub.formula.replace('–', '')}
          </text>

          {/* Lone pair dots for -OH, -NH2, -Cl */}
          {sub.hasLonePair && (
            <g>
              <circle cx={c1.x + 24} cy={c1.y - 48} r="2.2" fill="var(--accent-ok)" />
              <circle cx={c1.x + 24} cy={c1.y - 40} r="2.2" fill="var(--accent-ok)" />
              <path
                className="gsap-curly-arrow"
                d={`M ${c1.x + 27} ${c1.y - 36} Q ${c1.x + 32} ${c1.y - 12} ${c1.x + 12} ${c1.y + 4}`}
                fill="none"
                stroke="var(--accent-ok)"
                strokeWidth="1.8"
                strokeDasharray="3 2"
              />
            </g>
          )}

          {/* Electron push/pull arrow along C1-X bond */}
          <path
            className="gsap-curly-arrow"
            d={
              sub.arrowDir === 'into-ring'
                ? `M ${c1.x - 14} ${c1.y - 34} L ${c1.x - 14} ${c1.y - 4}`
                : `M ${c1.x - 14} ${c1.y - 4} L ${c1.x - 14} ${c1.y - 34}`
            }
            fill="none"
            stroke={flowColor}
            strokeWidth="2.4"
            markerEnd="url(#dir-push)"
          />
          <text
            x={c1.x - 22}
            y={c1.y - 17}
            textAnchor="end"
            fill={flowColor}
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            fontWeight="700"
          >
            {sub.arrowDir === 'into-ring'
              ? lang === 'zh'
                ? '推电子'
                : 'e⁻ in'
              : lang === 'zh'
                ? '吸电子'
                : 'e⁻ out'}
          </text>

          {/* Highlighted directing vertices */}
          {HEX_VERTS.map((v, i) => {
            const isTarget = activeIndices.includes(i);
            const labelOffsetX = i === 1 || i === 2 ? 17 : i === 4 || i === 5 ? -17 : 0;
            const labelOffsetY = i === 3 ? 20 : i === 0 ? 15 : 4;
            return (
              <g key={i}>
                {isTarget && (
                  <circle
                    className="gsap-site-glow"
                    cx={v.x}
                    cy={v.y}
                    r="11"
                    fill="color-mix(in srgb, var(--accent) 15%, var(--bg-solid))"
                    stroke="var(--accent)"
                    strokeWidth="2"
                  />
                )}
                {i !== 0 && (
                  <text
                    x={v.x + labelOffsetX}
                    y={v.y + labelOffsetY}
                    textAnchor="middle"
                    fill={isTarget ? 'var(--accent)' : 'var(--ink-muted)'}
                    fontFamily="var(--font-mono)"
                    fontSize={isTarget ? '12.5' : '10.5'}
                    fontWeight={isTarget ? '700' : '500'}
                  >
                    {posNumbers[i]}
                  </text>
                )}
              </g>
            );
          })}

          <text
            x={HEX_CX}
            y={HEX_CY + 4}
            textAnchor="middle"
            fill={isActivating ? 'var(--accent-ok)' : 'var(--accent-err)'}
            fontFamily="var(--font-mono)"
            fontSize="11"
            fontWeight="700"
          >
            {isActivating ? (lang === 'zh' ? '富电子' : 'e⁻ rich') : lang === 'zh' ? '缺电子' : 'e⁻ poor'}
          </text>
          <text
            x={HEX_CX}
            y={224}
            textAnchor="middle"
            fill="var(--ink-secondary)"
            fontFamily="var(--font-mono)"
            fontSize="11.5"
            fontWeight="600"
          >
            {sub.directing === '2,4'
              ? lang === 'zh'
                ? '2,4,6-配对（邻/对位 2,4-定位）'
                : '2,4,6-Pairing (2,4-directing)'
              : lang === 'zh'
                ? '1,3,5-配对（间位 3,5-定位）'
                : '1,3,5-Pairing (3,5-directing)'}
          </text>
        </g>

        {/* Right Side: Major Substitution Product Preview */}
        <g transform="translate(274, 24)">
          <rect
            x="0"
            y="8"
            width="188"
            height="206"
            rx="10"
            fill="var(--bg-solid)"
            stroke="var(--rule-strong)"
            strokeWidth="1.2"
          />
          <text
            x="94"
            y="30"
            textAnchor="middle"
            fill="var(--accent)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            fontWeight="600"
          >
            {lang === 'zh' ? '主产物定位预览 (+ E⁺)' : 'MAJOR PRODUCT PREVIEW (+ E⁺)'}
          </text>

          {/* Mini product hexagon centered at (94, 118), r = 34 */}
          <polygon
            points="94,84 123.4,101 123.4,135 94,152 64.6,135 64.6,101"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.9"
          />
          <circle cx="94" cy="118" r="20" fill="none" stroke="var(--ink)" strokeWidth="1.7" />
          {/* Original group at C1 */}
          <line x1="94" y1="84" x2="94" y2="62" stroke="var(--ink)" strokeWidth="1.8" />
          <text x="94" y="56" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="13" fontWeight="600">
            {sub.formula.replace('–', '')}
          </text>

          {sub.directing === '2,4' ? (
            <>
              {/* E at position 2 (dashed option) and position 4 (solid major) */}
              <line x1="123.4" y1="101" x2="145" y2="89" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" />
              <text x="150" y="90" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="12.5" fontWeight="700">
                E (2)
              </text>
              <line x1="94" y1="152" x2="94" y2="174" stroke="var(--accent)" strokeWidth="2" />
              <text x="94" y="191" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13" fontWeight="700">
                E (4)
              </text>
            </>
          ) : (
            <>
              {/* E at position 3 */}
              <line x1="123.4" y1="135" x2="146" y2="148" stroke="var(--accent)" strokeWidth="2" />
              <text x="151" y="154" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13" fontWeight="700">
                E (3)
              </text>
              <text x="94" y="191" textAnchor="middle" fill="var(--ink-secondary)" fontFamily="var(--font-mono)" fontSize="11.5">
                {lang === 'zh' ? '间位 / 3-位异构体' : 'meta / 3-isomer'}
              </text>
            </>
          )}
        </g>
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
          {lang === 'zh' ? 'A · 弯箭头机理播放器' : 'A · Curly-Arrow Mechanism Player'}
        </button>
        <button
          type="button"
          className={`lab-pill${mode === 'directing' ? ' is-active' : ''}`}
          onClick={() => {
            setMode('directing');
            setIsPlaying(false);
          }}
        >
          {lang === 'zh' ? 'B · 取代基定位与活性分析仪' : 'B · Substituent Directing Inspector'}
        </button>
      </div>

      {mode === 'mechanism' ? (
        <div className="lab-split">
          {/* Mechanism Stage */}
          <div className="lab-stage">
            {mech.isAromatic ? renderAromaticMechanismSvg() : renderAcylMechanismSvg()}
            <div
              className="gsap-step-fade"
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
                {pick(currentStep.equation)}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--ink)', lineHeight: 1.55 }}>
                {pick(currentStep.electronFlow)}
              </div>
            </div>
          </div>

          {/* Mechanism Controls */}
          <div className="lab-controls">
            <div className="lab-control-group">
              <div className="lab-control-row">
                <span className="lab-control-label">
                  {lang === 'zh' ? '选择机理反应' : 'Select Mechanism'}
                </span>
              </div>
              <div className="lab-preset-row">
                {MECHANISMS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`lab-pill${mechId === m.id ? ' is-active' : ''}`}
                    onClick={() => handleSelectMechanism(m.id)}
                  >
                    {pick(m.label)}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-control-group">
              <div className="lab-control-row">
                <span className="lab-control-label">
                  {lang === 'zh' ? '机理分步控制' : 'Step Playback'}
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
                  {lang === 'zh' ? '当前阶段' : 'Stage'}
                </span>
                <span className="lab-readout-val" style={{ fontSize: '12.5px' }}>
                  {pick(currentStep.title)}
                </span>
              </div>
              <div className="lab-readout">
                <span className="lab-readout-label">
                  {lang === 'zh' ? '碳杂化状态' : 'Carbon Hybridisation'}
                </span>
                <span className="lab-readout-val" style={{ fontSize: '12.5px', color: stepIdx === 2 ? 'var(--accent-warn)' : 'var(--accent-ok)' }}>
                  {pick(currentStep.hybridisation)}
                </span>
              </div>
            </div>

            <div className="lab-caption">
              <strong>{lang === 'zh' ? 'CIE 评分关键：' : 'CIE Mark-Scheme Cue: '}</strong>
              {pick(currentStep.markCue)}
            </div>
          </div>
        </div>
      ) : (
        <div className="lab-split">
          {/* Directing Stage */}
          <div className="lab-stage">
            {renderDirectingSvg()}
          </div>

          {/* Directing Controls */}
          <div className="lab-controls">
            <div className="lab-control-group">
              <div className="lab-control-row">
                <span className="lab-control-label">
                  {lang === 'zh' ? 'CIE 30.1.4 必考 6 种定位基' : 'CIE 30.1.4 Core (6 groups)'}
                </span>
                <span className="lab-control-val">
                  {sub.formula} ·{' '}
                  {sub.syllabusScope === 'core'
                    ? lang === 'zh'
                      ? '必考'
                      : 'Core'
                    : lang === 'zh'
                      ? '拓展'
                      : 'Ext'}
                </span>
              </div>
              <div className="lab-preset-row">
                {SUBSTITUENTS.filter((s) => s.syllabusScope === 'core').map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`lab-pill${subId === s.id ? ' is-active' : ''}`}
                    onClick={() => setSubId(s.id)}
                  >
                    {s.formula}
                  </button>
                ))}
              </div>
              <div className="lab-control-row" style={{ marginTop: 8 }}>
                <span className="lab-control-label" style={{ fontSize: '11.5px', color: 'var(--ink-muted)' }}>
                  {lang === 'zh' ? '拓展延伸（CIE 30.1.4 不作必考要求）' : 'Extension (Beyond CIE 30.1.4)'}
                </span>
              </div>
              <div className="lab-preset-row">
                {SUBSTITUENTS.filter((s) => s.syllabusScope === 'extension').map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`lab-pill${subId === s.id ? ' is-active' : ''}`}
                    onClick={() => setSubId(s.id)}
                  >
                    {s.formula} ({lang === 'zh' ? '拓展' : 'Ext'})
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-readout-grid">
              <div className="lab-readout">
                <span className="lab-readout-label">
                  {lang === 'zh' ? '定位位置' : 'Directing'}
                </span>
                <span className="lab-readout-val" style={{ color: 'var(--accent)' }}>
                  {sub.directing === '2,4'
                    ? lang === 'zh'
                      ? '2, 4 位 (ortho/para)'
                      : '2, 4 (ortho/para)'
                    : lang === 'zh'
                      ? '3 位 (meta)'
                      : '3 (meta)'}
                </span>
              </div>
              <div className="lab-readout">
                <span className="lab-readout-label">
                  {lang === 'zh' ? '环活性' : 'Ring Reactivity'}
                </span>
                <span
                  className="lab-readout-val"
                  style={{
                    fontSize: '12.5px',
                    color:
                      sub.reactivity === 'strong-act' || sub.reactivity === 'mod-act'
                        ? 'var(--accent-ok)'
                        : 'var(--accent-err)',
                  }}
                >
                  {pick(sub.reactivityLabel)}
                </span>
              </div>
            </div>

            <div className="lab-control-group">
              <div style={{ fontSize: '12.5px', color: 'var(--ink-secondary)' }}>
                <strong style={{ color: 'var(--ink)' }}>
                  {lang === 'zh' ? '电子效应：' : 'Electronic Effect: '}
                </strong>
                {pick(sub.electronicEffect)}
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--ink-secondary)' }}>
                <strong style={{ color: 'var(--ink)' }}>
                  {lang === 'zh' ? '典型产物：' : 'Typical Products: '}
                </strong>
                {pick(sub.exampleProduct)}
              </div>
            </div>

            <div className="lab-caption">
              <strong>{lang === 'zh' ? '考场速记：' : 'Exam Summary: '}</strong>
              {pick(sub.examSummary)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
