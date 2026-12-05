import type { LabMeta } from '../types/chemistry';

export const LAB_REGISTRY: LabMeta[] = [
  {
    id: 'born-haber',
    chapter: '13',
    title: { zh: 'Born–Haber Cycle 能量循环构建器', en: 'Born–Haber Cycle Builder' },
    subtitle: {
      zh: '切换 NaCl / MgO / MgCl₂ / Na₂O，动态演练气态离子跃迁、电子亲和能与 Hess 方程求解。',
      en: 'Step through gaseous atomisation, ionisation, electron affinity and lattice energy across +1/+2 and -1/-2 salts.',
    },
    tags: ['CH.13', 'Hess Cycle', 'ΔHlatt'],
  },
  {
    id: 'hydration-solution',
    chapter: '13',
    title: { zh: '晶格能与水合能溶解平衡模拟器', en: 'Lattice vs Hydration Solubility Explorer' },
    subtitle: {
      zh: '调节离子电荷与半径，直观观察 ΔHsol = −ΔHlatt + ΣΔHhyd 与第 2 族硫酸盐/氢氧化物溶解度趋势。',
      en: 'Vary ionic charge and radius to see why Group 2 sulfates become less soluble while hydroxides become more soluble.',
    },
    tags: ['CH.13', 'ΔHhyd', 'ΔHsol'],
  },
  {
    id: 'gibbs-entropy',
    chapter: '13',
    title: { zh: 'Gibbs Free Energy 相空间与熵变阶梯图', en: 'Gibbs Free Energy & Entropy Phase Plotter' },
    subtitle: {
      zh: '实时绘制 ΔG⊖(T) = ΔH⊖ − TΔS⊖ 直线、临界可行温度 T = ΔH/ΔS，以及纯物质 S–T 相变曲线。',
      en: 'Explore ΔG⊖ vs T across all four sign quadrants, crossover temperature and entropy phase-change jumps.',
    },
    tags: ['CH.13', 'ΔG = ΔH − TΔS', 'Entropy'],
  },
  {
    id: 'titration-buffer',
    chapter: '14',
    title: { zh: '酸碱滴定曲线、缓冲区间与指示剂仿真仪', en: 'Titration Curve, Buffer Zone & Indicator Lab' },
    subtitle: {
      zh: '基于精确质子平衡绘制 pH 曲线，定位半当量点 pH = pKa，模拟向 buffer solution 滴加酸碱的微变。',
      en: 'Plot exact acid-base titration curves, inspect the half-equivalence point and test indicator transitions.',
    },
    tags: ['CH.14', 'Buffer', 'pKa'],
  },
  {
    id: 'ksp-common-ion',
    chapter: '14',
    title: { zh: '溶度积 Ksp 沉淀判定与同离子效应实验台', en: 'Solubility Product Ksp & Common Ion Simulator' },
    subtitle: {
      zh: '实时比较离子积 Q 与 Ksp，注入同离子观察沉淀析出、溶解度骤降与自动单位推导。',
      en: 'Compare ionic product Q against Ksp, inject common ions to trigger precipitation and inspect Ksp units.',
    },
    tags: ['CH.14', 'Ksp', 'Common Ion'],
  },
  {
    id: 'partition-extraction',
    chapter: '14',
    title: { zh: '分配系数 Kpc 分液漏斗多级萃取台', en: 'Partition Coefficient Kpc Multi-Stage Extractor' },
    subtitle: {
      zh: '定量对比单次大体积萃取与多次小体积萃取的溶质提取效率，可视化两相粒子分配平衡。',
      en: 'Compare single vs sequential extractions in immiscible layers with live phase-boundary equilibration.',
    },
    tags: ['CH.14', 'Kpc', 'Extraction'],
  },
  {
    id: 'aromatic-mechanism',
    chapter: '15',
    title: { zh: '芳香族亲电取代机理与定位效应分析仪', en: 'Aromatic Mechanism & Directing Effect Studio' },
    subtitle: {
      zh: '分步播放弯箭头电子转移与马蹄形中间体动画，切换取代基查看 2,4-/3-定位效应与酸碱性排序。',
      en: 'Animate curly-arrow electrophilic substitution and acyl addition-elimination; inspect substituent directing effects.',
    },
    tags: ['CH.15', 'Curly Arrows', 'Directing'],
  },
  {
    id: 'acyl-mechanism',
    chapter: '15',
    title: { zh: '酰氯亲核加成-消除与氯代物水解对比台', en: 'Acyl Chloride Addition–Elimination & Hydrolysis Bench' },
    subtitle: {
      zh: '六类亲核试剂（H₂O / CH₃OH / C₆H₅OH / NH₃ / CH₃NH₂ / (CH₃)₂NH）分步弯箭头机理，并与氯乙烷、氯苯及苄基氯（拓展）实时对比 AgNO₃ 水解速率。',
      en: 'Step through curly-arrow addition–elimination with H₂O, CH₃OH, C₆H₅OH, NH₃, CH₃NH₂ and (CH₃)₂NH, and compare hydrolysis rates across C–Cl environments.',
    },
    tags: ['CH.15', 'Acyl Chloride', 'Hydrolysis'],
  },
  {
    id: 'diazonium-azo',
    chapter: '15',
    title: { zh: '重氮化温控、偶氮偶联与电子效应酸碱台', en: 'Diazotisation, Azo Coupling & Acid–Base Electronics Lab' },
    subtitle: {
      zh: '滑动温度跨越 10 °C 阈值观察 N₂ 热解与酚生成，分步演练碱性偶氮偶联弯箭头，并对比有机酸碱强弱与特征试剂鉴别。',
      en: 'Sweep temperature across the 10 °C diazonium threshold, animate alkaline azo coupling arrows, and compare organic acid/base strength with reagent tests.',
    },
    tags: ['CH.15', 'Diazonium', 'Azo Dye'],
  },
  {
    id: 'organic-synthesis',
    chapter: '15',
    title: { zh: 'A2 有机合成全链路反应网络', en: 'A2 Organic Synthesis Route Map' },
    subtitle: {
      zh: '覆盖 benzene、phenol、acyl chloride、amine、diazonium salt 与 amide 的交互路线图及多步合成挑战。',
      en: 'Interactive interconversion network across arenes, phenols, acyl chlorides, amines, diazonium salts and amides.',
    },
    tags: ['CH.15', 'Synthesis Map', 'Paper 4'],
  },
  {
    id: 'amino-electrophoresis',
    chapter: '15',
    title: { zh: '氨基酸 pH 形态分布与凝胶电泳模拟器', en: 'Amino Acid Speciation & Electrophoresis Bench' },
    subtitle: {
      zh: '拖动缓冲液 pH 观察 zwitterion 与净电荷变化，运行凝胶电泳带预测 Gly / Ala / Glu / Lys / Ala-Glu 迁移位置。',
      en: 'Sweep buffer pH across isoelectric points and run live gel electrophoresis separations by charge and Mr.',
    },
    tags: ['CH.15', 'Zwitterion', 'Electrophoresis'],
  },
  {
    id: 'chirality-polarimeter',
    chapter: '15',
    title: { zh: '手性中心三维镜像与旋光仪实验室', en: 'Chiral Centre Mirror & Polarimeter Lab' },
    subtitle: {
      zh: '旋转立体四面体检验不可重叠镜像，调节对映体比例观察 racemic mixture 消旋与手性受体识别。',
      en: 'Rotate 3D tetrahedral enantiomers across a mirror plane, vary enantiomeric ratio and inspect plane-polarised rotation.',
    },
    tags: ['CH.15', 'Enantiomers', 'Optical Activity'],
  },
];

export function getLabMeta(id: string): LabMeta | undefined {
  return LAB_REGISTRY.find((l) => l.id === id);
}
