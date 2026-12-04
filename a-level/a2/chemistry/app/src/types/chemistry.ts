export type Locale = 'zh' | 'en';
export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';
export type ChapterId = '13' | '14' | '15';
export type AccentKey = 'energetics' | 'equilibrium' | 'organic' | 'planned';

export interface BilingualText {
  zh: string;
  en: string;
}

export interface GlossaryTerm {
  id: string;
  en: string;
  zh: string;
  symbol?: string;
  chapter: ChapterId | 'core';
  category: 'energetics' | 'equilibrium' | 'organic' | 'general';
  definition: BilingualText;
  examCue?: BilingualText;
}

export type LabId =
  | 'born-haber'
  | 'hydration-solution'
  | 'gibbs-entropy'
  | 'titration-buffer'
  | 'ksp-common-ion'
  | 'partition-extraction'
  | 'aromatic-mechanism'
  | 'acyl-mechanism'
  | 'diazonium-azo'
  | 'organic-synthesis'
  | 'amino-electrophoresis'
  | 'chirality-polarimeter';

export interface LabMeta {
  id: LabId;
  chapter: ChapterId;
  title: BilingualText;
  subtitle: BilingualText;
  tags: string[];
}

export interface DefinitionBlockData {
  type: 'definition';
  id: string;
  term: string;
  symbol?: string;
  en: string;
  zh: string;
  keywords: string[];
  equationTex?: string;
  examNote?: BilingualText;
}

export interface ProseBlockData {
  type: 'prose';
  heading?: BilingualText;
  paragraphs: BilingualText[];
  bullets?: BilingualText[];
  takeaway?: BilingualText;
}

export interface CompareColumn {
  title: BilingualText;
  subtitle?: BilingualText;
  tone?: 'accent' | 'cool' | 'ok' | 'neutral';
  points: BilingualText[];
}

export interface CompareBlockData {
  type: 'compare';
  heading?: BilingualText;
  columns: CompareColumn[];
}

export interface FlowStep {
  label: BilingualText;
  detail?: BilingualText;
}

export interface FlowBlockData {
  type: 'flow';
  heading?: BilingualText;
  steps: FlowStep[];
}

export interface CalloutBlockData {
  type: 'callout';
  variant: 'exam-tip' | 'trap' | 'mechanism' | 'key-rule';
  title: BilingualText;
  body: BilingualText;
  points?: BilingualText[];
  equationTex?: string;
}

export interface ConceptTableData {
  type: 'table';
  caption: BilingualText;
  headers: BilingualText[];
  rows: BilingualText[][];
}

export interface WorkedExampleData {
  type: 'worked-example';
  id: string;
  title: BilingualText;
  prompt: BilingualText;
  givenTex?: string;
  steps: {
    label: BilingualText;
    explanation: BilingualText;
    mathTex?: string;
  }[];
  finalAnswer: BilingualText;
  trapNote?: BilingualText;
}

export interface CheckpointData {
  type: 'checkpoint';
  id: string;
  question: BilingualText;
  options: {
    id: string;
    label: BilingualText;
  }[];
  correctId: string;
  explanation: BilingualText;
}

export interface LabEmbedData {
  type: 'lab';
  labId: LabId;
  caption?: BilingualText;
}

export interface FormulaBandData {
  type: 'formula-band';
  items: {
    label: BilingualText;
    tex: string;
    units?: string;
    note?: BilingualText;
  }[];
}

export type DiagramId =
  | 'lattice-charge-density'
  | 'hydration-shell'
  | 'entropy-phase-steps'
  | 'gibbs-quadrants'
  | 'conjugate-proton-transfer'
  | 'buffer-reservoir'
  | 'basic-buffer-and-exhaustion'
  | 'partition-funnel'
  | 'benzene-pi-orbitals'
  | 'directing-resonance-pairing'
  | 'phenol-vs-benzene-activation'
  | 'zwitterion-optical-3d';

export interface DiagramBlockData {
  type: 'diagram';
  diagramId: DiagramId;
  caption?: BilingualText;
}

export type SectionBlock =
  | ProseBlockData
  | CompareBlockData
  | FlowBlockData
  | DiagramBlockData
  | DefinitionBlockData
  | CalloutBlockData
  | ConceptTableData
  | WorkedExampleData
  | CheckpointData
  | LabEmbedData
  | FormulaBandData;

export interface ChapterSection {
  id: string;
  code: string;
  title: BilingualText;
  syllabusRefs: string[];
  summary: BilingualText;
  estimatedMinutes: number;
  blocks: SectionBlock[];
}

export interface ExamTableData {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ExamFigureSpec {
  id: string;
  label: string;
  captionEn?: string;
  captionZh?: string;
  svg: string;
}

export interface MarkSchemePoint {
  code: string;
  en: string;
  zh: string;
}

export interface ExamSubpart {
  id: string;
  label: string;
  promptEn: string;
  promptZh: string;
  marks: number;
  lines?: number;
  answerPrefix?: string;
  answerSuffix?: string;
  equationTex?: string;
  table?: ExamTableData;
  figure?: ExamFigureSpec;
  markScheme: MarkSchemePoint[];
  examinerNote?: BilingualText;
}

export interface ExamQuestion {
  id: string;
  number: number;
  paperCode: string;
  year: number;
  topicTag: BilingualText;
  totalMarks: number;
  stemEn: string;
  stemZh: string;
  stemEquationTex?: string;
  stemTable?: ExamTableData;
  stemFigure?: ExamFigureSpec;
  parts: ExamSubpart[];
}

export interface ChapterData {
  id: ChapterId;
  numberLabel: string;
  cieTopic: string;
  accent: AccentKey;
  title: BilingualText;
  englishSubtitle: string;
  overview: BilingualText;
  syllabusObjectives: BilingualText[];
  sections: ChapterSection[];
  glossary: GlossaryTerm[];
  pastPaper: {
    paperTitle: string;
    durationMinutes: number;
    totalMarks: number;
    questions: ExamQuestion[];
  };
}

export interface ChapterManifestEntry {
  id: string;
  numberLabel: string;
  cieTopic: string;
  accent: AccentKey;
  title: BilingualText;
  englishSubtitle: string;
  summary: BilingualText;
  status: 'available' | 'planned';
  sectionCount?: number;
  labCount?: number;
  pastPaperMarks?: number;
}

export interface StorageCategoryStat {
  key: string;
  labelKey: string;
  bytes: number;
  itemCount: number;
}
