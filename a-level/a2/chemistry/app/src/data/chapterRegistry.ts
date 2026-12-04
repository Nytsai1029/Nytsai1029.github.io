import type { ChapterData, ChapterId, ChapterManifestEntry } from '../types/chemistry';
import { CH13_DATA } from './ch13Energetics';
import { CH14_DATA } from './ch14Equilibrium';
import { CH15_DATA } from './ch15Organic';

export const ACTIVE_CHAPTERS: Record<ChapterId, ChapterData> = {
  '13': CH13_DATA,
  '14': CH14_DATA,
  '15': CH15_DATA,
};

export const ACTIVE_CHAPTER_LIST: ChapterData[] = [CH13_DATA, CH14_DATA, CH15_DATA];

/**
 * Extensible A2 syllabus registry.
 * Future chapters drop in by adding a ChapterData module and flipping status to 'available'.
 */
export const CHAPTER_MANIFEST: ChapterManifestEntry[] = [
  {
    id: '13',
    numberLabel: 'CH.13',
    cieTopic: 'CIE Topic 23',
    accent: 'energetics',
    title: CH13_DATA.title,
    englishSubtitle: CH13_DATA.englishSubtitle,
    summary: {
      zh: 'Born–Haber 循环与晶格能 $\\Delta H_{\\text{latt}}^{\\ominus}$、水合焓与第 2 族溶解度、熵变 $S$ 及 $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus}$。',
      en: 'Born–Haber cycles, $\\Delta H_{\\text{latt}}^{\\ominus}$, hydration & Group 2 solubility trends, entropy $S$ and $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus}$.',
    },
    status: 'available',
    sectionCount: CH13_DATA.sections.length,
    labCount: 3,
    pastPaperMarks: CH13_DATA.pastPaper.totalMarks,
  },
  {
    id: '14',
    numberLabel: 'CH.14',
    cieTopic: 'CIE Topic 25',
    accent: 'equilibrium',
    title: CH14_DATA.title,
    englishSubtitle: CH14_DATA.englishSubtitle,
    summary: {
      zh: '弱酸 $K_{\\text{a}}$ / $K_{\\text{w}}$ 与滴定曲线、缓冲溶液 pH 控制、难溶盐 $K_{\\text{sp}}$ 同离子效应及分配系数 $K_{\\text{pc}}$ 多级萃取。',
      en: 'Weak acid $K_{\\text{a}}$ & $K_{\\text{w}}$ titrations, buffer pH control, solubility product $K_{\\text{sp}}$ & common ion effect, and $K_{\\text{pc}}$ extraction.',
    },
    status: 'available',
    sectionCount: CH14_DATA.sections.length,
    labCount: 3,
    pastPaperMarks: CH14_DATA.pastPaper.totalMarks,
  },
  {
    id: '15',
    numberLabel: 'CH.15',
    cieTopic: 'CIE Topics 29–34, 36',
    accent: 'organic',
    title: CH15_DATA.title,
    englishSubtitle: CH15_DATA.englishSubtitle,
    summary: {
      zh: '苯环亲电取代定位、酚与酰氯活性、胺与重氮盐偶联、氨基酸两性电泳及手性光学异构。',
      en: 'Arene electrophilic substitution, phenol & acyl chloride reactivity, amines & diazonium coupling, amino acid electrophoresis and optical isomerism.',
    },
    status: 'available',
    sectionCount: CH15_DATA.sections.length,
    labCount: 6,
    pastPaperMarks: CH15_DATA.pastPaper.totalMarks,
  },
  {
    id: '16',
    numberLabel: 'CH.16',
    cieTopic: 'CIE Topic 24',
    accent: 'planned',
    title: { zh: '电化学', en: 'Electrochemistry' },
    englishSubtitle: 'Electrode Potentials, Nernst Equation & Electrolysis',
    summary: {
      zh: '标准电极电势 E⊖、电池电动势、Nernst equation 与定量电解计算。',
      en: 'Standard electrode potentials, cell feasibility, Nernst equation and Faraday electrolysis.',
    },
    status: 'planned',
  },
  {
    id: '17',
    numberLabel: 'CH.17',
    cieTopic: 'CIE Topic 26',
    accent: 'planned',
    title: { zh: '反应动力学', en: 'Reaction Kinetics' },
    englishSubtitle: 'Rate Equations, Half-Life & Catalysis',
    summary: {
      zh: '速率方程推导、零/一/二级半衰期、决速步机理与均相/非均相催化。',
      en: 'Orders of reaction, half-life analysis, rate-determining steps and catalysis.',
    },
    status: 'planned',
  },
  {
    id: '18',
    numberLabel: 'CH.18',
    cieTopic: 'CIE Topics 27–28',
    accent: 'planned',
    title: { zh: '第 2 族与过渡金属', en: 'Group 2 & Transition Elements' },
    englishSubtitle: 'Thermal Stability, Ligand Exchange & Crystal Field Splitting',
    summary: {
      zh: '碳酸盐/硝酸盐热稳定性、配合物异构、配体取代与 d 轨道能级分裂显色。',
      en: 'Carbonate/nitrate thermal stability, complex geometry, ligand exchange and d-orbital splitting.',
    },
    status: 'planned',
  },
  {
    id: '19',
    numberLabel: 'CH.19',
    cieTopic: 'CIE Topics 35–37',
    accent: 'planned',
    title: { zh: '高分子与波谱分析', en: 'Polymerisation & Analytical Techniques' },
    englishSubtitle: 'Condensation Polymers, 1H/13C NMR & Chromatography',
    summary: {
      zh: '缩聚高分子与降解、质子与碳谱 NMR 解析、气液色谱保留时间。',
      en: 'Condensation polymers, 1H/13C NMR splitting interpretation and chromatographic separation.',
    },
    status: 'planned',
  },
];

export function isChapterId(id: string): id is ChapterId {
  return id === '13' || id === '14' || id === '15';
}
