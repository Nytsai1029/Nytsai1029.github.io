import type { GlossaryTerm } from '../types/chemistry';

export const CORE_GLOSSARY: GlossaryTerm[] = [
  {
    id: 'standard-conditions',
    en: 'standard conditions',
    zh: '标准状态',
    symbol: '\\ominus',
    chapter: 'core',
    category: 'general',
    definition: {
      zh: '298 K (25 °C)、101 kPa (≈ 1 atm)，溶液浓度为 1.00 mol dm⁻³，所有物质处于其最稳定的物理状态。',
      en: '298 K (25 °C), 101 kPa (≈ 1 atm), 1.00 mol dm⁻³ for aqueous solutions, with all substances in their most stable physical states.',
    },
    examCue: {
      zh: '定义标准焓变与熵变时，务必写明 under standard conditions 或具体给出 298 K、101 kPa。',
      en: 'Always cite standard conditions (298 K, 101 kPa) when defining standard enthalpy or entropy terms.',
    },
  },
  {
    id: 'hess-law',
    en: "Hess's law",
    zh: '盖斯定律',
    chapter: 'core',
    category: 'energetics',
    definition: {
      zh: '化学反应的总焓变只取决于始态与终态，与反应所经路径无关。',
      en: 'The total enthalpy change of a chemical reaction is independent of the route taken, provided initial and final conditions are identical.',
    },
    examCue: {
      zh: '在 Born–Haber cycle 与溶解-水合循环中，沿顺时针与逆时针路径分别求和列方程，每一步焓变均带正负号并乘以对应化学计量数。',
      en: 'Sum clockwise and anticlockwise paths around Born–Haber or solution-hydration cycles with signed enthalpies multiplied by stoichiometric coefficients.',
    },
  },
  {
    id: 'dynamic-equilibrium',
    en: 'dynamic equilibrium',
    zh: '动态平衡',
    symbol: '\\rightleftharpoons',
    chapter: 'core',
    category: 'equilibrium',
    definition: {
      zh: '在密闭体系中，正反应速率等于逆反应速率，各组分浓度保持宏观恒定。',
      en: 'A closed system in which the rate of the forward reaction equals the rate of the reverse reaction and macroscopic concentrations remain constant.',
    },
  },
  {
    id: 'electrophile',
    en: 'electrophile',
    zh: '亲电试剂',
    chapter: 'core',
    category: 'organic',
    definition: {
      zh: '缺电子物种（正离子或带部分正电荷的原子），能接受一对电子形成新的共价键。',
      en: 'An electron-pair acceptor (cation or δ+ atom) attracted to regions of high electron density.',
    },
    examCue: {
      zh: '机理弯箭头始终从高电子云密度区（如苯环 π 键）出发，指向亲电试剂。',
      en: 'Curly arrows always start from electron density (e.g., the benzene π ring) and point to the electrophile.',
    },
  },
  {
    id: 'nucleophile',
    en: 'nucleophile',
    zh: '亲核试剂',
    chapter: 'core',
    category: 'organic',
    definition: {
      zh: '富含电子的物种（带孤对电子或负电荷），能提供一对电子进攻缺电子的 δ+ 碳原子。',
      en: 'An electron-pair donor with a lone pair that attacks an electron-deficient (δ+) carbon centre.',
    },
  },
];
