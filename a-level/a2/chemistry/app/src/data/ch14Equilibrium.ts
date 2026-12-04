import type { ChapterData } from '../types/chemistry';

const SEPARATING_FUNNEL_SVG = `<svg viewBox="0 0 360 220" width="360" height="220" role="img" aria-label="Separating funnel containing immiscible octan-1-ol and aqueous layers">
  <defs>
    <clipPath id="q3-funnel-clip">
      <path d="M126 38 L126 62 C102 82 96 118 118 148 L142 174 L142 184 L158 184 L158 174 L182 148 C204 118 198 82 174 62 L174 38 Z" />
    </clipPath>
  </defs>
  <!-- Liquid layers inside funnel -->
  <g clip-path="url(#q3-funnel-clip)">
    <!-- Upper organic layer: octan-1-ol -->
    <rect x="92" y="74" width="116" height="44" fill="var(--accent-warn-soft)" stroke="none" />
    <!-- Lower aqueous layer: water -->
    <rect x="92" y="118" width="116" height="68" fill="var(--accent-equilibrium-soft)" stroke="none" />
    <!-- Meniscus -->
    <path d="M100 118 Q150 122 200 118" fill="none" stroke="var(--accent-equilibrium)" stroke-width="1.5" />
    <path d="M104 74 Q150 77 196 74" fill="none" stroke="var(--accent-warn)" stroke-width="1.4" />
  </g>
  <!-- Stopper -->
  <path d="M138 22 L162 22 L159 38 L141 38 Z" fill="var(--bg-subtle)" stroke="var(--ink)" stroke-width="1.6" />
  <!-- Funnel glass body -->
  <path d="M138 38 L138 58 C104 78 96 118 118 148 L143 175 L143 206 L157 206 L157 175 L182 148 C204 118 196 78 162 58 L162 38" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round" />
  <!-- Stopcock -->
  <line x1="134" y1="186" x2="170" y2="186" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round" />
  <rect x="142" y="181" width="16" height="10" rx="2" fill="var(--bg-elevated)" stroke="var(--ink)" stroke-width="1.5" />
  <circle cx="171" cy="186" r="3.5" fill="var(--accent-equilibrium)" />
  <!-- Leader lines & labels -->
  <line x1="186" y1="96" x2="222" y2="86" stroke="var(--ink-secondary)" stroke-width="1.1" stroke-dasharray="3 2" />
  <text x="228" y="84" fill="var(--ink)" font-family="var(--font-sans)" font-size="12" font-weight="600">octan-1-ol layer</text>
  <text x="228" y="100" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10.5">100 cm³, ρ = 0.83 g cm⁻³</text>
  <line x1="176" y1="142" x2="222" y2="144" stroke="var(--ink-secondary)" stroke-width="1.1" stroke-dasharray="3 2" />
  <text x="228" y="142" fill="var(--ink)" font-family="var(--font-sans)" font-size="12" font-weight="600">aqueous layer</text>
  <text x="228" y="158" fill="var(--ink-secondary)" font-family="var(--font-mono)" font-size="10.5">100 cm³, ρ = 1.00 g cm⁻³</text>
  <text x="150" y="19" text-anchor="middle" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="10">T = 20 °C · Kpc = 6.760</text>
</svg>`;

export const CH14_DATA: ChapterData = {
  id: '14',
  numberLabel: 'CH.14',
  cieTopic: 'CIE Topic 25',
  accent: 'equilibrium',
  title: {
    zh: '化学平衡',
    en: 'Equilibrium',
  },
  englishSubtitle: 'Acids & Bases, Buffer Solutions, Solubility Product (Ksp) & Partition Coefficients (Kpc)',
  overview: {
    zh: '本章系统展开 CIE Topic 25 定量平衡体系：以 {{term:conjugate-acid-base-pair|conjugate acid–base pair}} 与质子转移为核心，建立 {{term:ph|pH}}、{{term:ionic-product-of-water|Kw}}、{{term:acid-dissociation-constant|Ka}} 与 {{term:pka|pKa}} 的精确计算体系；深入解析 {{term:buffer-solution|buffer solution}} 的抗酸碱机理、血液缓冲与滴定曲线特征；并延伸至难溶盐 {{term:solubility-product|solubility product}}（{{term:common-ion-effect|common ion effect}}）及两相 {{term:partition-coefficient|partition coefficient}} 多级萃取定量分析。',
    en: 'A quantitative treatment of CIE Topic 25 equilibria: Brønsted–Lowry {{term:conjugate-acid-base-pair|conjugate acid–base pairs}}, {{term:ph|pH}}, {{term:ionic-product-of-water|Kw}}, {{term:acid-dissociation-constant|Ka}} and {{term:pka|pKa}}; {{term:buffer-solution|buffer solutions}}, physiological pH control and titration curves; sparingly soluble salt equilibria via {{term:solubility-product|Ksp}} and the {{term:common-ion-effect|common ion effect}}; and liquid–liquid extraction governed by the {{term:partition-coefficient|partition coefficient}} (Kpc).',
  },
  syllabusObjectives: [
    {
      zh: '25.1.1 理解并使用 {{term:bronsted-lowry-acid|Brønsted–Lowry acid}}、{{term:bronsted-lowry-base|Brønsted–Lowry base}} 与 {{term:conjugate-acid-base-pair|conjugate acid–base pair}} 概念，并在反应（含 {{term:amphiprotic|amphiprotic}} 物种）中准确识别两对共轭酸碱对。',
      en: '25.1.1 Understand and use conjugate acid, conjugate base and conjugate acid–base pair, identifying both pairs in proton-transfer equilibria.',
    },
    {
      zh: '25.1.2–25.1.3 给出 {{term:ph|pH}}、{{term:acid-dissociation-constant|Ka}}、{{term:pka|pKa}} 与 {{term:ionic-product-of-water|Kw}} 的数学定义，并计算 {{term:strong-acid|strong acid}}、强碱与 {{term:weak-acid|weak acid}} 溶液的 $[\\text{H}^+]$ 与 pH。',
      en: '25.1.2–25.1.3 Define mathematically pH, Ka, pKa and Kw, and calculate [H⁺(aq)] and pH for strong acids, strong alkalis and weak acids.',
    },
    {
      zh: '25.1.4–25.1.6 定义 {{term:buffer-solution|buffer solution}}，说明酸性与碱性缓冲液配制、抗酸碱方程式（含血液 $\\text{HCO}_3^-/\\text{H}_2\\text{CO}_3$）与缓冲 pH 计算；解读滴定曲线（{{term:half-equivalence-point|half-equivalence point}}、{{term:equivalence-point|equivalence point}}）并选配指示剂。',
      en: '25.1.4–25.1.6 Define and calculate buffer pH, explain acidic/basic and blood HCO₃⁻/H₂CO₃ buffering with equations, interpret titration curves, and select suitable indicators.',
    },
    {
      zh: '25.1.7–25.1.10 理解 {{term:solubility-product|solubility product}}（$K_{sp}$），写出不同计量比难溶盐的 $K_{sp}$ 表达式与单位；在溶解度与 $K_{sp}$ 间互算；利用 {{term:ionic-product|ionic product}}（$Q$）与 {{term:common-ion-effect|common ion effect}} 判定沉淀并计算同离子溶解度。',
      en: '25.1.7–25.1.10 Write Ksp expressions and units, interconvert solubility and Ksp, predict precipitation via ionic product Q, and explain and calculate the common ion effect.',
    },
    {
      zh: '25.2.1–25.2.3 定义 {{term:partition-coefficient|partition coefficient}}（$K_{pc}$），依据溶质与 {{term:immiscible-solvents|immiscible solvents}} 的极性与分子间作用力解释 $K_{pc}$ 大小，并完成单次与多次 {{term:solvent-extraction|solvent extraction}} 定量计算。',
      en: '25.2.1–25.2.3 State what is meant by partition coefficient (Kpc), explain its magnitude in terms of solute and solvent polarities, and perform single and sequential extraction calculations.',
    },
  ],
  sections: [
    /* =========================================================================
       SECTION 14.1 — Conjugate Acid-Base Pairs, pH, Kw, Ka & pKa
       ========================================================================= */
    {
      id: 'sec-14-1',
      code: '14.1',
      title: {
        zh: '共轭酸碱对、pH、Kw、Ka 与 pKa',
        en: 'Conjugate Acid–Base Pairs, pH, Kw, Ka & pKa',
      },
      syllabusRefs: ['25.1.1', '25.1.2', '25.1.3', '25.1.4'],
      summary: {
        zh: '掌握 Brønsted–Lowry 质子转移理论与共轭酸碱对识别；运用 Kw、Ka 与 pKa 精确求解强酸、强碱及弱酸溶液的 [H⁺] 与 pH。',
        en: 'Identify Brønsted–Lowry conjugate pairs including amphiprotic ions, and compute [H⁺] and pH for strong acids, strong alkalis and weak acids using Kw, Ka and pKa.',
      },
      estimatedMinutes: 25,
      blocks: [
        {
          type: 'prose',
          heading: {
            zh: 'Brønsted–Lowry 质子转移与共轭酸碱对',
            en: 'Brønsted–Lowry Proton Transfer & Conjugate Pairs',
          },
          paragraphs: [
            {
              zh: '在 Brønsted–Lowry 理论中，酸碱反应本质上是单个质子（$\\text{H}^+$）从 {{term:bronsted-lowry-acid|Brønsted–Lowry acid}} 向 {{term:bronsted-lowry-base|Brønsted–Lowry base}} 的可逆转移：',
              en: 'In Brønsted–Lowry theory, every acid–base reaction transfers a single proton ($\\text{H}^+$) from a {{term:bronsted-lowry-acid|Brønsted–Lowry acid}} to a {{term:bronsted-lowry-base|Brønsted–Lowry base}}:',
            },
          ],
          bullets: [
            {
              zh: '**{{term:conjugate-acid-base-pair|Conjugate acid–base pair}}**：可逆平衡中仅相差一个 $\\text{H}^+$ 的两种物种；共轭酸比对应共轭碱多一个 $\\text{H}^+$ 且电荷高 $+1$。',
              en: '**{{term:conjugate-acid-base-pair|Conjugate acid–base pair}}**: Two species interconverted by loss or gain of one $\\text{H}^+$ (the conjugate acid carries one extra $\\text{H}^+$ and $+1$ higher charge).',
            },
            {
              zh: '**{{term:amphiprotic|Amphiprotic}} 物种**：$\\text{H}_2\\text{O}$、$\\text{HCO}_3^-$、$\\text{HPO}_4^{2-}$、$\\text{H}_2\\text{PO}_4^-$ 既可作酸给质子（$\\text{HCO}_3^- \\to \\text{CO}_3^{2-}$），又可作碱受质子（$\\text{HCO}_3^- \\to \\text{H}_2\\text{CO}_3$）。',
              en: '**{{term:amphiprotic|Amphiprotic}} species**: $\\text{H}_2\\text{O}$, $\\text{HCO}_3^-$, $\\text{HPO}_4^{2-}$ and $\\text{H}_2\\text{PO}_4^-$ act as either acid or base (e.g. $\\text{HCO}_3^-$ forms conjugate acid $\\text{H}_2\\text{CO}_3$ or conjugate base $\\text{CO}_3^{2-}$).',
            },
          ],
        },
        {
          type: 'definition',
          id: 'def-bronsted-lowry',
          term: 'Brønsted–Lowry Acid & Base',
          en: 'A Brønsted–Lowry acid is a proton donor, and a Brønsted–Lowry base is a proton acceptor.',
          zh: '{{term:bronsted-lowry-acid|Brønsted–Lowry acid}} 是质子（$\\text{H}^+$）给体；{{term:bronsted-lowry-base|Brønsted–Lowry base}} 是质子（$\\text{H}^+$）受体。',
          keywords: ['proton donor', 'proton acceptor'],
          equationTex: '\\text{HA}(aq) + \\text{B}(aq) \\rightleftharpoons \\text{A}^-(aq) + \\text{BH}^+(aq)',
          examNote: {
            zh: '书写弱酸碱平衡统一使用可逆号 $\\rightleftharpoons$；Brønsted–Lowry 体系严格聚焦质子（$\\text{H}^+$）转移。',
            en: 'Write reversible arrows ($\\rightleftharpoons$) for weak acid–base equilibria; Brønsted–Lowry definitions specifically track proton ($\\text{H}^+$) transfer.',
          },
        },
        {
          type: 'definition',
          id: 'def-conjugate-pair',
          term: 'Conjugate Acid–Base Pair',
          en: 'A conjugate acid–base pair consists of two species that differ by the presence or absence of a single proton (H⁺ ion).',
          zh: '{{term:conjugate-acid-base-pair|conjugate acid–base pair}} 指仅相差一个质子（$\\text{H}^+$）的两种化学物种（共轭酸比共轭碱多一个 $\\text{H}^+$）。',
          keywords: ['two species', 'differ', 'single proton', 'H⁺ ion'],
          equationTex: '\\underbrace{\\text{NH}_3}_{\\text{base}_1} + \\underbrace{\\text{H}_2\\text{O}}_{\\text{acid}_2} \\rightleftharpoons \\underbrace{\\text{NH}_4^+}_{\\text{acid}_1} + \\underbrace{\\text{OH}^-}_{\\text{base}_2}',
          examNote: {
            zh: 'CIE 历年真题高频 1 分题：填表识别共轭酸碱对时，含 $\\text{H}^+$ 更多且电荷高 $+1$ 的一侧永远填在 conjugate acid 栏。',
            en: 'In Paper 4 tables, place the species with one extra H⁺ (and +1 higher charge) in the conjugate acid column.',
          },
        },
        {
          type: 'table',
          caption: {
            zh: '常见共轭酸碱对与两性质子物种（Amphiprotic Species）速查',
            en: 'Reference Conjugate Acid–Base Pairs & Amphiprotic Species',
          },
          headers: [
            { zh: '平衡方程式', en: 'Equilibrium Equation' },
            { zh: 'Pair 1（Acid / Base）', en: 'Pair 1 (Acid / Base)' },
            { zh: 'Pair 2（Acid / Base）', en: 'Pair 2 (Acid / Base)' },
          ],
          rows: [
            [
              { zh: '$\\text{CH}_3\\text{COOH} + \\text{H}_2\\text{O} \\rightleftharpoons \\text{CH}_3\\text{COO}^- + \\text{H}_3\\text{O}^+$', en: '$\\text{CH}_3\\text{COOH} + \\text{H}_2\\text{O} \\rightleftharpoons \\text{CH}_3\\text{COO}^- + \\text{H}_3\\text{O}^+$' },
              { zh: '$\\text{CH}_3\\text{COOH} / \\text{CH}_3\\text{COO}^-$', en: '$\\text{CH}_3\\text{COOH} / \\text{CH}_3\\text{COO}^-$' },
              { zh: '$\\text{H}_3\\text{O}^+ / \\text{H}_2\\text{O}$', en: '$\\text{H}_3\\text{O}^+ / \\text{H}_2\\text{O}$' },
            ],
            [
              { zh: '$\\text{NH}_3 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_4^+ + \\text{OH}^-$', en: '$\\text{NH}_3 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_4^+ + \\text{OH}^-$' },
              { zh: '$\\text{NH}_4^+ / \\text{NH}_3$', en: '$\\text{NH}_4^+ / \\text{NH}_3$' },
              { zh: '$\\text{H}_2\\text{O} / \\text{OH}^-$', en: '$\\text{H}_2\\text{O} / \\text{OH}^-$' },
            ],
            [
              { zh: '$\\text{HCO}_3^- + \\text{OH}^- \\rightleftharpoons \\text{CO}_3^{2-} + \\text{H}_2\\text{O}$', en: '$\\text{HCO}_3^- + \\text{OH}^- \\rightleftharpoons \\text{CO}_3^{2-} + \\text{H}_2\\text{O}$' },
              { zh: '$\\text{HCO}_3^- / \\text{CO}_3^{2-}$', en: '$\\text{HCO}_3^- / \\text{CO}_3^{2-}$' },
              { zh: '$\\text{H}_2\\text{O} / \\text{OH}^-$', en: '$\\text{H}_2\\text{O} / \\text{OH}^-$' },
            ],
            [
              { zh: '$\\text{HPO}_4^{2-} + \\text{H}_3\\text{O}^+ \\rightleftharpoons \\text{H}_2\\text{PO}_4^- + \\text{H}_2\\text{O}$', en: '$\\text{HPO}_4^{2-} + \\text{H}_3\\text{O}^+ \\rightleftharpoons \\text{H}_2\\text{PO}_4^- + \\text{H}_2\\text{O}$' },
              { zh: '$\\text{H}_2\\text{PO}_4^- / \\text{HPO}_4^{2-}$', en: '$\\text{H}_2\\text{PO}_4^- / \\text{HPO}_4^{2-}$' },
              { zh: '$\\text{H}_3\\text{O}^+ / \\text{H}_2\\text{O}$', en: '$\\text{H}_3\\text{O}^+ / \\text{H}_2\\text{O}$' },
            ],
          ],
        },
        {
          type: 'definition',
          id: 'def-ph',
          term: 'pH',
          symbol: '\\pH',
          en: 'pH is the negative logarithm to base 10 of the hydrogen ion concentration in mol dm⁻³.',
          zh: '{{term:ph|pH}} 是水溶液中氢离子浓度（单位 $\\text{mol dm}^{-3}$）以 10 为底的负对数。',
          keywords: ['negative logarithm', 'base 10', 'hydrogen ion concentration'],
          equationTex: '\\pH = -\\log_{10}[\\text{H}^+(aq)] \\qquad \\Longleftrightarrow \\qquad [\\text{H}^+(aq)] = 10^{-\\pH}',
          examNote: {
            zh: 'pH 无单位；CIE 计算题结果通常保留 2 位小数（如 3.10、12.35）。',
            en: 'pH is dimensionless; report pH values to 2 decimal places unless instructed otherwise.',
          },
        },
        {
          type: 'definition',
          id: 'def-kw',
          term: 'Ionic Product of Water (Kw)',
          symbol: '\\Kw',
          en: 'The ionic product of water, Kw, is the equilibrium constant for the self-ionisation of water, equal to the product of the molar concentrations of hydrogen ions and hydroxide ions at a given temperature.',
          zh: '{{term:ionic-product-of-water|ionic product of water}}（$K_w$）是水自偶电离的平衡常数，等于给定温度下 $[\\text{H}^+(aq)]$ 与 $[\\text{OH}^-(aq)]$ 的乘积。在 298 K 时，$K_w = 1.00 \\times 10^{-14}\\,\\text{mol}^2\\,\\text{dm}^{-6}$。',
          keywords: ['equilibrium constant', 'self-ionisation of water', 'hydrogen ions', 'hydroxide ions'],
          equationTex: '\\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}^+(aq) + \\text{OH}^-(aq) \\qquad \\Kw = [\\text{H}^+][\\text{OH}^-] = 1.00 \\times 10^{-14}\\,\\text{mol}^2\\,\\text{dm}^{-6}\\;(\\text{at } 298\\,\\text{K})',
          examNote: {
            zh: '水的电离是吸热过程（$\\Delta H > 0$）：升温使平衡右移，$K_w$ 增大，纯水 pH 降至 7 以下，但此时 $[\\text{H}^+] = [\\text{OH}^-]$，水仍严格呈中性！',
            en: 'Self-ionisation is endothermic: heating increases Kw and lowers pure water pH below 7, yet the water remains strictly neutral because [H⁺] = [OH⁻].',
          },
        },
        {
          type: 'definition',
          id: 'def-ka-pka',
          term: 'Acid Dissociation Constant (Ka) & pKa',
          symbol: '\\Ka, \\pKa',
          en: 'The acid dissociation constant, Ka, is the equilibrium constant for the partial dissociation of a weak acid in aqueous solution; pKa is the negative logarithm to base 10 of Ka.',
          zh: '{{term:acid-dissociation-constant|acid dissociation constant}}（$K_a$）是 {{term:weak-acid|weak acid}} 在水溶液中部分电离的平衡常数；{{term:pka|pKa}} 是 $K_a$ 以 10 为底的负对数。',
          keywords: ['equilibrium constant', 'partial dissociation', 'weak acid', 'negative logarithm', 'base 10'],
          equationTex: '\\Ka = \\frac{[\\text{H}^+][\\text{A}^-]}{[\\text{HA}]}\\;(\\moldm) \\qquad \\pKa = -\\log_{10}\\Ka \\qquad \\Ka = 10^{-\\pKa}',
          examNote: {
            zh: '$K_a$ 越大、$\\text{p}K_a$ 越小，弱酸电离程度越高，酸性越强。例如 $\\text{HCOOH}$ ($\\text{p}K_a = 3.75$) 强于 $\\text{CH}_3\\text{CH}_2\\text{COOH}$ ($\\text{p}K_a = 4.87$)。',
            en: 'Larger Ka (smaller pKa) means greater dissociation and a stronger weak acid.',
          },
        },
        {
          type: 'diagram',
          diagramId: 'conjugate-proton-transfer',
          caption: {
            zh: 'Brønsted–Lowry 共轭酸碱对仅相差一个质子 $\\text{H}^+$；下轴直观对照常见酸的 $\\text{p}K_a$ 排序（$\\text{p}K_a$ 越小酸性越强）。',
            en: 'Brønsted–Lowry conjugate pairs differ by a single $\\text{H}^+$; the lower logarithmic $\\text{p}K_a$ scale ranks acid strength inversely against $\\text{p}K_a$.',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '三类溶液的 pH 求解路径对比：强酸 · 强碱 · 纯弱酸',
            en: 'Calculating pH Across Three Regimes: Strong Acid · Strong Alkali · Pure Weak Acid',
          },
          columns: [
            {
              title: { zh: '{{term:strong-acid|Strong Acid}}', en: '{{term:strong-acid|Strong Acid}}' },
              subtitle: { zh: '$\\text{HCl},\\;\\text{HNO}_3,\\;\\text{H}_2\\text{SO}_4$', en: '$\\text{HCl},\\;\\text{HNO}_3,\\;\\text{H}_2\\text{SO}_4$' },
              tone: 'accent',
              points: [
                {
                  zh: '在水中完全电离：一元强酸 $[\\text{H}^+] = c_{\\text{acid}}$（二元 $\\text{H}_2\\text{SO}_4$ 近似取 $2c_{\\text{acid}}$）。',
                  en: 'Complete dissociation: monoprotic $[\\text{H}^+] = c_{\\text{acid}}$ (approx. $2c_{\\text{acid}}$ for $\\text{H}_2\\text{SO}_4$).',
                },
                {
                  zh: '直接取负对数：$\\pH = -\\log_{10}[\\text{H}^+]$。',
                  en: 'Direct logarithm: $\\pH = -\\log_{10}[\\text{H}^+]$.',
                },
              ],
            },
            {
              title: { zh: '强碱（Strong Alkali）', en: 'Strong Alkali' },
              subtitle: { zh: '$\\text{NaOH},\\;\\text{Ba(OH)}_2$', en: '$\\text{NaOH},\\;\\text{Ba(OH)}_2$' },
              tone: 'cool',
              points: [
                {
                  zh: '完全电离给出 $[\\text{OH}^-]$；二元强碱 $\\text{Ba(OH)}_2$ 按计量数乘 2。',
                  en: 'Complete dissociation gives $[\\text{OH}^-]$ (double concentration for dibasic $\\text{Ba(OH)}_2$).',
                },
                {
                  zh: '298 K 下经 $\\Kw$ 换算：$[\\text{H}^+] = \\Kw / [\\text{OH}^-]$，再取 $-\\log_{10}[\\text{H}^+]$。',
                  en: 'Bridge via $\\Kw$ at 298 K: $[\\text{H}^+] = \\Kw / [\\text{OH}^-]$, then evaluate $-\\log_{10}[\\text{H}^+]$.',
                },
              ],
            },
            {
              title: { zh: '纯 {{term:weak-acid|Weak Acid}}', en: 'Pure {{term:weak-acid|Weak Acid}}' },
              subtitle: { zh: '$\\text{HA}(aq) \\rightleftharpoons \\text{H}^+ + \\text{A}^-$', en: '$\\text{HA}(aq) \\rightleftharpoons \\text{H}^+ + \\text{A}^-$' },
              tone: 'ok',
              points: [
                {
                  zh: '**CIE 近似 1**：$[\\text{H}^+]_{\\text{eq}} \\approx [\\text{A}^-]_{\\text{eq}}$（忽略水自偶电离）。',
                  en: '**CIE assumption 1**: $[\\text{H}^+]_{\\text{eq}} \\approx [\\text{A}^-]_{\\text{eq}}$ (water self-ionisation negligible).',
                },
                {
                  zh: '**CIE 近似 2**：$[\\text{HA}]_{\\text{eq}} \\approx [\\text{HA}]_{\\text{initial}}$ → $\\Ka \\approx [\\text{H}^+]^2 / [\\text{HA}]_{\\text{initial}}$。',
                  en: '**CIE assumption 2**: $[\\text{HA}]_{\\text{eq}} \\approx [\\text{HA}]_{\\text{initial}}$ → $\\Ka \\approx [\\text{H}^+]^2 / [\\text{HA}]_{\\text{initial}}$.',
                },
              ],
            },
          ],
        },
        {
          type: 'formula-band',
          items: [
            {
              label: { zh: '一元强酸 pH', en: 'Monoprotic Strong Acid' },
              tex: '\\pH = -\\log_{10}[\\text{HA}]_{\\text{init}}',
              note: { zh: '完全电离，$[\\text{H}^+] = c_{\\text{acid}}$', en: 'Complete dissociation' },
            },
            {
              label: { zh: '强碱 pH (298 K)', en: 'Strong Alkali (298 K)' },
              tex: '\\pH = -\\log_{10}\\!\\left(\\frac{\\Kw}{[\\text{OH}^-]}\\right)',
              units: 'Kw = 1.00 × 10⁻¹⁴ mol² dm⁻⁶',
              note: { zh: '等价于 $\\pH = 14.00 + \\log_{10}[\\text{OH}^-]$', en: 'Equivalently pH = 14.00 − pOH' },
            },
            {
              label: { zh: '纯弱酸近似', en: 'Weak Acid Approximation' },
              tex: '[\\text{H}^+] = \\sqrt{\\Ka\\,[\\text{HA}]_{\\text{init}}}',
              units: 'mol dm⁻³',
              note: { zh: '适用于纯弱酸溶液（$[\\text{H}^+] \\approx [\\text{A}^-]$）', en: 'Applies to pure weak acids ($[\\text{H}^+] \\approx [\\text{A}^-]$)' },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'key-rule',
          title: {
            zh: '适用边界：纯弱酸 $[\\text{H}^+]^2 = K_a[\\text{HA}]$ vs 缓冲液完整 $K_a$ 式',
            en: 'Boundary Rule: Pure Weak Acid vs Buffer Ka Equation',
          },
          body: {
            zh: '纯弱酸满足 $[\\text{H}^+] \\approx [\\text{A}^-]$，适用 $[\\text{H}^+] = \\sqrt{K_a[\\text{HA}]}$；一旦溶液中同时存在弱酸 $\\text{HA}$ 与共轭碱盐 $\\text{NaA}$，$[\\text{A}^-]$ 由外加盐主导（$[\\text{A}^-] \\gg [\\text{H}^+]$），直接套用完整平衡式 $[\\text{H}^+] = K_a \\frac{[\\text{HA}]}{[\\text{A}^-]}$。',
            en: 'Pure weak acids satisfy $[\\text{H}^+] \\approx [\\text{A}^-]$, giving $[\\text{H}^+] = \\sqrt{\\Ka[\\text{HA}]}$. Whenever conjugate base salt $\\text{A}^-$ is present alongside $\\text{HA}$, $[\\text{A}^-] \\gg [\\text{H}^+]$, so apply the full equilibrium ratio $[\\text{H}^+] = \\Ka [\\text{HA}]/[\\text{A}^-]$.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-14-1',
          title: {
            zh: '强碱与弱酸双题演练：NaOH 溶液 pH 与丙酸 Ka 求解',
            en: 'Strong Alkali pH & Weak Acid Ka Determination',
          },
          prompt: {
            zh: '(a) 计算 298 K 下 $0.0500\\,\\text{mol dm}^{-3}$ $\\text{NaOH}(aq)$ 的 pH（$K_w = 1.00 \\times 10^{-14}\\,\\text{mol}^2\\,\\text{dm}^{-6}$）。(b) 某 $0.0500\\,\\text{mol dm}^{-3}$ 丙酸（$\\text{CH}_3\\text{CH}_2\\text{COOH}$）溶液的 pH 为 3.09，求其 $K_a$ 与 $\\text{p}K_a$。',
            en: '(a) Calculate the pH of $0.0500\\,\\text{mol dm}^{-3}$ $\\text{NaOH}(aq)$ at 298 K ($\\Kw = 1.00 \\times 10^{-14}\\,\\text{mol}^2\\,\\text{dm}^{-6}$). (b) A $0.0500\\,\\text{mol dm}^{-3}$ solution of propanoic acid has $\\pH = 3.09$. Calculate its $\\Ka$ and $\\pKa$.',
          },
          steps: [
            {
              label: { zh: '(a) 由 Kw 换算 [H⁺]', en: '(a) Convert [OH⁻] to [H⁺] via Kw' },
              explanation: {
                zh: '$\\text{NaOH}$ 完全电离，$[\\text{OH}^-] = 0.0500\\,\\text{mol dm}^{-3}$。代入 $K_w = [\\text{H}^+][\\text{OH}^-]$。',
                en: 'NaOH dissociates completely so $[\\text{OH}^-] = 0.0500\\,\\text{mol dm}^{-3}$.',
              },
              mathTex: '[\\text{H}^+] = \\frac{1.00 \\times 10^{-14}}{0.0500} = 2.00 \\times 10^{-13}\\,\\moldm \\implies \\pH = -\\log_{10}(2.00 \\times 10^{-13}) = 12.70',
            },
            {
              label: { zh: '(b) 由 pH 求平衡 [H⁺]', en: '(b) Find [H⁺] from pH' },
              explanation: {
                zh: '用逆对数求出溶液中 $[\\text{H}^+]$，并利用纯弱酸近似 $[\\text{CH}_3\\text{CH}_2\\text{COO}^-] = [\\text{H}^+]$。',
                en: 'Take the antilog to obtain $[\\text{H}^+]$, equal to $[\\text{CH}_3\\text{CH}_2\\text{COO}^-]$.',
              },
              mathTex: '[\\text{H}^+] = 10^{-3.09} = 8.128 \\times 10^{-4}\\,\\moldm',
            },
            {
              label: { zh: '(b) 代入 Ka 表达式并求 pKa', en: '(b) Evaluate Ka and pKa' },
              explanation: {
                zh: '代入平衡浓度 $[\\text{HA}]_{\\text{eq}} = 0.0500 - 8.13 \\times 10^{-4} = 0.04919\\,\\text{mol dm}^{-3}$ 得 $\\Ka = 1.34 \\times 10^{-5}\\,\\text{mol dm}^{-3}$、$\\pKa = 4.87$（与 CIE 文献值 $1.35 \\times 10^{-5}$ 仅差 2 位小数 pH 舍入误差；若用近似 $[\\text{HA}]_{\\text{eq}} \\approx 0.0500$ 则得 $1.32 \\times 10^{-5}$）。',
                en: 'Using exact $[\\text{HA}]_{\\text{eq}} = 0.0500 - 8.13 \\times 10^{-4} = 0.04919\\,\\text{mol dm}^{-3}$ gives $\\Ka = 1.34 \\times 10^{-5}\\,\\text{mol dm}^{-3}$ and $\\pKa = 4.87$ (matching the CIE reference $1.35 \\times 10^{-5}$, $\\pKa = 4.87$, within 2 d.p. pH rounding; the $[\\text{HA}]_{\\text{eq}} \\approx 0.0500$ approximation gives $1.32 \\times 10^{-5}$).',
              },
              mathTex: '\\Ka = \\frac{(8.128 \\times 10^{-4})^2}{0.0500 - 8.128 \\times 10^{-4}} = 1.34 \\times 10^{-5}\\,\\moldm \\;(\\text{ref. } 1.35 \\times 10^{-5}) \\qquad \\pKa = -\\log_{10}(1.34 \\times 10^{-5}) = 4.87',
            },
          ],
          finalAnswer: {
            zh: '(a) $\\pH = 12.70$；(b) $\\Ka = 1.34 \\times 10^{-5}\\,\\moldm$（CIE 参考值 $1.35 \\times 10^{-5}$），$\\pKa = 4.87$。',
            en: '(a) $\\pH = 12.70$; (b) $\\Ka = 1.34 \\times 10^{-5}\\,\\moldm$ (CIE reference $1.35 \\times 10^{-5}$), $\\pKa = 4.87$.',
          },
          trapNote: {
            zh: '若强碱换成 $0.0500\\,\\text{mol dm}^{-3}$ $\\text{Ba(OH)}_2$，必须先乘以 2 得 $[\\text{OH}^-] = 0.100\\,\\text{mol dm}^{-3}$，pH 将升至 13.00。',
            en: 'For dibasic $\\text{Ba(OH)}_2$, multiply concentration by 2 before using $\\Kw$: $[\\text{OH}^-] = 0.100\\,\\text{mol dm}^{-3} \\Rightarrow \\pH = 13.00$.',
          },
        },
        {
          type: 'checkpoint',
          id: 'cp-14-1',
          question: {
            zh: '已知 298 K 时氯乙酸（$\\text{ClCH}_2\\text{COOH}$）的 $\\text{p}K_a = 2.86$，苯甲酸（$\\text{C}_6\\text{H}_5\\text{COOH}$）的 $\\text{p}K_a = 4.20$。等浓度的两种酸溶液混合建立平衡时，下列判断正确的是？',
            en: 'At 298 K, chloroethanoic acid ($\\text{ClCH}_2\\text{COOH}$) has $\\pKa = 2.86$ and benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}$) has $\\pKa = 4.20$. When equimolar aqueous solutions are mixed, which statement is correct?',
          },
          options: [
            {
              id: 'a',
              label: {
                zh: '苯甲酸酸性更强，向氯乙酸提供质子，生成 $\\text{C}_6\\text{H}_5\\text{COO}^-$。',
                en: 'Benzoic acid is stronger and donates a proton to chloroethanoic acid.',
              },
            },
            {
              id: 'b',
              label: {
                zh: '氯乙酸的 $K_a$ 更大，是更强的酸，其共轭碱为 $\\text{ClCH}_2\\text{COO}^-$。',
                en: 'Chloroethanoic acid has the larger Ka, is the stronger acid, and its conjugate base is $\\text{ClCH}_2\\text{COO}^-$.',
              },
            },
            {
              id: 'c',
              label: {
                zh: '两种酸的 $K_a$ 均小于 $10^{-4}\\,\\text{mol dm}^{-3}$。',
                en: 'Both acids have $\\Ka < 10^{-4}\\,\\text{mol dm}^{-3}$.',
              },
            },
            {
              id: 'd',
              label: {
                zh: '升温时 $K_w$ 减小，纯水 pH 大于 7。',
                en: 'Heating decreases Kw and raises the pH of pure water above 7.',
              },
            },
          ],
          correctId: 'b',
          explanation: {
            zh: '$\\text{p}K_a$ 越小，$K_a = 10^{-\\text{p}K_a}$ 越大：$K_a(\\text{ClCH}_2\\text{COOH}) = 1.38 \\times 10^{-3} > K_a(\\text{C}_6\\text{H}_5\\text{COOH}) = 6.31 \\times 10^{-5}$。氯乙酸更强，失去一个 $\\text{H}^+$ 后形成共轭碱 $\\text{ClCH}_2\\text{COO}^-$。',
            en: 'Smaller $\\pKa$ corresponds to larger $\\Ka$: $10^{-2.86} = 1.38 \\times 10^{-3} > 10^{-4.20} = 6.31 \\times 10^{-5}$. Chloroethanoic acid is the stronger acid, giving conjugate base $\\text{ClCH}_2\\text{COO}^-$.',
          },
        },
      ],
    },

    /* =========================================================================
       SECTION 14.2 — Buffer Solutions & Titration Curves
       ========================================================================= */
    {
      id: 'sec-14-2',
      code: '14.2',
      title: {
        zh: '缓冲溶液与酸碱滴定曲线',
        en: 'Buffer Solutions & Titration Curves',
      },
      syllabusRefs: ['25.1.5', '25.1.6'],
      summary: {
        zh: '掌握酸性与碱性缓冲液的配制、抗酸碱平衡方程式、血液 HCO₃⁻ 缓冲、Henderson–Hasselbalch 计算以及滴定曲线与指示剂选配。',
        en: 'Master acidic and basic buffer preparation, pH-control equations, blood bicarbonate buffering, Henderson–Hasselbalch calculations, and titration curves with indicator selection.',
      },
      estimatedMinutes: 30,
      blocks: [
        {
          type: 'definition',
          id: 'def-buffer',
          term: 'Buffer Solution',
          en: 'A buffer solution is a solution that resists changes in pH when small amounts of acid (H⁺) or alkali (OH⁻) are added to it.',
          zh: '{{term:buffer-solution|buffer solution}} 是在加入少量酸（$\\text{H}^+$）或碱（$\\text{OH}^-$）时，能够抵抗（维持）pH 不发生显著变化的溶液。',
          keywords: ['resists changes in pH', 'small amounts', 'acid', 'alkali'],
          examNote: {
            zh: 'CIE Mark Scheme 两大采分点缺一不可：① resists / minimises changes in pH；② when small amounts of acid AND base/alkali are added（必须写 small amounts！）。',
            en: 'Two mandatory CIE marks: (1) resists/minimises changes in pH, and (2) when small amounts of acid and alkali/base are added.',
          },
        },
        {
          type: 'diagram',
          diagramId: 'buffer-reservoir',
          caption: {
            zh: '缓冲液依靠高浓度的 $[\\text{HA}]$ 与 $[\\text{A}^-]$ 双储池分别中和外加的少量 $\\text{OH}^-$ 与 $\\text{H}^+$，使比值 $[\\text{HA}]/[\\text{A}^-]$ 几乎恒定。',
            en: 'Large $[\\text{HA}]$ and $[\\text{A}^-]$ reservoirs neutralise small additions of $\\text{OH}^-$ and $\\text{H}^+$, keeping $[\\text{HA}]/[\\text{A}^-]$ and pH nearly invariant.',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '酸性缓冲液 vs 碱性缓冲液：组成、配制与 pH 公式',
            en: 'Acidic Buffer vs Basic Buffer: Composition, Preparation & pH Route',
          },
          columns: [
            {
              title: { zh: '{{term:acidic-buffer|Acidic Buffer}}', en: '{{term:acidic-buffer|Acidic Buffer}}' },
              subtitle: { zh: '通常 $\\pH < 7$', en: 'Typically $\\pH < 7$' },
              tone: 'accent',
              points: [
                {
                  zh: '**组成**：大量弱酸 $\\text{HA}$ + 共轭碱盐 $\\text{A}^-$（如 $\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{COONa}$）。',
                  en: '**Composition**: High concentrations of weak acid $\\text{HA}$ + conjugate base salt $\\text{A}^-$ (e.g. $\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{COONa}$).',
                },
                {
                  zh: '**配制**：① 弱酸与可溶性钠/钾盐直接混合；② **部分中和法**——过量弱酸 + 少量强碱（$\\text{NaOH}$）或活泼金属（$\\text{Ca}$）。',
                  en: '**Preparation**: (1) Mix weak acid directly with its soluble salt; (2) **partial neutralisation** of excess weak acid with limited $\\text{NaOH}$ or $\\text{Ca}$.',
                },
                {
                  zh: '**pH 求解**：$\\pH = \\pKa + \\log_{10}\\!\\left(\\frac{[\\text{A}^-]}{[\\text{HA}]}\\right)$。',
                  en: '**pH route**: $\\pH = \\pKa + \\log_{10}\\!\\left(\\frac{[\\text{A}^-]}{[\\text{HA}]}\\right)$.',
                },
              ],
            },
            {
              title: { zh: '{{term:basic-buffer|Basic Buffer}}', en: '{{term:basic-buffer|Basic Buffer}}' },
              subtitle: { zh: '通常 $\\pH > 7$', en: 'Typically $\\pH > 7$' },
              tone: 'cool',
              points: [
                {
                  zh: '**组成**：大量弱碱 + 共轭酸盐（如 $\\text{NH}_3(aq) + \\text{NH}_4\\text{Cl}(aq)$）。',
                  en: '**Composition**: High concentrations of weak base + conjugate acid salt (e.g. $\\text{NH}_3(aq) + \\text{NH}_4\\text{Cl}(aq)$).',
                },
                {
                  zh: '**配制**：① 弱碱与铵盐直接混合；② **部分中和法**——过量 $\\text{NH}_3(aq)$ + 少量强酸（$\\text{HCl}$）。',
                  en: '**Preparation**: (1) Mix weak base directly with its ammonium salt; (2) **partial neutralisation** of excess $\\text{NH}_3(aq)$ with limited $\\text{HCl}$.',
                },
                {
                  zh: '**pH 求解**：$\\pH = \\pKa(\\text{NH}_4^+) + \\log_{10}\\!\\left(\\frac{[\\text{NH}_3]}{[\\text{NH}_4^+]}\\right)$，其中 $\\Ka(\\text{NH}_4^+) = \\frac{\\Kw}{K_{\\text{b}}}$。',
                  en: '**pH route**: $\\pH = \\pKa(\\text{NH}_4^+) + \\log_{10}\\!\\left(\\frac{[\\text{NH}_3]}{[\\text{NH}_4^+]}\\right)$, where $\\Ka(\\text{NH}_4^+) = \\frac{\\Kw}{K_{\\text{b}}}$.',
                },
              ],
            },
          ],
        },
        {
          type: 'flow',
          heading: {
            zh: '缓冲抗酸碱机理链（Le Chatelier Principle · $\\text{HA} \\rightleftharpoons \\text{H}^+ + \\text{A}^-$）',
            en: 'Buffer pH-Control Chain (Le Chatelier Shift · $\\text{HA} \\rightleftharpoons \\text{H}^+ + \\text{A}^-$)',
          },
          steps: [
            {
              label: { zh: '双物种大储备', en: 'Large Dual Reservoirs' },
              detail: {
                zh: '溶液中同时保有高浓度 $[\\text{HA}]$ 与 $[\\text{A}^-]$。',
                en: 'Both $[\\text{HA}]$ and $[\\text{A}^-]$ are present in large excess.',
              },
            },
            {
              label: { zh: '加入少量 $\\text{H}^+$', en: 'Small Acid ($+\\text{H}^+$)' },
              detail: {
                zh: '$\\text{A}^- + \\text{H}^+ \\to \\text{HA}$，平衡**左移**消耗外来 $\\text{H}^+$。',
                en: '$\\text{A}^- + \\text{H}^+ \\to \\text{HA}$; equilibrium shifts **left** to remove $\\text{H}^+$.',
              },
            },
            {
              label: { zh: '加入少量 $\\text{OH}^-$', en: 'Small Alkali ($+\\text{OH}^-$)' },
              detail: {
                zh: '$\\text{HA} + \\text{OH}^- \\to \\text{A}^- + \\text{H}_2\\text{O}$，平衡**右移**中和 $\\text{OH}^-$。',
                en: '$\\text{HA} + \\text{OH}^- \\to \\text{A}^- + \\text{H}_2\\text{O}$; equilibrium shifts **right** to remove $\\text{OH}^-$.',
              },
            },
            {
              label: { zh: '比值近乎恒定', en: 'Ratio Stays Steady' },
              detail: {
                zh: '$[\\text{HA}]/[\\text{A}^-]$ 几乎不变 → $[\\text{H}^+]$ 与 pH 保持稳定。',
                en: '$[\\text{HA}]/[\\text{A}^-]$ barely changes → $[\\text{H}^+]$ and pH stay almost constant.',
              },
            },
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '三类 CIE 必考缓冲体系抗酸碱反应方程式汇总',
            en: 'Mandatory CIE Buffer Systems & pH-Control Equations',
          },
          headers: [
            { zh: '缓冲体系', en: 'Buffer System' },
            { zh: '加入少量酸（+$\\text{H}^+$）', en: 'On Adding Small Acid (+H⁺)' },
            { zh: '加入少量碱（+$\\text{OH}^-$）', en: 'On Adding Small Alkali (+OH⁻)' },
          ],
          rows: [
            [
              { zh: '酸性缓冲：$\\text{CH}_3\\text{COOH} / \\text{CH}_3\\text{COO}^-$', en: 'Acidic: $\\text{CH}_3\\text{COOH} / \\text{CH}_3\\text{COO}^-$' },
              { zh: '$\\text{CH}_3\\text{COO}^- + \\text{H}^+ \\to \\text{CH}_3\\text{COOH}$', en: '$\\text{CH}_3\\text{COO}^- + \\text{H}^+ \\to \\text{CH}_3\\text{COOH}$' },
              { zh: '$\\text{CH}_3\\text{COOH} + \\text{OH}^- \\to \\text{CH}_3\\text{COO}^- + \\text{H}_2\\text{O}$', en: '$\\text{CH}_3\\text{COOH} + \\text{OH}^- \\to \\text{CH}_3\\text{COO}^- + \\text{H}_2\\text{O}$' },
            ],
            [
              { zh: '碱性缓冲：$\\text{NH}_3 / \\text{NH}_4^+$', en: 'Basic: $\\text{NH}_3 / \\text{NH}_4^+$' },
              { zh: '$\\text{NH}_3 + \\text{H}^+ \\to \\text{NH}_4^+$', en: '$\\text{NH}_3 + \\text{H}^+ \\to \\text{NH}_4^+$' },
              { zh: '$\\text{NH}_4^+ + \\text{OH}^- \\to \\text{NH}_3 + \\text{H}_2\\text{O}$', en: '$\\text{NH}_4^+ + \\text{OH}^- \\to \\text{NH}_3 + \\text{H}_2\\text{O}$' },
            ],
            [
              { zh: '人体血液缓冲（pH 7.35–7.45）：$\\text{H}_2\\text{CO}_3 / \\text{HCO}_3^-$', en: 'Blood buffer (pH 7.35–7.45): $\\text{H}_2\\text{CO}_3 / \\text{HCO}_3^-$' },
              { zh: '$\\text{HCO}_3^- + \\text{H}^+ \\to \\text{H}_2\\text{CO}_3 \\rightleftharpoons \\text{H}_2\\text{O} + \\text{CO}_2$', en: '$\\text{HCO}_3^- + \\text{H}^+ \\to \\text{H}_2\\text{CO}_3 \\rightleftharpoons \\text{H}_2\\text{O} + \\text{CO}_2$' },
              { zh: '$\\text{H}_2\\text{CO}_3 + \\text{OH}^- \\to \\text{HCO}_3^- + \\text{H}_2\\text{O}$', en: '$\\text{H}_2\\text{CO}_3 + \\text{OH}^- \\to \\text{HCO}_3^- + \\text{H}_2\\text{O}$' },
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: {
            zh: '生理应用：血液碳酸氢盐与细胞内磷酸盐缓冲体系',
            en: 'Biological Buffering: Blood Bicarbonate & Intracellular Phosphate',
          },
          body: {
            zh: '人体血浆 pH 必须稳定在 $7.35\\text{–}7.45$ 以维持酶的立体活性。主要缓冲对为 $\\text{H}_2\\text{CO}_3(aq) \\rightleftharpoons \\text{H}^+(aq) + \\text{HCO}_3^-(aq)$（由溶解的 $\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{CO}_3$ 供给）：过量代谢酸使平衡左移生成 $\\text{CO}_2$ 并经肺呼出；过量碱则被 $\\text{H}_2\\text{CO}_3$ 中和为 $\\text{HCO}_3^-$。细胞内液另由 $\\text{H}_2\\text{PO}_4^- / \\text{HPO}_4^{2-}$ 共轭对维持缓冲。',
            en: 'Human blood is buffered at $\\pH\\,7.35\\text{–}7.45$ by $\\text{H}_2\\text{CO}_3(aq) \\rightleftharpoons \\text{H}^+(aq) + \\text{HCO}_3^-(aq)$ coupled to dissolved $\\text{CO}_2(aq)$. Excess $\\text{H}^+$ shifts equilibrium left and is exhaled as $\\text{CO}_2$; excess $\\text{OH}^-$ reacts with $\\text{H}_2\\text{CO}_3$ to form $\\text{HCO}_3^-$ and $\\text{H}_2\\text{O}$. Intracellular fluid additionally uses $\\text{H}_2\\text{PO}_4^- / \\text{HPO}_4^{2-}$.',
          },
          equationTex: '\\text{CO}_2(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_2\\text{CO}_3(aq) \\rightleftharpoons \\text{H}^+(aq) + \\text{HCO}_3^-(aq)',
        },
        {
          type: 'formula-band',
          items: [
            {
              label: { zh: '缓冲液 [H⁺] 基本式', en: 'Direct Ka Rearrangement' },
              tex: '[\\text{H}^+] = \\Ka \\cdot \\frac{[\\text{HA}]}{[\\text{A}^-]} = \\Ka \\cdot \\frac{n(\\text{HA})}{n(\\text{A}^-)}',
              units: 'mol dm⁻³',
              note: { zh: '同一容器体积 $V$ 约去，可直接用摩尔比！', en: 'Shared volume V cancels — use mole ratio directly!' },
            },
            {
              label: { zh: 'Henderson–Hasselbalch 方程', en: 'Henderson–Hasselbalch Equation' },
              tex: '\\pH = \\pKa + \\log_{10}\\!\\left(\\frac{[\\text{A}^-]}{[\\text{HA}]}\\right)',
              note: { zh: '当 $[\\text{A}^-] = [\\text{HA}]$ 时，$\\pH = \\pKa$', en: 'At equal concentrations, pH = pKa' },
            },
            {
              label: { zh: '碱性缓冲液 (NH₃ / NH₄Cl)', en: 'Basic Buffer (NH₃ / NH₄Cl)' },
              tex: '\\pH = \\pKa(\\text{NH}_4^+) + \\log_{10}\\!\\left(\\frac{[\\text{NH}_3]}{[\\text{NH}_4^+]}\\right),\\quad \\Ka(\\text{NH}_4^+) = \\frac{\\Kw}{K_{\\text{b}}}',
              note: { zh: '298 K 下 $\\pKa(\\text{NH}_4^+) = 9.25$', en: 'At 298 K, $\\pKa(\\text{NH}_4^+) = 9.25$' },
            },
          ],
        },
        {
          type: 'prose',
          heading: {
            zh: '滴定曲线关键特征与指示剂选配原则',
            en: 'Titration Curve Landmarks & Indicator Selection',
          },
          paragraphs: [
            {
              zh: '酸碱滴定曲线追踪 pH 随滴定剂加入体积的演变，包含三个 CIE 核心特征：',
              en: 'An acid–base titration curve tracks pH against added titrant volume and highlights three CIE exam landmarks:',
            },
          ],
          bullets: [
            {
              zh: '**{{term:equivalence-point|Equivalence point}} 与垂直突跃**：化学计量完全中和处出现陡峭垂直 pH 跃变，其 pH 位置由生成盐的水解酸碱性决定。',
              en: '**{{term:equivalence-point|Equivalence point}} & vertical jump**: Stoichiometric neutralisation produces a steep vertical pH jump positioned by salt hydrolysis.',
            },
            {
              zh: '**指示剂选配准则（{{term:end-point|end-point}}）**：指示剂的完整变色 pH 区间须完全落入垂直突跃段内，使 1 滴（$\\approx 0.05\\,\\text{cm}^3$）即可触发干脆变色。',
              en: '**Indicator selection ({{term:end-point|end-point}})**: Choose an indicator whose full colour-change range sits completely inside the vertical section so a single drop ($\\approx 0.05\\,\\text{cm}^3$) gives a sharp colour shift.',
            },
            {
              zh: '**缓冲平台与 {{term:half-equivalence-point|half-equivalence point}}**：弱酸 + 强碱在 $0 < V < V_{\\text{eq}}$ 形成缓冲平台；在 $V = \\tfrac{1}{2}V_{\\text{eq}}$ 处 $[\\text{HA}] = [\\text{A}^-]$，由 {{term:henderson-hasselbalch|Henderson–Hasselbalch equation}} 直接得 **$\\pH = \\pKa$**。',
              en: '**Buffer plateau & {{term:half-equivalence-point|half-equivalence point}}**: For weak acid + strong base ($0 < V < V_{\\text{eq}}$), partial neutralisation creates a flat buffer region; at $V = \\tfrac{1}{2}V_{\\text{eq}}$, $[\\text{HA}] = [\\text{A}^-]$ so {{term:henderson-hasselbalch|Henderson–Hasselbalch}} gives **$\\pH = \\pKa$** directly.',
            },
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '四类典型滴定曲线的垂直突跃与指示剂选配（25.0 cm³ 0.100 mol dm⁻³ 体系）',
            en: 'Titration Curve Steep Ranges & Indicator Suitability',
          },
          headers: [
            { zh: '滴定组合', en: 'Titration Pair' },
            { zh: '当量点 pH', en: 'Equivalence pH' },
            { zh: '垂直突跃区间', en: 'Vertical Jump' },
            { zh: '适用指示剂', en: 'Suitable Indicator(s)' },
          ],
          rows: [
            [
              { zh: '强酸 + 强碱（$\\text{HCl} + \\text{NaOH}$）', en: 'Strong acid + strong base' },
              { zh: '$7.00$', en: '$7.00$' },
              { zh: '$3.0\\text{–}11.0$', en: '$3.0\\text{–}11.0$' },
              { zh: 'Methyl orange ($3.1\\text{–}4.4$)、Bromothymol blue ($6.0\\text{–}7.6$)、Phenolphthalein ($8.3\\text{–}10.0$) 均可', en: 'Methyl orange, bromothymol blue, or phenolphthalein' },
            ],
            [
              { zh: '弱酸 + 强碱（$\\text{CH}_3\\text{COOH} + \\text{NaOH}$）', en: 'Weak acid + strong base' },
              { zh: '$\\approx 8.7$（$> 7$，盐水解呈碱）', en: '$\\approx 8.7$ ($> 7$)' },
              { zh: '$7.0\\text{–}10.5$', en: '$7.0\\text{–}10.5$' },
              { zh: '**Phenolphthalein** ($8.3\\text{–}10.0$)', en: '**Phenolphthalein** ($8.3\\text{–}10.0$)' },
            ],
            [
              { zh: '强酸 + 弱碱（$\\text{HCl} + \\text{NH}_3$）', en: 'Strong acid + weak base' },
              { zh: '$\\approx 5.3$（$< 7$，盐水解呈酸）', en: '$\\approx 5.3$ ($< 7$)' },
              { zh: '$3.0\\text{–}7.0$', en: '$3.0\\text{–}7.0$' },
              { zh: '**Methyl orange** ($3.1\\text{–}4.4$)', en: '**Methyl orange** ($3.1\\text{–}4.4$)' },
            ],
            [
              { zh: '弱酸 + 弱碱（$\\text{CH}_3\\text{COOH} + \\text{NH}_3$）', en: 'Weak acid + weak base' },
              { zh: '$\\approx 7$', en: '$\\approx 7$' },
              { zh: '无明显垂直突跃', en: 'No sharp vertical jump' },
              { zh: '无合适指示剂（改用 pH meter）', en: 'No suitable indicator (use a pH meter)' },
            ],
          ],
        },
        {
          type: 'lab',
          labId: 'titration-buffer',
          caption: {
            zh: '拖动滴定体积滑块观察半当量点 pH = pKa 与物种比例变化；在缓冲区间内点击「+ small H⁺ / + small OH⁻」对比缓冲液与纯水的 ΔpH 差异，并切换指示剂带检验适用性。',
            en: 'Sweep titrant volume to inspect the half-equivalence point (pH = pKa) and species fractions; trigger Buffer Stress Tests (+H⁺ / +OH⁻) to compare ΔpH against unbuffered water, and overlay indicator bands.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-14-2',
          title: {
            zh: '部分中和法制备缓冲液的 pH 计算',
            en: 'Buffer pH via Partial Neutralisation of a Weak Acid',
          },
          prompt: {
            zh: '将 $50.0\\,\\text{cm}^3$ $0.200\\,\\text{mol dm}^{-3}$ 甲酸（$\\text{HCOOH}$，$K_a = 1.60 \\times 10^{-4}\\,\\text{mol dm}^{-3}$）与 $25.0\\,\\text{cm}^3$ $0.240\\,\\text{mol dm}^{-3}$ $\\text{NaOH}(aq)$ 混合，计算所得缓冲溶液的 pH。',
            en: '$50.0\\,\\text{cm}^3$ of $0.200\\,\\text{mol dm}^{-3}$ methanoic acid ($\\text{HCOOH}$, $\\Ka = 1.60 \\times 10^{-4}\\,\\text{mol dm}^{-3}$) is mixed with $25.0\\,\\text{cm}^3$ of $0.240\\,\\text{mol dm}^{-3}$ $\\text{NaOH}(aq)$. Calculate the pH of the resulting buffer.',
          },
          steps: [
            {
              label: { zh: '求反应前酸与碱的物质的量', en: 'Calculate initial moles of acid and alkali' },
              explanation: {
                zh: '先求 $n(\\text{HCOOH})_{\\text{init}}$ 与 $n(\\text{NaOH})$，确认弱酸过量（可形成缓冲液）。',
                en: 'Find initial moles of $\\text{HCOOH}$ and $\\text{NaOH}$ to confirm excess weak acid.',
              },
              mathTex: 'n(\\text{HCOOH})_{\\text{init}} = 0.0500 \\times 0.200 = 0.0100\\,\\text{mol}, \\qquad n(\\text{NaOH}) = 0.0250 \\times 0.240 = 0.00600\\,\\text{mol}',
            },
            {
              label: { zh: '按 1:1 化学计量求剩余弱酸与生成共轭碱', en: 'Find remaining HA and formed A⁻ after neutralisation' },
              explanation: {
                zh: '$\\text{HCOOH} + \\text{NaOH} \\to \\text{HCOONa} + \\text{H}_2\\text{O}$ 完全进行。',
                en: 'Every mole of $\\text{NaOH}$ converts one mole of $\\text{HCOOH}$ into $\\text{HCOO}^-$.',
              },
              mathTex: 'n(\\text{HCOOH})_{\\text{eq}} = 0.0100 - 0.00600 = 0.00400\\,\\text{mol}, \\qquad n(\\text{HCOO}^-)_{\\text{eq}} = 0.00600\\,\\text{mol}',
            },
            {
              label: { zh: '代入 Henderson–Hasselbalch 方程求 pH', en: 'Apply Henderson–Hasselbalch using the mole ratio' },
              explanation: {
                zh: '两种物种处于同一 $75.0\\,\\text{cm}^3$ 混合液中，浓度比严格等于物质的量之比。',
                en: 'Both species share the same $75.0\\,\\text{cm}^3$ total volume, so $[\\text{A}^-]/[\\text{HA}] = n(\\text{A}^-)/n(\\text{HA})$.',
              },
              mathTex: '\\pKa = -\\log_{10}(1.60 \\times 10^{-4}) = 3.796 \\implies \\pH = 3.796 + \\log_{10}\\!\\left(\\frac{0.00600}{0.00400}\\right) = 3.796 + 0.176 = 3.97',
            },
          ],
          finalAnswer: {
            zh: '缓冲溶液的 $\\pH = 3.97$。',
            en: 'The pH of the buffer solution is $3.97$.',
          },
          trapNote: {
            zh: '计量比核查：使用二元盐如 $\\text{Ca(CH}_3\\text{COO)}_2$ 时，按化学式将盐浓度乘以 2（$1\\,\\text{mol}$ 盐提供 $2\\,\\text{mol}$ $\\text{CH}_3\\text{COO}^-$）。',
            en: 'Salt stoichiometry check: $1\\,\\text{mol}$ of $(\\text{CH}_3\\text{COO})_2\\text{Ca}$ supplies $2\\,\\text{mol}$ of $\\text{CH}_3\\text{COO}^-$ ions.',
          },
        },
        {
          type: 'checkpoint',
          id: 'cp-14-2',
          question: {
            zh: '用 $0.100\\,\\text{mol dm}^{-3}$ $\\text{HCl}(aq)$ 滴定 $25.0\\,\\text{cm}^3$ $0.100\\,\\text{mol dm}^{-3}$ $\\text{NH}_3(aq)$ 时，最合适的指示剂及原因分别是？',
            en: 'When $25.0\\,\\text{cm}^3$ of $0.100\\,\\text{mol dm}^{-3}$ $\\text{NH}_3(aq)$ is titrated with $0.100\\,\\text{mol dm}^{-3}$ $\\text{HCl}(aq)$, which indicator is suitable and why?',
          },
          options: [
            {
              id: 'a',
              label: {
                zh: 'Phenolphthalein ($8.3\\text{–}10.0$)，因为滴定起点溶液呈碱性。',
                en: 'Phenolphthalein (8.3–10.0), because the initial analyte is alkaline.',
              },
            },
            {
              id: 'b',
              label: {
                zh: 'Methyl orange ($3.1\\text{–}4.4$)，因为其变色区间完全位于 $3.0\\text{–}7.0$ 的酸性垂直突跃段内。',
                en: 'Methyl orange (3.1–4.4), because its colour-change range lies completely within the steep vertical drop (pH 3.0–7.0).',
              },
            },
            {
              id: 'c',
              label: {
                zh: '两者皆可，因为当量点处 $[\\text{H}^+] = [\\text{OH}^-]$。',
                en: 'Either indicator, because $[\\text{H}^+] = [\\text{OH}^-]$ at equivalence.',
              },
            },
            {
              id: 'd',
              label: {
                zh: '两者均不可，因为强酸与弱碱不存在垂直突跃段。',
                en: 'Neither indicator, because strong acid + weak base has no vertical section.',
              },
            },
          ],
          correctId: 'b',
          explanation: {
            zh: '强酸滴定弱碱在当量点生成 $\\text{NH}_4\\text{Cl}$，由于 $\\text{NH}_4^+$ 水解显酸性，当量点 $\\text{pH} \\approx 5.3$，垂直突跃段位于 $\\text{pH}\\,3.0\\text{–}7.0$，故仅 methyl orange ($3.1\\text{–}4.4$) 适用。Phenolphthalein ($8.3\\text{–}10.0$) 会在半当量缓冲平台提前变色。',
            en: 'At equivalence, $\\text{NH}_4^+$ hydrolyses slightly to give an acidic solution ($\\pH \\approx 5.3$) with a vertical drop from pH 7.0 to 3.0. Methyl orange (3.1–4.4) falls inside this drop, whereas phenolphthalein changes gradually inside the buffer region.',
          },
        },
      ],
    },

    /* =========================================================================
       SECTION 14.3 — Solubility Product (Ksp) & Common Ion Effect
       ========================================================================= */
    {
      id: 'sec-14-3',
      code: '14.3',
      title: {
        zh: '溶度积常数（Ksp）与同离子效应',
        en: 'Solubility Product (Ksp) & Common Ion Effect',
      },
      syllabusRefs: ['25.1.7', '25.1.8', '25.1.9', '25.1.10'],
      summary: {
        zh: '掌握难溶离子化合物 Ksp 表达式与单位推导，熟练进行 AB / AB₂ / A₃B₂ 型溶解度互算，运用 Q 与 Ksp 判定沉淀并定量计算同离子效应。',
        en: 'Write Ksp expressions and derive units for AB, AB₂ and A₃B₂ salts, interconvert solubility and Ksp, predict precipitation using Q vs Ksp, and calculate common ion reductions.',
      },
      estimatedMinutes: 25,
      blocks: [
        {
          type: 'definition',
          id: 'def-ksp',
          term: 'Solubility Product (Ksp)',
          symbol: '\\Ksp',
          en: 'The solubility product, Ksp, is the product of the concentrations of each ion in a saturated solution of a sparingly soluble salt at a given temperature, raised to the power of their stoichiometric coefficients in the dissolution equation.',
          zh: '{{term:solubility-product|solubility product}}（$K_{sp}$）是在给定温度下，难溶盐饱和溶液中各离子浓度以其溶解平衡方程式化学计量数为幂次的乘积。',
          keywords: ['product of the concentrations', 'saturated solution', 'sparingly soluble', 'power of their stoichiometric'],
          equationTex: '\\text{M}_a\\text{X}_b(s) \\rightleftharpoons a\\,\\text{M}^{m+}(aq) + b\\,\\text{X}^{n-}(aq) \\qquad \\Ksp = [\\text{M}^{m+}]^a[\\text{X}^{n-}]^b',
          examNote: {
            zh: '$K_{sp}$ 仅适用于**难溶（sparingly soluble）**离子固体；由于纯固体 $\\text{M}_a\\text{X}_b(s)$ 活度恒定，表达式只包含水合离子浓度的幂次乘积，单位为 $(\\text{mol dm}^{-3})^{a+b} = \\text{mol}^{a+b}\\,\\text{dm}^{-3(a+b)}$。',
            en: 'Applies only to sparingly soluble ionic solids; because solid activity is constant, write only aqueous ion concentrations. Units are $\\text{mol}^{a+b}\\,\\text{dm}^{-3(a+b)}$.',
          },
        },
        {
          type: 'table',
          caption: {
            zh: '不同计量比难溶盐的 Ksp、纯水摩尔溶解度 s 与单位对照',
            en: 'Ksp Expressions, Pure-Water Solubility (s) Relations & Units',
          },
          headers: [
            { zh: '盐型与示例', en: 'Salt Type & Example' },
            { zh: '饱和离子浓度', en: 'Saturated Ion Conc.' },
            { zh: '$K_{sp}$ 与 $s$ 关系', en: 'Ksp in Terms of s' },
            { zh: '$K_{sp}$ 单位', en: 'Units of Ksp' },
          ],
          rows: [
            [
              { zh: '$AB$：$\\text{AgCl}$、$\\text{BaSO}_4$', en: '$AB$: $\\text{AgCl}$, $\\text{BaSO}_4$' },
              { zh: '$[\\text{M}^+] = s,\\;[\\text{X}^-] = s$', en: '$[\\text{M}^+] = s,\\;[\\text{X}^-] = s$' },
              { zh: '$K_{sp} = s^2 \\implies s = \\sqrt{K_{sp}}$', en: '$\\Ksp = s^2 \\implies s = \\sqrt{\\Ksp}$' },
              { zh: '$\\text{mol}^2\\,\\text{dm}^{-6}$', en: '$\\text{mol}^2\\,\\text{dm}^{-6}$' },
            ],
            [
              { zh: '$AB_2$：$\\text{Ca(OH)}_2$、$\\text{PbI}_2$', en: '$AB_2$: $\\text{Ca(OH)}_2$, $\\text{PbI}_2$' },
              { zh: '$[\\text{M}^{2+}] = s,\\;[\\text{X}^-] = 2s$', en: '$[\\text{M}^{2+}] = s,\\;[\\text{X}^-] = 2s$' },
              { zh: '$K_{sp} = s(2s)^2 = 4s^3$', en: '$\\Ksp = s(2s)^2 = 4s^3$' },
              { zh: '$\\text{mol}^3\\,\\text{dm}^{-9}$', en: '$\\text{mol}^3\\,\\text{dm}^{-9}$' },
            ],
            [
              { zh: '$AB_3$：$\\text{Fe(OH)}_3$', en: '$AB_3$: $\\text{Fe(OH)}_3$' },
              { zh: '$[\\text{Fe}^{3+}] = s,\\;[\\text{OH}^-] = 3s$', en: '$[\\text{Fe}^{3+}] = s,\\;[\\text{OH}^-] = 3s$' },
              { zh: '$K_{sp} = s(3s)^3 = 27s^4$', en: '$\\Ksp = s(3s)^3 = 27s^4$' },
              { zh: '$\\text{mol}^4\\,\\text{dm}^{-12}$', en: '$\\text{mol}^4\\,\\text{dm}^{-12}$' },
            ],
            [
              { zh: '$A_3B_2$：$\\text{Ca}_3(\\text{PO}_4)_2$', en: '$A_3B_2$: $\\text{Ca}_3(\\text{PO}_4)_2$' },
              { zh: '$[\\text{Ca}^{2+}] = 3s,\\;[\\text{PO}_4^{3-}] = 2s$', en: '$[\\text{Ca}^{2+}] = 3s,\\;[\\text{PO}_4^{3-}] = 2s$' },
              { zh: '$K_{sp} = (3s)^3(2s)^2 = 108s^5$', en: '$\\Ksp = (3s)^3(2s)^2 = 108s^5$' },
              { zh: '$\\text{mol}^5\\,\\text{dm}^{-15}$', en: '$\\text{mol}^5\\,\\text{dm}^{-15}$' },
            ],
          ],
        },
        {
          type: 'compare',
          heading: {
            zh: '沉淀判定三态：比较 {{term:ionic-product|Ionic Product}} ($Q$) 与 $K_{sp}$',
            en: 'Precipitation Regimes: Comparing {{term:ionic-product|Ionic Product}} ($Q$) with $K_{sp}$',
          },
          columns: [
            {
              title: { zh: '$Q < K_{sp}$', en: '$Q < \\Ksp$' },
              subtitle: { zh: '不饱和溶液 · Unsaturated', en: 'Unsaturated solution' },
              tone: 'ok',
              points: [
                {
                  zh: '溶液中离子浓度低于饱和上限，**无沉淀生成**。',
                  en: 'Ion concentrations lie below saturation — **no precipitate** forms.',
                },
                {
                  zh: '继续加入固体时仍可溶解。',
                  en: 'Additional solid can still dissolve.',
                },
              ],
            },
            {
              title: { zh: '$Q = K_{sp}$', en: '$Q = \\Ksp$' },
              subtitle: { zh: '饱和平衡 · Saturated', en: 'Saturated equilibrium' },
              tone: 'neutral',
              points: [
                {
                  zh: '体系处于溶解与析出的 {{term:dynamic-equilibrium|dynamic equilibrium}}。',
                  en: 'Dissolution and crystallisation are at {{term:dynamic-equilibrium|dynamic equilibrium}}.',
                },
                {
                  zh: '恰位于沉淀临界点，无净沉淀析出。',
                  en: 'At the exact threshold with no net precipitation.',
                },
              ],
            },
            {
              title: { zh: '$Q > K_{sp}$', en: '$Q > \\Ksp$' },
              subtitle: { zh: '过饱和 · Precipitate Forms', en: 'Supersaturated → Precipitate' },
              tone: 'accent',
              points: [
                {
                  zh: '离子浓度超过溶度积上限，**立即析出沉淀**。',
                  en: 'Ion product exceeds equilibrium limit — **precipitate forms**.',
                },
                {
                  zh: '析出持续至剩余离子积回落到 $Q = K_{sp}$。',
                  en: 'Precipitation continues until $Q$ drops back to $\\Ksp$.',
                },
              ],
            },
          ],
        },
        {
          type: 'prose',
          heading: {
            zh: '混合稀释折算与同离子效应',
            en: 'Mixing Dilution & the Common Ion Effect',
          },
          paragraphs: [
            {
              zh: '将两份溶液混合或引入含共享离子的电解质时，按以下两条准则定量处理：',
              en: 'Apply two quantitative rules whenever solutions are mixed or a shared ion is introduced:',
            },
          ],
          bullets: [
            {
              zh: '**混合稀释准则**：计算 $Q = [\\text{M}^{m+}]_{\\text{mix}}^a[\\text{X}^{n-}]_{\\text{mix}}^b$ 前，先按**混合后总体积**折算各离子浓度（等体积混合时各浓度减半）。',
              en: '**Mixing dilution rule**: Recalculate ion concentrations using the **combined total volume** before evaluating $Q = [\\text{M}^{m+}]^a[\\text{X}^{n-}]^b$ (equal volumes halve each concentration).',
            },
            {
              zh: '**{{term:common-ion-effect|Common ion effect}}**：向饱和难溶盐（如 $\\text{AgCl}$）加入含共同离子的可溶性电解质（如 $\\text{NaCl}$）使 $[\\text{Cl}^-]$ 升高、$Q > \\Ksp$；按 Le Chatelier principle，溶解平衡**左移**析出固体，难溶盐溶解度骤降。',
              en: '**{{term:common-ion-effect|Common ion effect}}**: Adding a soluble electrolyte with a shared ion (e.g. $\\text{NaCl}$ to saturated $\\text{AgCl}$) raises $[\\text{Cl}^-]$ so $Q > \\Ksp$; by Le Chatelier’s principle, equilibrium shifts **left**, precipitating solid and sharply lowering solubility.',
            },
          ],
        },
        {
          type: 'definition',
          id: 'def-common-ion',
          term: 'Common Ion Effect',
          en: 'The common ion effect is the reduction in the solubility of a dissolved sparingly soluble ionic compound when a solution containing an ion in common with it is added.',
          zh: '{{term:common-ion-effect|common ion effect}} 是指向难溶盐溶液中加入含有共同离子的可溶性化合物时，该难溶盐溶解度显著降低的现象。',
          keywords: ['reduction in the solubility', 'ion in common', 'added'],
          examNote: {
            zh: '定量计算同离子溶解度时，来自难溶盐溶解的那一份同离子浓度远小于外加电解质浓度（$s_{\\text{ci}} \\ll c_{\\text{common}}$），因此可直接令 $[\\text{common ion}] \\approx c_{\\text{common}}$ 代入 $K_{sp}$！',
            en: 'In common-ion calculations, assume the common-ion concentration equals that supplied by the soluble electrolyte ($s_{\\text{ci}} \\ll c_{\\text{common}}$), and check stoichiometry (e.g. $0.010\\,\\text{mol dm}^{-3}\\,\\text{Ba(OH)}_2$ supplies $0.020\\,\\text{mol dm}^{-3}\\,\\text{OH}^-$).',
          },
        },
        {
          type: 'lab',
          labId: 'ksp-common-ion',
          caption: {
            zh: '切换 1:1、1:2、1:3 与 3:2 难溶盐，拖动初始浓度及同离子注入滑块，实时观察 Q/Ksp 仪表、烧杯沉淀晶体析出与纯水/同离子溶解度骤降对比。',
            en: 'Switch across 1:1, 1:2, 1:3 and 3:2 salts, vary initial ion concentrations and inject a common ion to watch the log₁₀(Q/Ksp) gauge, crystal precipitation and solubility drop.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-14-3',
          title: {
            zh: 'Fe(OH)₃ 在纯水与 Ba(OH)₂ 中的溶解度对比（2022 真题原型）',
            en: 'Solubility of Fe(OH)₃ in Pure Water vs Ba(OH)₂(aq)',
          },
          prompt: {
            zh: '已知 298 K 时 $\\text{Fe(OH)}_3$ 的 $K_{sp} = [\\text{Fe}^{3+}][\\text{OH}^-]^3 = 2.0 \\times 10^{-39}\\,\\text{mol}^4\\,\\text{dm}^{-12}$。分别计算 $\\text{Fe(OH)}_3$ 在 (a) 纯水中；(b) $0.010\\,\\text{mol dm}^{-3}$ $\\text{Ba(OH)}_2(aq)$ 中的溶解度。',
            en: 'Given $\\Ksp(\\text{Fe(OH)}_3) = [\\text{Fe}^{3+}][\\text{OH}^-]^3 = 2.0 \\times 10^{-39}\\,\\text{mol}^4\\,\\text{dm}^{-12}$ at 298 K, calculate the molar solubility of $\\text{Fe(OH)}_3$ in (a) pure water, and (b) $0.010\\,\\text{mol dm}^{-3}$ $\\text{Ba(OH)}_2(aq)$.',
          },
          steps: [
            {
              label: { zh: '(a) 纯水中设溶解度为 s', en: '(a) Set molar solubility s in pure water' },
              explanation: {
                zh: '$\\text{Fe(OH)}_3(s) \\rightleftharpoons \\text{Fe}^{3+}(aq) + 3\\text{OH}^-(aq)$，故 $[\\text{Fe}^{3+}] = s$，$[\\text{OH}^-] = 3s$。',
                en: 'Dissolution produces $[\\text{Fe}^{3+}] = s$ and $[\\text{OH}^-] = 3s$.',
              },
              mathTex: '\\Ksp = s(3s)^3 = 27s^4 = 2.0 \\times 10^{-39} \\implies s = \\left(\\frac{2.0 \\times 10^{-39}}{27}\\right)^{1/4} = 9.28 \\times 10^{-11}\\,\\moldm',
            },
            {
              label: { zh: '(b) 计算 Ba(OH)₂ 提供的同离子 [OH⁻]', en: '(b) Determine common-ion [OH⁻] from Ba(OH)₂' },
              explanation: {
                zh: '$\\text{Ba(OH)}_2$ 完全电离产生 2 倍 $\\text{OH}^-$；来自 $\\text{Fe(OH)}_3$ 的 $3s_{\\text{ci}}$ 极小可忽略。',
                en: 'Strong alkali $\\text{Ba(OH)}_2$ dissociates fully to yield twice its concentration of $\\text{OH}^-$; $3s_{\\text{ci}}$ is negligible.',
              },
              mathTex: '[\\text{OH}^-] \\approx 2 \\times 0.010 = 0.020\\,\\moldm',
            },
            {
              label: { zh: '(b) 代入 Ksp 求同离子溶液中的 [Fe³⁺]', en: '(b) Solve for [Fe³⁺] = solubility in Ba(OH)₂' },
              explanation: {
                zh: '溶解度等于平衡 $[\\text{Fe}^{3+}]$，可见溶解度剧降 23 个数量级！',
                en: 'Solubility equals $[\\text{Fe}^{3+}]$, dropping by 23 orders of magnitude due to the common ion effect.',
              },
              mathTex: 's_{\\text{ci}} = [\\text{Fe}^{3+}] = \\frac{2.0 \\times 10^{-39}}{(0.020)^3} = 2.5 \\times 10^{-34}\\,\\moldm',
            },
          ],
          finalAnswer: {
            zh: '(a) 纯水：$9.28 \\times 10^{-11}\\,\\moldm$；(b) $0.010\\,\\moldm\\,\\text{Ba(OH)}_2$：$2.5 \\times 10^{-34}\\,\\moldm$。',
            en: '(a) Pure water: $9.28 \\times 10^{-11}\\,\\moldm$; (b) In $0.010\\,\\moldm\\,\\text{Ba(OH)}_2$: $2.5 \\times 10^{-34}\\,\\moldm$.',
          },
          trapNote: {
            zh: '常见失误有两个：① 把 $(3s)^3$ 写成 $3s^3$（漏掉 $3^3 = 27$）；② 忽略 $\\text{Ba(OH)}_2$ 的角标 2，误将 $[\\text{OH}^-]$ 取作 $0.010$。',
            en: 'Two classic errors: writing $3s^3$ instead of $(3s)^3 = 27s^3$, and forgetting to double $0.010\\,\\text{mol dm}^{-3}$ for dibasic $\\text{Ba(OH)}_2$.',
          },
        },
        {
          type: 'checkpoint',
          id: 'cp-14-3',
          question: {
            zh: '将等体积的 $0.00100\\,\\text{mol dm}^{-3}$ $\\text{CaCl}_2(aq)$ 与 $0.00100\\,\\text{mol dm}^{-3}$ $\\text{Na}_2\\text{SO}_4(aq)$ 混合（$\\text{CaSO}_4$ 的 $K_{sp} = 2.0 \\times 10^{-5}\\,\\text{mol}^2\\,\\text{dm}^{-6}$）。混合后离子积 $Q$ 与沉淀判定正确的是？',
            en: 'Equal volumes of $0.00100\\,\\text{mol dm}^{-3}$ $\\text{CaCl}_2(aq)$ and $0.00100\\,\\text{mol dm}^{-3}$ $\\text{Na}_2\\text{SO}_4(aq)$ are mixed ($\\Ksp(\\text{CaSO}_4) = 2.0 \\times 10^{-5}\\,\\text{mol}^2\\,\\text{dm}^{-6}$). What is $Q$ and will a precipitate form?',
          },
          options: [
            {
              id: 'a',
              label: {
                zh: '$Q = 1.0 \\times 10^{-6}\\,\\text{mol}^2\\,\\text{dm}^{-6} < K_{sp}$，无沉淀生成。',
                en: '$Q = 1.0 \\times 10^{-6}\\,\\text{mol}^2\\,\\text{dm}^{-6} < \\Ksp$; no precipitate.',
              },
            },
            {
              id: 'b',
              label: {
                zh: '$Q = 2.5 \\times 10^{-7}\\,\\text{mol}^2\\,\\text{dm}^{-6} < K_{sp}$，无沉淀生成。',
                en: '$Q = 2.5 \\times 10^{-7}\\,\\text{mol}^2\\,\\text{dm}^{-6} < \\Ksp$; no precipitate.',
              },
            },
            {
              id: 'c',
              label: {
                zh: '$Q = 2.5 \\times 10^{-4}\\,\\text{mol}^2\\,\\text{dm}^{-6} > K_{sp}$，生成白色 $\\text{CaSO}_4$ 沉淀。',
                en: '$Q = 2.5 \\times 10^{-4}\\,\\text{mol}^2\\,\\text{dm}^{-6} > \\Ksp$; white $\\text{CaSO}_4$ precipitates.',
              },
            },
            {
              id: 'd',
              label: {
                zh: '$Q = 5.0 \\times 10^{-7}\\,\\text{mol}^2\\,\\text{dm}^{-6} > K_{sp}$，生成白色沉淀。',
                en: '$Q = 5.0 \\times 10^{-7}\\,\\text{mol}^2\\,\\text{dm}^{-6} > \\Ksp$; white precipitate forms.',
              },
            },
          ],
          correctId: 'b',
          explanation: {
            zh: '等体积混合后总体积加倍，故 $[\\text{Ca}^{2+}] = [\\text{SO}_4^{2-}] = 0.000500\\,\\text{mol dm}^{-3}$，$Q = (5.00 \\times 10^{-4})^2 = 2.50 \\times 10^{-7}\\,\\text{mol}^2\\,\\text{dm}^{-6} < 2.0 \\times 10^{-5}$，不满足 $Q > K_{sp}$，因此无沉淀析出。',
            en: 'Equal-volume mixing halves both concentrations to $5.00 \\times 10^{-4}\\,\\text{mol dm}^{-3}$, so $Q = (5.00 \\times 10^{-4})^2 = 2.50 \\times 10^{-7}\\,\\text{mol}^2\\,\\text{dm}^{-6} < \\Ksp$; no precipitate forms.',
          },
        },
      ],
    },

    /* =========================================================================
       SECTION 14.4 — Partition Coefficients (Kpc) & Solvent Extraction
       ========================================================================= */
    {
      id: 'sec-14-4',
      code: '14.4',
      title: {
        zh: '分配系数（Kpc）与溶剂萃取',
        en: 'Partition Coefficients (Kpc) & Solvent Extraction',
      },
      syllabusRefs: ['25.2.1', '25.2.2', '25.2.3'],
      summary: {
        zh: '理解互不相溶两相中的溶质分配平衡，从分子极性与分子间作用力解释 Kpc 数值差异，并掌握单次与多级萃取代数计算。',
        en: 'Analyse solute partitioning between immiscible solvents, relate Kpc magnitude to polarity and intermolecular forces, and solve single and multi-stage extraction problems.',
      },
      estimatedMinutes: 22,
      blocks: [
        {
          type: 'definition',
          id: 'def-kpc',
          term: 'Partition Coefficient (Kpc)',
          symbol: '\\Kpc',
          en: 'The partition coefficient, Kpc, is the ratio of the concentrations of a solute in two immiscible solvents at equilibrium at a given temperature, provided the solute exists in the same molecular state in both solvents.',
          zh: '{{term:partition-coefficient|partition coefficient}}（$K_{pc}$）是在给定温度下达到分配平衡时，在两相中处于**相同分子状态**的同一溶质在两种 {{term:immiscible-solvents|immiscible solvents}} 中浓度的比值。',
          keywords: ['ratio of the concentrations', 'solute', 'two immiscible solvents', 'at equilibrium', 'same molecular state'],
          equationTex: '\\text{X(solvent B)} \\rightleftharpoons \\text{X(solvent A)} \\qquad \\Kpc = \\frac{[\\text{X}]_{\\text{organic}}}{[\\text{X}]_{\\text{aqueous}}}',
          examNote: {
            zh: '$K_{pc}$ **无单位**，两相使用相同浓度单位（$\\text{mol dm}^{-3}$、$\\text{g dm}^{-3}$ 或 $\\text{g cm}^{-3}$）均可；适用前提是充分摇匀达到平衡，且溶质在两相中处于**相同分子形态**（未在一相发生电离或二聚缔合）。',
            en: 'Kpc is dimensionless and works with any identical concentration unit (mol dm⁻³, g dm⁻³, or g cm⁻³), provided equilibrium is established and the solute remains in the same molecular state in both layers (no dissociation or dimerisation).',
          },
        },
        {
          type: 'prose',
          heading: {
            zh: '分子极性、分子间作用力与 Kpc 的大小',
            en: 'Polarity, Intermolecular Forces & the Magnitude of Kpc',
          },
          paragraphs: [
            {
              zh: '$K_{pc}$ 仅取决于**温度**（与初始溶质质量或溶剂体积无关）；对 $\\Kpc = [\\text{X}]_{\\text{org}}/[\\text{X}]_{\\text{aq}}$，其数值大小由溶质与两相溶剂的分子间作用力相对强弱决定：',
              en: 'Like any equilibrium constant, $\\Kpc$ depends solely on **temperature** (independent of solute mass or solvent volume). For $\\Kpc = [\\text{X}]_{\\text{org}}/[\\text{X}]_{\\text{aq}}$, its magnitude reflects solute–solvent intermolecular forces:',
            },
          ],
          bullets: [
            {
              zh: '**非极性 / 弱极性溶质（$K_{pc} \\gg 1$）**：如 $\\text{I}_2$、二苯甲酮（$\\text{C}_6\\text{H}_5\\text{COC}_6\\text{H}_5$）无法打破水分子间强 hydrogen bonding，而与有机溶剂长碳链形成较强 instantaneous dipole–induced dipole（id–id）作用，优先富集于有机相。',
              en: '**Non-polar / weakly polar solutes ($\\Kpc \\gg 1$)**: $\\text{I}_2$ and benzophenone ($\\text{C}_6\\text{H}_5\\text{COC}_6\\text{H}_5$) form strong id–id forces with non-polar organic chains and cannot disrupt water’s hydrogen-bond network, favouring the organic layer.',
            },
            {
              zh: '**极性且可形成氢键溶质（$K_{pc}$ 较小）**：如 $\\text{NH}_3$（$K_{pc} < 1$）或含 $-\\text{COOH}$ 的苯甲酸能与水形成强 hydrogen bonding，水相溶解度提高、$K_{pc}$ 显著降低。',
              en: '**Polar H-bonding solutes (smaller $\\Kpc$)**: $\\text{NH}_3$ ($\\Kpc < 1$) and carboxylic acids ($-\\text{COOH}$) form strong hydrogen bonds with water, raising aqueous solubility and lowering $\\Kpc$.',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'key-rule',
          title: {
            zh: '为什么多次小体积萃取总是优于单次大体积萃取？',
            en: 'Why Sequential Small Extractions Always Outperform One Single Extraction',
          },
          body: {
            zh: '在 {{term:solvent-extraction|solvent extraction}} 中，将总量为 $V_{\\text{org}}$ 的有机溶剂拆分为 $n$ 等份（每次 $V_{\\text{org}}/n$）逐次振荡分液，每次新鲜有机相进入时溶质浓度均为 0，都能重新驱动平衡向有机相转移。经过 $n$ 次萃取后，留在水相中的溶质质量呈指数级衰减：',
            en: 'Splitting total organic volume $V_{\\text{org}}$ into $n$ equal fresh portions ($V_{\\text{org}}/n$ each) resets the organic-phase solute concentration to zero before every stage, pulling further solute out of water each time:',
          },
          equationTex: 'm_{\\text{remaining}} = m_0 \\left( \\frac{V_{\\text{aq}}}{V_{\\text{aq}} + \\Kpc (V_{\\text{org}} / n)} \\right)^n',
        },
        {
          type: 'diagram',
          diagramId: 'partition-funnel',
          caption: {
            zh: '溶质在互不相溶两相间建立动态分配平衡 $K_{pc} = [\\text{X}]_{\\text{org}}/[\\text{X}]_{\\text{aq}}$；右图直观对比等总量溶剂分 1 次、2 次与 4 次萃取的提取率跃升。',
            en: 'Solute equilibrates dynamically across immiscible layers ($K_{pc} = [\\text{X}]_{\\text{org}}/[\\text{X}]_{\\text{aq}}$); splitting solvent into smaller sequential portions lifts cumulative yield.',
          },
        },
        {
          type: 'lab',
          labId: 'partition-extraction',
          caption: {
            zh: '调节 Kpc、初始溶质质量与两相体积，对比 1×V、2×V/2、3×V/3 与 4×V/4 多级萃取效率，点击「摇匀并平衡」观察溶质粒子跨相界面的动态分配。',
            en: 'Adjust Kpc, initial solute mass and layer volumes to compare 1×V, 2×V/2, 3×V/3 and 4×V/4 yields, and trigger Shake & Equilibrate to watch particles partition across the meniscus.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-14-4',
          title: {
            zh: '单次萃取 vs 两次等分萃取定量对比',
            en: 'Single vs Two-Stage Sequential Extraction Comparison',
          },
          prompt: {
            zh: '将 $4.00\\,\\text{g}$ 溶质 X 溶于 $100\\,\\text{cm}^3$ 水中，已知 X 在乙醚与水之间的 $K_{pc} = [\\text{X}]_{\\text{ether}}/[\\text{X}]_{\\text{water}} = 5.00$。分别计算：(a) 用 $100\\,\\text{cm}^3$ 乙醚一次性萃取提取的 X 质量；(b) 分两次、每次用 $50.0\\,\\text{cm}^3$ 新鲜乙醚萃取提取的总质量。',
            en: '$4.00\\,\\text{g}$ of solute X is dissolved in $100\\,\\text{cm}^3$ of water. The partition coefficient $\\Kpc = [\\text{X}]_{\\text{ether}}/[\\text{X}]_{\\text{water}} = 5.00$. Calculate the total mass of X extracted by (a) a single $100\\,\\text{cm}^3$ portion of ether, and (b) two successive $50.0\\,\\text{cm}^3$ portions of ether.',
          },
          steps: [
            {
              label: { zh: '(a) 单次 100 cm³ 萃取', en: '(a) Single 100 cm³ extraction' },
              explanation: {
                zh: '设单次萃入乙醚的质量为 $x\\,\\text{g}$，则留水质量为 $(4.00 - x)\\,\\text{g}$。两相体积相等（均为 $100\\,\\text{cm}^3$），体积直接约去。',
                en: 'Let $x\\,\\text{g}$ transfer into ether, leaving $(4.00 - x)\\,\\text{g}$ in water.',
              },
              mathTex: '5.00 = \\frac{x / 100}{(4.00 - x) / 100} = \\frac{x}{4.00 - x} \\implies 6.00x = 20.0 \\implies x = 3.33\\,\\text{g}\\;(83.3\\%)',
            },
            {
              label: { zh: '(b) 第 1 次 50.0 cm³ 萃取', en: '(b) First 50.0 cm³ extraction' },
              explanation: {
                zh: '设第 1 次萃入乙醚 $x_1\\,\\text{g}$，注意体积比 $100 / 50.0 = 2$。',
                en: 'Let $x_1\\,\\text{g}$ enter the first $50.0\\,\\text{cm}^3$ ether portion.',
              },
              mathTex: '5.00 = \\frac{x_1 / 50.0}{(4.00 - x_1) / 100} = \\frac{2x_1}{4.00 - x_1} \\implies 7.00x_1 = 20.0 \\implies x_1 = 2.857\\,\\text{g}',
            },
            {
              label: { zh: '(b) 第 2 次 50.0 cm³ 萃取并求和', en: '(b) Second 50.0 cm³ extraction & total' },
              explanation: {
                zh: '第 1 次后水相剩余 $4.00 - 2.857 = 1.143\\,\\text{g}$；再用新鲜 $50.0\\,\\text{cm}^3$ 乙醚萃取 $x_2\\,\\text{g}$。',
                en: '$1.143\\,\\text{g}$ remains in water for the second $50.0\\,\\text{cm}^3$ extraction.',
              },
              mathTex: '5.00 = \\frac{2x_2}{1.143 - x_2} \\implies x_2 = 0.816\\,\\text{g} \\implies m_{\\text{total}} = 2.857 + 0.816 = 3.67\\,\\text{g}\\;(91.8\\%)',
            },
          ],
          finalAnswer: {
            zh: '(a) 单次萃取 $3.33\\,\\text{g}$（$83.3\\%$）；(b) 两次萃取共得 $3.67\\,\\text{g}$（$91.8\\%$），相同溶剂用量下多提取 $0.34\\,\\text{g}$！',
            en: '(a) Single extraction: $3.33\\,\\text{g}$ ($83.3\\%$); (b) Two-stage extraction: $3.67\\,\\text{g}$ ($91.8\\%$), recovering $0.34\\,\\text{g}$ more solute with the same total solvent.',
          },
          trapNote: {
            zh: '列 $K_{pc}$ 方程前先核对题干定义的分子与分母（$[\\text{org}]/[\\text{aq}]$ 或 $[\\text{aq}]/[\\text{org}]$）；两相体积不等时保留各自体积分母（如 $x_1 / 50.0$ 与 $(m_0 - x_1)/100$）。',
            en: 'Verify which solvent sits in the numerator of the given Kpc expression, and retain each phase’s volume whenever the two solvent volumes differ.',
          },
        },
        {
          type: 'checkpoint',
          id: 'cp-14-4',
          question: {
            zh: '已知 298 K 时苯甲酸（$\\text{C}_6\\text{H}_5\\text{COOH}$）在辛-1-醇与水之间的 $K_{pc} = [\\text{org}]/[\\text{aq}] = 79.4$。推测二苯甲酮（$\\text{C}_6\\text{H}_5\\text{COC}_6\\text{H}_5$）在同一溶剂对中的 $K_{pc}$ 相对大小及原因：',
            en: 'Benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}$) has $\\Kpc = [\\text{octan-1-ol}]/[\\text{water}] = 79.4$. How does $\\Kpc$ of benzophenone ($\\text{C}_6\\text{H}_5\\text{COC}_6\\text{H}_5$) compare, and why?',
          },
          options: [
            {
              id: 'a',
              label: {
                zh: '更大，因为二苯甲酮含有两个非极性苯环且无 $-\\text{OH}$ 氢键给体，极性更弱、更易溶于辛-1-醇。',
                en: 'Larger, because benzophenone has two non-polar phenyl rings and no −OH group, making it more non-polar and more soluble in octan-1-ol.',
              },
            },
            {
              id: 'b',
              label: {
                zh: '更小，因为二苯甲酮相对分子质量更大，在辛-1-醇中扩散更慢。',
                en: 'Smaller, because benzophenone has a higher Mr and diffuses slower into octan-1-ol.',
              },
            },
            {
              id: 'c',
              label: {
                zh: '更小，因为酮羰基比羧基能与水形成更多氢键。',
                en: 'Smaller, because a ketone carbonyl forms more hydrogen bonds with water than a carboxyl group.',
              },
            },
            {
              id: 'd',
              label: {
                zh: '完全相等，因为温度相同且使用相同溶剂对。',
                en: 'Identical, because temperature and solvent pair are unchanged.',
              },
            },
          ],
          correctId: 'a',
          explanation: {
            zh: '二苯甲酮含两个大型非极性苯环且缺少 $-\\text{COOH}$ 的氢键给体 $-\\text{OH}$，整体非极性远强于苯甲酸，在辛-1-醇中溶解度更高、在水中溶解度更低，因此 $K_{pc}$ 显著大于 79.4。',
            en: 'With two bulky hydrophobic phenyl rings and no −OH proton donor, benzophenone is much less polar than benzoic acid — more soluble in octan-1-ol and less soluble in water — giving a higher Kpc.',
          },
        },
      ],
    },
  ],

  /* =========================================================================
     CH.14 GLOSSARY (23 crisp CIE Topic 25 terms)
     ========================================================================= */
  glossary: [
    {
      id: 'bronsted-lowry-acid',
      en: 'Brønsted–Lowry acid',
      zh: '布朗斯特-劳里酸（质子酸）',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '在酸碱反应中能够给出质子（$\\text{H}^+$）的物种（proton donor）。',
        en: 'A species that donates a proton (H⁺ ion) in an acid–base reaction.',
      },
      examCue: {
        zh: '定义只需写 proton donor 即可得分。',
        en: 'State concisely: "proton donor".',
      },
    },
    {
      id: 'bronsted-lowry-base',
      en: 'Brønsted–Lowry base',
      zh: '布朗斯特-劳里碱（质子碱）',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '在酸碱反应中能够接受质子（$\\text{H}^+$）的物种（proton acceptor）。',
        en: 'A species that accepts a proton (H⁺ ion) in an acid–base reaction.',
      },
      examCue: {
        zh: '定义写 proton acceptor；注意与 alkali（溶于水产生 $\\text{OH}^-$ 的碱）区分。',
        en: 'State concisely: "proton acceptor".',
      },
    },
    {
      id: 'conjugate-acid-base-pair',
      en: 'conjugate acid–base pair',
      zh: '共轭酸碱对',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '仅相差一个质子（$\\text{H}^+$）的两种化学物种，如 $\\text{CH}_3\\text{COOH} / \\text{CH}_3\\text{COO}^-$ 与 $\\text{NH}_4^+ / \\text{NH}_3$。',
        en: 'Two species that differ by the presence or absence of a single proton (H⁺ ion).',
      },
      examCue: {
        zh: '真题常问 "Define conjugate acid–base pair" [1]：答 "two species that differ by one H⁺ ion / proton"。',
        en: 'Paper 4 mark scheme key phrase: "two species that differ by one H⁺ ion / proton".',
      },
    },
    {
      id: 'amphiprotic',
      en: 'amphiprotic species',
      zh: '两性质子物种',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '既可作为 Brønsted–Lowry acid 给出 $\\text{H}^+$，又可作为 Brønsted–Lowry base 接受 $\\text{H}^+$ 的物种，如 $\\text{H}_2\\text{O}$、$\\text{HCO}_3^-$、$\\text{HPO}_4^{2-}$。',
        en: 'A species capable of both donating and accepting a proton (e.g. H₂O, HCO₃⁻, HPO₄²⁻).',
      },
    },
    {
      id: 'strong-acid',
      en: 'strong acid',
      zh: '强酸',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '在水溶液中完全解离（completely dissociates）为离子的酸，如 $\\text{HCl}$、$\\text{HNO}_3$、$\\text{H}_2\\text{SO}_4$。',
        en: 'An acid that dissociates completely into ions in aqueous solution (e.g. HCl, HNO₃).',
      },
    },
    {
      id: 'weak-acid',
      en: 'weak acid',
      zh: '弱酸',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '在水溶液中仅部分解离（partially dissociates）并建立动态平衡 $\\text{HA} \\rightleftharpoons \\text{H}^+ + \\text{A}^-$ 的酸，如羧酸。',
        en: 'An acid that partially dissociates in aqueous solution, establishing an equilibrium HA ⇌ H⁺ + A⁻.',
      },
    },
    {
      id: 'ionic-product-of-water',
      en: 'ionic product of water',
      zh: '水的离子积常数',
      symbol: '\\Kw',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '水自偶电离平衡常数 $K_w = [\\text{H}^+][\\text{OH}^-]$；在 298 K 时为 $1.00 \\times 10^{-14}\\,\\text{mol}^2\\,\\text{dm}^{-6}$。',
        en: 'Equilibrium constant for water self-ionisation, Kw = [H⁺][OH⁻] = 1.00 × 10⁻¹⁴ mol² dm⁻⁶ at 298 K.',
      },
      examCue: {
        zh: '已知强碱 $[\\text{OH}^-]$ 求 pH，或已知饱和碱溶液 pH 求 $[\\text{OH}^-]$（如 Ca(OH)₂ 溶度积联动题）均须调用 $K_w$。',
        en: 'Bridge between [OH⁻] and [H⁺] for strong alkalis and alkaline Ksp problems like saturated Ca(OH)₂.',
      },
    },
    {
      id: 'ph',
      en: 'pH',
      zh: 'pH 值',
      symbol: '\\pH',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '$\\text{pH} = -\\log_{10}[\\text{H}^+(aq)]$，用于衡量水溶液酸碱度的无量纲标度。',
        en: 'Dimensionless measure of acidity defined as pH = −log₁₀[H⁺(aq)].',
      },
    },
    {
      id: 'acid-dissociation-constant',
      en: 'acid dissociation constant',
      zh: '酸解离常数',
      symbol: '\\Ka',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '弱酸电离平衡常数 $K_a = \\frac{[\\text{H}^+][\\text{A}^-]}{[\\text{HA}]}$，单位为 $\\text{mol dm}^{-3}$，仅随温度变化。',
        en: 'Equilibrium constant Ka = [H⁺][A⁻]/[HA] (mol dm⁻³) quantifying weak acid dissociation at a given temperature.',
      },
      examCue: {
        zh: '书写 $K_a$ 表达式时用方括号 `[ ]` 表示平衡浓度，并将溶剂水并入常数（表达式只含 $\\text{H}^+$、$\\text{A}^-$ 与 $\\text{HA}$）。',
        en: 'Use square brackets for equilibrium concentrations and omit [H₂O].',
      },
    },
    {
      id: 'pka',
      en: 'pKa',
      zh: '酸解离常数负对数',
      symbol: '\\pKa',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '$\\text{p}K_a = -\\log_{10} K_a$；$\\text{p}K_a$ 越小代表 $K_a$ 越大、酸性越强。',
        en: 'Defined as pKa = −log₁₀ Ka; a smaller pKa signifies a stronger weak acid.',
      },
    },
    {
      id: 'buffer-solution',
      en: 'buffer solution',
      zh: '缓冲溶液',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '加入少量酸（$\\text{H}^+$）或碱（$\\text{OH}^-$）时能够抵抗 pH 显著变化的溶液。',
        en: 'A solution that resists changes in pH when small amounts of acid or alkali are added.',
      },
      examCue: {
        zh: '2 分标准定义：M1 resists changes in pH；M2 when small amounts of acid and base/alkali are added。',
        en: 'Must include both "resists changes in pH" and "small amounts of acid and alkali/base".',
      },
    },
    {
      id: 'acidic-buffer',
      en: 'acidic buffer',
      zh: '酸性缓冲溶液',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '由大量弱酸 $\\text{HA}$ 与其共轭碱盐 $\\text{A}^-$ 组成的缓冲液（通常 $\\text{pH} < 7$），如 $\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{COONa}$。',
        en: 'A buffer (typically pH < 7) made from a weak acid and a soluble salt of its conjugate base.',
      },
    },
    {
      id: 'basic-buffer',
      en: 'basic buffer',
      zh: '碱性缓冲溶液',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '由大量弱碱与其共轭酸盐组成的缓冲液（通常 $\\text{pH} > 7$），如 $\\text{NH}_3(aq) + \\text{NH}_4\\text{Cl}(aq)$。',
        en: 'A buffer (typically pH > 7) made from a weak base and a soluble salt of its conjugate acid.',
      },
    },
    {
      id: 'henderson-hasselbalch',
      en: 'Henderson–Hasselbalch equation',
      zh: '亨德森-哈塞尔巴尔赫方程',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '缓冲液 pH 对数形式：$\\text{pH} = \\text{p}K_a + \\log_{10}\\frac{[\\text{A}^-]}{[\\text{HA}]}$，直接揭示 pH 由 $\\text{p}K_a$ 与共轭碱/酸比值决定。',
        en: 'Logarithmic buffer equation pH = pKa + log₁₀([A⁻]/[HA]), showing pH depends on pKa and the conjugate base-to-acid ratio.',
      },
    },
    {
      id: 'equivalence-point',
      en: 'equivalence point',
      zh: '当量点（化学计量点）',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '滴定过程中所加滴定剂与被测物恰好按化学方程式计量比完全反应的时刻。',
        en: 'The point in a titration where stoichiometrically equivalent amounts of acid and base have reacted.',
      },
    },
    {
      id: 'half-equivalence-point',
      en: 'half-equivalence point',
      zh: '半当量点',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '滴定剂体积恰好为当量点一半（$V = \\tfrac{1}{2}V_{\\text{eq}}$）的位置，此时 $[\\text{HA}] = [\\text{A}^-]$ 且 $\\text{pH} = \\text{p}K_a$，缓冲能力最强。',
        en: 'Point at half the equivalence volume where [HA] = [A⁻], pH = pKa, and buffer capacity is maximal.',
      },
      examCue: {
        zh: '真题 1 分速算题（如 2022 O/N Q4(b)(iv)）：加入恰好一半物质的量的 NaOH 后，直接写 $\\text{pH} = \\text{p}K_a$！',
        en: 'Paper 4 shortcut: neutralising exactly half the weak acid immediately yields pH = pKa.',
      },
    },
    {
      id: 'end-point',
      en: 'end-point',
      zh: '滴定终点',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '滴定中指示剂恰好发生肉眼可见颜色突变的时刻；指示剂选择得当时 end-point 与 equivalence point 重合。',
        en: 'The point at which the indicator changes colour; matches the equivalence point when an indicator’s range lies inside the vertical jump.',
      },
    },
    {
      id: 'solubility-product',
      en: 'solubility product',
      zh: '溶度积常数',
      symbol: '\\Ksp',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '给定温度下难溶盐饱和溶液中各离子浓度幂次的乘积 $K_{sp} = [\\text{M}^{m+}]^a[\\text{X}^{n-}]^b$，单位为 $\\text{mol}^{a+b}\\,\\text{dm}^{-3(a+b)}$。',
        en: 'Equilibrium constant Ksp = [Mᵐ⁺]ᵃ[Xⁿ⁻]ᵇ for a saturated solution of a sparingly soluble ionic solid.',
      },
    },
    {
      id: 'ionic-product',
      en: 'ionic product',
      zh: '离子积',
      symbol: 'Q',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '任意时刻溶液中离子浓度的幂次乘积 $Q = [\\text{M}^{m+}]^a[\\text{X}^{n-}]^b$；用于与 $K_{sp}$ 比较以判定是否析出沉淀（$Q > K_{sp}$ 即沉淀）。',
        en: 'Reaction quotient Q = [Mᵐ⁺]ᵃ[Xⁿ⁻]ᵇ for actual ion concentrations; precipitation occurs when Q > Ksp.',
      },
    },
    {
      id: 'common-ion-effect',
      en: 'common ion effect',
      zh: '同离子效应',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '向难溶盐溶液中加入含共同离子的可溶性电解质，使溶解平衡左移、难溶盐溶解度显著降低的效应。',
        en: 'The reduction in solubility of a sparingly soluble salt when a soluble compound sharing a common ion is added.',
      },
    },
    {
      id: 'partition-coefficient',
      en: 'partition coefficient',
      zh: '分配系数',
      symbol: '\\Kpc',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '恒温平衡时，同一溶质在两种互不相溶溶剂中浓度的无量纲比值 $K_{pc} = [\\text{X}]_{\\text{A}} / [\\text{X}]_{\\text{B}}$。',
        en: 'Dimensionless equilibrium ratio of the concentrations of a solute in two immiscible solvents at a given temperature.',
      },
    },
    {
      id: 'immiscible-solvents',
      en: 'immiscible solvents',
      zh: '互不相溶溶剂',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '混合后不能形成均一溶液而自然分层（如水与辛-1-醇或乙醚）的两种液体，通常因极性差异悬殊所致。',
        en: 'Two liquids that do not mix to form a single homogeneous phase and separate into distinct layers (e.g. water and octan-1-ol).',
      },
    },
    {
      id: 'solvent-extraction',
      en: 'solvent extraction',
      zh: '溶剂萃取',
      chapter: '14',
      category: 'equilibrium',
      definition: {
        zh: '利用溶质在两种互不相溶溶剂中溶解度（$K_{pc}$）的差异，将其从一相（常为水相）转移至另一相（有机相）的分离方法。',
        en: 'Separation technique that transfers a solute from one immiscible solvent into another based on its partition coefficient Kpc.',
      },
    },
  ],

  /* =========================================================================
     AUTHENTIC CIE 9701 PAPER 4 PAST PAPER PRACTICE (39 Marks · 45 min)
     Q1: 9701/42/M/J/24 Q6(a)–(c) [10 marks]
     Q2: 9701/42/O/N/24 Q3        [19 marks]
     Q3: 9701/42/O/N/21 Q2        [10 marks]
     ========================================================================= */
  pastPaper: {
    paperTitle: 'CH.14 Equilibrium — CIE 9701 Paper 4 Authentic Practice',
    durationMinutes: 45,
    totalMarks: 39,
    questions: [
      /* -----------------------------------------------------------------------
         Q1 — 9701/42/M/J/24 Q6(a)–(c) [10 marks]
         ----------------------------------------------------------------------- */
      {
        id: 'q1-mj24-q6',
        number: 1,
        paperCode: '9701/42/M/J/24 Q6(a)–(c)',
        year: 2024,
        topicTag: {
          zh: '共轭酸碱对 · Ka/pKa · 缓冲溶液',
          en: 'Conjugate Pairs · Ka/pKa · Buffer Solutions',
        },
        totalMarks: 10,
        stemEn:
          'Aqueous solutions of methanoic acid, $\\text{HCOOH}$, and propanoic acid, $\\text{CH}_3\\text{CH}_2\\text{COOH}$, are mixed together. An equilibrium is set up between two conjugate acid–base pairs.',
        stemZh:
          '将甲酸（$\\text{HCOOH}$）水溶液与丙酸（$\\text{CH}_3\\text{CH}_2\\text{COOH}$）水溶液混合，在两对共轭酸碱对之间建立起平衡。',
        parts: [
          {
            id: 'a-i',
            label: '(a)(i)',
            promptEn: 'Define conjugate acid–base pair.',
            promptZh: '定义 conjugate acid–base pair（共轭酸碱对）。',
            marks: 1,
            lines: 2,
            markScheme: [
              {
                code: 'M1',
                en: 'species / molecules / pair that differ (by the presence or absence) of a $\\text{H}^+$ ion / proton',
                zh: '仅相差一个 $\\text{H}^+$ 离子（质子）的两种物种 / 分子对。',
              },
            ],
          },
          {
            id: 'a-ii',
            label: '(a)(ii)',
            promptEn:
              'The $\\pKa$ of $\\text{HCOOH}$ is $3.75$ and of $\\text{CH}_3\\text{CH}_2\\text{COOH}$ is $4.87$. Complete the equation for the Brønsted–Lowry equilibrium between the stronger of these two acids and water.',
            promptZh:
              '$\\text{HCOOH}$ 的 $\\text{p}K_a$ 为 $3.75$，$\\text{CH}_3\\text{CH}_2\\text{COOH}$ 的 $\\text{p}K_a$ 为 $4.87$。写出两者中较强酸与水发生 Brønsted–Lowry 质子转移平衡的完整方程式。',
            marks: 1,
            lines: 2,
            answerPrefix: '…… + H₂O ⇌',
            answerSuffix: '…… + ……',
            markScheme: [
              {
                code: 'M1',
                en: '$\\text{HCOOH} + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_3\\text{O}^+ + \\text{HCOO}^-$',
                zh: '$\\text{HCOOH} + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_3\\text{O}^+ + \\text{HCOO}^-$（$\\text{p}K_a$ 越小酸性越强，故 $\\text{HCOOH}$ 更强）。',
              },
            ],
          },
          {
            id: 'b-i',
            label: '(b)(i)',
            promptEn:
              'Write an expression for the acid dissociation constant, $\\Ka$, for butanoic acid, $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH}$.',
            promptZh: '写出丁酸（$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH}$）的酸解离常数 $K_a$ 表达式。',
            marks: 1,
            lines: 2,
            answerPrefix: 'Ka =',
            markScheme: [
              {
                code: 'M1',
                en: '$\\Ka = \\dfrac{[\\text{H}^+][\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COO}^-]}{[\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH}]}$',
                zh: '使用方括号表示平衡浓度，表达式只含 $\\text{H}^+$、$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COO}^-$ 与 $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH}$。',
              },
            ],
          },
          {
            id: 'b-ii',
            label: '(b)(ii)',
            promptEn:
              'The $\\pKa$ of $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH}$ is $4.82$. A solution of $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH}(aq)$ has a $\\pH$ of $3.25$. Calculate the concentration, in $\\moldm$, of $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH}$ in this solution.',
            promptZh:
              '丁酸的 $\\text{p}K_a = 4.82$。某丁酸水溶液的 $\\text{pH} = 3.25$，计算该溶液中丁酸的浓度（单位 $\\text{mol dm}^{-3}$）。',
            marks: 2,
            lines: 4,
            answerPrefix: 'concentration of CH₃CH₂CH₂COOH =',
            answerSuffix: 'mol dm⁻³',
            markScheme: [
              {
                code: 'M1',
                en: '$\\Ka = 10^{-4.82} = 1.51 \\times 10^{-5}$ OR $[\\text{H}^+] = 10^{-3.25} = 5.62 \\times 10^{-4}$',
                zh: '正确换算 $\\Ka = 10^{-4.82} = 1.51 \\times 10^{-5}$ 或 $[\\text{H}^+] = 10^{-3.25} = 5.62 \\times 10^{-4}\\,\\moldm$。',
              },
              {
                code: 'M2',
                en: '$[\\text{HA}] = (10^{-3.25})^2 \\div (1.51 \\times 10^{-5}) = 0.0209\\,\\moldm$ (accept $0.021 / 0.0209 / 0.02089$, min 2 s.f.)',
                zh: '代入 $[\\text{HA}] = [\\text{H}^+]^2 / \\Ka = 0.0209\\,\\moldm$（$0.02089\\text{–}0.021$ 均给分，至少保留 2 位有效数字）。',
              },
            ],
          },
          {
            id: 'c-i',
            label: '(c)(i)',
            promptEn: 'Define buffer solution.',
            promptZh: '定义 buffer solution（缓冲溶液）。',
            marks: 2,
            lines: 3,
            markScheme: [
              {
                code: 'M1',
                en: 'a solution that resists / opposes / minimises changes in pH',
                zh: '能够抵抗 / 抑制 pH 变化的溶液。',
              },
              {
                code: 'M2',
                en: 'when small amounts of acid / $\\text{H}^+$ and base / alkali / $\\text{OH}^-$ are added to it',
                zh: '当向其中加入**少量**酸（$\\text{H}^+$）和碱（$\\text{OH}^-$）时。',
              },
            ],
          },
          {
            id: 'c-ii',
            label: '(c)(ii)',
            promptEn:
              'A buffer solution containing a mixture of $\\text{CH}_3\\text{COOH}$ and $\\text{CH}_3\\text{COONa}$ is prepared as follows. A solution of $600\\,\\text{cm}^3$ of $\\text{CH}_3\\text{COOH}$ is mixed with $400\\,\\text{cm}^3$ of $0.125\\,\\moldm$ $\\text{CH}_3\\text{COONa}$. The buffer solution has $\\pH\\,5.70$. The $\\Ka$ of $\\text{CH}_3\\text{COOH}$ is $1.78 \\times 10^{-5}\\,\\moldm$. Calculate the initial concentration, in $\\moldm$, of $\\text{CH}_3\\text{COOH}$ used.',
            promptZh:
              '将 $600\\,\\text{cm}^3$ $\\text{CH}_3\\text{COOH}$ 溶液与 $400\\,\\text{cm}^3$ $0.125\\,\\text{mol dm}^{-3}$ $\\text{CH}_3\\text{COONa}$ 溶液混合配制缓冲液，测得混合液 $\\text{pH} = 5.70$（$\\text{CH}_3\\text{COOH}$ 的 $K_a = 1.78 \\times 10^{-5}\\,\\text{mol dm}^{-3}$）。计算所用 $\\text{CH}_3\\text{COOH}$ 溶液的**初始浓度**（单位 $\\text{mol dm}^{-3}$）。',
            marks: 3,
            lines: 5,
            answerPrefix: 'concentration of CH₃COOH =',
            answerSuffix: 'mol dm⁻³',
            markScheme: [
              {
                code: 'M1',
                en: 'Method 1: $[\\text{H}^+] = 10^{-5.70} = 1.995 \\times 10^{-6}\\,\\moldm$ (or $2.00 \\times 10^{-6}$). Method 2: $\\pKa = -\\log_{10}(1.78 \\times 10^{-5}) = 4.75$',
                zh: '方法一求 $[\\text{H}^+] = 10^{-5.70} = 1.995 \\times 10^{-6}\\,\\moldm$（保留中间精度）；或方法二求 $\\pKa = 4.75$。',
              },
              {
                code: 'M2',
                en: 'Method 1: $n(\\text{CH}_3\\text{COONa}) = 0.400 \\times 0.125 = 0.0500\\,\\text{mol}$; $n(\\text{CH}_3\\text{COOH})_{\\text{eq}} = (0.0500 \\times 1.995 \\times 10^{-6}) \\div (1.78 \\times 10^{-5}) = 5.60 \\times 10^{-3}\\,\\text{mol}$. Method 2: $5.70 = 4.75 + \\log_{10}(0.0500 / 0.600x)$',
                zh: '算出盐的物质的量 $0.0500\\,\\text{mol}$，代入缓冲方程得 $n(\\text{CH}_3\\text{COOH}) = (0.0500 \\times 1.995 \\times 10^{-6}) \\div (1.78 \\times 10^{-5}) = 5.60 \\times 10^{-3}\\,\\text{mol}$。',
              },
              {
                code: 'M3',
                en: '$[\\text{CH}_3\\text{COOH}]_{\\text{initial}} = 5.60 \\times 10^{-3} \\div 0.600 = 0.00934\\,\\moldm$ (accept $0.00933\\text{–}0.00937$, min 2 s.f.)',
                zh: '除以原体积 $0.600\\,\\text{dm}^3$ 还原初始浓度：$0.00934\\,\\moldm$（$0.00933\\text{–}0.00937$ 均给分）。',
              },
            ],
            examinerNote: {
              zh: '本题最常见丢分点是算出混合液中浓度（总体积 $1.00\\,\\text{dm}^3$，即 $5.60 \\times 10^{-3}\\,\\text{mol dm}^{-3}$）后忘记除以原乙酸体积 $0.600\\,\\text{dm}^3$。',
              en: 'Watch the final step: $5.60 \\times 10^{-3}\\,\\text{mol}$ was contained in $600\\,\\text{cm}^3$ before mixing, so divide by $0.600\\,\\text{dm}^3$ to recover the initial concentration.',
            },
          },
        ],
      },

      /* -----------------------------------------------------------------------
         Q2 — 9701/42/O/N/24 Q3 [19 marks — Complete Authentic Question]
         ----------------------------------------------------------------------- */
      {
        id: 'q2-on24-q3',
        number: 2,
        paperCode: '9701/42/O/N/24 Q3',
        year: 2024,
        topicTag: {
          zh: 'Ksp · pH 与 Kw 联动 · 同离子效应 · 缓冲液综合',
          en: 'Ksp · pH–Kw Link · Common Ion Effect · Buffers',
        },
        totalMarks: 19,
        stemEn:
          'This question investigates the aqueous equilibria of calcium hydroxide, Group 2 sulfates, and ethanoic acid buffer mixtures at $298\\,\\text{K}$.',
        stemZh: '本题综合考查 298 K 下氢氧化钙溶解平衡、第 2 族硫酸盐溶解度以及乙酸缓冲体系。',
        parts: [
          {
            id: 'a-i',
            label: '(a)(i)',
            promptEn:
              'The $\\pH$ of a saturated solution of calcium hydroxide is $12.35$ at $298\\,\\text{K}$. Show that the concentration of hydroxide ions in a saturated solution of calcium hydroxide is $0.0224\\,\\moldm$ at $298\\,\\text{K}$.',
            promptZh:
              '298 K 时饱和氢氧化钙溶液的 $\\text{pH} = 12.35$。证明该饱和溶液中氢氧根离子浓度为 $0.0224\\,\\text{mol dm}^{-3}$。',
            marks: 2,
            lines: 3,
            markScheme: [
              {
                code: 'M1',
                en: '$[\\text{H}^+] = 10^{-12.35} = 4.47 \\times 10^{-13}\\,\\moldm$ (OR $\\text{pOH} = 14.00 - 12.35 = 1.65$)',
                zh: '求出 $[\\text{H}^+] = 10^{-12.35} = 4.47 \\times 10^{-13}\\,\\moldm$（或 $\\text{pOH} = 1.65$）。',
              },
              {
                code: 'M2',
                en: '$[\\text{OH}^-] = \\dfrac{\\Kw}{4.47 \\times 10^{-13}} = \\dfrac{1.00 \\times 10^{-14}}{4.47 \\times 10^{-13}} = 0.0224\\,\\moldm$ (OR $[\\text{OH}^-] = 10^{-1.65} = 0.0224\\,\\moldm$)',
                zh: '利用 $\\Kw = 1.00 \\times 10^{-14}$ 算出 $[\\text{OH}^-] = 0.0224\\,\\moldm$（Show that 题必须写出清晰代数步骤）。',
              },
            ],
          },
          {
            id: 'a-ii',
            label: '(a)(ii)',
            promptEn:
              'Use data given in (i) to calculate the solubility product, $\\Ksp$, of calcium hydroxide at $298\\,\\text{K}$. Include the units of $\\Ksp$ in your answer.',
            promptZh: '利用 (i) 中数据计算 298 K 时氢氧化钙的溶度积 $K_{sp}$，并写出单位。',
            marks: 3,
            lines: 4,
            answerPrefix: 'Ksp =',
            answerSuffix: 'units ……',
            markScheme: [
              {
                code: 'M1',
                en: '$\\Ksp = [\\text{Ca}^{2+}][\\text{OH}^-]^2 = (0.0112)(0.0224)^2$',
                zh: '正确写出表达式及 $[\\text{Ca}^{2+}] = \\tfrac{1}{2}[\\text{OH}^-] = 0.0112\\,\\moldm$。',
              },
              {
                code: 'M2',
                en: '$\\Ksp = 5.62 \\times 10^{-6}$',
                zh: '计算数值正确：$5.62 \\times 10^{-6}$。',
              },
              {
                code: 'M3',
                en: 'units: $\\text{mol}^3\\,\\text{dm}^{-9}$',
                zh: '单位正确：$\\text{mol}^3\\,\\text{dm}^{-9}$。',
              },
            ],
          },
          {
            id: 'a-iii',
            label: '(a)(iii)',
            promptEn:
              'A spatula measure of solid calcium chloride is stirred into a sample of saturated calcium hydroxide solution. All of the calcium chloride dissolves. Describe one other observation that would be made and give an estimated value of the $\\pH$ of the solution obtained. Explain both your answers.',
            promptZh:
              '向饱和氢氧化钙溶液中加入一药匙固体氯化钙并搅拌，氯化钙全部溶解。描述另一实验现象，给出所得溶液的估计 pH，并解释两个答案。',
            marks: 3,
            lines: 5,
            answerPrefix: 'observation / pH / explanation:',
            markScheme: [
              {
                code: 'M1',
                en: 'white solid / white precipitate AND estimated $\\pH$ between $7.01$ and $12.34$',
                zh: '现象为生成白色固体 / 白色沉淀，且估计 $\\text{pH}$ 介于 $7.01$ 与 $12.34$ 之间（仍呈碱性但低于原 $12.35$）。',
              },
              {
                code: 'M2',
                en: 'common ion effect (adding $\\text{Ca}^{2+}$ shifts $\\text{Ca(OH)}_2(s) \\rightleftharpoons \\text{Ca}^{2+} + 2\\text{OH}^-$ left)',
                zh: '指出 common ion effect（加入共同离子 $\\text{Ca}^{2+}$ 使溶解平衡左移）。',
              },
              {
                code: 'M3',
                en: 'hydroxide ions ($\\text{OH}^-$) are removed by precipitation OR the precipitate formed is $\\text{Ca(OH)}_2$',
                zh: '析出 $\\text{Ca(OH)}_2$ 沉淀消耗了溶液中的 $\\text{OH}^-$，导致 $[\\text{OH}^-]$ 下降、pH 降低。',
              },
            ],
          },
          {
            id: 'a-iv',
            label: '(a)(iv)',
            promptEn:
              'Calcium hydroxide reacts with dilute sulfuric acid to form calcium sulfate. Barium hydroxide behaves in a similar way, forming barium sulfate. Explain why calcium sulfate is more soluble in water than barium sulfate.',
            promptZh:
              '氢氧化钙与稀硫酸反应生成硫酸钙，氢氧化钡类似生成硫酸钡。解释为什么硫酸钙在水中的溶解度大于硫酸钡。（CH.13 综合联考）',
            marks: 3,
            lines: 5,
            markScheme: [
              {
                code: 'M1',
                en: 'lattice energy and hydration energy are both greater (more exothermic) for $\\text{CaSO}_4$ (OR both become less exothermic down Group 2)',
                zh: '$\\text{CaSO}_4$ 的晶格能与水合能绝对值均大于 $\\text{BaSO}_4$（或沿第 2 族向下两者放热均减弱）。',
              },
              {
                code: 'M2',
                en: 'hydration energy decreases more (down the group) / change in hydration energy is the dominant factor',
                zh: '阳离子半径增大使水合能放热减弱幅度大于晶格能（水合能占主导）。',
              },
              {
                code: 'M3',
                en: 'enthalpy change of solution ($\\Delta H_{\\text{sol}}$) is more endothermic for $\\text{BaSO}_4$ (or becomes more endothermic down the group)',
                zh: '因此 $\\text{BaSO}_4$ 的溶解焓 $\\Delta H_{\\text{sol}}$ 更吸热（沿族向下溶解焓更偏正），溶解度更低。',
              },
            ],
            examinerNote: {
              zh: 'CIE Paper 4 典型的 CH.13 + CH.14 跨章衔接：硫酸根离子半径大，阳离子变大对晶格能影响小而对水合能影响大。',
              en: 'Classic CH.13 + CH.14 synoptic link: large $\\text{SO}_4^{2-}$ dampens lattice energy change down Group 2, so the drop in $\\Delta H_{\\text{hyd}}(\\text{M}^{2+})$ dominates.',
            },
          },
          {
            id: 'b-i',
            label: '(b)(i)',
            promptEn:
              'Some solid calcium is added to an excess of aqueous ethanoic acid, $\\text{CH}_3\\text{COOH}$, and left until all the calcium has reacted. The resulting mixture, mixture D, contains no undissolved solids. Write an equation for the reaction of calcium with $\\text{CH}_3\\text{COOH}$.',
            promptZh:
              '将少量固体钙加入过量乙酸水溶液中直至完全反应，得到无未溶固体的混合液 D。写出钙与 $\\text{CH}_3\\text{COOH}$ 反应的化学方程式。',
            marks: 1,
            lines: 2,
            markScheme: [
              {
                code: 'M1',
                en: '$\\text{Ca} + 2\\text{CH}_3\\text{COOH} \\to \\text{Ca(CH}_3\\text{COO)}_2 + \\text{H}_2$',
                zh: '正确配平并写出乙酸钙化学式 $\\text{Ca(CH}_3\\text{COO)}_2$（或 $(\\text{CH}_3\\text{COO})_2\\text{Ca}$）与 $\\text{H}_2$。',
              },
            ],
          },
          {
            id: 'b-ii',
            label: '(b)(ii)',
            promptEn:
              'Use formulae of molecules and ions to identify two conjugate acid–base pairs present in mixture D. Pair 1 should consist of organic species.',
            promptZh: '用分子和离子化学式写出混合液 D 中的两对共轭酸碱对（Pair 1 为有机物种）。',
            marks: 2,
            lines: 3,
            answerPrefix: 'pair 1 (acid / base) & pair 2 (acid / base):',
            markScheme: [
              {
                code: 'M1',
                en: 'Pair 1: $\\text{CH}_3\\text{COOH}$ (conjugate acid) and $\\text{CH}_3\\text{COO}^-$ (conjugate base)',
                zh: 'Pair 1：共轭酸 $\\text{CH}_3\\text{COOH}$，共轭碱 $\\text{CH}_3\\text{COO}^-$。',
              },
              {
                code: 'M2',
                en: 'Pair 2: $\\text{H}_3\\text{O}^+$ (conjugate acid) and $\\text{H}_2\\text{O}$ (conjugate base) OR $\\text{H}_2\\text{O}$ (conjugate acid) and $\\text{OH}^-$ (conjugate base)',
                zh: 'Pair 2：$\\text{H}_3\\text{O}^+ / \\text{H}_2\\text{O}$ 或 $\\text{H}_2\\text{O} / \\text{OH}^-$ 均可。',
              },
            ],
          },
          {
            id: 'b-iii',
            label: '(b)(iii)',
            promptEn: 'Write the expression for the $\\Ka$ of $\\text{CH}_3\\text{COOH}$.',
            promptZh: '写出 $\\text{CH}_3\\text{COOH}$ 的 $K_a$ 表达式。',
            marks: 1,
            lines: 2,
            answerPrefix: 'Ka =',
            markScheme: [
              {
                code: 'M1',
                en: '$\\Ka = \\dfrac{[\\text{H}^+][\\text{CH}_3\\text{COO}^-]}{[\\text{CH}_3\\text{COOH}]}$',
                zh: '正确写出含方括号的平衡浓度比值表达式。',
              },
            ],
          },
          {
            id: 'b-iv',
            label: '(b)(iv)',
            promptEn:
              'The concentration of calcium ethanoate, $(\\text{CH}_3\\text{COO})_2\\text{Ca}$, in mixture D is $0.394\\,\\moldm$. The concentration of $\\text{CH}_3\\text{COOH}$ in mixture D is $0.270\\,\\moldm$. The $\\Ka$ of $\\text{CH}_3\\text{COOH}$ is $1.74 \\times 10^{-5}\\,\\moldm$ at $298\\,\\text{K}$. Calculate the $\\pH$ of mixture D.',
            promptZh:
              '混合液 D 中乙酸钙 $(\\text{CH}_3\\text{COO})_2\\text{Ca}$ 浓度为 $0.394\\,\\text{mol dm}^{-3}$，$\\text{CH}_3\\text{COOH}$ 浓度为 $0.270\\,\\text{mol dm}^{-3}$，298 K 下 $K_a = 1.74 \\times 10^{-5}\\,\\text{mol dm}^{-3}$。计算混合液 D 的 pH。',
            marks: 2,
            lines: 4,
            answerPrefix: 'pH =',
            markScheme: [
              {
                code: 'M1',
                en: '$[\\text{CH}_3\\text{COO}^-] = 2 \\times 0.394 = 0.788\\,\\moldm$; $[\\text{H}^+] = \\dfrac{1.74 \\times 10^{-5} \\times 0.270}{0.788} = 5.96 \\times 10^{-6}\\,\\moldm$',
                zh: '关键乘 2：$[\\text{CH}_3\\text{COO}^-] = 0.788\\,\\moldm$，解得 $[\\text{H}^+] = 5.96 \\times 10^{-6}\\,\\moldm$。',
              },
              {
                code: 'M2',
                en: '$\\pH = -\\log_{10}(5.96 \\times 10^{-6}) = 5.22$',
                zh: '取负对数得 $\\pH = 5.22$。',
              },
            ],
            examinerNote: {
              zh: '本题最大陷阱：每摩尔 $(\\text{CH}_3\\text{COO})_2\\text{Ca}$ 电离出 **2 摩尔** $\\text{CH}_3\\text{COO}^-$！若漏乘 2 会错算为 $\\text{pH} = 4.92$。',
              en: 'Key trap: $1\\,\\text{mol}$ of $(\\text{CH}_3\\text{COO})_2\\text{Ca}$ releases $2\\,\\text{mol}$ of $\\text{CH}_3\\text{COO}^-$; omitting the factor of 2 gives the wrong answer 4.92.',
            },
          },
          {
            id: 'b-v',
            label: '(b)(v)',
            promptEn: 'Write two equations to show how mixture D can act as a buffer solution.',
            promptZh: '写出两个化学方程式，说明混合液 D 如何起缓冲溶液的作用。',
            marks: 2,
            lines: 3,
            answerPrefix: 'equation 1 & equation 2:',
            markScheme: [
              {
                code: 'M1',
                en: '$\\text{CH}_3\\text{COO}^- + \\text{H}^+ \\to \\text{CH}_3\\text{COOH}$ (OR $\\text{Ca(CH}_3\\text{COO)}_2 + 2\\text{H}^+ \\to 2\\text{CH}_3\\text{COOH} + \\text{Ca}^{2+}$)',
                zh: '加少量酸时共轭碱吸收 $\\text{H}^+$：$\\text{CH}_3\\text{COO}^- + \\text{H}^+ \\to \\text{CH}_3\\text{COOH}$。',
              },
              {
                code: 'M2',
                en: '$\\text{CH}_3\\text{COOH} + \\text{OH}^- \\to \\text{CH}_3\\text{COO}^- + \\text{H}_2\\text{O}$',
                zh: '加少量碱时弱酸中和 $\\text{OH}^-$：$\\text{CH}_3\\text{COOH} + \\text{OH}^- \\to \\text{CH}_3\\text{COO}^- + \\text{H}_2\\text{O}$。',
              },
            ],
          },
        ],
      },

      /* -----------------------------------------------------------------------
         Q3 — 9701/42/O/N/21 Q2 [10 marks — Complete Authentic Question]
         ----------------------------------------------------------------------- */
      {
        id: 'q3-on21-q2',
        number: 3,
        paperCode: '9701/42/O/N/21 Q2',
        year: 2021,
        topicTag: {
          zh: '分配系数 Kpc · 溶剂萃取 · PbI₂ 溶度积与同离子效应',
          en: 'Partition Coefficient Kpc · Extraction · PbI₂ Ksp & Common Ion',
        },
        totalMarks: 10,
        stemEn:
          'Ethoxyethane, $\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$, can dissolve both in water and in octan-1-ol. The expression and numerical value for the partition coefficient of ethoxyethane between water and octan-1-ol are given. Water and octan-1-ol are immiscible.',
        stemZh:
          '乙醚（$\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$）既能溶于水也能溶于辛-1-醇。水与辛-1-醇互不相溶，20 °C 时乙醚在辛-1-醇与水之间的分配系数表达式与数值如下。',
        stemEquationTex:
          '\\Kpc = \\frac{\\text{concentration of } \\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5 \\text{ in octan-1-ol}}{\\text{concentration of } \\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5 \\text{ in water}} = 6.760 \\quad \\text{at } 20\\,^\\circ\\text{C}',
        stemFigure: {
          id: 'fig-q3-funnel',
          label: 'Fig. 3.1',
          captionEn: 'Immiscible octan-1-ol (upper) and aqueous (lower) layers in a separating funnel at 20 °C.',
          captionZh: '20 °C 下分液漏斗中互不相溶的辛-1-醇（上层）与水相（下层）。',
          svg: SEPARATING_FUNNEL_SVG,
        },
        parts: [
          {
            id: 'a',
            label: '(a)',
            promptEn:
              'In an experiment, octan-1-ol at $20\\,^\\circ\\text{C}$ is added to a solution of ethoxyethane in water at $20\\,^\\circ\\text{C}$. The mixture is analysed immediately and a value of $\\Kpc$ is calculated. The calculation is performed correctly; the value calculated is $5.625$. Explain why the value calculated is less than $6.760$.',
            promptZh:
              '实验中将 20 °C 辛-1-醇加入 20 °C 乙醚水溶液中并**立即**测定，计算过程无误但所得数值为 $5.625$。解释为什么测得数值小于 $6.760$。',
            marks: 2,
            lines: 3,
            markScheme: [
              {
                code: 'M1',
                en: 'equilibrium has not yet been established / mixture is not at equilibrium',
                zh: '两相分配尚未达到动态平衡（not yet at equilibrium）。',
              },
              {
                code: 'M2',
                en: 'concentration of ethoxyethane in water is too high OR concentration in octan-1-ol is too low (owtte)',
                zh: '乙醚尚未充分转移至有机相，水相浓度偏高（或辛-1-醇相浓度偏低），导致比值偏小。',
              },
            ],
          },
          {
            id: 'b-i',
            label: '(b)(i)',
            promptEn:
              'A second experiment is performed and the value of $\\Kpc$ is found to be $6.760$. The concentration of ethoxyethane in the octan-1-ol layer is $7.62\\,\\text{g dm}^{-3}$. Calculate the concentration, in $\\text{g dm}^{-3}$, of ethoxyethane in the aqueous layer.',
            promptZh:
              '第二次实验测得 $K_{pc} = 6.760$，辛-1-醇层中乙醚浓度为 $7.62\\,\\text{g dm}^{-3}$。计算水层中乙醚的浓度（单位 $\\text{g dm}^{-3}$）。',
            marks: 1,
            lines: 2,
            answerSuffix: 'g dm⁻³',
            markScheme: [
              {
                code: 'M1',
                en: '$7.62 \\div 6.760 = 1.13\\,\\text{g dm}^{-3}$ (accept $1.1 / 1.13 / 1.127 / 1.1272$)',
                zh: '$[\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5]_{\\text{aq}} = 7.62 \\div 6.760 = 1.13\\,\\text{g dm}^{-3}$。',
              },
            ],
          },
          {
            id: 'b-ii',
            label: '(b)(ii)',
            promptEn:
              '$100\\,\\text{cm}^3$ of the octan-1-ol layer is taken and shaken with $100\\,\\text{cm}^3$ of water. Calculate the maximum amount, in $\\text{mol}$, of ethoxyethane that can be extracted into the water.',
            promptZh:
              '取出 $100\\,\\text{cm}^3$ 上述辛-1-醇层与 $100\\,\\text{cm}^3$ 纯水充分振荡。计算最多可萃取进入水层的乙醚**物质的量**（单位 $\\text{mol}$）。',
            marks: 3,
            lines: 5,
            answerSuffix: 'mol',
            markScheme: [
              {
                code: 'M1',
                en: 'initial mass in $100\\,\\text{cm}^3$ octan-1-ol $= 0.762\\,\\text{g}$; $6.760 = \\dfrac{0.762 - x}{x}$',
                zh: '$100\\,\\text{cm}^3$ 辛-1-醇含乙醚 $0.762\\,\\text{g}$，两相等体积列出 $6.760 = (0.762 - x)/x$。',
              },
              {
                code: 'M2',
                en: '$7.760x = 0.762 \\implies x = 0.0982\\,\\text{g}$',
                zh: '解得进入水层的乙醚质量 $x = 0.0982\\,\\text{g}$。',
              },
              {
                code: 'M3',
                en: '$M_r(\\text{C}_4\\text{H}_{10}\\text{O}) = 74.0$; $n = 0.0982 \\div 74.0 = 1.33 \\times 10^{-3}\\,\\text{mol}$ (accept $0.0013 / 0.00133\\,\\text{mol}$)',
                zh: '除以乙醚相对分子质量 $74.0$ 得 $0.00133\\,\\text{mol}$（$1.33 \\times 10^{-3}\\,\\text{mol}$）。',
              },
            ],
            examinerNote: {
              zh: '注意题干要求的单位是 **mol** 而非 g！求得 $0.0982\\,\\text{g}$ 后务必除以 $M_r(\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5) = 74.0$。',
              en: 'Read the unit line carefully: the prompt asks for amount in mol, so divide $0.0982\\,\\text{g}$ by $M_r = 74.0$.',
            },
          },
          {
            id: 'c-i',
            label: '(c)(i)',
            promptEn:
              'An aqueous solution of lead(II) nitrate is mixed with an aqueous solution of sodium iodide. A yellow precipitate of lead(II) iodide is formed and is filtered out, leaving solution X. The concentration of $\\text{Pb}^{2+}$ in solution X is $5.68 \\times 10^{-3}\\,\\moldm$. The concentration of $\\text{I}^-$ in solution X is $4.20 \\times 10^{-4}\\,\\moldm$. Use these data to calculate a value for the solubility product, $\\Ksp$, of lead(II) iodide. State the units of $\\Ksp$.',
            promptZh:
              '将硝酸铅(II)水溶液与碘化钠水溶液混合，过滤除去黄色碘化铅(II)沉淀后得到饱和滤液 X。测得滤液 X 中 $[\\text{Pb}^{2+}] = 5.68 \\times 10^{-3}\\,\\text{mol dm}^{-3}$，$[\\text{I}^-] = 4.20 \\times 10^{-4}\\,\\text{mol dm}^{-3}$。计算碘化铅(II)的 $K_{sp}$ 并写出单位。',
            marks: 2,
            lines: 4,
            answerPrefix: 'Ksp =',
            answerSuffix: 'units = ……',
            markScheme: [
              {
                code: 'M1',
                en: '$\\Ksp = [\\text{Pb}^{2+}][\\text{I}^-]^2 = (5.68 \\times 10^{-3})(4.20 \\times 10^{-4})^2 = 1.00 \\times 10^{-9}$ (accept $1.0 \\times 10^{-9}$)',
                zh: '直接代入滤液中实测离子浓度（无需再乘 2！）：$(5.68 \\times 10^{-3})(4.20 \\times 10^{-4})^2 = 1.00 \\times 10^{-9}$。',
              },
              {
                code: 'M2',
                en: 'units: $\\text{mol}^3\\,\\text{dm}^{-9}$',
                zh: '单位：$\\text{mol}^3\\,\\text{dm}^{-9}$。',
              },
            ],
            examinerNote: {
              zh: '数据读取要点：滤液 X 由两种非等计量盐混合过滤得到，题干已直接给出平衡浓度 $[\\text{Pb}^{2+}]$ 与 $[\\text{I}^-]$，直接代入 $[\\text{Pb}^{2+}][\\text{I}^-]^2$ 按化学式平方计算即可。',
              en: 'Since $[\\text{Pb}^{2+}]$ and $[\\text{I}^-]$ in filtrate X are given directly, substitute them straight into $[\\text{Pb}^{2+}][\\text{I}^-]^2$ without doubling $[\\text{I}^-]$.',
            },
          },
          {
            id: 'c-ii',
            label: '(c)(ii)',
            promptEn:
              'Potassium iodide is very soluble in water. Describe and explain what is seen if a few drops of saturated potassium iodide solution are added to a portion of solution X.',
            promptZh: '碘化钾易溶于水。描述并解释向一份滤液 X 中滴加几滴饱和碘化钾溶液时的现象。',
            marks: 2,
            lines: 3,
            markScheme: [
              {
                code: 'M1',
                en: 'yellow precipitate / yellow solid / yellow crystals (formed)',
                zh: '生成黄色沉淀 / 黄色固体 / 黄色晶体（$\\text{PbI}_2$）。',
              },
              {
                code: 'M2',
                en: 'common ion effect OR $\\Ksp$ has been exceeded (increased $[\\text{I}^-]$ shifts equilibrium left)',
                zh: '同离子效应（common ion effect），$[\\text{I}^-]$ 增大使离子积超过 $K_{sp}$，平衡左移析出 $\\text{PbI}_2$。',
              },
            ],
          },
        ],
      },
    ],
  },
};
