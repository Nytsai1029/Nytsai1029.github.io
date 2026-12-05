import type { ChapterData, ChapterId, ChapterManifestEntry } from '../types/chemistry';

export interface ChapterLedgerMeta {
  id: ChapterId;
  sectionIds: string[];
  totalMarks: number;
  examPartCaps: { prefix: string; max: number }[];
}

export const CHAPTER_LEDGER_META: Record<ChapterId, ChapterLedgerMeta> = {
  '13': {
    id: '13',
    sectionIds: ['sec-13-1', 'sec-13-2', 'sec-13-3', 'sec-13-4'],
    totalMarks: 32,
    examPartCaps: [
      { prefix: '13:ch13-q1:q1-a:', max: 4 },
      { prefix: '13:ch13-q1:q1-b:', max: 2 },
      { prefix: '13:ch13-q1:q1-c:', max: 2 },
      { prefix: '13:ch13-q1:q1-di:', max: 3 },
      { prefix: '13:ch13-q1:q1-dii:', max: 2 },
      { prefix: '13:ch13-q2:q2-a:', max: 3 },
      { prefix: '13:ch13-q2:q2-bi:', max: 1 },
      { prefix: '13:ch13-q2:q2-bii:', max: 2 },
      { prefix: '13:ch13-q2:q2-biii:', max: 3 },
      { prefix: '13:ch13-q2:q2-c:', max: 1 },
      { prefix: '13:ch13-q2:q2-d:', max: 2 },
      { prefix: '13:ch13-q2:q2-ei:', max: 1 },
      { prefix: '13:ch13-q2:q2-eii:', max: 1 },
      { prefix: '13:ch13-q3:q3-a:', max: 3 },
      { prefix: '13:ch13-q3:q3-b:', max: 2 },
    ],
  },
  '14': {
    id: '14',
    sectionIds: ['sec-14-1', 'sec-14-2', 'sec-14-3', 'sec-14-4'],
    totalMarks: 39,
    examPartCaps: [
      { prefix: '14:q1-mj24-q6:a-i:', max: 1 },
      { prefix: '14:q1-mj24-q6:a-ii:', max: 1 },
      { prefix: '14:q1-mj24-q6:b-i:', max: 1 },
      { prefix: '14:q1-mj24-q6:b-ii:', max: 2 },
      { prefix: '14:q1-mj24-q6:c-i:', max: 2 },
      { prefix: '14:q1-mj24-q6:c-ii:', max: 3 },
      { prefix: '14:q2-on24-q3:a-i:', max: 2 },
      { prefix: '14:q2-on24-q3:a-ii:', max: 3 },
      { prefix: '14:q2-on24-q3:a-iii:', max: 3 },
      { prefix: '14:q2-on24-q3:a-iv:', max: 3 },
      { prefix: '14:q2-on24-q3:b-i:', max: 1 },
      { prefix: '14:q2-on24-q3:b-ii:', max: 2 },
      { prefix: '14:q2-on24-q3:b-iii:', max: 1 },
      { prefix: '14:q2-on24-q3:b-iv:', max: 2 },
      { prefix: '14:q2-on24-q3:b-v:', max: 2 },
      { prefix: '14:q3-on21-q2:a:', max: 2 },
      { prefix: '14:q3-on21-q2:b-i:', max: 1 },
      { prefix: '14:q3-on21-q2:b-ii:', max: 3 },
      { prefix: '14:q3-on21-q2:c-i:', max: 2 },
      { prefix: '14:q3-on21-q2:c-ii:', max: 2 },
    ],
  },
  '15': {
    id: '15',
    sectionIds: [
      '15-1-arenes',
      '15-2-phenol-acids-acyl',
      '15-3-amines-amides',
      '15-4-amino-electrophoresis',
      '15-5-stereoisomerism',
    ],
    totalMarks: 47,
    examPartCaps: [
      { prefix: '15:q1-on24-42-q7:a:', max: 1 },
      { prefix: '15:q1-on24-42-q7:b-i:', max: 2 },
      { prefix: '15:q1-on24-42-q7:b-ii:', max: 2 },
      { prefix: '15:q1-on24-42-q7:c:', max: 1 },
      { prefix: '15:q1-on24-42-q7:d:', max: 1 },
      { prefix: '15:q1-on24-42-q7:e:', max: 1 },
      { prefix: '15:q1-on24-42-q7:f-i:', max: 1 },
      { prefix: '15:q1-on24-42-q7:f-ii:', max: 2 },
      { prefix: '15:q2-on24-42-q6:a-i:', max: 1 },
      { prefix: '15:q2-on24-42-q6:a-ii:', max: 1 },
      { prefix: '15:q2-on24-42-q6:b:', max: 2 },
      { prefix: '15:q2-on24-42-q6:c:', max: 2 },
      { prefix: '15:q2-on24-42-q6:d-i:', max: 1 },
      { prefix: '15:q2-on24-42-q6:d-ii:', max: 2 },
      { prefix: '15:q2-on24-42-q6:d-iii:', max: 2 },
      { prefix: '15:q2-on24-42-q6:d-iv:', max: 1 },
      { prefix: '15:q3-mj24-42-q8:a:', max: 3 },
      { prefix: '15:q3-mj24-42-q8:b-i:', max: 2 },
      { prefix: '15:q3-mj24-42-q8:b-ii:', max: 2 },
      { prefix: '15:q3-mj24-42-q8:c:', max: 1 },
      { prefix: '15:q3-mj24-42-q8:d:', max: 4 },
      { prefix: '15:q3-mj24-42-q8:e-i:', max: 1 },
      { prefix: '15:q3-mj24-42-q8:e-ii:', max: 1 },
      { prefix: '15:q3-mj24-42-q8:f:', max: 2 },
      { prefix: '15:q4-on21-42-q8:a:', max: 2 },
      { prefix: '15:q4-on21-42-q8:d-i:', max: 1 },
      { prefix: '15:q4-on21-42-q8:d-ii:', max: 2 },
      { prefix: '15:q4-on21-42-q8:d-iii:', max: 1 },
      { prefix: '15:q4-on21-42-q8:d-iv:', max: 2 },
    ],
  },
};

export const CHAPTER_LEDGER_LIST: ChapterLedgerMeta[] = [
  CHAPTER_LEDGER_META['13'],
  CHAPTER_LEDGER_META['14'],
  CHAPTER_LEDGER_META['15'],
];

/**
 * Extensible A2 syllabus registry.
 * Keeps HomeView completely decoupled from the heavy chapter data chunks.
 */
export const CHAPTER_MANIFEST: ChapterManifestEntry[] = [
  {
    id: '13',
    numberLabel: 'CH.13',
    cieTopic: 'CIE Topic 23 & 27.1.2',
    accent: 'energetics',
    title: { zh: '化学能量学', en: 'Chemical Energetics' },
    englishSubtitle: 'Lattice Energy, Born–Haber Cycles, Hydration, Entropy & Gibbs Free Energy',
    summary: {
      zh: 'Born–Haber 循环与晶格能 $\\Delta H_{\\text{latt}}^{\\ominus}$、水合焓与第 2 族溶解度、熵变 $S$ 及 $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus}$。',
      en: 'Born–Haber cycles, $\\Delta H_{\\text{latt}}^{\\ominus}$, hydration & Group 2 solubility trends, entropy $S$ and $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus}$.',
    },
    status: 'available',
    sectionCount: CHAPTER_LEDGER_META['13'].sectionIds.length,
    labCount: 3,
    pastPaperMarks: CHAPTER_LEDGER_META['13'].totalMarks,
  },
  {
    id: '14',
    numberLabel: 'CH.14',
    cieTopic: 'CIE Topic 25',
    accent: 'equilibrium',
    title: { zh: '化学平衡', en: 'Equilibrium' },
    englishSubtitle: 'Acids & Bases, Buffer Solutions, Solubility Product (Ksp) & Partition Coefficients (Kpc)',
    summary: {
      zh: '弱酸 $K_{\\text{a}}$ / $K_{\\text{w}}$ 与滴定曲线、缓冲溶液 pH 控制、难溶盐 $K_{\\text{sp}}$ 同离子效应及分配系数 $K_{\\text{pc}}$ 多级萃取。',
      en: 'Weak acid $K_{\\text{a}}$ & $K_{\\text{w}}$ titrations, buffer pH control, solubility product $K_{\\text{sp}}$ & common ion effect, and $K_{\\text{pc}}$ extraction.',
    },
    status: 'available',
    sectionCount: CHAPTER_LEDGER_META['14'].sectionIds.length,
    labCount: 3,
    pastPaperMarks: CHAPTER_LEDGER_META['14'].totalMarks,
  },
  {
    id: '15',
    numberLabel: 'CH.15',
    cieTopic: 'CIE Topics 29–34, 36 (part)',
    accent: 'organic',
    title: { zh: '有机化学进阶', en: 'Organic Chemistry' },
    englishSubtitle: 'Arenes, Phenol, Carboxylic Acids, Acyl Chlorides, Amines, Amino Acids & Chirality',
    summary: {
      zh: '苯环亲电取代定位、酚与酰氯活性、胺与重氮盐偶联、氨基酸两性电泳及手性光学异构。',
      en: 'Arene electrophilic substitution, phenol & acyl chloride reactivity, amines & diazonium coupling, amino acid electrophoresis and optical isomerism.',
    },
    status: 'available',
    sectionCount: CHAPTER_LEDGER_META['15'].sectionIds.length,
    labCount: 6,
    pastPaperMarks: CHAPTER_LEDGER_META['15'].totalMarks,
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

export function getChapterManifest(id: ChapterId): ChapterManifestEntry | undefined {
  return CHAPTER_MANIFEST.find((c) => c.id === id);
}

const chapterCache = new Map<ChapterId, ChapterData>();
const chapterInFlight = new Map<ChapterId, Promise<ChapterData>>();

export function getCachedChapter(id: ChapterId): ChapterData | undefined {
  return chapterCache.get(id);
}

export function loadChapter(id: ChapterId): Promise<ChapterData> {
  const cached = chapterCache.get(id);
  if (cached) return Promise.resolve(cached);

  const pending = chapterInFlight.get(id);
  if (pending) return pending;

  const loader: Promise<ChapterData> =
    id === '13'
      ? import('./ch13Energetics').then((m) => m.CH13_DATA)
      : id === '14'
        ? import('./ch14Equilibrium').then((m) => m.CH14_DATA)
        : import('./ch15Organic').then((m) => m.CH15_DATA);

  const tracked = loader.then((data) => {
    chapterCache.set(id, data);
    chapterInFlight.delete(id);
    return data;
  });

  chapterInFlight.set(id, tracked);
  return tracked;
}

export function preloadChapter(id: ChapterId): void {
  if (!chapterCache.has(id) && !chapterInFlight.has(id)) {
    void loadChapter(id);
  }
}
