import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { CheckCircle2, ChevronLeft, ChevronRight, HelpCircle, Pause, Play, RotateCcw, XCircle } from 'lucide-react';
import { useI18n } from '../../../context/I18nContext';
import type { BilingualText } from '../../../types/chemistry';

gsap.registerPlugin(useGSAP);

type SaltKey = 'NaCl' | 'MgCl2' | 'MgO' | 'Na2O';

interface EnergyLevel {
  id: string;
  label: string;
  x1: number;
  x2: number;
  y: number;
  labelPos?: 'above' | 'below';
  cumulativeH: number;
  quizOptions?: {
    text: string;
    correct: boolean;
    trapReason: BilingualText;
  }[];
}

interface CycleStep {
  id: string;
  fromLevelId: string;
  toLevelId: string;
  arrowX: number;
  symbol: string;
  shortTerm: string;
  value: number; // kJ mol-1
  kind: 'endo' | 'exo' | 'formation';
  labelSide: 'left' | 'right';
  description: BilingualText;
}

interface SaltPreset {
  key: SaltKey;
  formula: string;
  charges: string;
  latticeValue: number;
  formationValue: number;
  summary: BilingualText;
  levels: EnergyLevel[];
  steps: CycleStep[];
  quizLevelIds: string[];
}

const SALT_PRESETS: Record<SaltKey, SaltPreset> = {
  NaCl: {
    key: 'NaCl',
    formula: 'NaCl',
    charges: '+1 / −1',
    latticeValue: -784,
    formationValue: -411,
    summary: {
      zh: '经典 1:1 离子晶体：仅含一次原子化、一次 IE₁ (+494) 与一次放热 EA₁，按 CIE Data Section 数值闭环得 ΔH⊖latt = −784 kJ mol⁻¹（部分参考手册列为 −786）。',
      en: 'Benchmark 1:1 ionic lattice with single atomisation steps, IE₁ (+494), and one exothermic EA₁; CIE Data Section values close at ΔH⊖latt = −784 kJ mol⁻¹ (some reference tables quote −786).',
    },
    levels: [
      { id: 'solid', label: 'NaCl(s)', x1: 145, x2: 575, y: 374, labelPos: 'below', cumulativeH: -411 },
      { id: 'elem', label: 'Na(s) + ½Cl₂(g)', x1: 58, x2: 265, y: 312, labelPos: 'above', cumulativeH: 0 },
      {
        id: 'atM',
        label: 'Na(g) + ½Cl₂(g)',
        x1: 58,
        x2: 265,
        y: 256,
        labelPos: 'above',
        cumulativeH: 107,
        quizOptions: [
          {
            text: 'Na(g) + ½Cl₂(g)',
            correct: true,
            trapReason: { zh: '正确！仅金属 Na 被原子化为气态，氯气仍保持 ½Cl₂(g)。', en: 'Correct: Na is atomised to Na(g) while chlorine remains ½Cl₂(g).' },
          },
          {
            text: 'Na(g) + Cl₂(g)',
            correct: false,
            trapReason: { zh: '氯气化学计量数错误：形成 1 mol NaCl 只需 ½ mol Cl₂(g)。', en: 'Stoichiometry error: 1 mol NaCl requires ½Cl₂(g), not Cl₂(g).' },
          },
          {
            text: 'Na + ½Cl₂',
            correct: false,
            trapReason: { zh: '缺少物态符号 `(g)`：Paper 4 要求所有物种标明物态。', en: 'Missing state symbols `(g)`: Paper 4 requires state symbols on every species.' },
          },
          {
            text: 'Na⁺(g) + ½Cl₂(g) + e⁻',
            correct: false,
            trapReason: { zh: '此步仅发生原子化，尚未进行第一电离。', en: 'This step is atomisation only; ionisation happens after atomisation.' },
          },
        ],
      },
      {
        id: 'atX',
        label: 'Na(g) + Cl(g)',
        x1: 58,
        x2: 265,
        y: 196,
        labelPos: 'above',
        cumulativeH: 228,
        quizOptions: [
          {
            text: 'Na(g) + Cl(g)',
            correct: true,
            trapReason: { zh: '正确！½Cl₂(g) → Cl(g) 对应 1×ΔH⊖at(Cl) = +121 kJ mol⁻¹。', en: 'Correct: ½Cl₂(g) → Cl(g) corresponds to ΔH⊖at(Cl) = +121 kJ mol⁻¹.' },
          },
          {
            text: 'Na(g) + 2Cl(g)',
            correct: false,
            trapReason: { zh: '原子数不守恒：½ mol Cl₂ 只生成 1 mol Cl(g)。', en: 'Atom balance error: ½ mol Cl₂ yields 1 mol Cl(g), not 2Cl(g).' },
          },
          {
            text: 'Na(s) + Cl(g)',
            correct: false,
            trapReason: { zh: 'Na 已在前一步气化为 Na(g)，此处不能写回 Na(s)。', en: 'Na is already gaseous Na(g) from the previous step.' },
          },
          {
            text: 'Na⁺(g) + Cl⁻(g)',
            correct: false,
            trapReason: { zh: '尚未完成电离能与电子亲和能步。', en: 'Ionisation and electron affinity have not yet occurred.' },
          },
        ],
      },
      {
        id: 'ie1',
        label: 'Na⁺(g) + Cl(g) + e⁻',
        x1: 120,
        x2: 345,
        y: 66,
        labelPos: 'above',
        cumulativeH: 722,
        quizOptions: [
          {
            text: 'Na⁺(g) + Cl(g) + e⁻',
            correct: true,
            trapReason: { zh: '正确！Na(g) 失去 1 个电子，总电荷 (+1 − 1 = 0) 守恒。', en: 'Correct: Na(g) loses e⁻ while total charge (+1 − 1 = 0) stays balanced.' },
          },
          {
            text: 'Na⁺(g) + Cl(g)',
            correct: false,
            trapReason: { zh: '漏写了游离电子 `+ e⁻`，违反电荷守恒！', en: 'Missing free electron `+ e⁻`: charge is not balanced.' },
          },
          {
            text: 'Na⁺(g) + Cl⁻(g)',
            correct: false,
            trapReason: { zh: 'Cl(g) 尚未吸收电子，EA₁ 在下一步才发生。', en: 'Cl(g) has not gained the electron yet; EA₁ is the next step.' },
          },
          {
            text: 'Na²⁺(g) + Cl(g) + 2e⁻',
            correct: false,
            trapReason: { zh: '钠属于第 1 族，只形成 Na⁺ 离子。', en: 'Sodium forms Na⁺, not Na²⁺.' },
          },
        ],
      },
      { id: 'ions', label: 'Na⁺(g) + Cl⁻(g)', x1: 350, x2: 575, y: 158, labelPos: 'above', cumulativeH: 373 },
    ],
    steps: [
      {
        id: 's1',
        fromLevelId: 'elem',
        toLevelId: 'atM',
        arrowX: 84,
        symbol: 'ΔH⊖at(Na)',
        shortTerm: '+107',
        value: 107,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '金属钠原子化：打破金属键生成 1 mol Na(g)。', en: 'Atomisation of sodium: metallic bonds broken to form 1 mol Na(g).' },
      },
      {
        id: 's2',
        fromLevelId: 'atM',
        toLevelId: 'atX',
        arrowX: 84,
        symbol: 'ΔH⊖at(Cl)',
        shortTerm: '+121',
        value: 121,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '氯分子原子化：断裂 ½ mol Cl–Cl 共价键生成 1 mol Cl(g)。', en: 'Atomisation of chlorine: ½ mol Cl–Cl bonds broken to give 1 mol Cl(g).' },
      },
      {
        id: 's3',
        fromLevelId: 'atX',
        toLevelId: 'ie1',
        arrowX: 164,
        symbol: 'IE₁(Na)',
        shortTerm: '+494',
        value: 494,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '钠第一电离能（CIE Table 2）：从 Na(g) 移除 1 mol 电子至最高能级。', en: 'First ionisation energy of Na (CIE Table 2): removes 1 mol e⁻ to reach the highest enthalpy level.' },
      },
      {
        id: 's4',
        fromLevelId: 'ie1',
        toLevelId: 'ions',
        arrowX: 374,
        symbol: 'EA₁(Cl)',
        shortTerm: '−349',
        value: -349,
        kind: 'exo',
        labelSide: 'right',
        description: { zh: '氯第一电子亲和能：Cl(g) 获得电子放热生成 Cl⁻(g)。', en: 'First electron affinity of Cl: exothermic addition of e⁻ to form Cl⁻(g).' },
      },
      {
        id: 's5',
        fromLevelId: 'ions',
        toLevelId: 'solid',
        arrowX: 540,
        symbol: 'ΔH⊖latt(NaCl)',
        shortTerm: '−784',
        value: -784,
        kind: 'exo',
        labelSide: 'left',
        description: { zh: '晶格能：气态离子 Na⁺(g) + Cl⁻(g) 结合成 1 mol NaCl(s) 强烈放热（−784 kJ mol⁻¹）。', en: 'Lattice energy: strongly exothermic formation of 1 mol NaCl(s) from gaseous ions (−784 kJ mol⁻¹).' },
      },
      {
        id: 's6',
        fromLevelId: 'elem',
        toLevelId: 'solid',
        arrowX: 196,
        symbol: 'ΔH⊖f(NaCl)',
        shortTerm: '−411',
        value: -411,
        kind: 'formation',
        labelSide: 'right',
        description: { zh: '标准生成焓闭合检验：+107 + 121 + 494 − 349 + (−784) = −411 kJ mol⁻¹。', en: 'Hess closure via ΔH⊖f: +107 + 121 + 494 − 349 + (−784) = −411 kJ mol⁻¹.' },
      },
    ],
    quizLevelIds: ['atM', 'atX', 'ie1'],
  },

  MgCl2: {
    key: 'MgCl2',
    formula: 'MgCl₂',
    charges: '+2 / −1',
    latticeValue: -2520,
    formationValue: -642,
    summary: {
      zh: '高频 Paper 4 考点：Mg²⁺ 需串联 IE₁ + IE₂，且 2 个 Cl⁻ 必须对 ΔH⊖at(Cl) 与 EA₁(Cl) 均乘以 2。',
      en: 'High-frequency Paper 4 pattern: Mg²⁺ requires IE₁ + IE₂, and stoichiometry doubles both ΔH⊖at(Cl) and EA₁(Cl).',
    },
    levels: [
      { id: 'solid', label: 'MgCl₂(s)', x1: 145, x2: 580, y: 382, labelPos: 'below', cumulativeH: -642 },
      { id: 'elem', label: 'Mg(s) + Cl₂(g)', x1: 54, x2: 255, y: 330, labelPos: 'above', cumulativeH: 0 },
      { id: 'atM', label: 'Mg(g) + Cl₂(g)', x1: 54, x2: 255, y: 282, labelPos: 'above', cumulativeH: 148 },
      {
        id: 'atX',
        label: 'Mg(g) + 2Cl(g)',
        x1: 54,
        x2: 255,
        y: 230,
        labelPos: 'above',
        cumulativeH: 390,
        quizOptions: [
          {
            text: 'Mg(g) + 2Cl(g)',
            correct: true,
            trapReason: { zh: '正确！1 mol Cl₂(g) 断裂得到 2 mol Cl(g)，对应 2×ΔH⊖at(Cl) = +242 kJ mol⁻¹。', en: 'Correct: 1 mol Cl₂(g) gives 2Cl(g), costing 2×ΔH⊖at(Cl) = +242 kJ mol⁻¹.' },
          },
          {
            text: 'Mg(g) + Cl(g)',
            correct: false,
            trapReason: { zh: '氯原子数未配平，遗漏了一半的氯原子！', en: 'Unbalanced: Cl₂(g) produces 2Cl(g), not Cl(g).' },
          },
          {
            text: 'Mg(g) + Cl₂(g)',
            correct: false,
            trapReason: { zh: 'Cl₂ 尚未原子化为游离氯原子。', en: 'Cl₂ has not been atomised to gaseous Cl atoms.' },
          },
          {
            text: 'Mg⁺(g) + 2Cl(g) + e⁻',
            correct: false,
            trapReason: { zh: '此处为氯的原子化能级，镁尚未电离。', en: 'Magnesium ionisation occurs on the next level up.' },
          },
        ],
      },
      {
        id: 'ie1',
        label: 'Mg⁺(g) + 2Cl(g) + e⁻',
        x1: 54,
        x2: 270,
        y: 162,
        labelPos: 'above',
        cumulativeH: 1126,
        quizOptions: [
          {
            text: 'Mg⁺(g) + 2Cl(g) + e⁻',
            correct: true,
            trapReason: { zh: '正确！第一电离仅失去 1 个电子，形成 Mg⁺(g) + e⁻。', en: 'Correct: IE₁ removes the first electron to give Mg⁺(g) + e⁻.' },
          },
          {
            text: 'Mg²⁺(g) + 2Cl(g) + 2e⁻',
            correct: false,
            trapReason: { zh: '那是 IE₂ 之后的最高能级，此处仅完成 IE₁。', en: 'That is the level after IE₂; only IE₁ has happened here.' },
          },
          {
            text: 'Mg⁺(g) + 2Cl(g)',
            correct: false,
            trapReason: { zh: '缺少 `+ e⁻`，电荷不守恒！', en: 'Missing `+ e⁻` leaves the level unbalanced.' },
          },
          {
            text: 'Mg⁺(g) + Cl₂(g) + e⁻',
            correct: false,
            trapReason: { zh: '氯已原子化为 2Cl(g)。', en: 'Chlorine is already atomised as 2Cl(g).' },
          },
        ],
      },
      {
        id: 'ie2',
        label: 'Mg²⁺(g) + 2Cl(g) + 2e⁻',
        x1: 120,
        x2: 358,
        y: 52,
        labelPos: 'above',
        cumulativeH: 2576,
        quizOptions: [
          {
            text: 'Mg²⁺(g) + 2Cl(g) + 2e⁻',
            correct: true,
            trapReason: { zh: '正确！IE₂ 移除第二个电子，共 2e⁻，总电荷平衡。', en: 'Correct: IE₂ yields Mg²⁺(g) with 2e⁻ balancing charge.' },
          },
          {
            text: 'Mg²⁺(g) + 2Cl(g) + e⁻',
            correct: false,
            trapReason: { zh: '只有 1 个电子无法平衡 Mg²⁺ 的 +2 电荷！', en: 'Only 1 electron does not balance the 2+ charge on Mg²⁺.' },
          },
          {
            text: 'Mg²⁺(g) + 2Cl⁻(g)',
            correct: false,
            trapReason: { zh: '电子尚未被氯原子捕获，EA₁ 在下一步向下进行。', en: 'Chlorine atoms have not gained electrons yet; 2×EA₁ steps downward next.' },
          },
          {
            text: 'Mg²⁺(s) + 2Cl(g) + 2e⁻',
            correct: false,
            trapReason: { zh: '物态错误：离子必须为气态 `(g)`。', en: 'Wrong state symbol: ions must be gaseous `(g)`.' },
          },
        ],
      },
      { id: 'ions', label: 'Mg²⁺(g) + 2Cl⁻(g)', x1: 365, x2: 580, y: 148, labelPos: 'above', cumulativeH: 1878 },
    ],
    steps: [
      {
        id: 's1',
        fromLevelId: 'elem',
        toLevelId: 'atM',
        arrowX: 78,
        symbol: 'ΔH⊖at(Mg)',
        shortTerm: '+148',
        value: 148,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '金属镁原子化：Mg(s) → Mg(g)。', en: 'Atomisation of magnesium: Mg(s) → Mg(g).' },
      },
      {
        id: 's2',
        fromLevelId: 'atM',
        toLevelId: 'atX',
        arrowX: 78,
        symbol: '2×ΔH⊖at(Cl)',
        shortTerm: '2×(+121)',
        value: 242,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '氯气原子化（×2）：Cl₂(g) → 2Cl(g)，等价于键能 E(Cl–Cl) = +242。', en: 'Atomisation of Cl (×2): Cl₂(g) → 2Cl(g), equal to E(Cl–Cl) = +242.' },
      },
      {
        id: 's3',
        fromLevelId: 'atX',
        toLevelId: 'ie1',
        arrowX: 78,
        symbol: 'IE₁(Mg)',
        shortTerm: '+736',
        value: 736,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '镁第一电离能：移出首个价电子。', en: 'First ionisation energy of Mg.' },
      },
      {
        id: 's4',
        fromLevelId: 'ie1',
        toLevelId: 'ie2',
        arrowX: 162,
        symbol: 'IE₂(Mg)',
        shortTerm: '+1450',
        value: 1450,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '镁第二电离能：从带正电 Mg⁺(g) 移出第二个电子，能耗几乎翻倍。', en: 'Second ionisation energy of Mg: removing e⁻ from Mg⁺(g) costs nearly twice IE₁.' },
      },
      {
        id: 's5',
        fromLevelId: 'ie2',
        toLevelId: 'ions',
        arrowX: 386,
        symbol: '2×EA₁(Cl)',
        shortTerm: '2×(−349)',
        value: -698,
        kind: 'exo',
        labelSide: 'right',
        description: { zh: '氯第一电子亲和能（×2）：2 mol Cl(g) 各获 1 电子放热 −698 kJ mol⁻¹。', en: 'First electron affinity of Cl (×2): 2 mol Cl(g) gain 2e⁻ releasing 698 kJ mol⁻¹.' },
      },
      {
        id: 's6',
        fromLevelId: 'ions',
        toLevelId: 'solid',
        arrowX: 548,
        symbol: 'ΔH⊖latt(MgCl₂)',
        shortTerm: '−2520',
        value: -2520,
        kind: 'exo',
        labelSide: 'left',
        description: { zh: '晶格能：Mg²⁺ 高电荷密度使晶格能剧增至 −2520 kJ mol⁻¹。', en: 'Lattice energy: high charge density of Mg²⁺ drives ΔH⊖latt to −2520 kJ mol⁻¹.' },
      },
      {
        id: 's7',
        fromLevelId: 'elem',
        toLevelId: 'solid',
        arrowX: 196,
        symbol: 'ΔH⊖f(MgCl₂)',
        shortTerm: '−642',
        value: -642,
        kind: 'formation',
        labelSide: 'right',
        description: { zh: '标准生成焓闭合检验：+148 + 242 + 736 + 1450 − 698 − 2520 = −642 kJ mol⁻¹。', en: 'Hess closure: +148 + 242 + 736 + 1450 − 698 − 2520 = −642 kJ mol⁻¹.' },
      },
    ],
    quizLevelIds: ['atX', 'ie1', 'ie2'],
  },

  MgO: {
    key: 'MgO',
    formula: 'MgO',
    charges: '+2 / −2',
    latticeValue: -3841,
    formationValue: -602,
    summary: {
      zh: '关键亮点：O⁻(g) + e⁻ → O²⁻(g) 的 EA₂ = +798 kJ mol⁻¹ 强烈吸热向上折返，靠 −3841 kJ mol⁻¹ 巨额晶格能弥补！',
      en: 'Key feature: endothermic EA₂(O) = +798 kJ mol⁻¹ reverses upward, overcome only by the massive −3841 kJ mol⁻¹ lattice energy.',
    },
    levels: [
      { id: 'solid', label: 'MgO(s)', x1: 155, x2: 590, y: 386, labelPos: 'below', cumulativeH: -602 },
      { id: 'elem', label: 'Mg(s) + ½O₂(g)', x1: 48, x2: 242, y: 342, labelPos: 'above', cumulativeH: 0 },
      { id: 'atM', label: 'Mg(g) + ½O₂(g)', x1: 48, x2: 242, y: 300, labelPos: 'above', cumulativeH: 148 },
      { id: 'atX', label: 'Mg(g) + O(g)', x1: 48, x2: 242, y: 256, labelPos: 'above', cumulativeH: 396 },
      { id: 'ie1', label: 'Mg⁺(g) + O(g) + e⁻', x1: 48, x2: 248, y: 196, labelPos: 'above', cumulativeH: 1132 },
      {
        id: 'ie2',
        label: 'Mg²⁺(g) + O(g) + 2e⁻',
        x1: 105,
        x2: 332,
        y: 112,
        labelPos: 'above',
        cumulativeH: 2582,
        quizOptions: [
          {
            text: 'Mg²⁺(g) + O(g) + 2e⁻',
            correct: true,
            trapReason: { zh: '正确！Mg 经 IE₁ + IE₂ 形成 Mg²⁺(g) 与 2e⁻。', en: 'Correct: Mg²⁺(g) + O(g) + 2e⁻ sits right before EA₁(O).' },
          },
          {
            text: 'Mg²⁺(g) + ½O₂(g) + 2e⁻',
            correct: false,
            trapReason: { zh: '氧早已在下方原子化为 O(g)。', en: 'Oxygen has already been atomised to O(g).' },
          },
          {
            text: 'Mg²⁺(g) + O(g) + e⁻',
            correct: false,
            trapReason: { zh: '电子数不足，必须写出 `2e⁻` 以保持电中性。', en: 'Charge imbalance: requires `2e⁻` to balance Mg²⁺.' },
          },
          {
            text: 'Mg²⁺(g) + O²⁻(g)',
            correct: false,
            trapReason: { zh: '氧尚未获得两个电子，O²⁻ 处于更高能级！', en: 'Oxygen has not yet gained electrons; O²⁻(g) lies even higher after EA₂.' },
          },
        ],
      },
      {
        id: 'ea1',
        label: 'Mg²⁺(g) + O⁻(g) + e⁻',
        x1: 258,
        x2: 458,
        y: 158,
        labelPos: 'below',
        cumulativeH: 2441,
        quizOptions: [
          {
            text: 'Mg²⁺(g) + O⁻(g) + e⁻',
            correct: true,
            trapReason: { zh: '正确！EA₁ 放热下降 141 kJ mol⁻¹，尚余 1 个电子 `+ e⁻`。', en: 'Correct: EA₁ drops 141 kJ mol⁻¹ leaving one electron `+ e⁻`.' },
          },
          {
            text: 'Mg²⁺(g) + O⁻(g)',
            correct: false,
            trapReason: { zh: 'Paper 4 经典丢分点：漏写剩余的 `+ e⁻`！', en: 'Classic Paper 4 trap: missing the remaining `+ e⁻`.' },
          },
          {
            text: 'Mg²⁺(g) + O²⁻(g)',
            correct: false,
            trapReason: { zh: '这是向下一步（EA₁），只能得到 O⁻(g)，O²⁻ 需经吸热 EA₂ 上升得到。', en: 'Downward EA₁ forms O⁻(g) only; O²⁻(g) forms via endothermic upward EA₂.' },
          },
          {
            text: 'Mg⁺(g) + O⁻(g)',
            correct: false,
            trapReason: { zh: '镁已经是 Mg²⁺(g)，不会变回 Mg⁺。', en: 'Magnesium remains Mg²⁺(g) throughout the EA steps.' },
          },
        ],
      },
      {
        id: 'ions',
        label: 'Mg²⁺(g) + O²⁻(g)',
        x1: 382,
        x2: 590,
        y: 44,
        labelPos: 'above',
        cumulativeH: 3239,
        quizOptions: [
          {
            text: 'Mg²⁺(g) + O²⁻(g)',
            correct: true,
            trapReason: { zh: '正确！EA₂ = +798 kJ mol⁻¹ 吸热跃升至最高气态离子能级，电子已全部结合。', en: 'Correct: endothermic EA₂ (+798) raises the level to gaseous Mg²⁺(g) + O²⁻(g).' },
          },
          {
            text: 'Mg²⁺(g) + O²⁻(g) + 2e⁻',
            correct: false,
            trapReason: { zh: '两个电子已被氧吸收，不应再出现游离电子！', en: 'Both electrons have been absorbed by O; no free electrons remain.' },
          },
          {
            text: 'Mg²⁺(s) + O²⁻(s)',
            correct: false,
            trapReason: { zh: '晶格能起点必须是气态离子 `(g)`。', en: 'Lattice energy always starts from gaseous ions `(g)`.' },
          },
          {
            text: 'MgO(g)',
            correct: false,
            trapReason: { zh: '离子晶格由分立气态离子 Mg²⁺(g) + O²⁻(g) 结合而成。', en: 'Must be written as separate gaseous ions Mg²⁺(g) + O²⁻(g).' },
          },
        ],
      },
    ],
    steps: [
      {
        id: 's1',
        fromLevelId: 'elem',
        toLevelId: 'atM',
        arrowX: 74,
        symbol: 'ΔH⊖at(Mg)',
        shortTerm: '+148',
        value: 148,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '镁原子化：Mg(s) → Mg(g)。', en: 'Atomisation of magnesium: Mg(s) → Mg(g).' },
      },
      {
        id: 's2',
        fromLevelId: 'atM',
        toLevelId: 'atX',
        arrowX: 74,
        symbol: 'ΔH⊖at(O)',
        shortTerm: '+248',
        value: 248,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '氧原子化：½O₂(g) → O(g)（相当于 ½E(O=O) = ½ × 496 = +248 kJ mol⁻¹，CIE Table 3）。', en: 'Atomisation of oxygen: ½O₂(g) → O(g) (equivalent to ½E(O=O) = ½ × 496 = +248 kJ mol⁻¹, CIE Table 3).' },
      },
      {
        id: 's3',
        fromLevelId: 'atX',
        toLevelId: 'ie1',
        arrowX: 74,
        symbol: 'IE₁(Mg)',
        shortTerm: '+736',
        value: 736,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '镁第一电离能：Mg(g) → Mg⁺(g) + e⁻。', en: 'First ionisation energy of Mg.' },
      },
      {
        id: 's4',
        fromLevelId: 'ie1',
        toLevelId: 'ie2',
        arrowX: 152,
        symbol: 'IE₂(Mg)',
        shortTerm: '+1450',
        value: 1450,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '镁第二电离能：Mg⁺(g) → Mg²⁺(g) + e⁻。', en: 'Second ionisation energy of Mg.' },
      },
      {
        id: 's5',
        fromLevelId: 'ie2',
        toLevelId: 'ea1',
        arrowX: 294,
        symbol: 'EA₁(O)',
        shortTerm: '−141',
        value: -141,
        kind: 'exo',
        labelSide: 'right',
        description: { zh: '氧第一电子亲和能（放热小幅下降）：O(g) + e⁻ → O⁻(g)。', en: 'First electron affinity of O (small exothermic dip): O(g) + e⁻ → O⁻(g).' },
      },
      {
        id: 's6',
        fromLevelId: 'ea1',
        toLevelId: 'ions',
        arrowX: 418,
        symbol: 'EA₂(O)',
        shortTerm: '+798',
        value: 798,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '氧第二电子亲和能（强烈吸热向上！）：克服 e⁻ 与 O⁻ 之间的静电排斥力。', en: 'Second electron affinity of O (strongly endothermic upward!): overcomes repulsion between e⁻ and O⁻.' },
      },
      {
        id: 's7',
        fromLevelId: 'ions',
        toLevelId: 'solid',
        arrowX: 560,
        symbol: 'ΔH⊖latt(MgO)',
        shortTerm: '−3841',
        value: -3841,
        kind: 'exo',
        labelSide: 'left',
        description: { zh: '巨额晶格能（+2/−2 小离子）：−3841 kJ mol⁻¹ 完全抵消 IE 与 EA₂ 能耗，使 MgO 极其稳定。', en: 'Massive +2/−2 lattice energy (−3841 kJ mol⁻¹) outweighs IE and EA₂, stabilising MgO.' },
      },
      {
        id: 's8',
        fromLevelId: 'elem',
        toLevelId: 'solid',
        arrowX: 196,
        symbol: 'ΔH⊖f(MgO)',
        shortTerm: '−602',
        value: -602,
        kind: 'formation',
        labelSide: 'right',
        description: { zh: '标准生成焓闭合：+148 + 248 + 736 + 1450 − 141 + 798 − 3841 = −602 kJ mol⁻¹。', en: 'Hess closure: +148 + 248 + 736 + 1450 − 141 + 798 − 3841 = −602 kJ mol⁻¹.' },
      },
    ],
    quizLevelIds: ['ie2', 'ea1', 'ions'],
  },

  Na2O: {
    key: 'Na2O',
    formula: 'Na₂O',
    charges: '+1 / −2',
    latticeValue: -2523,
    formationValue: -416,
    summary: {
      zh: '与 2024 真题 K₂S 同构：2 个 +1 阳离子要求 2×ΔH⊖at(Na) 与 2×IE₁(Na)，阴离子 O²⁻ 含吸热 EA₂。',
      en: 'Identical topology to 9701/42/M/J/24 K₂S: doubles ΔH⊖at(Na) and IE₁(Na) while O²⁻ adds endothermic EA₂.',
    },
    levels: [
      { id: 'solid', label: 'Na₂O(s)', x1: 150, x2: 585, y: 382, labelPos: 'below', cumulativeH: -416 },
      { id: 'elem', label: '2Na(s) + ½O₂(g)', x1: 52, x2: 256, y: 326, labelPos: 'above', cumulativeH: 0 },
      {
        id: 'atM',
        label: '2Na(g) + ½O₂(g)',
        x1: 52,
        x2: 256,
        y: 274,
        labelPos: 'above',
        cumulativeH: 214,
        quizOptions: [
          {
            text: '2Na(g) + ½O₂(g)',
            correct: true,
            trapReason: { zh: '正确！2 mol 钠原子化需 2×(+107) = +214 kJ mol⁻¹。', en: 'Correct: 2 mol Na atomised costs 2×(+107) = +214 kJ mol⁻¹.' },
          },
          {
            text: 'Na(g) + ½O₂(g)',
            correct: false,
            trapReason: { zh: '漏掉钠前方的系数 2！', en: 'Missing coefficient 2 in front of Na(g).' },
          },
          {
            text: '2Na(g) + O(g)',
            correct: false,
            trapReason: { zh: '这一步尚未将 ½O₂(g) 原子化。', en: 'Oxygen atomisation happens on the next step up.' },
          },
          {
            text: '2Na⁺(g) + ½O₂(g) + 2e⁻',
            correct: false,
            trapReason: { zh: '此步仅原子化，尚未电离。', en: 'Atomisation precedes ionisation.' },
          },
        ],
      },
      { id: 'atX', label: '2Na(g) + O(g)', x1: 52, x2: 256, y: 220, labelPos: 'above', cumulativeH: 462 },
      {
        id: 'ie1',
        label: '2Na⁺(g) + O(g) + 2e⁻',
        x1: 112,
        x2: 336,
        y: 120,
        labelPos: 'above',
        cumulativeH: 1450,
        quizOptions: [
          {
            text: '2Na⁺(g) + O(g) + 2e⁻',
            correct: true,
            trapReason: { zh: '正确！2 mol Na(g) 经 2×IE₁ 释放 2 mol 电子。', en: 'Correct: 2×IE₁(Na) produces 2Na⁺(g) + 2e⁻.' },
          },
          {
            text: '2Na⁺(g) + O(g) + e⁻',
            correct: false,
            trapReason: { zh: '2 个 Na⁺ 对应释放 `2e⁻`，不是 `e⁻`！', en: '2Na⁺ requires `2e⁻` for charge balance.' },
          },
          {
            text: 'Na²⁺(g) + O(g) + 2e⁻',
            correct: false,
            trapReason: { zh: '形成的是两个 +1 价钠离子 `2Na⁺(g)`，而非 Na²⁺。', en: 'Na₂O contains two Na⁺ ions rather than Na²⁺.' },
          },
          {
            text: '2Na⁺(g) + O⁻(g) + e⁻',
            correct: false,
            trapReason: { zh: 'EA₁(O) 是紧接着向下的下一步。', en: 'EA₁(O) is the downward step that follows.' },
          },
        ],
      },
      {
        id: 'ea1',
        label: '2Na⁺(g) + O⁻(g) + e⁻',
        x1: 262,
        x2: 458,
        y: 168,
        labelPos: 'below',
        cumulativeH: 1309,
        quizOptions: [
          {
            text: '2Na⁺(g) + O⁻(g) + e⁻',
            correct: true,
            trapReason: { zh: '正确！O(g) 捕获第 1 个电子后仍余 1 个 `+ e⁻`（总电荷 +2−1−1 = 0）。', en: 'Correct: O(g) absorbs 1e⁻, leaving 1e⁻ (net charge +2 − 1 − 1 = 0).' },
          },
          {
            text: '2Na⁺(g) + O⁻(g)',
            correct: false,
            trapReason: { zh: '漏写 `+ e⁻`，净电荷为 +1 不守恒。', en: 'Missing `+ e⁻` breaks charge conservation.' },
          },
          {
            text: '2Na⁺(g) + O²⁻(g)',
            correct: false,
            trapReason: { zh: '这是向下放热的 EA₁，生成 O⁻(g) 而非 O²⁻(g)。', en: 'Downward EA₁ forms O⁻(g); O²⁻(g) requires upward EA₂.' },
          },
          {
            text: '2Na⁺(g) + 2O⁻(g)',
            correct: false,
            trapReason: { zh: 'Na₂O 仅含 1 个氧原子！', en: 'Na₂O contains only one oxygen atom.' },
          },
        ],
      },
      { id: 'ions', label: '2Na⁺(g) + O²⁻(g)', x1: 378, x2: 585, y: 46, labelPos: 'above', cumulativeH: 2107 },
    ],
    steps: [
      {
        id: 's1',
        fromLevelId: 'elem',
        toLevelId: 'atM',
        arrowX: 78,
        symbol: '2×ΔH⊖at(Na)',
        shortTerm: '2×(+107)',
        value: 214,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '2 mol 金属钠原子化：必须乘以计量数 2（+214 kJ mol⁻¹）。', en: 'Atomisation of 2 mol Na: multiply +107 by 2 (+214 kJ mol⁻¹).' },
      },
      {
        id: 's2',
        fromLevelId: 'atM',
        toLevelId: 'atX',
        arrowX: 78,
        symbol: 'ΔH⊖at(O)',
        shortTerm: '+248',
        value: 248,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '氧原子化：½O₂(g) → O(g)（相当于 ½E(O=O) = +248 kJ mol⁻¹，CIE Table 3）。', en: 'Atomisation of oxygen: ½O₂(g) → O(g) (equivalent to ½E(O=O) = +248 kJ mol⁻¹, CIE Table 3).' },
      },
      {
        id: 's3',
        fromLevelId: 'atX',
        toLevelId: 'ie1',
        arrowX: 158,
        symbol: '2×IE₁(Na)',
        shortTerm: '2×(+494)',
        value: 988,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '2 mol 钠第一电离（CIE Table 2；第 1 族仅生成 Na⁺，计 2×IE₁）：2×(+494) = +988 kJ mol⁻¹。', en: 'First ionisation of 2 mol Na (CIE Table 2; Group 1 forms Na⁺ only, so use 2×IE₁): 2×(+494) = +988 kJ mol⁻¹.' },
      },
      {
        id: 's4',
        fromLevelId: 'ie1',
        toLevelId: 'ea1',
        arrowX: 294,
        symbol: 'EA₁(O)',
        shortTerm: '−141',
        value: -141,
        kind: 'exo',
        labelSide: 'right',
        description: { zh: '氧第一电子亲和能放热下降。', en: 'Exothermic EA₁ of oxygen.' },
      },
      {
        id: 's5',
        fromLevelId: 'ea1',
        toLevelId: 'ions',
        arrowX: 416,
        symbol: 'EA₂(O)',
        shortTerm: '+798',
        value: 798,
        kind: 'endo',
        labelSide: 'right',
        description: { zh: '氧第二电子亲和能吸热向上折返至最高气态离子能级。', en: 'Endothermic EA₂(O) climbs to the highest gaseous-ion level.' },
      },
      {
        id: 's6',
        fromLevelId: 'ions',
        toLevelId: 'solid',
        arrowX: 554,
        symbol: 'ΔH⊖latt(Na₂O)',
        shortTerm: '−2523',
        value: -2523,
        kind: 'exo',
        labelSide: 'left',
        description: { zh: '晶格能：2Na⁺(g) + O²⁻(g) → Na₂O(s) 放热 −2523 kJ mol⁻¹。', en: 'Lattice energy: 2Na⁺(g) + O²⁻(g) → Na₂O(s) releases 2523 kJ mol⁻¹.' },
      },
      {
        id: 's7',
        fromLevelId: 'elem',
        toLevelId: 'solid',
        arrowX: 196,
        symbol: 'ΔH⊖f(Na₂O)',
        shortTerm: '−416',
        value: -416,
        kind: 'formation',
        labelSide: 'right',
        description: { zh: '标准生成焓闭合检验：+214 + 248 + 988 − 141 + 798 − 2523 = −416 kJ mol⁻¹。', en: 'Hess closure: +214 + 248 + 988 − 141 + 798 − 2523 = −416 kJ mol⁻¹.' },
      },
    ],
    quizLevelIds: ['atM', 'ie1', 'ea1'],
  },
};

const SALT_ORDER: SaltKey[] = ['NaCl', 'MgCl2', 'MgO', 'Na2O'];

export const BornHaberLab: React.FC = () => {
  const { lang, pick } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);

  const [saltKey, setSaltKey] = useState<SaltKey>('MgO');
  const preset = SALT_PRESETS[saltKey];

  const [activeStep, setActiveStep] = useState<number>(preset.steps.length - 1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Paper 4 Quiz Mode state
  const [quizMode, setQuizMode] = useState<boolean>(false);
  const [selectedQuizLevelId, setSelectedQuizLevelId] = useState<string | null>(null);
  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>({});
  const [quizFeedback, setQuizFeedback] = useState<{ correct: boolean; message: BilingualText } | null>(null);

  const levelMap = useMemo(() => {
    const map: Record<string, EnergyLevel> = {};
    preset.levels.forEach((lv) => {
      map[lv.id] = lv;
    });
    return map;
  }, [preset]);

  const handleSelectSalt = (next: SaltKey) => {
    setSaltKey(next);
    setActiveStep(SALT_PRESETS[next].steps.length - 1);
    setIsPlaying(false);
    setSolvedMap({});
    setQuizFeedback(null);
    setSelectedQuizLevelId(quizMode ? SALT_PRESETS[next].quizLevelIds[0] : null);
  };

  const toggleQuizMode = () => {
    setQuizMode((prev) => {
      const next = !prev;
      setIsPlaying(false);
      setSolvedMap({});
      setQuizFeedback(null);
      if (next) {
        setActiveStep(preset.steps.length - 1);
        setSelectedQuizLevelId(preset.quizLevelIds[0]);
      } else {
        setSelectedQuizLevelId(null);
      }
      return next;
    });
  };

  // Auto-step playback
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= preset.steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1150);
    return () => window.clearInterval(timer);
  }, [isPlaying, preset.steps.length]);

  // GSAP animation on step & salt transitions (respecting prefers-reduced-motion)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const currentStepId = preset.steps[activeStep]?.id;
      const targetLevelId = preset.steps[activeStep]?.toLevelId;

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (currentStepId) {
          const lineEl = containerRef.current?.querySelector<SVGLineElement>(
            `[data-arrow-id="${currentStepId}"]`
          );
          if (lineEl) {
            const len = Math.hypot(
              Number(lineEl.getAttribute('x2')) - Number(lineEl.getAttribute('x1')),
              Number(lineEl.getAttribute('y2')) - Number(lineEl.getAttribute('y1'))
            );
            gsap.fromTo(
              lineEl,
              { strokeDasharray: len, strokeDashoffset: len },
              { strokeDashoffset: 0, duration: 0.48, ease: 'power2.out', clearProps: 'strokeDasharray,strokeDashoffset' }
            );
          }
          const badgeEl = containerRef.current?.querySelector(`[data-badge-id="${currentStepId}"]`);
          if (badgeEl) {
            gsap.fromTo(badgeEl, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
          }
        }
        if (targetLevelId) {
          const levelEl = containerRef.current?.querySelector(`[data-level-id="${targetLevelId}"]`);
          if (levelEl) {
            gsap.fromTo(levelEl, { opacity: 0.55 }, { opacity: 1, duration: 0.36, ease: 'power2.out' });
          }
        }
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('[data-arrow-id], [data-badge-id], [data-level-id]', {
          opacity: 1,
          y: 0,
          clearProps: 'strokeDasharray,strokeDashoffset',
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [saltKey, activeStep, quizMode] }
  );

  const visibleStepCount = activeStep + 1;
  const currentStep = preset.steps[activeStep] ?? preset.steps[preset.steps.length - 1];
  const indirectSteps = preset.steps.slice(0, -1); // all except ΔH°f
  const solvedCount = preset.quizLevelIds.filter((id) => solvedMap[id]).length;

  const activeQuizLevel = selectedQuizLevelId ? levelMap[selectedQuizLevelId] : null;

  const handlePickOption = (levelId: string, option: NonNullable<EnergyLevel['quizOptions']>[number]) => {
    setQuizFeedback({ correct: option.correct, message: option.trapReason });
    if (option.correct) {
      const nextSolved = { ...solvedMap, [levelId]: true };
      setSolvedMap(nextSolved);
      const nextUnsolved = preset.quizLevelIds.find((id) => !nextSolved[id]);
      if (nextUnsolved) {
        setSelectedQuizLevelId(nextUnsolved);
      }
    }
  };

  const arrowColor = (kind: CycleStep['kind']) =>
    kind === 'endo'
      ? 'var(--accent)'
      : kind === 'exo'
        ? 'var(--accent-energetics-cool)'
        : 'var(--accent-ok)';

  const markerForKind = (kind: CycleStep['kind'], isCurrent: boolean) =>
    kind === 'endo'
      ? isCurrent
        ? 'url(#bh-lab-endo-hi)'
        : 'url(#bh-lab-endo)'
      : kind === 'exo'
        ? isCurrent
          ? 'url(#bh-lab-exo-hi)'
          : 'url(#bh-lab-exo)'
        : 'url(#bh-lab-form)';

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Top toolbar: Salt presets + Quiz mode toggle */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <div className="lab-preset-row" role="group" aria-label={lang === 'zh' ? '离子化合物预设' : 'Ionic salt presets'}>
          {SALT_ORDER.map((k) => {
            const p = SALT_PRESETS[k];
            const active = k === saltKey;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={active}
                className={`lab-pill${active ? ' is-active' : ''}`}
                onClick={() => handleSelectSalt(k)}
              >
                {p.formula} <span style={{ opacity: 0.72, fontSize: 11 }}>({p.charges})</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-pressed={quizMode}
          className={`lab-pill${quizMode ? ' is-active' : ''}`}
          onClick={toggleQuizMode}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
        >
          <HelpCircle size={13} aria-hidden="true" />
          <span>
            {quizMode
              ? lang === 'zh'
                ? `Paper 4 填图测验 (${solvedCount}/${preset.quizLevelIds.length})`
                : `Paper 4 Quiz (${solvedCount}/${preset.quizLevelIds.length})`
              : lang === 'zh'
                ? '开启 Paper 4 填图测验'
                : 'Paper 4 Quiz Mode'}
          </span>
        </button>
      </div>

      {/* Main split stage + side controls */}
      <div className="lab-split">
        {/* SVG Energy-Level Diagram */}
        <div className="lab-stage" style={{ padding: 12 }}>
          <svg
            viewBox="0 0 640 416"
            role="group"
            aria-label={lang === 'zh' ? `${preset.formula} Born–Haber 能量循环图` : `${preset.formula} Born–Haber energy level diagram`}
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            <defs>
              <filter id="bh-active-glow" x="-30%" y="-10%" width="160%" height="120%">
                <feGaussianBlur stdDeviation="2.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <marker id="bh-lab-endo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="bh-lab-endo-hi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="bh-lab-exo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-energetics-cool)" />
              </marker>
              <marker id="bh-lab-exo-hi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-energetics-cool)" />
              </marker>
              <marker id="bh-lab-form" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-ok)" />
              </marker>
              <marker id="bh-lab-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-muted)" />
              </marker>
            </defs>

            {/* Subtle horizontal reference grid lines */}
            {[60, 140, 220, 300, 380].map((gy) => (
              <line
                key={gy}
                x1={38}
                y1={gy}
                x2={618}
                y2={gy}
                stroke="var(--rule)"
                strokeWidth={0.75}
                strokeDasharray="3 4"
              />
            ))}

            {/* Vertical Enthalpy Axis */}
            <line
              x1={28}
              y1={392}
              x2={28}
              y2={24}
              stroke="var(--ink-muted)"
              strokeWidth={1.3}
              markerEnd="url(#bh-lab-axis)"
            />
            <text
              x={15}
              y={208}
              textAnchor="middle"
              fontSize={10.5}
              fontFamily="var(--font-mono)"
              fill="var(--ink-muted)"
              transform="rotate(-90 15 208)"
            >
              {lang === 'zh' ? '焓 / H (ENTHALPY)' : 'ENTHALPY / H'}
            </text>

            {/* Legend top-right */}
            <g transform="translate(46, 12)">
              <circle cx={6} cy={6} r={3.5} fill="var(--accent)" />
              <text x={14} y={9.5} fontSize={10} fill="var(--ink-secondary)">
                {lang === 'zh' ? '吸热 ΔH > 0 (↑)' : 'Endo ΔH > 0 (↑)'}
              </text>
              <circle cx={116} cy={6} r={3.5} fill="var(--accent-energetics-cool)" />
              <text x={124} y={9.5} fontSize={10} fill="var(--ink-secondary)">
                {lang === 'zh' ? '放热 ΔH < 0 (↓)' : 'Exo ΔH < 0 (↓)'}
              </text>
              <circle cx={226} cy={6} r={3.5} fill="var(--accent-ok)" />
              <text x={234} y={9.5} fontSize={10} fill="var(--ink-secondary)">
                ΔH⊖f
              </text>
            </g>

            {/* Steps (vertical enthalpy arrows) */}
            {preset.steps.map((step, idx) => {
              const revealed = idx < visibleStepCount;
              const isCurrent = idx === activeStep && !quizMode;
              const fromLv = levelMap[step.fromLevelId];
              const toLv = levelMap[step.toLevelId];
              if (!fromLv || !toLv) return null;

              const goingUp = toLv.y < fromLv.y;
              const yStart = goingUp ? fromLv.y - 3 : fromLv.y + 3;
              const yEnd = goingUp ? toLv.y + 5 : toLv.y - 5;
              const midY = (yStart + yEnd) / 2;
              const col = arrowColor(step.kind);

              return (
                <g key={step.id} opacity={revealed ? (isCurrent ? 1 : 0.78) : 0.14}>
                  <line
                    data-arrow-id={step.id}
                    x1={step.arrowX}
                    y1={yStart}
                    x2={step.arrowX}
                    y2={yEnd}
                    stroke={col}
                    strokeWidth={isCurrent ? 2.8 : 1.75}
                    strokeLinecap="round"
                    filter={isCurrent ? 'url(#bh-active-glow)' : undefined}
                    markerEnd={markerForKind(step.kind, isCurrent)}
                  />
                  {revealed && (
                    <g
                      data-badge-id={step.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${step.symbol} (${step.value > 0 ? `+${step.value}` : step.value} kJ mol⁻¹)`}
                      style={{ cursor: 'pointer' }}
                      onClick={() => {
                        setIsPlaying(false);
                        setActiveStep(idx);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setIsPlaying(false);
                          setActiveStep(idx);
                        }
                      }}
                    >
                      <text
                        x={step.labelSide === 'right' ? step.arrowX + 8 : step.arrowX - 8}
                        y={midY - 3}
                        textAnchor={step.labelSide === 'right' ? 'start' : 'end'}
                        fontSize={isCurrent ? 11.4 : 10.2}
                        fontWeight={isCurrent ? 700 : 600}
                        fill={col}
                        stroke="var(--bg-solid)"
                        strokeWidth={3.5}
                        paintOrder="stroke"
                        strokeLinejoin="round"
                        fontFamily="var(--font-mono)"
                      >
                        {step.symbol}
                      </text>
                      <text
                        x={step.labelSide === 'right' ? step.arrowX + 8 : step.arrowX - 8}
                        y={midY + 10}
                        textAnchor={step.labelSide === 'right' ? 'start' : 'end'}
                        fontSize={10}
                        fontFamily="var(--font-mono)"
                        fill="var(--ink-secondary)"
                        stroke="var(--bg-solid)"
                        strokeWidth={3}
                        paintOrder="stroke"
                        strokeLinejoin="round"
                      >
                        {step.value > 0 ? `+${step.value}` : step.value}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Horizontal energy levels */}
            {preset.levels.map((lv) => {
              const isQuizTarget = quizMode && preset.quizLevelIds.includes(lv.id);
              const isSolved = !!solvedMap[lv.id];
              const isSelectedQuiz = quizMode && selectedQuizLevelId === lv.id;
              const isHighlighted = !quizMode && (currentStep.toLevelId === lv.id || currentStep.fromLevelId === lv.id);
              const midX = (lv.x1 + lv.x2) / 2;
              const labelY = lv.labelPos === 'below' ? lv.y + 17 : lv.y - 8;

              return (
                <g
                  key={lv.id}
                  data-level-id={lv.id}
                  role={isQuizTarget ? 'button' : undefined}
                  tabIndex={isQuizTarget ? 0 : undefined}
                  aria-label={
                    isQuizTarget
                      ? lang === 'zh'
                        ? `选择测验能级槽 ${preset.quizLevelIds.indexOf(lv.id) + 1}`
                        : `Select quiz level slot ${preset.quizLevelIds.indexOf(lv.id) + 1}`
                      : undefined
                  }
                  style={{ cursor: isQuizTarget ? 'pointer' : 'default' }}
                  onClick={() => {
                    if (isQuizTarget) {
                      setSelectedQuizLevelId(lv.id);
                      setQuizFeedback(null);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (isQuizTarget && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedQuizLevelId(lv.id);
                      setQuizFeedback(null);
                    }
                  }}
                >
                  <line
                    x1={lv.x1}
                    y1={lv.y}
                    x2={lv.x2}
                    y2={lv.y}
                    stroke={
                      isSelectedQuiz
                        ? 'var(--accent)'
                        : isQuizTarget && isSolved
                          ? 'var(--accent-ok)'
                          : isHighlighted
                            ? 'var(--ink)'
                            : 'var(--ink-secondary)'
                    }
                    strokeWidth={isSelectedQuiz || isHighlighted ? 2.4 : 1.7}
                  />

                  {isQuizTarget && !isSolved ? (
                    <g>
                      <rect
                        x={midX - 74}
                        y={lv.labelPos === 'below' ? lv.y + 4 : lv.y - 25}
                        width={148}
                        height={21}
                        rx={7}
                        fill={
                          isSelectedQuiz
                            ? 'color-mix(in srgb, var(--accent) 14%, var(--bg-solid))'
                            : 'var(--bg-solid)'
                        }
                        stroke={isSelectedQuiz ? 'var(--accent)' : 'var(--rule-strong)'}
                        strokeDasharray={isSelectedQuiz ? undefined : '4 3'}
                        strokeWidth={1.35}
                      />
                      <text
                        x={midX}
                        y={lv.labelPos === 'below' ? lv.y + 18 : lv.y - 10}
                        textAnchor="middle"
                        fontSize={11}
                        fontWeight={600}
                        fontFamily="var(--font-mono)"
                        fill={isSelectedQuiz ? 'var(--accent)' : 'var(--ink-muted)'}
                      >
                        {lang === 'zh' ? '[ ? 点击选择物种 ]' : '[ ? Pick species ]'}
                      </text>
                    </g>
                  ) : (
                    <text
                      x={midX}
                      y={labelY}
                      textAnchor="middle"
                      fontSize={12.4}
                      fontWeight={lv.id === 'solid' || lv.id === 'elem' || isHighlighted ? 700 : 600}
                      fill={isQuizTarget && isSolved ? 'var(--accent-ok)' : 'var(--ink)'}
                      stroke="var(--bg-solid)"
                      strokeWidth={3.5}
                      paintOrder="stroke"
                      strokeLinejoin="round"
                    >
                      {lv.label}
                      {isQuizTarget && isSolved ? ' ✓' : ''}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right control & inspection column */}
        <div className="lab-controls">
          {!quizMode ? (
            <>
              {/* Playback & step scrubber */}
              <div className="lab-control-group">
                <div className="lab-control-row">
                  <span className="lab-control-label">
                    {lang === 'zh' ? '能级步进控制' : 'Step Scrubber'}
                  </span>
                  <span className="lab-control-val">
                    {activeStep + 1} / {preset.steps.length}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <button
                    type="button"
                    className="lab-pill"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStep((s) => Math.max(0, s - 1));
                    }}
                    disabled={activeStep === 0}
                    aria-label={lang === 'zh' ? '上一步' : 'Previous step'}
                  >
                    <ChevronLeft size={14} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    className="lab-pill is-active"
                    style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                    onClick={() => {
                      if (isPlaying) {
                        setIsPlaying(false);
                      } else {
                        if (activeStep >= preset.steps.length - 1) setActiveStep(0);
                        setIsPlaying(true);
                      }
                    }}
                  >
                    {isPlaying ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
                    <span>
                      {isPlaying
                        ? lang === 'zh'
                          ? '暂停动画'
                          : 'Pause'
                        : lang === 'zh'
                          ? '顺序播放循环'
                          : 'Play Cycle'}
                    </span>
                  </button>

                  <button
                    type="button"
                    className="lab-pill"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStep((s) => Math.min(preset.steps.length - 1, s + 1));
                    }}
                    disabled={activeStep >= preset.steps.length - 1}
                    aria-label={lang === 'zh' ? '下一步' : 'Next step'}
                  >
                    <ChevronRight size={14} aria-hidden="true" />
                  </button>
                </div>

                <input
                  type="range"
                  className="chem-slider"
                  min={0}
                  max={preset.steps.length - 1}
                  step={1}
                  value={activeStep}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setActiveStep(Number(e.target.value));
                  }}
                  aria-label={lang === 'zh' ? '循环步骤滑块' : 'Born-Haber step slider'}
                />

                {/* Active step detail box */}
                <div
                  style={{
                    marginTop: 4,
                    padding: '9px 11px',
                    borderRadius: 'var(--radius-xs)',
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--rule)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                    <span className="mono" style={{ fontSize: 12.5, fontWeight: 700, color: arrowColor(currentStep.kind) }}>
                      {currentStep.symbol}
                    </span>
                    <span className="mono" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink)' }}>
                      {currentStep.value > 0 ? `+${currentStep.value}` : currentStep.value} kJ mol⁻¹
                    </span>
                  </div>
                  <div style={{ fontSize: 12.6, lineHeight: 1.5, color: 'var(--ink-secondary)' }}>
                    {pick(currentStep.description)}
                  </div>
                </div>
              </div>

              {/* Live Readouts */}
              <div className="lab-readout-grid">
                <div className="lab-readout">
                  <span className="lab-readout-label">ΔH⊖latt ({preset.formula})</span>
                  <span className="lab-readout-val" style={{ color: 'var(--accent-energetics-cool)' }}>
                    {preset.latticeValue} <span style={{ fontSize: 11, fontWeight: 400 }}>kJ mol⁻¹</span>
                  </span>
                </div>
                <div className="lab-readout">
                  <span className="lab-readout-label">ΔH⊖f ({preset.formula})</span>
                  <span className="lab-readout-val" style={{ color: 'var(--accent-ok)' }}>
                    {preset.formationValue} <span style={{ fontSize: 11, fontWeight: 400 }}>kJ mol⁻¹</span>
                  </span>
                </div>
              </div>

              {/* Salt insight */}
              <div className="lab-control-group" style={{ fontSize: 12.8, lineHeight: 1.55, color: 'var(--ink-secondary)' }}>
                <strong style={{ color: 'var(--ink)', fontSize: 12, fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                  {lang === 'zh' ? '体系要点' : 'System Insight'}
                </strong>
                <span>{pick(preset.summary)}</span>
              </div>
            </>
          ) : (
            /* Paper 4 Quiz Mode Control Panel */
            <div className="lab-control-group">
              <div className="lab-control-row">
                <span className="lab-control-label" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                  {lang === 'zh' ? 'Paper 4 能级物种判别' : 'Paper 4 Level Labelling'}
                </span>
                <button
                  type="button"
                  className="lab-pill"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                  onClick={() => {
                    setSolvedMap({});
                    setQuizFeedback(null);
                    setSelectedQuizLevelId(preset.quizLevelIds[0]);
                  }}
                >
                  <RotateCcw size={11} aria-hidden="true" />
                  <span>{lang === 'zh' ? '重置' : 'Reset'}</span>
                </button>
              </div>

              <div style={{ fontSize: 12.6, color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                {lang === 'zh'
                  ? '点击左侧图中的 [ ? ] 能级槽，为该层选择物态、系数与电子完全正确的化学式。'
                  : 'Click a [ ? ] slot on the diagram and choose the exact species with state symbols and balanced electrons.'}
              </div>

              {/* Slot tabs */}
              <div className="lab-preset-row">
                {preset.quizLevelIds.map((id, i) => {
                  const done = !!solvedMap[id];
                  const sel = selectedQuizLevelId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={sel}
                      className={`lab-pill${sel ? ' is-active' : ''}`}
                      onClick={() => {
                        setSelectedQuizLevelId(id);
                        setQuizFeedback(null);
                      }}
                      style={done ? { borderColor: 'var(--accent-ok)', color: 'var(--accent-ok)' } : undefined}
                    >
                      #{i + 1} {done ? '✓' : '?'}
                    </button>
                  );
                })}
              </div>

              {/* Options list for selected level */}
              {activeQuizLevel?.quizOptions && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
                  {activeQuizLevel.quizOptions.map((opt) => (
                    <button
                      key={opt.text}
                      type="button"
                      className="lab-pill"
                      style={{
                        textAlign: 'left',
                        padding: '8px 10px',
                        fontSize: 12.5,
                        color: 'var(--ink)',
                      }}
                      onClick={() => handlePickOption(activeQuizLevel.id, opt)}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              )}

              {quizFeedback && (
                <div
                  style={{
                    marginTop: 6,
                    padding: '9px 11px',
                    borderRadius: 'var(--radius-xs)',
                    fontSize: 12.5,
                    lineHeight: 1.5,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 7,
                    background: quizFeedback.correct ? 'var(--accent-ok-soft)' : 'var(--accent-err-soft)',
                    border: `1px solid ${quizFeedback.correct ? 'var(--accent-ok)' : 'var(--accent-err)'}`,
                    color: 'var(--ink)',
                  }}
                >
                  {quizFeedback.correct ? (
                    <CheckCircle2 size={15} style={{ color: 'var(--accent-ok)', flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <XCircle size={15} style={{ color: 'var(--accent-err)', flexShrink: 0, marginTop: 2 }} />
                  )}
                  <span>{pick(quizFeedback.message)}</span>
                </div>
              )}

              {solvedCount === preset.quizLevelIds.length && (
                <div
                  style={{
                    marginTop: 4,
                    padding: '8px 10px',
                    borderRadius: 'var(--radius-xs)',
                    background: 'var(--accent-ok-soft)',
                    color: 'var(--accent-ok)',
                    fontSize: 12.5,
                    fontWeight: 600,
                    textAlign: 'center',
                  }}
                >
                  {lang === 'zh'
                    ? `全部 ${preset.quizLevelIds.length} 处能级已满分填完 (${preset.formula})！可切换其他盐继续训练。`
                    : `All ${preset.quizLevelIds.length} levels solved for ${preset.formula}! Switch salts for another drill.`}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Live Hess's Law Equation Strip */}
      <div className="lab-control-group" style={{ gap: 10 }}>
        <div className="lab-control-row">
          <span className="lab-readout-label" style={{ color: 'var(--ink-secondary)' }}>
            {lang === 'zh' ? "实时 Hess's Law 能量守恒方程" : "Live Hess's Law Energy Balance"}
          </span>
          <span className="mono" style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
            ΔH⊖f = ΣΔH⊖at + ΣIE + ΣEA + ΔH⊖latt
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: 12 }}>
          <span
            style={{
              padding: '5px 11px',
              borderRadius: '999px',
              background: currentStep.kind === 'formation' ? 'var(--accent-ok-soft)' : 'var(--bg-elevated)',
              border: `1px solid ${currentStep.kind === 'formation' ? 'var(--accent-ok)' : 'var(--glass-stroke)'}`,
              color: 'var(--accent-ok)',
              fontWeight: 700,
              boxShadow: 'var(--glass-inset)',
            }}
          >
            {preset.formationValue}
          </span>
          <span style={{ color: 'var(--ink-muted)' }}>=</span>
          {indirectSteps.map((st, idx) => {
            const isCur = idx === activeStep && !quizMode;
            const col = arrowColor(st.kind);
            return (
              <React.Fragment key={st.id}>
                {idx > 0 && <span style={{ color: 'var(--ink-muted)' }}>+</span>}
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStep(idx);
                  }}
                  style={{
                    appearance: 'none',
                    padding: '5px 11px',
                    borderRadius: '999px',
                    background: isCur ? 'var(--bg-elevated)' : 'transparent',
                    border: `1px solid ${isCur ? col : 'var(--glass-stroke)'}`,
                    color: col,
                    fontWeight: isCur ? 700 : 500,
                    fontSize: 11.8,
                    boxShadow: isCur ? 'var(--shadow-sm)' : 'none',
                    transition: 'border-color 150ms ease, background-color 150ms ease, transform 150ms ease',
                  }}
                  title={st.symbol}
                >
                  {st.symbol}: {st.shortTerm}
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
