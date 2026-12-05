import type { ChapterData } from '../types/chemistry';
import { CH14_GLOSSARY } from './glossaryChapters';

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
    zh: '这一章带你吃透 CIE Topic 25 的定量平衡体系：从质子转移与 {{term:conjugate-acid-base-pair}} 出发，理顺 {{term:ph}}、{{term:ionic-product-of-water|Kw}}、{{term:acid-dissociation-constant|Ka}} 与 {{term:pka}} 的计算思路；拆解 {{term:buffer-solution}} 的抗酸碱机理、人体血液缓冲和滴定曲线；再延伸到难溶盐的 {{term:solubility-product}}（{{term:common-ion-effect}}）以及两相 {{term:partition-coefficient}} 下的 {{term:solvent-extraction}}。',
    en: 'A quantitative treatment of CIE Topic 25 equilibria: Brønsted–Lowry {{term:conjugate-acid-base-pair|conjugate acid–base pairs}}, {{term:ph|pH}}, {{term:ionic-product-of-water|Kw}}, {{term:acid-dissociation-constant|Ka}} and {{term:pka|pKa}}; {{term:buffer-solution|buffer solutions}}, physiological pH control and titration curves; sparingly soluble salt equilibria via {{term:solubility-product|Ksp}} and the {{term:common-ion-effect|common ion effect}}; and liquid–liquid extraction governed by the {{term:partition-coefficient|partition coefficient}} (Kpc).',
  },
  syllabusObjectives: [
    {
      zh: '25.1.1–25.1.2 理解并使用 {{term:bronsted-lowry-acid}}、{{term:bronsted-lowry-base}} 与 {{term:conjugate-acid-base-pair}} 概念，在质子转移平衡（含 {{term:amphiprotic}}）中准确找出两对 {{term:conjugate-acid-base-pair}}。',
      en: '25.1.1–25.1.2 Understand and use conjugate acid, conjugate base and conjugate acid–base pair, identifying both pairs in proton-transfer equilibria.',
    },
    {
      zh: '25.1.3–25.1.4 掌握 {{term:ph}}、{{term:acid-dissociation-constant|Ka}}、{{term:pka}} 与 {{term:ionic-product-of-water|Kw}} 的数学定义，计算 {{term:strong-acid}}、{{term:strong-base|strong alkali}} 与 {{term:weak-acid}} 溶液的 $[\\text{H}^+]$ 和 {{term:ph}}。',
      en: '25.1.3–25.1.4 Define mathematically pH, Ka, pKa and Kw, and calculate [H⁺(aq)] and pH for strong acids, strong alkalis and weak acids.',
    },
    {
      zh: '25.1.5–25.1.6 & AS 7.2.9–7.2.10 定义 {{term:buffer-solution}}，说明 {{term:acidic-buffer}}、{{term:basic-buffer}} 与血液 $\\text{HCO}_3^-/\\text{H}_2\\text{CO}_3$ 的配制、抗酸碱方程式和 pH 计算；解读滴定曲线（{{term:buffer-region}}、{{term:half-equivalence-point}}、{{term:equivalence-point}}）并选配 {{term:indicator}}。',
      en: '25.1.5–25.1.6 & AS 7.2.9–7.2.10 Define and calculate buffer pH, explain acidic/basic and blood HCO₃⁻/H₂CO₃ buffering with equations, interpret titration curves, and select suitable indicators.',
    },
    {
      zh: '25.1.7–25.1.10 理解 {{term:solubility-product}}（$K_{sp}$），写出不同计量比难溶盐的 $K_{sp}$ 表达式与单位；在 {{term:solubility}} 与 $K_{sp}$ 间互算；利用 {{term:ionic-product}}（$Q$）与 {{term:common-ion-effect}} 判定沉淀并计算同离子 {{term:solubility}}。',
      en: '25.1.7–25.1.10 Write Ksp expressions and units, interconvert solubility and Ksp, predict precipitation via ionic product Q, and explain and calculate the common ion effect.',
    },
    {
      zh: '25.2.1–25.2.3 定义 {{term:partition-coefficient}}（$K_{pc}$），依据溶质极性与 {{term:hydrogen-bonding}} 解释其在 {{term:immiscible-solvents}} 中的分配差异，并完成单次与多次 {{term:solvent-extraction}} 定量计算。',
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
        zh: '先搞懂 Brønsted–Lowry 质子转移和 {{term:conjugate-acid-base-pair}} 的找法，再用 {{term:ionic-product-of-water|Kw}}、{{term:acid-dissociation-constant|Ka}} 与 {{term:pka}}，顺手拿下 {{term:strong-acid}}、{{term:strong-base|strong alkali}} 和 {{term:weak-acid}} 溶液的 $[\\text{H}^+]$ 与 {{term:ph}} 计算。',
        en: 'Identify Brønsted–Lowry conjugate pairs including amphiprotic ions, and compute [H⁺] and pH for strong acids, strong alkalis and weak acids using Kw, Ka and pKa.',
      },
      estimatedMinutes: 25,
      blocks: [
        {
          type: 'prose',
          heading: {
            zh: 'Brønsted–Lowry 质子转移与 {{term:conjugate-acid-base-pair}}',
            en: 'Brønsted–Lowry Proton Transfer & Conjugate Pairs',
          },
          paragraphs: [
            {
              zh: '看酸碱反应，其实只需盯紧一颗 $\\text{H}^+$ 质子的去向：它从 {{term:bronsted-lowry-acid}} 交给 {{term:bronsted-lowry-base}}，一来一回就搭起可逆平衡。',
              en: 'To follow any Brønsted–Lowry reaction, just track a single proton ($\\text{H}^+$) moving from a {{term:bronsted-lowry-acid}} to a {{term:bronsted-lowry-base}}:',
            },
          ],
          bullets: [
            {
              zh: '**{{term:conjugate-acid-base-pair|Conjugate acid–base pair}}**：平衡里只差一颗 $\\text{H}^+$ 的“搭档”；记住一个小规律——共轭酸永远多一个 $\\text{H}^+$、电荷高 $+1$。',
              en: '**{{term:conjugate-acid-base-pair|Conjugate acid–base pair}}**: Two partners differing by one $\\text{H}^+$ (the conjugate acid always has one extra $\\text{H}^+$ and $+1$ higher charge).',
            },
            {
              zh: '**{{term:amphiprotic|Amphiprotic species}}**：$\\text{H}_2\\text{O}$、$\\text{HCO}_3^-$、$\\text{H}_2\\text{PO}_4^-$、$\\text{HPO}_4^{2-}$ 是“能给也能收”的双面手，既能作 {{term:bronsted-lowry-acid}} 给质子，也能作 {{term:bronsted-lowry-base}} 收质子。',
              en: '**{{term:amphiprotic|Amphiprotic species}}**: Versatile species such as $\\text{H}_2\\text{O}$, $\\text{HCO}_3^-$, $\\text{H}_2\\text{PO}_4^-$ and $\\text{HPO}_4^{2-}$ can both donate and accept $\\text{H}^+$.',
            },
            {
              zh: '**磷酸阶梯共轭链**：沿 $\\text{H}_3\\text{PO}_4 \\rightleftharpoons \\text{H}_2\\text{PO}_4^- \\rightleftharpoons \\text{HPO}_4^{2-} \\rightleftharpoons \\text{PO}_4^{3-}$ 每步少一颗 $\\text{H}^+$；$\\text{H}_2\\text{PO}_4^-$ 配对 $\\text{H}_3\\text{PO}_4$（酸）/ $\\text{HPO}_4^{2-}$（碱），$\\text{HPO}_4^{2-}$ 配对 $\\text{H}_2\\text{PO}_4^-$ / $\\text{PO}_4^{3-}$。',
              en: '**Phosphoric conjugate ladder**: Along $\\text{H}_3\\text{PO}_4 \\rightleftharpoons \\text{H}_2\\text{PO}_4^- \\rightleftharpoons \\text{HPO}_4^{2-} \\rightleftharpoons \\text{PO}_4^{3-}$, $\\text{H}_2\\text{PO}_4^-$ pairs with $\\text{H}_3\\text{PO}_4$ (acid) and $\\text{HPO}_4^{2-}$ (base), while $\\text{HPO}_4^{2-}$ pairs with $\\text{H}_2\\text{PO}_4^-$ and $\\text{PO}_4^{3-}$.',
            },
            {
              zh: '**两种酸相遇谁当碱？**：更强酸把 $\\text{H}^+$ 塞给较弱酸，让后者作 {{term:bronsted-lowry-base}} 生成 $\\text{RCOOH}_2^+$（如 $\\text{H}_2\\text{SO}_3 + \\text{CH}_3\\text{COOH} \\rightleftharpoons \\text{HSO}_3^- + \\text{CH}_3\\text{COOH}_2^+$；$\\text{HNO}_3 + \\text{HCOOH} \\rightleftharpoons \\text{NO}_3^- + \\text{HCOOH}_2^+$）。',
              en: '**Weak acid as proton acceptor in two-acid mixtures**: A stronger acid protonates a weaker acid to form $\\text{RCOOH}_2^+$ (e.g. $\\text{H}_2\\text{SO}_3 + \\text{CH}_3\\text{COOH} \\rightleftharpoons \\text{HSO}_3^- + \\text{CH}_3\\text{COOH}_2^+$ and $\\text{HNO}_3 + \\text{HCOOH} \\rightleftharpoons \\text{NO}_3^- + \\text{HCOOH}_2^+$).',
            },
          ],
        },
        {
          type: 'definition',
          id: 'def-bronsted-lowry',
          term: 'Brønsted–Lowry Acid & Base',
          en: 'A Brønsted–Lowry acid is a proton donor, and a Brønsted–Lowry base is a proton acceptor.',
          zh: '{{term:bronsted-lowry-acid}} 是质子（$\\text{H}^+$）给体；{{term:bronsted-lowry-base}} 是质子（$\\text{H}^+$）受体。',
          keywords: ['proton donor', 'proton acceptor'],
          equationTex: '\\text{HA}(aq) + \\text{B}(aq) \\rightleftharpoons \\text{A}^-(aq) + \\text{BH}^+(aq)',
          examNote: {
            zh: '写 {{term:weak-acid}} 或 {{term:weak-base}} 的平衡方程式时记得用可逆号 $\\rightleftharpoons$；Brønsted–Lowry 定义只盯质子（$\\text{H}^+$）转移。',
            en: 'Write reversible arrows ($\\rightleftharpoons$) for weak acid–base equilibria; Brønsted–Lowry definitions specifically track proton ($\\text{H}^+$) transfer.',
          },
        },
        {
          type: 'definition',
          id: 'def-conjugate-pair',
          term: 'Conjugate Acid–Base Pair',
          en: 'A conjugate acid–base pair consists of two species that differ by the presence or absence of a single proton (H⁺ ion).',
          zh: '{{term:conjugate-acid-base-pair}} 指仅相差一个质子（$\\text{H}^+$）的两种化学物种（共轭酸比共轭碱多一个 $\\text{H}^+$）。',
          keywords: ['two species', 'differ', 'single proton', 'H⁺ ion'],
          equationTex: '\\underbrace{\\text{NH}_3}_{\\text{base}_1} + \\underbrace{\\text{H}_2\\text{O}}_{\\text{acid}_2} \\rightleftharpoons \\underbrace{\\text{NH}_4^+}_{\\text{acid}_1} + \\underbrace{\\text{OH}^-}_{\\text{base}_2}',
          examNote: {
            zh: 'CIE 真题里很常考 1 分填表题：找 {{term:conjugate-acid-base-pair}} 时，把多一颗 $\\text{H}^+$ 且电荷高 $+1$ 的那一边填进 conjugate acid 栏就稳了。',
            en: 'In Paper 4 tables, place the species with one extra H⁺ (and +1 higher charge) in the conjugate acid column.',
          },
        },
        {
          type: 'table',
          caption: {
            zh: '常见 {{term:conjugate-acid-base-pair}} 与 {{term:amphiprotic}} 速查',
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
            [
              { zh: '$\\text{HNO}_3 + \\text{HCOOH} \\rightleftharpoons \\text{NO}_3^- + \\text{HCOOH}_2^+$', en: '$\\text{HNO}_3 + \\text{HCOOH} \\rightleftharpoons \\text{NO}_3^- + \\text{HCOOH}_2^+$' },
              { zh: '$\\text{HNO}_3 / \\text{NO}_3^-$', en: '$\\text{HNO}_3 / \\text{NO}_3^-$' },
              { zh: '$\\text{HCOOH}_2^+ / \\text{HCOOH}$', en: '$\\text{HCOOH}_2^+ / \\text{HCOOH}$' },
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
            zh: '为什么用 {{term:ph}} 替代直接写 $[\\text{H}^+]$？因为 $[\\text{H}^+]$ 跨越十几个数量级（$10^0\\text{–}10^{-14}$），取负对数后正好压成直观的 $0\\text{–}14$ 正数标尺；CIE 答题通常保留 2 位小数。',
            en: 'Why pH is more convenient than [H⁺]: [H⁺] spans many orders of magnitude with very small numbers (10⁰ to 10⁻¹⁴); taking −log₁₀ compresses it into a compact 0–14 positive scale (report to 2 d.p.).',
          },
        },
        {
          type: 'definition',
          id: 'def-kw',
          term: 'Ionic Product of Water (Kw)',
          symbol: '\\Kw',
          en: 'The ionic product of water, Kw, is the equilibrium constant for the self-ionisation of water, equal to the product of the molar concentrations of hydrogen ions and hydroxide ions at a given temperature.',
          zh: '{{term:ionic-product-of-water}}（$K_w$）由 $K_c$ 推导而来（液态水极过量、$[\\text{H}_2\\text{O}(l)]$ 近似恒定，故 $K_w = K_c[\\text{H}_2\\text{O}] = [\\text{H}^+][\\text{OH}^-]$）；298 K 时 $K_w = 1.00 \\times 10^{-14}\\,\\text{mol}^2\\,\\text{dm}^{-6}$。',
          keywords: ['equilibrium constant', 'self-ionisation of water', 'hydrogen ions', 'hydroxide ions'],
          equationTex: '\\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}^+(aq) + \\text{OH}^-(aq) \\qquad \\Kw = K_c[\\text{H}_2\\text{O}] = [\\text{H}^+][\\text{OH}^-] = 1.00 \\times 10^{-14}\\,\\text{mol}^2\\,\\text{dm}^{-6}\\;(\\text{at } 298\\,\\text{K})',
          examNote: {
            zh: '① **任意温度纯水**：因 $[\\text{H}^+] = [\\text{OH}^-]$，故 $\\Kw = [\\text{H}^+]^2 \\implies [\\text{H}^+] = \\sqrt{\\Kw}$（适合非 298 K 求纯水 {{term:ph}} 或反推 $K_w$）。② **升温反推因果链**：纯水从 $25\\,^\\circ\\text{C}$（$\\pH\\,7.0$）升至 $40\\,^\\circ\\text{C}$（$\\pH\\,6.7$），说明 $[\\text{H}^+]\\uparrow \\to \\Kw\\uparrow \\to$ 平衡右移，证明水的自偶电离是 {{term:endothermic}} 且电离程度（extent of ionisation）增大（仍因 $[\\text{H}^+] = [\\text{OH}^-]$ 呈中性）。③ **比值巧算**：若 $[\\text{OH}^-] = 100[\\text{H}^+]$，则 $100[\\text{H}^+]^2 = 10^{-14} \\Rightarrow [\\text{H}^+] = 10^{-8} \\Rightarrow \\pH = 8.00$。',
            en: '(1) **Pure water at any $T$**: since $[\\text{H}^+] = [\\text{OH}^-]$, $\\Kw = [\\text{H}^+]^2 \\implies [\\text{H}^+] = \\sqrt{\\Kw}$. (2) **Reverse deduction from heating water**: pH drops from $7.0$ ($25\\,^\\circ\\text{C}$) to $6.7$ ($40\\,^\\circ\\text{C}$) $\\implies [\\text{H}^+]\\uparrow \\implies \\Kw\\uparrow \\implies$ equilibrium shifts right, proving water self-ionisation is **endothermic** and its **extent of ionisation increases** (still neutral since $[\\text{H}^+] = [\\text{OH}^-]$). (3) Ratio check: $[\\text{OH}^-] = 100[\\text{H}^+] \\Rightarrow [\\text{H}^+] = 10^{-8} \\Rightarrow \\pH = 8.00$.',
          },
        },
        {
          type: 'definition',
          id: 'def-ka-pka',
          term: 'Acid Dissociation Constant (Ka) & pKa',
          symbol: '\\Ka, \\pKa',
          en: 'The acid dissociation constant, Ka, is the equilibrium constant for the partial dissociation of a weak acid in aqueous solution; pKa is the negative logarithm to base 10 of Ka.',
          zh: '{{term:acid-dissociation-constant}}（$K_a$）是 {{term:weak-acid}}（含羧酸、苯酚 $\\text{C}_6\\text{H}_5\\text{OH}$、亚硫酸 $\\text{H}_2\\text{SO}_3$ 等）部分电离的平衡常数；{{term:pka}} 是 $K_a$ 以 10 为底的负对数。',
          keywords: ['equilibrium constant', 'partial dissociation', 'weak acid', 'negative logarithm', 'base 10'],
          equationTex: '\\Ka = \\frac{[\\text{H}^+][\\text{A}^-]}{[\\text{HA}]}\\;(\\moldm) \\qquad \\pKa = -\\log_{10}\\Ka \\qquad \\Ka = 10^{-\\pKa}',
          examNote: {
            zh: '① **“$K_a$ 反映什么信息？” 2 分标答**：反映 {{term:weak-acid}} 的**电离程度（extent of dissociation / ionisation）**与**相对酸性强弱（relative strength of acid）**。② $K_a$ 越大、{{term:pka}} 越小酸性越强（$\\text{H}_2\\text{SO}_3\\ 1.5\\times 10^{-2} > \\text{CH}_3\\text{COOH}\\ 1.7\\times 10^{-5} > \\text{C}_6\\text{H}_5\\text{OH}\\ 1.3\\times 10^{-10}$）。③ 题干给质量浓度（$\\text{g dm}^{-3}$，如 $4.7\\,\\text{g dm}^{-3}$ 苯酚）时，先除以 $M_r$ 化为 $\\text{mol dm}^{-3}$ 再算。',
            en: '(1) **CIE 2-mark answer ("What information does Ka provide?")**: indicates the **extent of dissociation / ionisation** (equilibrium position) and **relative acid strength**. (2) Larger Ka (smaller pKa) means stronger acid ($\\text{H}_2\\text{SO}_3 > \\text{CH}_3\\text{COOH} > \\text{C}_6\\text{H}_5\\text{OH}$). (3) Convert mass concentration ($\\text{g dm}^{-3}$) via $\\div M_r$ to $\\text{mol dm}^{-3}$ first.',
          },
        },
        {
          type: 'diagram',
          diagramId: 'conjugate-proton-transfer',
          caption: {
            zh: '图里每对 {{term:conjugate-acid-base-pair}} 都只差一颗质子 $\\text{H}^+$；下方的 {{term:pka}} 数轴帮你一眼看清常见酸的强弱排序（{{term:pka}} 越小酸性越强）。',
            en: 'Brønsted–Lowry conjugate pairs differ by a single $\\text{H}^+$; the lower logarithmic $\\text{p}K_a$ scale ranks acid strength inversely against $\\text{p}K_a$.',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '三类溶液的 {{term:ph}} 求解路径：{{term:strong-acid}} · {{term:strong-base|strong alkali}} · 纯 {{term:weak-acid}}',
            en: 'Calculating pH Across Three Regimes: Strong Acid · Strong Alkali · Pure Weak Acid',
          },
          columns: [
            {
              title: { zh: '{{term:strong-acid|Strong Acid}}', en: '{{term:strong-acid|Strong Acid}}' },
              subtitle: { zh: '$\\text{HCl},\\;\\text{HNO}_3,\\;\\text{H}_2\\text{SO}_4$', en: '$\\text{HCl},\\;\\text{HNO}_3,\\;\\text{H}_2\\text{SO}_4$' },
              tone: 'accent',
              points: [
                {
                  zh: '在水里完全电离：一元 {{term:strong-acid}} 直接取 $[\\text{H}^+] = c_{\\text{acid}}$；二元 $\\text{H}_2\\text{SO}_4$ 在低浓度 CIE 常规题里常简化为 $[\\text{H}^+] \\approx 2c_{\\text{acid}}$，但第二步电离（$\\text{HSO}_4^- \\rightleftharpoons \\text{H}^+ + \\text{SO}_4^{2-}$，$K_{\\text{a}2} \\approx 1.2 \\times 10^{-2}\\,\\moldm$）并不完全——浓度较高或题干给出 $K_{\\text{a}2}$ 时，需把第二步按平衡处理。',
                  en: 'Complete dissociation: monoprotic $[\\text{H}^+] = c_{\\text{acid}}$; for dibasic $\\text{H}_2\\text{SO}_4$, $[\\text{H}^+] \\approx 2c_{\\text{acid}}$ is a low-concentration CIE simplification because the second ionisation ($\\text{HSO}_4^- \\rightleftharpoons \\text{H}^+ + \\text{SO}_4^{2-}$, $K_{\\text{a}2} \\approx 1.2 \\times 10^{-2}\\,\\moldm$) is incomplete — at higher concentrations or whenever $K_{\\text{a}2}$ is supplied, treat step 2 as an equilibrium.',
                },
                {
                  zh: '代入 {{term:ph}} 定义一步出数：$\\pH = -\\log_{10}[\\text{H}^+]$。',
                  en: 'Direct logarithm: $\\pH = -\\log_{10}[\\text{H}^+]$.',
                },
              ],
            },
            {
              title: { zh: '{{term:strong-base|Strong Alkali}}', en: '{{term:strong-base|Strong Alkali}}' },
              subtitle: { zh: '$\\text{NaOH},\\;\\text{Ba(OH)}_2$（对比 {{term:weak-base}} $\\text{NH}_3$）', en: '$\\text{NaOH},\\;\\text{Ba(OH)}_2$ (vs {{term:weak-base}} $\\text{NH}_3$)' },
              tone: 'cool',
              points: [
                {
                  zh: '完全电离直接给出 $[\\text{OH}^-]$；遇到二元 {{term:strong-base|strong alkali}}（$\\text{Ba(OH)}_2/\\text{Ca(OH)}_2$）先按计量数乘 2。',
                  en: 'Complete dissociation gives $[\\text{OH}^-]$ (double concentration for dibasic $\\text{Ba(OH)}_2/\\text{Ca(OH)}_2$).',
                },
                {
                  zh: '298 K 下借 {{term:ionic-product-of-water|Kw}} 桥接：$[\\text{H}^+] = \\Kw / [\\text{OH}^-]$（同样能从酸性 {{term:ph}} 反算极小 $[\\text{OH}^-]$，或对比同 {{term:ph}} 下 {{term:strong-acid}} 与 {{term:weak-acid}} 所需浓度）。',
                  en: 'Bridge via $\\Kw$ at 298 K: $[\\text{H}^+] = \\Kw / [\\text{OH}^-]$ (also yields $[\\text{OH}^-]$ in acidic solutions and compares strong vs weak acid concentrations at equal pH).',
                },
              ],
            },
            {
              title: { zh: '纯 {{term:weak-acid|Weak Acid}}', en: 'Pure {{term:weak-acid|Weak Acid}}' },
              subtitle: { zh: '$\\text{HA}(aq) \\rightleftharpoons \\text{H}^+ + \\text{A}^-$', en: '$\\text{HA}(aq) \\rightleftharpoons \\text{H}^+ + \\text{A}^-$' },
              tone: 'ok',
              points: [
                {
                  zh: '**CIE 近似 1**：$[\\text{H}^+]_{\\text{eq}} \\approx [\\text{A}^-]_{\\text{eq}}$（忽略水的微弱自偶电离）。',
                  en: '**CIE assumption 1**: $[\\text{H}^+]_{\\text{eq}} \\approx [\\text{A}^-]_{\\text{eq}}$ (water self-ionisation negligible).',
                },
                {
                  zh: '**CIE 近似 2**：$[\\text{HA}]_{\\text{eq}} \\approx [\\text{HA}]_{\\text{initial}}$，代入 {{term:acid-dissociation-constant|Ka}} 得到 $\\Ka \\approx [\\text{H}^+]^2 / [\\text{HA}]_{\\text{initial}}$。',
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
              note: { zh: '只用于纯 {{term:weak-acid}} 溶液（$[\\text{H}^+] \\approx [\\text{A}^-]$）', en: 'Applies to pure weak acids ($[\\text{H}^+] \\approx [\\text{A}^-]$)' },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'key-rule',
          title: {
            zh: '适用边界：纯 {{term:weak-acid}} 根号式 vs {{term:buffer-solution}} 完整 $K_a$ 式',
            en: 'Boundary Rule: Pure Weak Acid vs Buffer Ka Equation',
          },
          body: {
            zh: '动手代入 {{term:acid-dissociation-constant|Ka}} 前，先看一眼溶液里有没有外加共轭碱盐：',
            en: 'Before substituting into $\\Ka$, check whether conjugate base salt is already present alongside the weak acid:',
          },
          points: [
            {
              zh: '**纯 {{term:weak-acid}}（只有 $\\text{HA}$）**：$\\text{H}^+$ 和 $\\text{A}^-$ 同步电离生成，$[\\text{H}^+] \\approx [\\text{A}^-]$，直接用 $[\\text{H}^+] = \\sqrt{\\Ka[\\text{HA}]}$。',
              en: '**Pure {{term:weak-acid}} ($\\text{HA}$ only)**: Dissociation gives equal ion concentrations ($[\\text{H}^+] \\approx [\\text{A}^-]$), so $[\\text{H}^+] = \\sqrt{\\Ka[\\text{HA}]}$.',
            },
            {
              zh: '**{{term:buffer-solution}}（$\\text{HA}$ + 共轭碱盐 $\\text{NaA}$）**：外加盐使 $[\\text{A}^-] \\gg [\\text{H}^+]$，平方近似不再成立，直接套完整比值式 $[\\text{H}^+] = \\Ka \\frac{[\\text{HA}]}{[\\text{A}^-]}$。',
              en: '**{{term:buffer-solution}} ($\\text{HA}$ + salt $\\text{NaA}$)**: Added salt makes $[\\text{A}^-] \\gg [\\text{H}^+]$, so apply the full equilibrium ratio $[\\text{H}^+] = \\Ka [\\text{HA}]/[\\text{A}^-]$.',
            },
          ],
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
                zh: '$\\text{NaOH}$ 是 {{term:strong-base|strong alkali}}，在水里完全电离给出 $[\\text{OH}^-] = 0.0500\\,\\text{mol dm}^{-3}$，代入 {{term:ionic-product-of-water|Kw}} 即可换算出 $[\\text{H}^+]$。',
                en: 'NaOH dissociates completely so $[\\text{OH}^-] = 0.0500\\,\\text{mol dm}^{-3}$.',
              },
              mathTex: '[\\text{H}^+] = \\frac{1.00 \\times 10^{-14}}{0.0500} = 2.00 \\times 10^{-13}\\,\\moldm \\implies \\pH = -\\log_{10}(2.00 \\times 10^{-13}) = 12.70',
            },
            {
              label: { zh: '(b) 由 pH 求平衡 [H⁺]', en: '(b) Find [H⁺] from pH' },
              explanation: {
                zh: '用 $10^{-\\text{pH}}$ 反求出 $[\\text{H}^+]$；因为这是纯 {{term:weak-acid}}，电离生成的 $[\\text{CH}_3\\text{CH}_2\\text{COO}^-]$ 就等于 $[\\text{H}^+]$。',
                en: 'Take the antilog to obtain $[\\text{H}^+]$, equal to $[\\text{CH}_3\\text{CH}_2\\text{COO}^-]$.',
              },
              mathTex: '[\\text{H}^+] = 10^{-3.09} = 8.128 \\times 10^{-4}\\,\\moldm',
            },
            {
              label: { zh: '(b) 按 CIE 标准近似代入 Ka 并求 pKa', en: '(b) Evaluate Ka using standard CIE approximation' },
              explanation: {
                zh: '按 CIE 标答近似取 $[\\text{HA}]_{\\text{eq}} \\approx c_0 = 0.0500\\,\\text{mol dm}^{-3}$，直接求得 {{term:acid-dissociation-constant|Ka}} $= 1.32 \\times 10^{-5}\\,\\text{mol dm}^{-3}$、{{term:pka}} $= 4.88$（保留精确分母 $0.0500 - 8.13\\times 10^{-4}$ 则得 $1.34 \\times 10^{-5},\\ \\pKa = 4.87$，只在电离度 $>5\\%$ 的较强弱酸里需要）。注：此处 $1.32 \\times 10^{-5}$ 是由题给 $\\pH = 3.09$ 反算所得，而标准数据表及 14.2 节中丙酸常用参考值为 $1.35 \\times 10^{-5}\\,\\moldm$。',
                en: 'Applying the standard CIE mark-scheme approximation $[\\text{HA}]_{\\text{eq}} \\approx c_0 = 0.0500\\,\\text{mol dm}^{-3}$ yields $\\Ka = 1.32 \\times 10^{-5}\\,\\text{mol dm}^{-3}$ and $\\pKa = 4.88$ (exact denominator $0.0500 - 8.13\\times 10^{-4}$ gives $1.34 \\times 10^{-5}$, needed only when dissociation exceeds $\\sim 5\\%$). Note: $1.32 \\times 10^{-5}$ is back-calculated from the given $\\pH = 3.09$, whereas standard data tables and Section 14.2 use the reference value $1.35 \\times 10^{-5}\\,\\moldm$.',
              },
              mathTex: '\\Ka \\approx \\frac{(8.128 \\times 10^{-4})^2}{0.0500} = 1.32 \\times 10^{-5}\\,\\moldm \\qquad \\pKa = -\\log_{10}(1.32 \\times 10^{-5}) = 4.88',
            },
          ],
          finalAnswer: {
            zh: '(a) $\\pH = 12.70$；(b) CIE 标准近似 $\\Ka = 1.32 \\times 10^{-5}\\,\\moldm$，$\\pKa = 4.88$（精确分母得 $1.34 \\times 10^{-5}$）。',
            en: '(a) $\\pH = 12.70$; (b) Standard CIE approximation: $\\Ka = 1.32 \\times 10^{-5}\\,\\moldm$, $\\pKa = 4.88$ (exact denominator: $1.34 \\times 10^{-5}$).',
          },
          trapNote: {
            zh: '要是换成二元 {{term:strong-base|strong alkali}} $0.0500\\,\\text{mol dm}^{-3}$ $\\text{Ba(OH)}_2$，记得先把浓度乘 2 得 $[\\text{OH}^-] = 0.100\\,\\text{mol dm}^{-3}$，{{term:ph}} 随之升至 13.00。',
            en: 'For dibasic $\\text{Ba(OH)}_2$, multiply concentration by 2 before using $\\Kw$: $[\\text{OH}^-] = 0.100\\,\\text{mol dm}^{-3} \\Rightarrow \\pH = 13.00$.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-14-1b',
          title: {
            zh: '典例 14.1B — 强酸与弱酸 pH 正算，以及 5% 近似判据',
            en: 'Worked Example 14.1B — Forward Strong & Weak Acid pH and the 5% Approximation Rule',
          },
          prompt: {
            zh: '计算 298 K 下各溶液的 pH：(a) $0.100\\,\\moldm$ $\\text{HCl}(aq)$（并对比 $0.0500\\,\\moldm$ $\\text{H}_2\\text{SO}_4(aq)$）；(b) $0.0100\\,\\moldm$ $\\text{HClO}(aq)$（$\\Ka = 3.72 \\times 10^{-8}\\,\\moldm$），检验 $5\\%$ 近似是否成立；(c) $0.0150\\,\\moldm$ $\\text{HCOOH}(aq)$（$\\Ka = 1.60 \\times 10^{-4}\\,\\moldm$），对比近似解与二次方程精确解。',
            en: 'Calculate the pH at 298 K of: (a) $0.100\\,\\moldm$ $\\text{HCl}(aq)$ (contrasted with $0.0500\\,\\moldm$ $\\text{H}_2\\text{SO}_4(aq)$); (b) $0.0100\\,\\moldm$ $\\text{HClO}(aq)$ ($\\Ka = 3.72 \\times 10^{-8}\\,\\moldm$), checking the $5\\%$ validity criterion; (c) $0.0150\\,\\moldm$ $\\text{HCOOH}(aq)$ ($\\Ka = 1.60 \\times 10^{-4}\\,\\moldm$), comparing the simplified and exact quadratic results.',
          },
          steps: [
            {
              label: { zh: '(a) 一元强酸 HCl 直接取负对数（对比 H₂SO₄）', en: '(a) Monoprotic strong acid HCl (vs dibasic H₂SO₄)' },
              explanation: {
                zh: '$\\text{HCl}$ 完全电离，直接取 $[\\text{H}^+] = 0.100\\,\\moldm$。对比同当量 $0.0500\\,\\moldm$ $\\text{H}_2\\text{SO}_4$：按简化 $2c$ 得 $\\pH = 1.00$，而计入第二步平衡 $\\text{HSO}_4^- \\rightleftharpoons \\text{H}^+ + \\text{SO}_4^{2-}$（$K_{\\text{a}2} = 1.2 \\times 10^{-2}\\,\\moldm$）得 $[\\text{H}^+] = 0.0585\\,\\moldm$、精确 $\\pH = 1.23$。',
                en: '$\\text{HCl}$ dissociates completely, giving $[\\text{H}^+] = 0.100\\,\\moldm$. Contrast $0.0500\\,\\moldm$ $\\text{H}_2\\text{SO}_4$: the $2c$ simplification gives $\\pH = 1.00$, whereas solving the second ionisation equilibrium ($K_{\\text{a}2} = 1.2 \\times 10^{-2}\\,\\moldm$) yields $[\\text{H}^+] = 0.0585\\,\\moldm$ and exact $\\pH = 1.23$.',
              },
              mathTex: '[\\text{H}^+] = 0.100\\,\\moldm \\implies \\pH = -\\log_{10}(0.100) = 1.00',
            },
            {
              label: { zh: '(b) 弱酸 HClO 正算 pH 并用 5% 判据验证', en: '(b) Forward weak acid pH for HClO & 5% validity check' },
              explanation: {
                zh: '纯 {{term:weak-acid}} 套用 $[\\text{H}^+] = \\sqrt{\\Ka c}$；检验电离度 $\\alpha = [\\text{H}^+]/c = 0.19\\% < 5\\%$（等价于 $c/\\Ka = 2.69 \\times 10^5 > 400$），远低于阈值，说明 $[\\text{HA}]_{\\text{eq}} \\approx c$ 高度准确。',
                en: 'Apply $[\\text{H}^+] = \\sqrt{\\Ka c}$ for a pure {{term:weak-acid}}; the degree of dissociation $\\alpha = [\\text{H}^+]/c = 0.19\\% < 5\\%$ (equivalently $c/\\Ka = 2.69 \\times 10^5 > 400$), confirming the approximation is valid.',
              },
              mathTex: '[\\text{H}^+] = \\sqrt{3.72 \\times 10^{-8} \\times 0.0100} = 1.93 \\times 10^{-5}\\,\\moldm \\implies \\pH = 4.71 \\quad (\\alpha = 0.19\\% < 5\\%)',
            },
            {
              label: { zh: '(c) [拓展校核] 当 α > 5%（c/Ka < 400）时的二次方程精确解', en: '(c) [Extension] When α > 5% (c/Ka < 400): exact quadratic check for HCOOH' },
              explanation: {
                zh: '先试算简化式得 $[\\text{H}^+] = \\sqrt{1.60 \\times 10^{-4} \\times 0.0150} = 1.55 \\times 10^{-3}\\,\\moldm$（$\\pH = 2.81$），此时 $\\alpha = 10.3\\% > 5\\%$（$c/\\Ka = 93.8 < 400$）。保留分母 $c - [\\text{H}^+]$ 展开二次方程可得到下方精确校核解；**注：CIE 9701（p. 75 Mathematical requirements）明确不要求解一元二次方程**，此步仅作精度验证与拓展。',
                en: 'The simplified root gives $[\\text{H}^+] = \\sqrt{1.60 \\times 10^{-4} \\times 0.0150} = 1.55 \\times 10^{-3}\\,\\moldm$ ($\\pH = 2.81$), where $\\alpha = 10.3\\% > 5\\%$ ($c/\\Ka = 93.8 < 400$). Retaining $c - [\\text{H}^+]$ gives the exact quadratic below — **note that CIE 9701 (p. 75 Mathematical requirements) does not require solving quadratic equations**, so this step is shown purely as verification/extension.',
              },
              mathTex: '[\\text{H}^+]^2 + 1.60 \\times 10^{-4}[\\text{H}^+] - 2.40 \\times 10^{-6} = 0 \\implies [\\text{H}^+] = 1.47 \\times 10^{-3}\\,\\moldm,\\;\\pH = 2.83',
            },
          ],
          finalAnswer: {
            zh: '(a) $\\text{HCl}\\;\\pH = 1.00$；(b) $\\text{HClO}\\;\\pH = 4.71$（$\\alpha = 0.19\\%$，近似成立）；(c) $\\text{HCOOH}$ 精确解 $\\pH = 2.83$（近似解 $2.81$）。',
            en: '(a) $\\text{HCl}$: $\\pH = 1.00$; (b) $\\text{HClO}$: $\\pH = 4.71$ ($\\alpha = 0.19\\%$, valid); (c) $\\text{HCOOH}$: exact $\\pH = 2.83$ (vs simplified $2.81$).',
          },
          trapNote: {
            zh: '**CIE 9701 考纲边界（p. 75 Mathematical requirements）**：CIE 9701 明文**不要求求解一元二次方程**——Paper 4 题目所给的 $\\Ka$ 与浓度均满足 $[\\text{HA}]_{\\text{eq}} \\approx [\\text{HA}]_{\\text{init}}$ 近似，直接用 $[\\text{H}^+] = \\sqrt{\\Ka c}$ 即可获满分；此处二次方程仅作验证与拓展（演示 $\\alpha > 5\\%$ 时简化式对 $\\pH$ 约 $0.02$ 单位的偏差）。',
            en: '**CIE 9701 syllabus boundary (p. 75 Mathematical requirements)**: CIE 9701 does **not** require solving quadratic equations — Paper 4 always provides $\\Ka$ and concentrations where $[\\text{HA}]_{\\text{eq}} \\approx [\\text{HA}]_{\\text{init}}$ holds, awarding full credit for $[\\text{H}^+] = \\sqrt{\\Ka c}$. The exact quadratic is included purely as verification/extension (showing the $\\sim 0.02$ pH offset when $\\alpha > 5\\%$).',
          },
        },
        {
          type: 'callout',
          variant: 'exam-tip',
          title: {
            zh: '9701 拓展（考纲明文不考）：纯 {{term:weak-base}} 的 $K_{\\text{b}}$ 与 {{term:ph}} 速算',
            en: 'Extension (Not Assessed in CIE 9701): Weak Base $K_{\\text{b}}$ & pH Calculation',
          },
          body: {
            zh: '**CIE 9701 考纲声明（25.1.3）**：考纲明文规定**“$K_{\\text{b}}$ 与公式 $K_w = K_a \\times K_{\\text{b}}$ 不作考查（will not be tested）”**——Paper 4 始终直接给出共轭酸的 {{term:acid-dissociation-constant|Ka}}($\\text{BH}^+$)（如 14.2 节的 $\\text{NH}_4^+$）。以下内容仅供理解有机胺碱性与 $\\pKa(\\text{BH}^+)$ 体系衔接的拓展参考：',
            en: '**CIE 9701 syllabus declaration (25.1.3)**: The syllabus explicitly stipulates that **"$K_{\\text{b}}$ and the equation $K_w = K_a \\times K_{\\text{b}}$ will not be tested"** — Paper 4 always supplies $\\Ka(\\text{BH}^+)$ for the conjugate acid directly (as in Section 14.2 for $\\text{NH}_4^+$). This summary is provided purely as conceptual extension for organic basicity and $\\pKa(\\text{BH}^+)$ continuity:',
          },
          points: [
            {
              zh: '**与共轭酸 $K_a$ 换算**：对 {{term:conjugate-acid-base-pair}} $\\text{BH}^+/\\text{B}$，在 298 K 满足 $K_{\\text{b}} = \\Kw / \\Ka(\\text{BH}^+)$（即 $\\text{p}K_{\\text{b}} = 14.00 - \\pKa(\\text{BH}^+)$）。',
              en: '**Link to conjugate $\\Ka$**: For any {{term:conjugate-acid-base-pair}} $\\text{BH}^+/\\text{B}$ at 298 K, $K_{\\text{b}} = \\Kw / \\Ka(\\text{BH}^+)$ (or $\\text{p}K_{\\text{b}} = 14.00 - \\pKa(\\text{BH}^+)$).',
            },
            {
              zh: '**速算示例（$0.100\\,\\moldm\\,\\text{NH}_3$，$K_{\\text{b}} = 1.78 \\times 10^{-5}\\,\\moldm$）**：$[\\text{OH}^-] = \\sqrt{1.78 \\times 10^{-5} \\times 0.100} = 1.334 \\times 10^{-3}\\,\\moldm$（$\\alpha = 1.33\\% < 5\\%$）$\\implies \\text{pOH} = 2.87,\\;\\pH = 14.00 - 2.87 = 11.13$（若中间取 $1.33 \\times 10^{-3}$ 则得 $\\text{pOH} = 2.88,\\;\\pH = 11.12$）。',
              en: '**Quick check ($0.100\\,\\moldm\\,\\text{NH}_3$, $K_{\\text{b}} = 1.78 \\times 10^{-5}\\,\\moldm$)**: $[\\text{OH}^-] = \\sqrt{1.78 \\times 10^{-5} \\times 0.100} = 1.334 \\times 10^{-3}\\,\\moldm$ ($\\alpha = 1.33\\% < 5\\%$) $\\implies \\text{pOH} = 2.87,\\;\\pH = 14.00 - 2.87 = 11.13$ (using rounded $1.33 \\times 10^{-3}$ gives $\\text{pOH} = 2.88,\\;\\pH = 11.12$).',
            },
          ],
          equationTex: 'K_{\\text{b}} = \\frac{[\\text{BH}^+][\\text{OH}^-]}{[\\text{B}]} = \\frac{\\Kw}{\\Ka(\\text{BH}^+)} \\qquad [\\text{OH}^-] = \\sqrt{K_{\\text{b}}[\\text{B}]_{\\text{init}}}',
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
            zh: '记住 {{term:pka}} 越小，{{term:acid-dissociation-constant|Ka}} $= 10^{-\\text{p}K_a}$ 越大、酸性越强：$K_a(\\text{ClCH}_2\\text{COOH}) = 1.38 \\times 10^{-3} > K_a(\\text{C}_6\\text{H}_5\\text{COOH}) = 6.31 \\times 10^{-5}$。氯乙酸更强，发生 {{term:deprotonation}} 失去一颗 $\\text{H}^+$ 后变成共轭碱 $\\text{ClCH}_2\\text{COO}^-$。',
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
      syllabusRefs: ['25.1.5', '25.1.6', 'AS 7.2.9', 'AS 7.2.10'],
      summary: {
        zh: '搞懂 {{term:acidic-buffer}} 与 {{term:basic-buffer}} 的配制和抗酸碱方程式，看懂血液 $\\text{HCO}_3^-$ 缓冲机理，再用 {{term:henderson-hasselbalch}} 算稳 {{term:ph}}，并学会读滴定曲线、选准 {{term:indicator}}。',
        en: 'Master acidic and basic buffer preparation, pH-control equations, blood bicarbonate buffering, Henderson–Hasselbalch calculations, and titration curves with indicator selection.',
      },
      estimatedMinutes: 30,
      blocks: [
        {
          type: 'definition',
          id: 'def-buffer',
          term: 'Buffer Solution',
          en: 'A buffer solution is a solution that resists changes in pH when small amounts of acid (H⁺) or alkali (OH⁻) are added to it.',
          zh: '{{term:buffer-solution}} 是在加入少量酸（$\\text{H}^+$）或碱（$\\text{OH}^-$）时，能够抵抗（维持）{{term:ph}} 不发生显著变化的溶液。',
          keywords: ['resists changes in pH', 'small amounts', 'acid', 'alkali'],
          examNote: {
            zh: 'CIE Mark Scheme 两个采分点都要写全：① resists / minimises changes in pH；② when small amounts of acid AND base/alkali are added（带上 small amounts 才算完整拿分）。',
            en: 'Two mandatory CIE marks: (1) resists/minimises changes in pH, and (2) when small amounts of acid and alkali/base are added.',
          },
        },
        {
          type: 'diagram',
          diagramId: 'buffer-reservoir',
          caption: {
            zh: '{{term:buffer-solution}} 就像两座大水库：高浓度的 $[\\text{HA}]$ 和 $[\\text{A}^-]$ 各自兜住外来的少量 $\\text{OH}^-$ 与 $\\text{H}^+$，让比值 $[\\text{HA}]/[\\text{A}^-]$ 几乎纹丝不动。',
            en: 'Large $[\\text{HA}]$ and $[\\text{A}^-]$ reservoirs neutralise small additions of $\\text{OH}^-$ and $\\text{H}^+$, keeping $[\\text{HA}]/[\\text{A}^-]$ and pH nearly invariant.',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '{{term:acidic-buffer}} vs {{term:basic-buffer}}：组成、配制与 {{term:ph}} 求解',
            en: 'Acidic Buffer vs Basic Buffer: Composition, Preparation & pH Route',
          },
          columns: [
            {
              title: { zh: '{{term:acidic-buffer|Acidic Buffer}}', en: '{{term:acidic-buffer|Acidic Buffer}}' },
              subtitle: { zh: '按组成定义（多在 $\\pH < 7$，也可 $> 7$）', en: 'Defined by composition (usually $\\pH < 7$, can exceed $7$)' },
              tone: 'accent',
              points: [
                {
                  zh: '**按组成定义**：由高浓度 {{term:weak-acid}} $\\text{HA}$ 与共轭碱盐 $\\text{A}^-$ 构成（如 $\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{COONa}$）；羧酸类通常工作在 $\\pH < 7$，但只要 $\\pKa > 7$（如 $\\text{HBrO}/\\text{NaBrO}$ 在 $\\pH\\,8.70$），同样属于 {{term:acidic-buffer}}。',
                  en: '**Defined by composition**: High concentrations of weak acid $\\text{HA}$ + conjugate base salt $\\text{A}^-$ (e.g. $\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{COONa}$); carboxylic-acid systems usually operate at $\\pH < 7$, though $\\pH > 7$ is possible whenever $\\pKa > 7$ (e.g. $\\text{HBrO}/\\text{NaBrO}$ at $\\pH\\,8.70$).',
                },
                {
                  zh: '**两种配法**：① 把 {{term:weak-acid}} 和可溶性钠/钾盐直接混合；② **部分中和法**——过量 {{term:weak-acid}} 加少量 {{term:strong-base|strong alkali}}（$\\text{NaOH}$）或活泼金属（$\\text{Ca}$）。',
                  en: '**Preparation**: (1) Mix weak acid directly with its soluble salt; (2) **partial neutralisation** of excess weak acid with limited $\\text{NaOH}$ or $\\text{Ca}$.',
                },
                {
                  zh: '**{{term:ph}} 求解**：直接套 {{term:henderson-hasselbalch}}：$\\pH = \\pKa + \\log_{10}\\!\\left(\\frac{[\\text{A}^-]}{[\\text{HA}]}\\right)$。',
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
                  zh: '**组成**：大量 {{term:weak-base}} 搭配它的共轭酸盐（如 $\\text{NH}_3(aq) + \\text{NH}_4\\text{Cl}(aq)$）。',
                  en: '**Composition**: High concentrations of weak base + conjugate acid salt (e.g. $\\text{NH}_3(aq) + \\text{NH}_4\\text{Cl}(aq)$).',
                },
                {
                  zh: '**两种配法**：① 直接混合 {{term:weak-base}} 与铵盐；② **部分中和法**——过量 $\\text{NH}_3(aq)$ 加少量 {{term:strong-acid}}（$\\text{HCl}$）。',
                  en: '**Preparation**: (1) Mix weak base directly with its ammonium salt; (2) **partial neutralisation** of excess $\\text{NH}_3(aq)$ with limited $\\text{HCl}$.',
                },
                {
                  zh: '**CIE 直算套路**：写出 $\\text{NH}_4^+ \\rightleftharpoons \\text{NH}_3 + \\text{H}^+$，直接代题给 {{term:acid-dissociation-constant|Ka}}（$\\Ka(\\text{NH}_4^+) = 5.6 \\times 10^{-10}\\,\\moldm$）算 $[\\text{H}^+] = \\Ka\\frac{[\\text{NH}_4^+]}{[\\text{NH}_3]}$，不用绕道 $K_{\\text{b}}$。',
                  en: '**Direct CIE pH route (using $\\Ka(\\text{NH}_4^+)$)**: Write $\\text{NH}_4^+(aq) \\rightleftharpoons \\text{NH}_3(aq) + \\text{H}^+(aq)$ and $\\Ka(\\text{NH}_4^+) = \\frac{[\\text{H}^+][\\text{NH}_3]}{[\\text{NH}_4^+]}$, substituting the supplied $\\Ka(\\text{NH}_4^+) = 5.6 \\times 10^{-10}\\,\\moldm$ directly (no $K_{\\text{b}}$ required).',
                },
              ],
            },
          ],
        },
        {
          type: 'flow',
          heading: {
            zh: '{{term:buffer-solution}} 抗酸碱的思路链（{{term:le-chatelier-principle}} · $\\text{HA} \\rightleftharpoons \\text{H}^+ + \\text{A}^-$）',
            en: 'Buffer pH-Control Chain (Le Chatelier Shift · $\\text{HA} \\rightleftharpoons \\text{H}^+ + \\text{A}^-$)',
          },
          steps: [
            {
              label: { zh: '双物种大储备', en: 'Large Dual Reservoirs' },
              detail: {
                zh: '溶液里同时囤着高浓度 $[\\text{HA}]$ 与 $[\\text{A}^-]$，两边都有足够“库存”。',
                en: 'Both $[\\text{HA}]$ and $[\\text{A}^-]$ are present in large excess.',
              },
            },
            {
              label: { zh: '加入少量 $\\text{H}^+$', en: 'Small Acid ($+\\text{H}^+$)' },
              detail: {
                zh: '共轭碱接住质子：$\\text{A}^- + \\text{H}^+ \\to \\text{HA}$，平衡**左移**把外来 $\\text{H}^+$ 消化掉。',
                en: '$\\text{A}^- + \\text{H}^+ \\to \\text{HA}$; equilibrium shifts **left** to remove $\\text{H}^+$.',
              },
            },
            {
              label: { zh: '加入少量 $\\text{OH}^-$（两步平衡移动）', en: 'Small Alkali ($+\\text{OH}^-$ · Two-Step Shift)' },
              detail: {
                zh: '外加 $\\text{OH}^-$ 先和 $\\text{H}^+$ 结合成 $\\text{H}_2\\text{O}$ 使 $[\\text{H}^+]$ 下降，推动 $\\text{HA} \\rightleftharpoons \\text{H}^+ + \\text{A}^-$ **右移**补回 $\\text{H}^+$（净反应 $\\text{HA} + \\text{OH}^- \\to \\text{A}^- + \\text{H}_2\\text{O}$）。',
                en: 'Added $\\text{OH}^-$ reacts with $\\text{H}^+$ to form $\\text{H}_2\\text{O}$, lowering $[\\text{H}^+]$ so $\\text{HA} \\rightleftharpoons \\text{H}^+ + \\text{A}^-$ shifts **right** to replace $\\text{H}^+$ (net: $\\text{HA} + \\text{OH}^- \\to \\text{A}^- + \\text{H}_2\\text{O}$).',
              },
            },
            {
              label: { zh: '比值近乎恒定', en: 'Ratio Stays Steady' },
              detail: {
                zh: '双储库体量够大，$[\\text{HA}]/[\\text{A}^-]$ 几乎没变，$[\\text{H}^+]$ 和 {{term:ph}} 也就稳住了。',
                en: '$[\\text{HA}]/[\\text{A}^-]$ barely changes → $[\\text{H}^+]$ and pH stay almost constant.',
              },
            },
          ],
        },
        {
          type: 'table',
          caption: {
            zh: 'CIE 必考 {{term:buffer-solution}} 体系的抗酸碱方程式速查',
            en: 'Mandatory CIE Buffer Systems & pH-Control Equations',
          },
          headers: [
            { zh: '缓冲体系', en: 'Buffer System' },
            { zh: '加入少量酸（+$\\text{H}^+$）', en: 'On Adding Small Acid (+H⁺)' },
            { zh: '加入少量碱（+$\\text{OH}^-$）', en: 'On Adding Small Alkali (+OH⁻)' },
          ],
          rows: [
            [
              { zh: '{{term:acidic-buffer}}：$\\text{CH}_3\\text{COOH} / \\text{CH}_3\\text{COO}^-$', en: 'Acidic: $\\text{CH}_3\\text{COOH} / \\text{CH}_3\\text{COO}^-$' },
              { zh: '$\\text{CH}_3\\text{COO}^- + \\text{H}^+ \\to \\text{CH}_3\\text{COOH}$', en: '$\\text{CH}_3\\text{COO}^- + \\text{H}^+ \\to \\text{CH}_3\\text{COOH}$' },
              { zh: '$\\text{CH}_3\\text{COOH} + \\text{OH}^- \\to \\text{CH}_3\\text{COO}^- + \\text{H}_2\\text{O}$', en: '$\\text{CH}_3\\text{COOH} + \\text{OH}^- \\to \\text{CH}_3\\text{COO}^- + \\text{H}_2\\text{O}$' },
            ],
            [
              { zh: '{{term:basic-buffer}}：$\\text{NH}_3 / \\text{NH}_4^+$（$\\text{NH}_3 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_4^+ + \\text{OH}^-$）', en: 'Basic: $\\text{NH}_3 / \\text{NH}_4^+$ ($\\text{NH}_3 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_4^+ + \\text{OH}^-$)' },
              { zh: '$\\text{NH}_3 + \\text{H}^+ \\to \\text{NH}_4^+$（或消耗 $\\text{OH}^-$，上述平衡**右移**）', en: '$\\text{NH}_3 + \\text{H}^+ \\to \\text{NH}_4^+$ (removes $\\text{OH}^-$, shifting equilibrium **right**)' },
              { zh: '$\\text{NH}_4^+ + \\text{OH}^- \\to \\text{NH}_3 + \\text{H}_2\\text{O}$（$[\\text{OH}^-]\\uparrow$，上述平衡**左移**）', en: '$\\text{NH}_4^+ + \\text{OH}^- \\to \\text{NH}_3 + \\text{H}_2\\text{O}$ ($[\\text{OH}^-]\\uparrow$, shifting equilibrium **left**)' },
            ],
            [
              { zh: '人体血液 {{term:buffer-solution|buffer}}（{{term:ph}} 7.35–7.45）：$\\text{H}_2\\text{CO}_3 / \\text{HCO}_3^-$', en: 'Blood buffer (pH 7.35–7.45): $\\text{H}_2\\text{CO}_3 / \\text{HCO}_3^-$' },
              { zh: '$\\text{HCO}_3^- + \\text{H}^+ \\to \\text{H}_2\\text{CO}_3 \\rightleftharpoons \\text{H}_2\\text{O} + \\text{CO}_2$', en: '$\\text{HCO}_3^- + \\text{H}^+ \\to \\text{H}_2\\text{CO}_3 \\rightleftharpoons \\text{H}_2\\text{O} + \\text{CO}_2$' },
              { zh: '$\\text{H}_2\\text{CO}_3 + \\text{OH}^- \\to \\text{HCO}_3^- + \\text{H}_2\\text{O}$', en: '$\\text{H}_2\\text{CO}_3 + \\text{OH}^- \\to \\text{HCO}_3^- + \\text{H}_2\\text{O}$' },
            ],
            [
              { zh: '细胞内双盐磷酸盐 {{term:buffer-solution|buffer}}：$\\text{NaH}_2\\text{PO}_4 + \\text{Na}_2\\text{HPO}_4$（$\\text{H}_2\\text{PO}_4^- / \\text{HPO}_4^{2-}$）', en: 'Dual-salt intracellular phosphate: $\\text{NaH}_2\\text{PO}_4 + \\text{Na}_2\\text{HPO}_4$' },
              { zh: '$\\text{HPO}_4^{2-} + \\text{H}^+ \\to \\text{H}_2\\text{PO}_4^-$', en: '$\\text{HPO}_4^{2-} + \\text{H}^+ \\to \\text{H}_2\\text{PO}_4^-$' },
              { zh: '$\\text{H}_2\\text{PO}_4^- + \\text{OH}^- \\to \\text{HPO}_4^{2-} + \\text{H}_2\\text{O}$', en: '$\\text{H}_2\\text{PO}_4^- + \\text{OH}^- \\to \\text{HPO}_4^{2-} + \\text{H}_2\\text{O}$' },
            ],
            [
              { zh: '单盐 {{term:amphiprotic|amphiprotic}} 磷酸盐 {{term:buffer-solution|buffer}}：纯 $\\text{Ca(H}_2\\text{PO}_4)_2(aq)$（高浓度 $\\text{H}_2\\text{PO}_4^-$）', en: 'Single-salt amphiprotic phosphate: $\\text{Ca(H}_2\\text{PO}_4)_2(aq)$ (high $[\\text{H}_2\\text{PO}_4^-]$)' },
              { zh: '$\\text{H}_2\\text{PO}_4^- + \\text{H}^+ \\to \\text{H}_3\\text{PO}_4$（$\\text{H}_2\\text{PO}_4^-$ 作 {{term:bronsted-lowry-base}} 受质子）', en: '$\\text{H}_2\\text{PO}_4^- + \\text{H}^+ \\to \\text{H}_3\\text{PO}_4$ ($\\text{H}_2\\text{PO}_4^-$ accepts $\\text{H}^+$)' },
              { zh: '$\\text{H}_2\\text{PO}_4^- + \\text{OH}^- \\to \\text{HPO}_4^{2-} + \\text{H}_2\\text{O}$（$\\text{H}_2\\text{PO}_4^-$ 作 {{term:bronsted-lowry-acid}} 给质子）', en: '$\\text{H}_2\\text{PO}_4^- + \\text{OH}^- \\to \\text{HPO}_4^{2-} + \\text{H}_2\\text{O}$ ($\\text{H}_2\\text{PO}_4^-$ donates $\\text{H}^+$)' },
            ],
          ],
        },
        {
          type: 'diagram',
          diagramId: 'basic-buffer-and-exhaustion',
          caption: {
            zh: '左边展示 {{term:basic-buffer}}（$\\text{NH}_3/\\text{NH}_4^+$）与磷酸盐体系的双储池抗酸碱方程；右边画出过量 {{term:strong-acid}} 耗尽 $[\\text{A}^-]$ 后 {{term:buffer-capacity}} 失效的断崖拐点，以及“单侧缓冲”常见陷阱。',
            en: 'Left: basic ($\\text{NH}_3/\\text{NH}_4^+$) and phosphate ($\\text{H}_2\\text{PO}_4^-/\\text{HPO}_4^{2-}$) buffer reservoirs; Right: sharp pH cliff once excess strong acid depletes $[\\text{A}^-]$ plus the one-sided non-buffer system.',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '{{term:buffer-capacity}} 耗尽、单侧陷阱与决定缓冲 {{term:ph}} 的 3 个因素',
            en: '{{term:buffer-capacity|Buffer Capacity}} Exhaustion, One-Sided Systems & Factors Setting Buffer pH',
          },
          columns: [
            {
              title: { zh: '{{term:buffer-capacity}} 耗尽与单侧陷阱', en: 'Capacity Exhaustion & One-Sided Trap' },
              subtitle: { zh: '高频 2–3 分简答考点', en: 'High-frequency Paper 4 explanations' },
              tone: 'accent',
              points: [
                {
                  zh: '**过量 {{term:strong-acid}} 把储库用光**：向小体积 {{term:buffer-solution}} 加过量稀 $\\text{H}_2\\text{SO}_4$ 时，所有 $\\text{RCOO}^-$ 都会被质子化耗尽，剩余 $\\text{H}^+$ 让 {{term:ph}} 骤降，具体取决于剩余强酸浓度（例如剩余 $[\\text{H}^+] \\approx 0.1\\,\\moldm$ 时 $\\pH \\approx 1$）。',
                  en: '**Reservoir exhaustion**: Excess dilute $\\text{H}_2\\text{SO}_4$ added to a small buffer sample protonates all $\\text{RCOO}^-$, leaving unreacted $\\text{H}^+$ so pH plunges sharply depending on the excess strong-acid concentration (e.g. $\\pH \\approx 1$ when remaining $[\\text{H}^+] \\approx 0.1\\,\\moldm$).',
                },
                {
                  zh: '**单侧缓冲陷阱（$\\text{CH}_3\\text{CH}_2\\text{COOH} + \\text{NaCl}$）**：加少量 $\\text{NaOH}$ 时能当场中和出 $\\text{CH}_3\\text{CH}_2\\text{COO}^-$ 起到缓冲；但加 $\\text{H}_2\\text{SO}_4$ 时缺少共轭碱储库，完全无法缓冲。',
                  en: '**One-sided trap ($\\text{CH}_3\\text{CH}_2\\text{COOH} + \\text{NaCl}$)**: Adding $\\text{NaOH}$ forms $\\text{CH}_3\\text{CH}_2\\text{COO}^-$ and buffers, whereas adding $\\text{H}_2\\text{SO}_4$ fails because no conjugate base reservoir exists.',
                },
                {
                  zh: '**高 {{term:pka}} 弱酸缓冲（$\\text{HBrO} / \\text{NaBrO}$）**：$\\text{HBrO}$ 的 $\\pKa = 8.70$，其共轭碱为 $\\text{BrO}^-$（配制用 $\\text{NaBrO}$，或向过量 $\\text{HBrO}$ 加少量 $\\text{NaOH}$ 部分中和）；它按组成属于 {{term:acidic-buffer}}（弱酸 + 共轭碱盐），只是缓冲区间落在 $\\pH > 7$，与 {{term:basic-buffer}}（$\\text{NH}_3/\\text{NH}_4^+$）按组成区分。',
                  en: '**High-$\\pKa$ weak-acid buffer ($\\text{HBrO} / \\text{NaBrO}$)**: $\\text{HBrO}$ ($\\pKa = 8.70$) pairs with conjugate base $\\text{BrO}^-$ (from $\\text{NaBrO}$, or partial neutralisation of excess $\\text{HBrO}$ with limited $\\text{NaOH}$); by composition it is an {{term:acidic-buffer}} (weak acid + conjugate base salt) operating at $\\pH > 7$, distinct from a {{term:basic-buffer}} ($\\text{NH}_3/\\text{NH}_4^+$).',
                },
                {
                  zh: '**酚类缓冲（hexylresorcinol / 酚钠盐）**：{{term:phenol}} 类弱酸（如 hexylresorcinol）同样可在 $\\pH > 7$ 形成 {{term:acidic-buffer}}；可直接加入对应的 {{term:phenoxide-ion|sodium phenoxide}} 盐，或向过量酚加少量 $\\text{NaOH}$ 部分中和制得。',
                  en: '**Phenolic buffer (hexylresorcinol / sodium phenoxide)**: Phenolic weak acids such as hexylresorcinol also form $\\pH > 7$ {{term:acidic-buffer|acidic-type buffers}}, prepared either directly with the {{term:phenoxide-ion|sodium phenoxide}} salt or by partial neutralisation of excess {{term:phenol}} with limited $\\text{NaOH}$.',
                },
              ],
            },
            {
              title: { zh: '决定缓冲 {{term:ph}} 的 3 因素与稀释效应', en: '3 Factors Governing Buffer pH & Dilution' },
              subtitle: { zh: 'CIE 标答 3 要点', en: 'Exact CIE 3-point rubric' },
              tone: 'cool',
              points: [
                {
                  zh: '**因素 ①**：{{term:weak-acid}} 本身的 {{term:acid-dissociation-constant|Ka}}（或 {{term:pka}}），决定了缓冲中心 {{term:ph}}。',
                  en: '**Factor (1)**: The $K_a$ (or $\\text{p}K_a$) of the weak acid sets the central buffer pH.',
                },
                {
                  zh: '**因素 ②**：共轭碱与酸的浓度比 $[\\text{A}^-]/[\\text{HA}]$；适度加水稀释让两浓度同比缩小，比值和 {{term:ph}} 几乎不变，但 {{term:buffer-capacity}} 会下降。',
                  en: '**Factor (2)**: Concentration ratio $[\\text{A}^-]/[\\text{HA}]$ (moderate dilution scales both equally so pH stays virtually unchanged, though {{term:buffer-capacity}} drops).',
                },
                {
                  zh: '**因素 ③**：**温度**——温度改变平衡常数 {{term:acid-dissociation-constant|Ka}}，从而微调缓冲 {{term:ph}}。',
                  en: '**Factor (3)**: **Temperature** (alters $K_a$ and hence shifts buffer pH slightly).',
                },
              ],
            },
          ],
        },
        {
          type: 'callout',
          variant: 'key-rule',
          title: {
            zh: '{{term:buffer-capacity|Buffer Capacity}} 的定义、最佳比例与稀释效应',
            en: '{{term:buffer-capacity|Buffer Capacity}}: Definition, Optimal Ratio & Dilution',
          },
          body: {
            zh: '{{term:buffer-capacity}} 是指缓冲溶液在 {{term:ph}} 发生显著变化前，能够中和的外加 {{term:strong-acid}} 或 {{term:strong-base}} 的最大量；它由下面三条定量规律决定：',
            en: '{{term:buffer-capacity|Buffer capacity}} is the maximum amount of added {{term:strong-acid}} or {{term:strong-base}} a buffer can neutralise before its pH changes significantly, governed by three quantitative principles:',
          },
          points: [
            {
              zh: '**取决于绝对储库浓度 $[\\text{HA}] + [\\text{A}^-]$**：$\\pH$ 只看比值 $[\\text{A}^-]/[\\text{HA}]$，而 {{term:buffer-capacity}} 与两者的绝对浓度成正比——例如 $0.50\\,\\moldm$ 等摩尔缓冲液与 $0.050\\,\\moldm$ 缓冲液 $\\pH$ 相同，但前者抗酸碱容量是后者的 10 倍。',
              en: '**Scales with absolute reservoir concentration ($[\\text{HA}] + [\\text{A}^-]$)**: While pH depends only on the ratio $[\\text{A}^-]/[\\text{HA}]$, capacity scales directly with absolute concentrations — e.g. a $0.50\\,\\moldm$ equimolar buffer has the same pH as a $0.050\\,\\moldm$ one, but 10 times the capacity.',
            },
            {
              zh: '**$1:1$ 比例（$\\pH = \\pKa$）最均衡**：当 $[\\text{HA}] = [\\text{A}^-]$ 时，对酸和碱双向的缓冲能力达到最均衡的峰值；有效缓冲范围通常在 $\\pKa \\pm 1$（对应 $[\\text{A}^-]/[\\text{HA}]$ 介于 $1:10$ 与 $10:1$ 之间）。',
              en: '**Most balanced at a $1:1$ ratio ($\\pH = \\pKa$)**: Equal reservoirs ($[\\text{HA}] = [\\text{A}^-]$) give maximum balanced resistance to both acid and alkali; the effective buffering window is roughly $\\pKa \\pm 1$ ($0.1 \\le [\\text{A}^-]/[\\text{HA}] \\le 10$).',
            },
            {
              zh: '**适度稀释不改 $\\pH$，但会降低容量**：加水稀释会使 $[\\text{HA}]$ 与 $[\\text{A}^-]$ 同比例下降，比值 $[\\text{A}^-]/[\\text{HA}]$ 约分抵消故 $\\pH$ 基本不变，但单位体积内的储备摩尔数变小，{{term:buffer-capacity}} 随之下降。',
              en: '**Dilution keeps pH steady but lowers capacity**: Adding water scales $[\\text{HA}]$ and $[\\text{A}^-]$ by the same factor so $[\\text{A}^-]/[\\text{HA}]$ cancels and pH stays almost constant, while the smaller absolute concentrations reduce {{term:buffer-capacity}}.',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: {
            zh: '生理应用：血液碳酸氢盐与细胞内磷酸盐 {{term:buffer-solution}}',
            en: 'Biological Buffering: Blood Bicarbonate & Intracellular Phosphate',
          },
          body: {
            zh: '人体血浆 {{term:ph}} 必须牢牢稳在 $7.35\\text{–}7.45$ 以维持酶的立体活性，靠的是下面这套精密的双线缓冲协作：',
            en: 'Human plasma must remain tightly held at $\\pH\\,7.35\\text{–}7.45$ to keep enzyme active sites functional, using two coordinated biological buffer systems:',
          },
          points: [
            {
              zh: '**血液核心缓冲对**：由 $\\text{H}_2\\text{CO}_3(aq) \\rightleftharpoons \\text{H}^+(aq) + \\text{HCO}_3^-(aq)$ 主导，并由溶解的 $\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{CO}_3$ 持续补给。',
              en: '**Blood bicarbonate pair**: Governed by $\\text{H}_2\\text{CO}_3(aq) \\rightleftharpoons \\text{H}^+(aq) + \\text{HCO}_3^-(aq)$, continuously supplied by dissolved $\\text{CO}_2(aq)$.',
            },
            {
              zh: '**双向抗波动**：代谢产生多余 $\\text{H}^+$ 时，按 {{term:le-chatelier-principle}} 平衡左移生成 $\\text{CO}_2$ 并经肺呼出；若偏碱，则由 $\\text{H}_2\\text{CO}_3$ 中和 $\\text{OH}^-$ 转化为 $\\text{HCO}_3^-$ 和 $\\text{H}_2\\text{O}$。',
              en: '**Two-way regulation**: Excess metabolic $\\text{H}^+$ shifts equilibrium left to be exhaled as $\\text{CO}_2$ via the lungs, while excess $\\text{OH}^-$ reacts with $\\text{H}_2\\text{CO}_3$ to form $\\text{HCO}_3^-$ and $\\text{H}_2\\text{O}$.',
            },
            {
              zh: '**细胞内液接力**：细胞内部另由 $\\text{H}_2\\text{PO}_4^- / \\text{HPO}_4^{2-}$ 这组 {{term:conjugate-acid-base-pair}} 负责日常稳压。',
              en: '**Intracellular backup**: Inside cells, the $\\text{H}_2\\text{PO}_4^- / \\text{HPO}_4^{2-}$ {{term:conjugate-acid-base-pair}} maintains steady pH.',
            },
          ],
          equationTex: '\\text{CO}_2(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_2\\text{CO}_3(aq) \\rightleftharpoons \\text{H}^+(aq) + \\text{HCO}_3^-(aq)',
        },
        {
          type: 'formula-band',
          items: [
            {
              label: { zh: '缓冲液 [H⁺] 基本式', en: 'Direct Ka Rearrangement' },
              tex: '[\\text{H}^+] = \\Ka \\cdot \\frac{[\\text{HA}]}{[\\text{A}^-]} = \\Ka \\cdot \\frac{n(\\text{HA})}{n(\\text{A}^-)}',
              units: 'mol dm⁻³',
              note: { zh: '同一容器里体积 $V$ 直接约掉，拿物质的量比值算最省事！', en: 'Shared volume V cancels — use mole ratio directly!' },
            },
            {
              label: { zh: 'Henderson–Hasselbalch 方程（两行推导）', en: 'Henderson–Hasselbalch Equation (2-Line Derivation)' },
              tex: '\\pH = \\pKa + \\log_{10}\\!\\left(\\frac{[\\text{A}^-]}{[\\text{HA}]}\\right)',
              note: { zh: '把 $\\Ka = [\\text{H}^+][\\text{A}^-]/[\\text{HA}]$ 两边取 $-\\log_{10}$ 就能推出来；$[\\text{A}^-] = [\\text{HA}]$ 时正好 $\\pH = \\pKa$', en: 'Take $-\\log_{10}$ of $\\Ka = [\\text{H}^+][\\text{A}^-]/[\\text{HA}]$; when $[\\text{A}^-] = [\\text{HA}]$, $\\pH = \\pKa$' },
            },
            {
              label: { zh: '碱性缓冲液 (NH₃ / NH₄Cl · CIE 直用 Ka)', en: 'Basic Buffer (Direct Ka Route)' },
              tex: '[\\text{H}^+] = \\Ka(\\text{NH}_4^+) \\cdot \\frac{[\\text{NH}_4^+]}{[\\text{NH}_3]} \\iff \\pH = \\pKa(\\text{NH}_4^+) + \\log_{10}\\!\\left(\\frac{[\\text{NH}_3]}{[\\text{NH}_4^+]}\\right)',
              note: { zh: 'CIE 会直接给 {{term:acid-dissociation-constant|Ka}}($\\text{NH}_4^+$) $= 5.6 \\times 10^{-10}\\,\\moldm$（$\\pKa = 9.25$）', en: 'CIE supplies $\\Ka(\\text{NH}_4^+) = 5.6 \\times 10^{-10}\\,\\moldm$ ($\\pKa = 9.25$) directly' },
            },
          ],
        },
        {
          type: 'prose',
          heading: {
            zh: '滴定曲线的三大看点与 {{term:indicator}} 选配',
            en: 'Titration Curve Landmarks & Indicator Selection',
          },
          paragraphs: [
            {
              zh: '把滴定剂一滴滴加进去，画出 {{term:ph}} 随体积变化的曲线，抓住下面三个关键地标就能读懂整张图：',
              en: 'Follow pH against added titrant volume and look for three key CIE exam landmarks on every titration curve:',
            },
          ],
          bullets: [
            {
              zh: '**{{term:equivalence-point|Equivalence point}} 与垂直突跃**：酸碱恰好按计量比反应完的那一刻，曲线会出现陡峭的垂直跳变；跳变偏酸还是偏碱，由生成盐的水解决定。',
              en: '**{{term:equivalence-point|Equivalence point}} & vertical jump**: Stoichiometric neutralisation produces a steep vertical pH jump positioned by salt hydrolysis.',
            },
            {
              zh: '**怎么选 {{term:indicator}}（{{term:end-point}}）**：挑一个完整变色区间正好“塞进”垂直突跃段里的 {{term:indicator|indicator}}，让临门一滴（$\\approx 0.05\\,\\text{cm}^3$）就能干脆变色。CIE 9701（2025–2027，p. 67）官方 4 种标准指示剂为：**methyl orange**（$2.9\\text{–}4.6$，红 → 黄）、**bromophenol blue**（$3.0\\text{–}4.5$，黄 → 蓝）、**thymol blue**（$8.0\\text{–}9.6$，黄 → 蓝）与 **thymolphthalein**（$9.3\\text{–}10.5$，无色 → 蓝）。',
              en: '**Indicator selection ({{term:end-point|end-point}})**: Choose an {{term:indicator|indicator}} whose full colour-change range sits completely inside the vertical section so a single drop ($\\approx 0.05\\,\\text{cm}^3$) gives a sharp colour shift. The four official CIE 9701 (2025–2027, p. 67) indicators are **methyl orange** ($2.9\\text{–}4.6$, red → yellow), **bromophenol blue** ($3.0\\text{–}4.5$, yellow → blue), **thymol blue** ($8.0\\text{–}9.6$, yellow → blue) and **thymolphthalein** ($9.3\\text{–}10.5$, colourless → blue).',
            },
            {
              zh: '**{{term:buffer-region|Buffer region}} 与 {{term:half-equivalence-point}}**：{{term:weak-acid}} + {{term:strong-base}} 在 $0 < V < V_{\\text{eq}}$ 走出平缓平台；中点 $V = \\tfrac{1}{2}V_{\\text{eq}}$ 处 $[\\text{HA}] = [\\text{A}^-]$，由 {{term:henderson-hasselbalch}} 直接得 **$\\pH = \\pKa$**。',
              en: '**{{term:buffer-region|Buffer region}} & {{term:half-equivalence-point|half-equivalence point}}**: For weak acid + strong base ($0 < V < V_{\\text{eq}}$), partial neutralisation creates a flat buffer region; at $V = \\tfrac{1}{2}V_{\\text{eq}}$, $[\\text{HA}] = [\\text{A}^-]$ so {{term:henderson-hasselbalch|Henderson–Hasselbalch}} gives **$\\pH = \\pKa$** directly.',
            },
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '四类典型滴定曲线的垂直突跃与 CIE 9701 (p. 67) {{term:indicator}} 选配（25.0 cm³ 0.100 mol dm⁻³ 体系）',
            en: 'Titration Curve Steep Ranges & Official CIE 9701 (p. 67) Indicator Suitability (25.0 cm³ of 0.100 mol dm⁻³ system)',
          },
          headers: [
            { zh: '滴定组合', en: 'Titration Pair' },
            { zh: '{{term:equivalence-point}} pH', en: 'Equivalence pH' },
            { zh: '垂直突跃区间', en: 'Vertical Jump' },
            { zh: '适用 {{term:indicator|Indicator}}（CIE p. 67）', en: 'Suitable Indicator(s) (CIE p. 67)' },
          ],
          rows: [
            [
              { zh: '{{term:strong-acid}} + {{term:strong-base}}（$\\text{HCl} + \\text{NaOH}$）', en: 'Strong acid + strong base' },
              { zh: '$7.00$', en: '$7.00$' },
              { zh: '$2.8\\text{–}11.2$', en: '$2.8\\text{–}11.2$' },
              { zh: '4 种官方指示剂均可：**Methyl orange** ($2.9\\text{–}4.6$)、**Bromophenol blue** ($3.0\\text{–}4.5$)、**Thymol blue** ($8.0\\text{–}9.6$)、**Thymolphthalein** ($9.3\\text{–}10.5$)（注：2022 前旧题/教材亦常列 bromothymol blue $6.0\\text{–}7.6$ 与 phenolphthalein $8.3\\text{–}10.0$）', en: 'All 4 official indicators: **methyl orange** ($2.9\\text{–}4.6$), **bromophenol blue** ($3.0\\text{–}4.5$), **thymol blue** ($8.0\\text{–}9.6$), **thymolphthalein** ($9.3\\text{–}10.5$) (pre-2022 papers/texts also cited bromothymol blue $6.0\\text{–}7.6$ & phenolphthalein $8.3\\text{–}10.0$)' },
            ],
            [
              { zh: '{{term:weak-acid}} + {{term:strong-base}}（$\\text{CH}_3\\text{COOH} + \\text{NaOH}$）', en: 'Weak acid + strong base' },
              { zh: '$\\approx 8.7$（$> 7$，盐水解呈碱）', en: '$\\approx 8.7$ ($> 7$)' },
              { zh: '$7.0\\text{–}10.5$', en: '$7.0\\text{–}10.5$' },
              { zh: '**Thymolphthalein** ($9.3\\text{–}10.5$) 或 **Thymol blue** ($8.0\\text{–}9.6$)（注：2022 前旧考纲真题常用 phenolphthalein $8.3\\text{–}10.0$，CIE 2025–2027 实践改用上述官方指示剂）', en: '**Thymolphthalein** ($9.3\\text{–}10.5$) or **thymol blue** ($8.0\\text{–}9.6$) (pre-2022 papers often cited phenolphthalein $8.3\\text{–}10.0$; CIE 2025–2027 practicals use the official indicators above)' },
            ],
            [
              { zh: '{{term:strong-acid}} + {{term:weak-base}}（$\\text{HCl} + \\text{NH}_3$）', en: 'Strong acid + weak base' },
              { zh: '$\\approx 5.3$（$< 7$，盐水解呈酸）', en: '$\\approx 5.3$ ($< 7$)' },
              { zh: '$2.8\\text{–}7.5$', en: '$2.8\\text{–}7.5$' },
              { zh: '**Methyl orange** ($2.9\\text{–}4.6$) 或 **Bromophenol blue** ($3.0\\text{–}4.5$)', en: '**Methyl orange** ($2.9\\text{–}4.6$) or **bromophenol blue** ($3.0\\text{–}4.5$)' },
            ],
            [
              { zh: '{{term:weak-acid}} + {{term:weak-base}}（$\\text{CH}_3\\text{COOH} + \\text{NH}_3$）', en: 'Weak acid + weak base' },
              { zh: '$\\approx 7$', en: '$\\approx 7$' },
              { zh: '无明显垂直突跃', en: 'No sharp vertical jump' },
              { zh: '无合适 {{term:indicator|indicator}}（改用 pH meter）', en: 'No suitable indicator (use a pH meter)' },
            ],
          ],
        },
        {
          type: 'lab',
          labId: 'titration-buffer',
          caption: {
            zh: '拖动滴定体积滑块，亲自看看 {{term:half-equivalence-point}}（$\\pH = \\pKa$）和物种比例变化；在 {{term:buffer-region}} 点一下「+ small H⁺ / + small OH⁻」，对比 {{term:buffer-solution}} 与纯水的 $\\Delta\\pH$ 差异，再叠上 {{term:indicator|indicator}} 变色带检验选配。',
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
                zh: '先算出初始的 $n(\\text{HCOOH})$ 与 $n(\\text{NaOH})$，确认 {{term:weak-acid}} 确实过量，这样才能配出 {{term:buffer-solution}}。',
                en: 'Find initial moles of $\\text{HCOOH}$ and $\\text{NaOH}$ to confirm excess weak acid.',
              },
              mathTex: 'n(\\text{HCOOH})_{\\text{init}} = 0.0500 \\times 0.200 = 0.0100\\,\\text{mol}, \\qquad n(\\text{NaOH}) = 0.0250 \\times 0.240 = 0.00600\\,\\text{mol}',
            },
            {
              label: { zh: '按 1:1 化学计量求剩余弱酸与生成共轭碱', en: 'Find remaining HA and formed A⁻ after neutralisation' },
              explanation: {
                zh: '$\\text{HCOOH} + \\text{NaOH} \\to \\text{HCOONa} + \\text{H}_2\\text{O}$ 彻底反应完，消耗掉多少强碱，就对应生成多少共轭碱 $\\text{HCOO}^-$。',
                en: 'Every mole of $\\text{NaOH}$ converts one mole of $\\text{HCOOH}$ into $\\text{HCOO}^-$.',
              },
              mathTex: 'n(\\text{HCOOH})_{\\text{eq}} = 0.0100 - 0.00600 = 0.00400\\,\\text{mol}, \\qquad n(\\text{HCOO}^-)_{\\text{eq}} = 0.00600\\,\\text{mol}',
            },
            {
              label: { zh: '代入 Henderson–Hasselbalch 方程求 pH', en: 'Apply Henderson–Hasselbalch using the mole ratio' },
              explanation: {
                zh: '两物种同在 $75.0\\,\\text{cm}^3$ 混合液里，浓度比直接等于物质的量之比，代入 {{term:henderson-hasselbalch}} 一步出数。',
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
            zh: '遇到二元盐如 $\\text{Ca(CH}_3\\text{COO)}_2$ 时多看一眼角标：$1\\,\\text{mol}$ 盐能电离出 $2\\,\\text{mol}$ $\\text{CH}_3\\text{COO}^-$，算共轭碱浓度记得乘 2。',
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
                zh: 'Thymolphthalein ($9.3\\text{–}10.5$)，因为滴定起点溶液呈碱性。',
                en: 'Thymolphthalein (9.3–10.5), because the initial analyte is alkaline.',
              },
            },
            {
              id: 'b',
              label: {
                zh: 'Methyl orange ($2.9\\text{–}4.6$)，因为其变色区间完全位于 $2.8\\text{–}7.5$ 的酸性垂直突跃段内。',
                en: 'Methyl orange (2.9–4.6), because its colour-change range lies completely within the steep acidic vertical drop (pH 2.8–7.5).',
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
            zh: '{{term:strong-acid}} 滴定 {{term:weak-base}} 到 {{term:equivalence-point}} 时生成 $\\text{NH}_4\\text{Cl}$，由于 $\\text{NH}_4^+$ 水解显酸性，{{term:equivalence-point}} 落在 $\\pH \\approx 5.3$，垂直突跃段位于 $\\pH\\,2.8\\text{–}7.5$。因此应选用 CIE 9701 (p. 67) 官方酸性区 {{term:indicator|indicator}} **methyl orange（$2.9\\text{–}4.6$）**（或 **bromophenol blue，$3.0\\text{–}4.5$**）；而 **thymolphthalein（$9.3\\text{–}10.5$）**（以及 2022 前旧考纲常见的 phenolphthalein $8.3\\text{–}10.0$）会在前面的 {{term:buffer-region}} 就提前慢慢变色。',
            en: 'At equivalence, $\\text{NH}_4^+$ hydrolyses slightly to give an acidic solution ($\\pH \\approx 5.3$) with a vertical drop across $\\pH\\,2.8\\text{–}7.5$. Official CIE 9701 (p. 67) acidic-range indicators **methyl orange ($2.9\\text{–}4.6$)** (or **bromophenol blue, $3.0\\text{–}4.5$**) fall cleanly inside this drop, whereas **thymolphthalein ($9.3\\text{–}10.5$)** (as well as pre-2022 phenolphthalein, $8.3\\text{–}10.0$) changes gradually inside the buffer region.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-14-2b',
          title: {
            zh: '典例 14.2B — 碱性缓冲（过量 NH₃ + HCl）与反求固体缓冲盐质量 (g)',
            en: 'Worked Example 14.2B — Basic Buffer (Excess NH₃ + HCl) & Reverse Solid-Salt Mass',
          },
          prompt: {
            zh: '(a) 将 $50.0\\,\\text{cm}^3$ $0.200\\,\\moldm$ $\\text{NH}_3(aq)$ 与 $20.0\\,\\text{cm}^3$ $0.100\\,\\moldm$ $\\text{HCl}(aq)$ 混合，已知 $\\Ka(\\text{NH}_4^+) = 5.6 \\times 10^{-10}\\,\\moldm$，求缓冲液 pH。(b) 向含 $5.00\\,\\text{g}$ 丙酸（$M_r = 74.0,\\ \\Ka = 1.35 \\times 10^{-5}\\,\\moldm$）的溶液中加入固体丙酸钠（$M_r = 96.0$）配制 $\\pH = 5.00$ 的缓冲液，求所需丙酸钠质量。',
            en: '(a) $50.0\\,\\text{cm}^3$ of $0.200\\,\\moldm$ $\\text{NH}_3(aq)$ is mixed with $20.0\\,\\text{cm}^3$ of $0.100\\,\\moldm$ $\\text{HCl}(aq)$; given $\\Ka(\\text{NH}_4^+) = 5.6 \\times 10^{-10}\\,\\moldm$, find the pH. (b) Calculate the mass of solid sodium propanoate ($M_r = 96.0$) required to buffer $5.00\\,\\text{g}$ of propanoic acid ($M_r = 74.0,\\ \\Ka = 1.35 \\times 10^{-5}$) at $\\pH = 5.00$.',
          },
          steps: [
            {
              label: { zh: '(a) 求反应后剩余 NH₃ 与生成 NH₄⁺ 物质的量', en: '(a) Find remaining NH₃ and formed NH₄⁺ moles' },
              explanation: {
                zh: '$\\text{NH}_3 + \\text{HCl} \\to \\text{NH}_4\\text{Cl}$ 按 1:1 消耗；氨水过量，正好留下 $\\text{NH}_3$ 与 $\\text{NH}_4^+$ 搭成 {{term:basic-buffer}}。',
                en: 'Neutralisation consumes $\\text{NH}_3$ and $\\text{HCl}$ in a 1:1 ratio, leaving excess $\\text{NH}_3$.',
              },
              mathTex: 'n(\\text{NH}_3)_{\\text{rem}} = 0.0100 - 0.00200 = 0.00800\\,\\text{mol},\\qquad n(\\text{NH}_4^+) = 0.00200\\,\\text{mol}',
            },
            {
              label: { zh: '(a) 直代 Ka(NH₄⁺) 表达式求 [H⁺] 与 pH', en: '(a) Substitute directly into Ka(NH₄⁺) for [H⁺] and pH' },
              explanation: {
                zh: '同一容器总体积直接约掉，把摩尔比代进 {{term:acid-dissociation-constant|Ka}}($\\text{NH}_4^+$) 就能直接算出 $[\\text{H}^+]$ 和 {{term:ph}}。',
                en: 'Total volume cancels, giving $[\\text{H}^+]$ directly from the mole ratio.',
              },
              mathTex: '[\\text{H}^+] = 5.6 \\times 10^{-10} \\times \\frac{0.00200}{0.00800} = 1.40 \\times 10^{-10}\\,\\moldm \\implies \\pH = 9.85',
            },
            {
              label: { zh: '(b) 先求丙酸物质的量与目标 [H⁺]，再反推固体盐质量', en: '(b) Convert acid mass to moles, solve n(A⁻), then multiply by Mr' },
              explanation: {
                zh: '把缓冲式倒推写成 $n(\\text{A}^-) = \\frac{\\Ka \\cdot n(\\text{HA})}{[\\text{H}^+]}$，先解出丙酸钠物质的量，再乘以 $M_r = 96.0$ 换算成质量。',
                en: 'Rearrange the buffer equation for $n(\\text{A}^-)$ and multiply by $M_r(\\text{C}_2\\text{H}_5\\text{COONa}) = 96.0$.',
              },
              mathTex: 'n(\\text{HA}) = \\frac{5.00}{74.0} = 0.06757\\,\\text{mol} \\implies n(\\text{A}^-) = \\frac{1.35 \\times 10^{-5} \\times 0.06757}{1.00 \\times 10^{-5}} = 0.09122\\,\\text{mol} \\implies m = 0.09122 \\times 96.0 = 8.76\\,\\text{g}',
            },
          ],
          finalAnswer: {
            zh: '(a) 碱性缓冲液 $\\pH = 9.85$；(b) 需加入固体丙酸钠 $8.76\\,\\text{g}$。',
            en: '(a) Basic buffer $\\pH = 9.85$; (b) Required mass of sodium propanoate $= 8.76\\,\\text{g}$.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-14-2c',
          title: {
            zh: '典例 14.2C — 缓冲液加入少量强酸后的 pH 变化（对比纯水）',
            en: 'Worked Example 14.2C — Buffer pH Change on Adding Small Strong Acid (vs Pure Water)',
          },
          prompt: {
            zh: '向 $1.00\\,\\text{dm}^3$ 含 $0.50\\,\\moldm$ $\\text{CH}_3\\text{COOH}$ 与 $0.50\\,\\moldm$ $\\text{CH}_3\\text{COONa}$ 的缓冲溶液（$\\Ka = 1.74 \\times 10^{-5}\\,\\moldm$）中加入 $0.010\\,\\text{mol}$ $\\text{HCl}$（忽略体积变化）。计算加酸前后的 pH 变化，并与向 $1.00\\,\\text{dm}^3$ 纯水中加入等量 $\\text{HCl}$ 的结果对比。',
            en: '$0.010\\,\\text{mol}$ of $\\text{HCl}$ is added (with negligible volume change) to $1.00\\,\\text{dm}^3$ of a buffer containing $0.50\\,\\moldm$ $\\text{CH}_3\\text{COOH}$ and $0.50\\,\\moldm$ $\\text{CH}_3\\text{COONa}$ ($\\Ka = 1.74 \\times 10^{-5}\\,\\moldm$). Calculate the pH before and after addition, and compare with adding the same $\\text{HCl}$ to $1.00\\,\\text{dm}^3$ of pure water.',
          },
          steps: [
            {
              label: { zh: '计算加酸前的初始缓冲 pH', en: 'Find the initial buffer pH' },
              explanation: {
                zh: '初始时 $[\\text{CH}_3\\text{COOH}] = [\\text{CH}_3\\text{COO}^-] = 0.50\\,\\moldm$，处于 $1:1$ 最均衡 {{term:buffer-capacity}} 点，直接得 $\\pH = \\pKa$。',
                en: 'Initially $[\\text{CH}_3\\text{COOH}] = [\\text{CH}_3\\text{COO}^-] = 0.50\\,\\moldm$ (optimal $1:1$ {{term:buffer-capacity}}), so $\\pH = \\pKa$.',
              },
              mathTex: '\\pKa = -\\log_{10}(1.74 \\times 10^{-5}) = 4.76 \\implies \\pH_{\\text{before}} = 4.76',
            },
            {
              label: { zh: '按 1:1 消耗共轭碱、生成弱酸，更新储库物质的量', en: 'Update reservoir moles after H⁺ neutralisation' },
              explanation: {
                zh: '外加的 $0.010\\,\\text{mol}$ $\\text{H}^+$ 被共轭碱按 $\\text{CH}_3\\text{COO}^- + \\text{H}^+ \\to \\text{CH}_3\\text{COOH}$ 全部中和：弱酸增加 $0.010\\,\\text{mol}$，共轭碱减少 $0.010\\,\\text{mol}$。',
                en: 'All $0.010\\,\\text{mol}$ of added $\\text{H}^+$ reacts via $\\text{CH}_3\\text{COO}^- + \\text{H}^+ \\to \\text{CH}_3\\text{COOH}$, increasing $n(\\text{HA})$ and decreasing $n(\\text{A}^-)$ by $0.010\\,\\text{mol}$.',
              },
              mathTex: 'n(\\text{CH}_3\\text{COOH}) = 0.50 + 0.010 = 0.51\\,\\text{mol},\\qquad n(\\text{CH}_3\\text{COO}^-) = 0.50 - 0.010 = 0.49\\,\\text{mol}',
            },
            {
              label: { zh: '代入 Henderson–Hasselbalch 方程并对比纯水', en: 'Evaluate new buffer pH and compare with pure water' },
              explanation: {
                zh: '储库比值只从 $1.00$ 微调到 $0.49/0.51 = 0.961$，缓冲液 $\\pH$ 仅下降 $0.02$；若把同样的 $0.010\\,\\text{mol}$ $\\text{HCl}$ 加进 $1.00\\,\\text{dm}^3$ 纯水，$[\\text{H}^+] = 0.010\\,\\moldm$，$\\pH$ 会从 $7.00$ 骤跌至 $2.00$（$\\Delta\\pH = -5.00$）。',
                en: 'The ratio shifts only slightly from $1.00$ to $0.49/0.51$, changing buffer pH by just $-0.02$; in $1.00\\,\\text{dm}^3$ of pure water, $[\\text{H}^+] = 0.010\\,\\moldm$ plunges pH from $7.00$ to $2.00$ ($\\Delta\\pH = -5.00$).',
              },
              mathTex: '\\pH_{\\text{after}} = 4.76 + \\log_{10}\\!\\left(\\frac{0.49}{0.51}\\right) = 4.76 - 0.017 = 4.74 \\qquad (\\Delta\\pH = -0.02)',
            },
          ],
          finalAnswer: {
            zh: '缓冲液 $\\pH$ 仅从 $4.76$ 微降至 $4.74$（$\\Delta\\pH = -0.02$）；纯水则从 $7.00$ 暴跌至 $2.00$（$\\Delta\\pH = -5.00$）。',
            en: 'Buffer pH drops only from $4.76$ to $4.74$ ($\\Delta\\pH = -0.02$), whereas pure water plunges from $7.00$ to $2.00$ ($\\Delta\\pH = -5.00$).',
          },
          trapNote: {
            zh: '若加入的是少量强碱（如 $0.010\\,\\text{mol}$ $\\text{NaOH}$），符号正好反过来：$n(\\text{HA})$ 减 $0.010$、$n(\\text{A}^-)$ 加 $0.010$，新 $\\pH = 4.76 + \\log_{10}(0.51/0.49) = 4.78$。',
            en: 'For a small alkali addition ($0.010\\,\\text{mol}$ $\\text{NaOH}$), reverse the signs: $n(\\text{HA}) = 0.49\\,\\text{mol}$ and $n(\\text{A}^-) = 0.51\\,\\text{mol}$, giving $\\pH = 4.76 + \\log_{10}(0.51/0.49) = 4.78$.',
          },
        },
        {
          type: 'checkpoint',
          id: 'cp-14-2b',
          question: {
            zh: '次溴酸 $\\text{HBrO}$ 的 $\\pKa = 8.70$。向 $25.0\\,\\text{cm}^3$ $0.100\\,\\moldm$ $\\text{HBrO}(aq)$ 中加入 $12.5\\,\\text{cm}^3$ $0.100\\,\\moldm$ $\\text{NaOH}(aq)$ 后，所得溶液的 pH 为：',
            en: 'Hypobromous acid $\\text{HBrO}$ has $\\pKa = 8.70$. Adding $12.5\\,\\text{cm}^3$ of $0.100\\,\\moldm$ $\\text{NaOH}(aq)$ to $25.0\\,\\text{cm}^3$ of $0.100\\,\\moldm$ $\\text{HBrO}(aq)$ gives a solution with pH:',
          },
          options: [
            { id: 'a', label: { zh: '$7.00$', en: '$7.00$' } },
            { id: 'b', label: { zh: '$8.70$（恰好处于半当量点，$[\\text{HBrO}] = [\\text{BrO}^-]$）', en: '$8.70$ (exact half-equivalence point, $[\\text{HBrO}] = [\\text{BrO}^-]$)' } },
            { id: 'c', label: { zh: '$5.05$', en: '$5.05$' } },
            { id: 'd', label: { zh: '$12.50$', en: '$12.50$' } },
          ],
          correctId: 'b',
          explanation: {
            zh: '选 **B**！$12.5\\,\\text{cm}^3$ 刚好中和一半 {{term:weak-acid}}（$\\tfrac{1}{2} V_{\\text{eq}}$），正好踩在 {{term:half-equivalence-point}} 上，此时 $[\\text{HBrO}] = [\\text{BrO}^-]$。代入 {{term:henderson-hasselbalch}} 瞬间得出 $\\pH = \\pKa + \\log_{10}(1) = 8.70$，是 CIE 经典的 1 分秒杀题。',
            en: '**B** is correct. Neutralising exactly half the weak acid ($12.5\\,\\text{cm}^3 = \\tfrac{1}{2}V_{\\text{eq}}$) sets $[\\text{HBrO}] = [\\text{BrO}^-]$, so $\\pH = \\pKa = 8.70$ directly.',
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
        zh: '学会给不同化学式的难溶盐写 {{term:solubility-product}}（$K_{sp}$）和推导单位，打通 $AB / AB_2 / A_3B_2$ 型的 {{term:solubility}} 互算，再靠 {{term:ionic-product}}（$Q$）判断沉淀、拿捏 {{term:common-ion-effect}} 的定量计算。',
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
          zh: '{{term:solubility-product}}（$K_{sp}$）是在给定温度下，难溶盐饱和溶液中各离子浓度以其溶解平衡方程式化学计量数为幂次的乘积。',
          keywords: ['product of the concentrations', 'saturated solution', 'sparingly soluble', 'power of their stoichiometric'],
          equationTex: '\\text{M}_a\\text{X}_b(s) \\rightleftharpoons a\\,\\text{M}^{m+}(aq) + b\\,\\text{X}^{n-}(aq) \\qquad \\Ksp = [\\text{M}^{m+}]^a[\\text{X}^{n-}]^b',
          examNote: {
            zh: '① {{term:solubility-product|Ksp}} 由 $K_c$ 推来，只用于**难溶（sparingly soluble）**离子固体；未溶纯固体浓度恒定（concentration of solid is constant），表达式只留水合离子幂次乘积，单位为 $\\text{mol}^{a+b}\\,\\text{dm}^{-3(a+b)}$。② 换算小桥：$1\\,\\text{kg H}_2\\text{O} = 1000\\,\\text{cm}^3 = 1\\,\\text{dm}^3$；题给 $\\text{g}/100\\,\\text{g H}_2\\text{O}$ 时先 $\\times 10$ 化为 $\\text{g dm}^{-3}$，再 $\\div M_r$ 得摩尔 {{term:solubility}} $s\\,(\\moldm)$（留意 standard form 与有效数字）。',
            en: 'Derived from $K_c$ and valid only for sparingly soluble ionic solids; because the concentration of undissolved solid is constant, omit it from $K_{sp}$. Units: $\\text{mol}^{a+b}\\,\\text{dm}^{-3(a+b)}$. Unit bridge: $1\\,\\text{kg H}_2\\text{O} = 1\\,\\text{dm}^3$; convert $\\text{g}/100\\,\\text{g H}_2\\text{O}$ via $\\times 10 \\to \\text{g dm}^{-3} \\div M_r \\to s\\,(\\moldm)$.',
          },
        },
        {
          type: 'table',
          caption: {
            zh: '不同计量比难溶盐的 {{term:solubility-product|Ksp}}、纯水摩尔 {{term:solubility}} $s$ 与单位对照',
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
              { zh: '$AB_2$：$\\text{Ca(OH)}_2$、$\\text{PbI}_2$、$\\text{Ni(IO}_3)_2$', en: '$AB_2$: $\\text{Ca(OH)}_2$, $\\text{PbI}_2$, $\\text{Ni(IO}_3)_2$' },
              { zh: '$[\\text{M}^{2+}] = s,\\;[\\text{X}^-] = 2s$', en: '$[\\text{M}^{2+}] = s,\\;[\\text{X}^-] = 2s$' },
              { zh: '$K_{sp} = s(2s)^2 = 4s^3$（如 $\\text{Ni(IO}_3)_2:\\ [\\text{Ni}^{2+}][\\text{IO}_3^-]^2$）', en: '$\\Ksp = s(2s)^2 = 4s^3$ (e.g. $[\\text{Ni}^{2+}][\\text{IO}_3^-]^2$)' },
              { zh: '$\\text{mol}^3\\,\\text{dm}^{-9}$', en: '$\\text{mol}^3\\,\\text{dm}^{-9}$' },
            ],
            [
              { zh: '$AB_3$：$\\text{Fe(OH)}_3$', en: '$AB_3$: $\\text{Fe(OH)}_3$' },
              { zh: '$[\\text{Fe}^{3+}] = s,\\;[\\text{OH}^-] = 3s$', en: '$[\\text{Fe}^{3+}] = s,\\;[\\text{OH}^-] = 3s$' },
              { zh: '$K_{sp} = s(3s)^3 = 27s^4$', en: '$\\Ksp = s(3s)^3 = 27s^4$' },
              { zh: '$\\text{mol}^4\\,\\text{dm}^{-12}$', en: '$\\text{mol}^4\\,\\text{dm}^{-12}$' },
            ],
            [
              { zh: '$A_3B_2 / A_2B_3$：$\\text{Ca}_3(\\text{PO}_4)_2$、$\\text{Fe}_2\\text{S}_3$', en: '$A_3B_2 / A_2B_3$: $\\text{Ca}_3(\\text{PO}_4)_2$, $\\text{Fe}_2\\text{S}_3$' },
              { zh: '$3s$ 与 $2s$（或 $2s$ 与 $3s$）', en: '$3s$ and $2s$ (or $2s$ and $3s$)' },
              { zh: '$K_{sp} = (3s)^3(2s)^2 = 108s^5$', en: '$\\Ksp = (3s)^3(2s)^2 = 108s^5$' },
              { zh: '$\\text{mol}^5\\,\\text{dm}^{-15}$', en: '$\\text{mol}^5\\,\\text{dm}^{-15}$' },
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'exam-tip',
          title: {
            zh: '$K_{sp}$ 单位推导与 CIE 有效数字规范',
            en: 'Ksp Unit Rule & CIE Significant-Figure Conventions',
          },
          body: {
            zh: '在 {{term:solubility-product|Ksp}} 与酸碱平衡计算中，单位和有效数字常单独设 1 分，顺着下面三条规则答题最稳妥：',
            en: 'Units and significant figures often carry dedicated marks in equilibrium calculations — follow these three rules consistently:',
          },
          points: [
            {
              zh: '**$K_{sp}$ 通用单位公式**：对 $\\text{M}_a\\text{X}_b(s) \\rightleftharpoons a\\,\\text{M}^{m+} + b\\,\\text{X}^{n-}$，共有 $a+b$ 个浓度因子，因此单位恒为 $\\text{mol}^{a+b}\\,\\text{dm}^{-3(a+b)}$（如 $AB \\to \\text{mol}^2\\,\\text{dm}^{-6}$，$A_3B_2 \\to \\text{mol}^5\\,\\text{dm}^{-15}$）。',
              en: '**General $K_{sp}$ unit formula**: For $\\text{M}_a\\text{X}_b(s) \\rightleftharpoons a\\,\\text{M}^{m+} + b\\,\\text{X}^{n-}$, multiply $a+b$ concentration terms to obtain $\\text{mol}^{a+b}\\,\\text{dm}^{-3(a+b)}$ (e.g. $AB \\to \\text{mol}^2\\,\\text{dm}^{-6}$, $A_3B_2 \\to \\text{mol}^5\\,\\text{dm}^{-15}$).',
            },
            {
              zh: '**质量溶解度先换摩尔溶解度**：若题干给出质量 {{term:solubility}}（$\\text{g dm}^{-3}$），先除以 $M_r$ 换成摩尔 {{term:solubility}} $s\\,(\\moldm)$ 再代入 $K_{sp}$；中间步尽量多留 1–2 位有效数字，最后一步再修约。',
              en: '**Mass solubility $\\to$ molar solubility first**: Divide mass {{term:solubility}} ($\\text{g dm}^{-3}$) by $M_r$ to obtain molar {{term:solubility}} $s\\,(\\moldm)$ before substituting into $\\Ksp$; retain 1–2 guard digits until the final answer.',
            },
            {
              zh: '**{{term:ph}} 与常数修约口径**：{{term:ph}} 通常保留 **2 位小数**；{{term:acid-dissociation-constant|Ka}} 与 {{term:solubility-product|Ksp}} 一般保留 **2–3 位有效数字**以匹配题给数据精度（如例题 14.3 给定 2 位有效数字 $\\Ksp = 2.0 \\times 10^{-39}$，最终写 $9.3 \\times 10^{-11}$ 或保留 3 位 $9.28 \\times 10^{-11}\\,\\moldm$ 在 CIE 评分标准中均被接受）。',
              en: '**Rounding conventions**: Report {{term:ph}} to **2 decimal places** and {{term:acid-dissociation-constant|Ka}} / {{term:solubility-product|Ksp}} to **2–3 significant figures** matching the supplied data (e.g. in Worked Example 14.3, 2 s.f. $\\Ksp = 2.0 \\times 10^{-39}$ accepts either $9.3 \\times 10^{-11}$ or 3 s.f. $9.28 \\times 10^{-11}\\,\\moldm$).',
            },
          ],
          equationTex: '\\text{Units of } \\Ksp = (\\moldm)^{a+b} = \\text{mol}^{a+b}\\,\\text{dm}^{-3(a+b)}',
        },
        {
          type: 'compare',
          heading: {
            zh: '会不会析出沉淀？比一下 {{term:ionic-product}}（$Q$）与 {{term:solubility-product|Ksp}}',
            en: 'Precipitation Regimes: Comparing {{term:ionic-product|Ionic Product}} ($Q$) with $K_{sp}$',
          },
          columns: [
            {
              title: { zh: '$Q < K_{sp}$', en: '$Q < \\Ksp$' },
              subtitle: { zh: '不饱和溶液 · Unsaturated', en: 'Unsaturated solution' },
              tone: 'ok',
              points: [
                {
                  zh: '离子浓度还没触到饱和上限，溶液里**不会生成沉淀**。',
                  en: 'Ion concentrations lie below saturation — **no precipitate** forms.',
                },
                {
                  zh: '这时候再放一点固体进去，依然能继续溶解。',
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
                  zh: '溶解和析出速率刚好打平，体系处于 {{term:dynamic-equilibrium}}。',
                  en: 'Dissolution and crystallisation are at {{term:dynamic-equilibrium|dynamic equilibrium}}.',
                },
                {
                  zh: '正好踩在饱和临界点上，宏观上看不到净沉淀析出。',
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
                  zh: '离子浓度已经超过 {{term:solubility-product|Ksp}} 上限，**立即析出沉淀**。',
                  en: 'Ion product exceeds equilibrium limit — **precipitate forms**.',
                },
                {
                  zh: '析出会一直持续，直到剩余 {{term:ionic-product}} 回落到 $Q = K_{sp}$。',
                  en: 'Precipitation continues until $Q$ drops back to $\\Ksp$.',
                },
              ],
            },
          ],
        },
        {
          type: 'prose',
          heading: {
            zh: '混合稀释怎么算，以及 {{term:common-ion-effect}}',
            en: 'Mixing Dilution & the Common Ion Effect',
          },
          paragraphs: [
            {
              zh: '只要把两份溶液倒在一起，或往饱和液里加含相同离子的电解质，顺着下面三条思路走就不会算错：',
              en: 'Whenever solutions are mixed or a shared ion is added, follow these three practical rules:',
            },
          ],
          bullets: [
            {
              zh: '**先算稀释再求 $Q$**：计算 {{term:ionic-product}} $Q = [\\text{M}^{m+}]_{\\text{mix}}^a[\\text{X}^{n-}]_{\\text{mix}}^b$ 前，先按**混合后总体积**折算各离子浓度（等体积混合时，各浓度直接减半）。',
              en: '**Mixing dilution rule**: Recalculate ion concentrations using the **combined total volume** before evaluating $Q = [\\text{M}^{m+}]^a[\\text{X}^{n-}]^b$ (equal volumes halve each concentration).',
            },
            {
              zh: '**{{term:common-ion-effect|Common ion effect}} 机理**：加入含共同离子的可溶性电解质会让瞬时 $Q > \\Ksp$，按 {{term:le-chatelier-principle}} 溶解平衡**左移**析出固体，{{term:solubility}} 断崖式下降。',
              en: '**{{term:common-ion-effect|Common ion effect}} mechanism**: Introducing a shared ion drives $Q > \\Ksp$, so by {{term:le-chatelier-principle}} equilibrium shifts **left** to precipitate solid and slash {{term:solubility}}.',
            },
            {
              zh: '**盐、强碱、强酸都是同离子源**：如 $\\text{NaCl}$ 或 {{term:strong-acid}} $\\text{HCl}$ 抑 $\\text{AgCl}$；$0.100\\,\\moldm\\,\\text{H}_2\\text{SO}_4$ 可将 $\\text{BaSO}_4$ 的 {{term:solubility}} 从 $1.0\\times 10^{-5}$ 压低到 $1.0\\times 10^{-9}\\,\\moldm$。',
              en: '**Three common-ion sources (salts, strong alkalis & strong acids)**: Shared ions come from soluble salts, strong alkalis AND {{term:strong-acid|strong acids}} — e.g. $\\text{NaCl}$ or $\\text{HCl}$ suppresses $\\text{AgCl}$, and $0.100\\,\\moldm\\,\\text{H}_2\\text{SO}_4$ slashes $\\text{BaSO}_4$ {{term:solubility}} from $1.0\\times 10^{-5}$ to $1.0\\times 10^{-9}\\,\\moldm$.',
            },
          ],
        },
        {
          type: 'definition',
          id: 'def-common-ion',
          term: 'Common Ion Effect',
          en: 'The common ion effect is the reduction in the solubility of a dissolved sparingly soluble ionic compound when a solution containing an ion in common with it is added.',
          zh: '{{term:common-ion-effect}} 是指向难溶盐溶液中加入含有共同离子的可溶性化合物时，该难溶盐 {{term:solubility}} 显著降低的现象。',
          keywords: ['reduction in the solubility', 'ion in common', 'added'],
          examNote: {
            zh: '做 {{term:common-ion-effect}} 定量题有个超实用的简化：难溶盐自己溶出来的那份同离子极少（$s_{\\text{ci}} \\ll c_{\\text{common}}$），直接令 $[\\text{common ion}] \\approx c_{\\text{common}}$ 代进 {{term:solubility-product|Ksp}} 即可（别忘了二元碱如 $\\text{Ba(OH)}_2$ 先乘 2）！',
            en: 'In common-ion calculations, assume the common-ion concentration equals that supplied by the soluble electrolyte ($s_{\\text{ci}} \\ll c_{\\text{common}}$), and check stoichiometry (e.g. $0.010\\,\\text{mol dm}^{-3}\\,\\text{Ba(OH)}_2$ supplies $0.020\\,\\text{mol dm}^{-3}\\,\\text{OH}^-$).',
          },
        },
        {
          type: 'lab',
          labId: 'ksp-common-ion',
          caption: {
            zh: '切换 1:1、1:2、1:3 与 3:2 难溶盐，拖动初始浓度和同离子注入滑块，直观感受 $Q/K_{sp}$ 仪表、烧杯析晶以及 {{term:common-ion-effect}} 下 {{term:solubility}} 的断崖式下降。',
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
                zh: '对照溶解平衡 $\\text{Fe(OH)}_3(s) \\rightleftharpoons \\text{Fe}^{3+}(aq) + 3\\text{OH}^-(aq)$，设纯水摩尔 {{term:solubility}} 为 $s$，即得 $[\\text{Fe}^{3+}] = s$、$[\\text{OH}^-] = 3s$。',
                en: 'Dissolution produces $[\\text{Fe}^{3+}] = s$ and $[\\text{OH}^-] = 3s$.',
              },
              mathTex: '\\Ksp = s(3s)^3 = 27s^4 = 2.0 \\times 10^{-39} \\implies s = \\left(\\frac{2.0 \\times 10^{-39}}{27}\\right)^{1/4} = 9.28 \\times 10^{-11}\\,\\moldm',
            },
            {
              label: { zh: '(b) 计算 Ba(OH)₂ 提供的同离子 [OH⁻]', en: '(b) Determine common-ion [OH⁻] from Ba(OH)₂' },
              explanation: {
                zh: '$\\text{Ba(OH)}_2$ 是二元 {{term:strong-base|strong alkali}}，完全电离提供 2 倍 $\\text{OH}^-$；难溶盐自己溶出来的 $3s_{\\text{ci}}$ 几乎为零，直接忽略。',
                en: 'Strong alkali $\\text{Ba(OH)}_2$ dissociates fully to yield twice its concentration of $\\text{OH}^-$; $3s_{\\text{ci}}$ is negligible.',
              },
              mathTex: '[\\text{OH}^-] \\approx 2 \\times 0.010 = 0.020\\,\\moldm',
            },
            {
              label: { zh: '(b) 代入 Ksp 求同离子溶液中的 [Fe³⁺]', en: '(b) Solve for [Fe³⁺] = solubility in Ba(OH)₂' },
              explanation: {
                zh: '平衡 $[\\text{Fe}^{3+}]$ 就是它在碱液里的 {{term:solubility}}——因为 {{term:common-ion-effect}}，直接骤降了 23 个数量级！',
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
            zh: '有两个高频小坑值得留神：① $(3s)^3 = 27s^3$，记得把系数 3 也立方；② $\\text{Ba(OH)}_2$ 带角标 2，$[\\text{OH}^-]$ 是 $0.020$ 而不是 $0.010$。',
            en: 'Two classic errors: writing $3s^3$ instead of $(3s)^3 = 27s^3$, and forgetting to double $0.010\\,\\text{mol dm}^{-3}$ for dibasic $\\text{Ba(OH)}_2$.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-14-3b',
          title: {
            zh: '典例 14.3B — 由质量溶解度 (g dm⁻³) 换算摩尔溶解度并求 Mn(OH)₂ 的 Ksp',
            en: 'Worked Example 14.3B — Mass Solubility (g dm⁻³) to Ksp of Mn(OH)₂',
          },
          prompt: {
            zh: '298 K 时氢氧化锰（$\\text{Mn(OH)}_2,\\ M_r = 88.9$）在水中的质量溶解度为 $3.28 \\times 10^{-3}\\,\\text{g dm}^{-3}$。计算其溶度积 $K_{sp}$ 并写出单位。',
            en: 'At 298 K, the solubility of manganese(II) hydroxide ($\\text{Mn(OH)}_2,\\ M_r = 88.9$) in water is $3.28 \\times 10^{-3}\\,\\text{g dm}^{-3}$. Calculate its $K_{sp}$ with units.',
          },
          steps: [
            {
              label: { zh: '将质量溶解度 g dm⁻³ 除以 Mr 化为摩尔溶解度 s', en: 'Convert g dm⁻³ to molar solubility s by dividing by Mr' },
              explanation: {
                zh: '{{term:solubility-product|Ksp}} 只认 $\\moldm$ 单位，第一步先把质量 {{term:solubility}} 除以 $M_r$ 换成摩尔 {{term:solubility}} $s$。',
                en: '$K_{sp}$ requires molar concentrations in $\\moldm$.',
              },
              mathTex: 's = \\frac{3.28 \\times 10^{-3}}{88.9} = 3.69 \\times 10^{-5}\\,\\moldm',
            },
            {
              label: { zh: '按 AB₂ 计量比写出离子浓度并代入 Ksp = 4s³', en: 'Apply AB₂ stoichiometry to evaluate Ksp = 4s³' },
              explanation: {
                zh: '对照 $\\text{Mn(OH)}_2(s) \\rightleftharpoons \\text{Mn}^{2+}(aq) + 2\\text{OH}^-(aq)$，有 $[\\text{Mn}^{2+}] = s$、$[\\text{OH}^-] = 2s$，代进 $4s^3$ 一步出数。',
                en: 'Dissolution gives $[\\text{Mn}^{2+}] = s$ and $[\\text{OH}^-] = 2s$.',
              },
              mathTex: '\\Ksp = s(2s)^2 = 4s^3 = 4(3.69 \\times 10^{-5})^3 = 2.01 \\times 10^{-13}\\,\\text{mol}^3\\,\\text{dm}^{-9}',
            },
          ],
          finalAnswer: {
            zh: '$K_{sp}(\\text{Mn(OH)}_2) = 2.01 \\times 10^{-13}\\,\\text{mol}^3\\,\\text{dm}^{-9}$',
            en: '$\\Ksp(\\text{Mn(OH)}_2) = 2.01 \\times 10^{-13}\\,\\text{mol}^3\\,\\text{dm}^{-9}$',
          },
        },
        {
          type: 'worked-example',
          id: 'we-14-3c',
          title: {
            zh: '典例 14.3C — 三大高频 Ksp 题型：AB、A₃B₂ 与饱和 Ca(OH)₂ 的 pH → Ksp',
            en: 'Worked Example 14.3C — AB, A₃B₂ & Saturated Ca(OH)₂ (pH → Ksp) Calculations',
          },
          prompt: {
            zh: '完成以下 298 K 下的三道 {{term:solubility-product|Ksp}} 计算：(a) 已知 $\\text{AgCl}$ 的 $\\Ksp = 1.80 \\times 10^{-10}\\,\\text{mol}^2\\,\\text{dm}^{-6}$，求其纯水摩尔溶解度 $s$；(b) 已知 $\\text{Ca}_3(\\text{PO}_4)_2$ 的纯水摩尔溶解度 $s = 1.14 \\times 10^{-4}\\,\\moldm$，求其 $\\Ksp$ 及单位；(c) 测得饱和 $\\text{Ca(OH)}_2(aq)$ 的 $\\pH = 12.35$，反推其 $\\Ksp$ 及单位。',
            en: 'Solve three 298 K {{term:solubility-product|Ksp}} problems: (a) Find the pure-water molar solubility $s$ of $\\text{AgCl}$ ($\\Ksp = 1.80 \\times 10^{-10}\\,\\text{mol}^2\\,\\text{dm}^{-6}$); (b) Find $\\Ksp$ (with units) of $\\text{Ca}_3(\\text{PO}_4)_2$ given $s = 1.14 \\times 10^{-4}\\,\\moldm$; (c) Find $\\Ksp$ (with units) of saturated $\\text{Ca(OH)}_2(aq)$ at $\\pH = 12.35$.',
          },
          steps: [
            {
              label: { zh: '(a) AB（1:1）型 AgCl：直接开平方求 s', en: '(a) AB (1:1) salt AgCl: take the square root' },
              explanation: {
                zh: '按 $\\text{AgCl}(s) \\rightleftharpoons \\text{Ag}^+(aq) + \\text{Cl}^-(aq)$，$[\\text{Ag}^+] = [\\text{Cl}^-] = s$，代入 $\\Ksp = s^2$ 一步开方即得纯水 {{term:solubility}}。',
                en: 'From $\\text{AgCl}(s) \\rightleftharpoons \\text{Ag}^+ + \\text{Cl}^-$, $[\\text{Ag}^+] = [\\text{Cl}^-] = s$, so $\\Ksp = s^2$.',
              },
              mathTex: 's = \\sqrt{\\Ksp} = \\sqrt{1.80 \\times 10^{-10}} = 1.34 \\times 10^{-5}\\,\\moldm',
            },
            {
              label: { zh: '(b) A₃B₂ 型 Ca₃(PO₄)₂：先乘计量系数再取幂次', en: '(b) A₃B₂ salt Ca₃(PO₄)₂: apply coefficients before powers' },
              explanation: {
                zh: '对照 $\\text{Ca}_3(\\text{PO}_4)_2(s) \\rightleftharpoons 3\\text{Ca}^{2+}(aq) + 2\\text{PO}_4^{3-}(aq)$，饱和浓度为 $[\\text{Ca}^{2+}] = 3s$、$[\\text{PO}_4^{3-}] = 2s$，合并系数得 $3^3 \\times 2^2 = 108$，单位为 $\\text{mol}^5\\,\\text{dm}^{-15}$。',
                en: 'Dissolution gives $[\\text{Ca}^{2+}] = 3s$ and $[\\text{PO}_4^{3-}] = 2s$, combining to $3^3 \\times 2^2 = 108$ with units $\\text{mol}^5\\,\\text{dm}^{-15}$.',
              },
              mathTex: '\\Ksp = (3s)^3(2s)^2 = 108s^5 = 108 \\times (1.14 \\times 10^{-4})^5 = 2.08 \\times 10^{-18}\\,\\text{mol}^5\\,\\text{dm}^{-15}',
            },
            {
              label: { zh: '(c) 饱和 Ca(OH)₂：由 pH → [OH⁻] → [Ca²⁺] → Ksp', en: '(c) Saturated Ca(OH)₂: reverse route pH → [OH⁻] → [Ca²⁺] → Ksp' },
              explanation: {
                zh: '先由 {{term:ph}} 算出 $[\\text{H}^+] = 10^{-12.35} = 4.467 \\times 10^{-13}\\,\\moldm$，借 {{term:ionic-product-of-water|Kw}} 得 $[\\text{OH}^-] = 0.02239 \\approx 0.0224\\,\\moldm$；按 $1:2$ 计量比，$[\\text{Ca}^{2+}] = \\tfrac{1}{2}[\\text{OH}^-] = 0.01119\\,\\moldm$。保留完整中间精度得 $5.61 \\times 10^{-6}$（若用修约值 $0.0224$ 与 $0.0112$ 代入则得 $5.62 \\times 10^{-6}$）。',
                en: 'From $\\pH = 12.35$, $[\\text{H}^+] = 4.467 \\times 10^{-13}\\,\\moldm$, so $[\\text{OH}^-] = \\Kw/[\\text{H}^+] = 0.02239 \\approx 0.0224\\,\\moldm$ and $[\\text{Ca}^{2+}] = \\tfrac{1}{2}[\\text{OH}^-] = 0.01119\\,\\moldm$. Unrounded intermediates give $5.61 \\times 10^{-6}$, while rounded $0.0224$ and $0.0112$ give $5.62 \\times 10^{-6}$.',
              },
              mathTex: '[\\text{OH}^-] = \\frac{1.00 \\times 10^{-14}}{10^{-12.35}} = 0.02239\\,\\moldm \\implies \\Ksp = (0.01119)(0.02239)^2 = 5.61 \\times 10^{-6}\\,\\text{mol}^3\\,\\text{dm}^{-9}\\;(\\text{rounded: } 5.62 \\times 10^{-6})',
            },
          ],
          finalAnswer: {
            zh: '(a) $s(\\text{AgCl}) = 1.34 \\times 10^{-5}\\,\\moldm$；(b) $\\Ksp(\\text{Ca}_3(\\text{PO}_4)_2) = 2.08 \\times 10^{-18}\\,\\text{mol}^5\\,\\text{dm}^{-15}$；(c) $\\Ksp(\\text{Ca(OH)}_2) = 5.61 \\times 10^{-6}\\,\\text{mol}^3\\,\\text{dm}^{-9}$（按修约 $[\\text{OH}^-] = 0.0224$ 得 $5.62 \\times 10^{-6}$）。',
            en: '(a) $s(\\text{AgCl}) = 1.34 \\times 10^{-5}\\,\\moldm$; (b) $\\Ksp(\\text{Ca}_3(\\text{PO}_4)_2) = 2.08 \\times 10^{-18}\\,\\text{mol}^5\\,\\text{dm}^{-15}$; (c) $\\Ksp(\\text{Ca(OH)}_2) = 5.61 \\times 10^{-6}\\,\\text{mol}^3\\,\\text{dm}^{-9}$ ($5.62 \\times 10^{-6}$ using rounded $[\\text{OH}^-] = 0.0224$).',
          },
          trapNote: {
            zh: '在 (c) 中已知的是总 $[\\text{OH}^-] = 2s$，求 $[\\text{Ca}^{2+}]$ 需要**除以 2**，并且 $[\\text{OH}^-]$ 直接平方即可（无需再乘 2）。',
            en: 'In part (c), the pH gives the total $[\\text{OH}^-] = 2s$ directly: halve it to get $[\\text{Ca}^{2+}]$, and square $[\\text{OH}^-]$ as-is without multiplying by 2 again.',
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
            zh: '等体积混合后总体积翻倍，浓度先各自减半到 $[\\text{Ca}^{2+}] = [\\text{SO}_4^{2-}] = 0.000500\\,\\text{mol dm}^{-3}$。算出的 {{term:ionic-product}} $Q = (5.00 \\times 10^{-4})^2 = 2.50 \\times 10^{-7}\\,\\text{mol}^2\\,\\text{dm}^{-6}$，远小于 {{term:solubility-product|Ksp}}（$2.0 \\times 10^{-5}$），所以不会有沉淀析出。',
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
        zh: '看懂溶质在两种 {{term:immiscible-solvents}} 间怎样建立 {{term:dynamic-equilibrium}}，从分子极性和 {{term:hydrogen-bonding}} 解释 {{term:partition-coefficient}}（$K_{pc}$）大小，再拿下单次与多级 {{term:solvent-extraction}} 计算。',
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
          zh: '{{term:partition-coefficient}}（$K_{pc}$）是在给定温度下达到分配平衡时，在两相中处于**相同分子状态**的同一溶质在两种 {{term:immiscible-solvents}} 中浓度的比值。',
          keywords: ['ratio of the concentrations', 'solute', 'two immiscible solvents', 'at equilibrium', 'same molecular state'],
          equationTex: '\\text{X(solvent B)} \\rightleftharpoons \\text{X(solvent A)} \\qquad \\Kpc = K_c = \\frac{[\\text{X}]_{\\text{solvent A}}}{[\\text{X}]_{\\text{solvent B}}}',
          examNote: {
            zh: '{{term:partition-coefficient|Kpc}} 本质上是跨相平衡常数 $K_c$，**无单位**，两相用相同浓度单位即可直接相除。**相序写法**：严格按题干给出的 $K_{pc}$ 定义式决定分子与分母（例如题干明确指定 $[\\text{aq}]/[\\text{org}]$ 时即照写）；若题干未指定方向，默认采用 $[\\text{organic}]/[\\text{aqueous}]$，并在答题开头明确写出所设表达式。',
            en: 'Kpc is a phase-transfer $K_c$ (dimensionless, valid with any identical concentration unit). **Phase-ratio rule**: Always follow the exact phase ratio defined in the question; if the question does not specify an order, adopt $[\\text{organic}]/[\\text{aqueous}]$ and write down your assumed expression explicitly.',
          },
        },
        {
          type: 'prose',
          heading: {
            zh: '影响 {{term:partition-coefficient|Kpc}} 的因素：溶解度、极性、温度与分子状态',
            en: 'Factors Governing Kpc: Solubility, Polarity, Temperature & Molecular State',
          },
          paragraphs: [
            {
              zh: '在**固定温度**且溶质处于**相同分子状态**（相同 $\\pH$ 与离子强度）的前提下，给定溶剂对中的 {{term:partition-coefficient|Kpc}} 是常数（与溶质总质量或两相体积无关）；对于 $\\Kpc = [\\text{X}]_{\\text{org}}/[\\text{X}]_{\\text{aq}}$，其大小主要由以下因素决定：',
              en: 'At a **fixed temperature** and **fixed molecular state** (constant pH and ionic strength), $\\Kpc$ is constant for a given solvent pair (independent of solute mass or phase volumes); for $\\Kpc = [\\text{X}]_{\\text{org}}/[\\text{X}]_{\\text{aq}}$, its magnitude is governed by:',
            },
          ],
          bullets: [
            {
              zh: '**两相相对 {{term:solubility}} 决定 $\\Kpc$ 大小**：溶质在有机相中的 {{term:solubility}} $>$ 水中 {{term:solubility}} 时，$\\Kpc > 1$；水中 {{term:solubility}} $>$ 有机相中 {{term:solubility}} 时，$\\Kpc < 1$。',
              en: '**Relative {{term:solubility}} sets the sign of $\\Kpc$**: If solubility in the organic solvent exceeds that in water, $\\Kpc > 1$; if aqueous solubility is greater, $\\Kpc < 1$.',
            },
            {
              zh: '**非极性 / 弱极性溶质（$\\Kpc \\gg 1$）**：像 $\\text{I}_2$、二苯甲酮（$\\text{C}_6\\text{H}_5\\text{COC}_6\\text{H}_5$）插不进水分子间的强 {{term:hydrogen-bonding}} 网络，反而与有机溶剂长碳链形成较强的 id–id 作用力，优先富集在有机相。',
              en: '**Non-polar / weakly polar solutes ($\\Kpc \\gg 1$)**: $\\text{I}_2$ and benzophenone ($\\text{C}_6\\text{H}_5\\text{COC}_6\\text{H}_5$) form strong id–id forces with non-polar organic chains and cannot disrupt water’s {{term:hydrogen-bonding}} network, favouring the organic layer.',
            },
            {
              zh: '**小分子极性且能形成 {{term:hydrogen-bonding}} 的溶质（$\\Kpc < 1$）**：像 $\\text{NH}_3$（$\\Kpc < 1$）、乙醇（$\\text{CH}_3\\text{CH}_2\\text{OH}$）与短链乙酸（$\\text{CH}_3\\text{COOH}$）能与水形成强 {{term:hydrogen-bonding}}，水相 {{term:solubility}} 更高、$\\Kpc$ 较小。',
              en: '**Small polar H-bonding solutes ($\\Kpc < 1$)**: $\\text{NH}_3$ ($\\Kpc < 1$), ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$) and short-chain ethanoic acid ($\\text{CH}_3\\text{COOH}$) form strong {{term:hydrogen-bonding}} with water, raising aqueous {{term:solubility}} and lowering $\\Kpc$.',
            },
            {
              zh: '**亲水基 vs 疏水骨架的平衡**：极性基团（如 $-\\text{COOH}$）虽能提升水溶性，但大型疏水苯环或长碳链往往占上风并使 $\\Kpc > 1$——例如下方练习中的苯甲酸（$\\text{C}_6\\text{H}_5\\text{COOH}$）在辛-1-醇 / 水体系里 $\\Kpc = 79.4$。',
              en: '**Hydrophilic vs hydrophobic balance**: Polar groups such as $-\\text{COOH}$ boost aqueous solubility, yet a bulky hydrophobic phenyl ring or long carbon chain can outweigh them and tip $\\Kpc > 1$ — for example, benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}$) has $\\Kpc = 79.4$ in octan-1-ol/water in the checkpoint below.',
            },
            {
              zh: '**温度、溶剂对与 $\\pH$（分子状态）的影响**：改变**温度**或更换**溶剂对**会改变两相相对 {{term:solubility}} 与 $\\Kpc$；对苯甲酸或 $\\text{NH}_3$ 等可电离溶质，改变 $\\pH$ 会改变分子态与离子态的比例，使表观分配比 $D$ 发生变化，从而不能再直接沿用同一 $\\Kpc$。',
              en: '**Temperature, solvent pair & pH (molecular state)**: Changing **temperature** or choosing a different **solvent pair** alters relative {{term:solubility}} and $\\Kpc$; for ionisable solutes such as benzoic acid or $\\text{NH}_3$, changing pH shifts the molecular-to-ionic ratio and alters the apparent distribution ratio $D$, so the same $\\Kpc$ no longer applies directly.',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'key-rule',
          title: {
            zh: '为什么多次小体积 {{term:solvent-extraction}} 总是优于单次大体积？',
            en: 'Why Sequential Small Extractions Always Outperform One Single Extraction',
          },
          body: {
            zh: '同样总量的有机溶剂 $V_{\\text{org}}$，拆成 $n$ 份逐次分液总能萃出更多溶质；套用下方公式前先盯紧这三个要点：',
            en: 'Splitting total organic volume $V_{\\text{org}}$ into $n$ sequential portions always boosts recovery — check these three essentials before applying the shortcut below:',
          },
          points: [
            {
              zh: '**每次都有新鲜“空位”拉平衡**：把 $V_{\\text{org}}$ 拆成 $n$ 等份（每次 $V_{\\text{org}}/n$）逐次振摇，每次倒入新鲜有机相时溶质浓度都是 0，持续把平衡拉向有机相。',
              en: '**Fresh solvent resets the gradient**: Each $V_{\\text{org}}/n$ portion starts with zero organic solute concentration, continuously pulling equilibrium into the organic phase.',
            },
            {
              zh: '**方向前提一定要对上**：下方快捷式**只在 $\\Kpc = [\\text{X}]_{\\text{org}}/[\\text{X}]_{\\text{aq}}$ 且由水相萃入有机相时成立**；若题干给 $\\Kpc = [\\text{aq}]/[\\text{org}]$（如乙酰胺 $14.4$），改代 $1/\\Kpc$ 或直接设 $x$ 列浓度比。',
              en: '**Direction prerequisite**: The shortcut holds **only when $\\Kpc = [\\text{X}]_{\\text{org}}/[\\text{X}]_{\\text{aq}}$** (extracting aq $\\to$ org); if given $\\Kpc = [\\text{aq}]/[\\text{org}]$ (e.g. ethanamide $14.4$), use $1/\\Kpc$ or solve directly from the concentration ratio.',
            },
            {
              zh: '**二次萃取 {{term:partition-coefficient|Kpc}} 恒定不变**：相同温度和条件下再萃一次，$\\Kpc$ 数值完全不变——例如乙酰胺二次萃取直接列 $14.4 = \\frac{(0.935 - x)/50}{x/100} \\implies x = 0.114\\,\\text{g}$。',
              en: '**Constant $\\Kpc$ on repeat extraction**: At the same temperature and conditions, $\\Kpc$ stays constant on a second extraction — e.g. $14.4 = \\frac{(0.935 - x)/50}{x/100} \\implies x = 0.114\\,\\text{g}$.',
            },
          ],
          equationTex: 'm_{\\text{remaining}} = m_0 \\left( \\frac{V_{\\text{aq}}}{V_{\\text{aq}} + \\Kpc (V_{\\text{org}} / n)} \\right)^n',
        },
        {
          type: 'diagram',
          diagramId: 'partition-funnel',
          caption: {
            zh: '溶质在两种 {{term:immiscible-solvents}} 间建立 {{term:dynamic-equilibrium}}（$K_{pc} = [\\text{X}]_{\\text{org}}/[\\text{X}]_{\\text{aq}}$）；右图一目了然地对比等总量溶剂分 1 次、2 次与 4 次做 {{term:solvent-extraction}} 的提取率跃升。',
            en: 'Solute equilibrates dynamically across immiscible layers ($K_{pc} = [\\text{X}]_{\\text{org}}/[\\text{X}]_{\\text{aq}}$); splitting solvent into smaller sequential portions lifts cumulative yield.',
          },
        },
        {
          type: 'lab',
          labId: 'partition-extraction',
          caption: {
            zh: '调节 {{term:partition-coefficient|Kpc}}、初始溶质质量与两相体积，对比 $1\\times V$、$2\\times V/2$、$3\\times V/3$ 与 $4\\times V/4$ 的多级 {{term:solvent-extraction}} 效率，点击「摇匀并平衡」观察溶质粒子跨相界面的动态分配。',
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
                zh: '设单次萃入乙醚的质量为 $x\\,\\text{g}$，留水质量为 $(4.00 - x)\\,\\text{g}$；两相体积刚好都是 $100\\,\\text{cm}^3$，代进 {{term:partition-coefficient|Kpc}} 时体积直接约掉。',
                en: 'Let $x\\,\\text{g}$ transfer into ether, leaving $(4.00 - x)\\,\\text{g}$ in water.',
              },
              mathTex: '5.00 = \\frac{x / 100}{(4.00 - x) / 100} = \\frac{x}{4.00 - x} \\implies 6.00x = 20.0 \\implies x = 3.33\\,\\text{g}\\;(83.3\\%)',
            },
            {
              label: { zh: '(b) 第 1 次 50.0 cm³ 萃取', en: '(b) First 50.0 cm³ extraction' },
              explanation: {
                zh: '设第 1 次用 $50.0\\,\\text{cm}^3$ 乙醚萃出 $x_1\\,\\text{g}$；两相体积不同，各除各自体积后整理出体积比 $100 / 50.0 = 2$。',
                en: 'Let $x_1\\,\\text{g}$ enter the first $50.0\\,\\text{cm}^3$ ether portion.',
              },
              mathTex: '5.00 = \\frac{x_1 / 50.0}{(4.00 - x_1) / 100} = \\frac{2x_1}{4.00 - x_1} \\implies 7.00x_1 = 20.0 \\implies x_1 = 2.857\\,\\text{g}',
            },
            {
              label: { zh: '(b) 第 2 次 50.0 cm³ 萃取并求和', en: '(b) Second 50.0 cm³ extraction & total' },
              explanation: {
                zh: '第 1 次分液后水相还剩 $4.00 - 2.857 = 1.143\\,\\text{g}$；换一份新鲜的 $50.0\\,\\text{cm}^3$ 乙醚再萃出 $x_2\\,\\text{g}$，把两次提取量加起来即可。',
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
            zh: '列 {{term:partition-coefficient|Kpc}} 方程前先核对分子与分母分别放哪一相（$[\\text{org}]/[\\text{aq}]$ 还是 $[\\text{aq}]/[\\text{org}]$）；两相体积不等时，各自除以对应体积（如 $x_1 / 50.0$ 与 $(m_0 - x_1)/100$）最稳妥。',
            en: 'Verify which solvent sits in the numerator of the given Kpc expression, and retain each phase’s volume whenever the two solvent volumes differ.',
          },
        },
        {
          type: 'flow',
          heading: {
            zh: '实验测 {{term:partition-coefficient|Kpc}} 的 5 步滴定分液流程（Aliquot Titration）',
            en: '5-Step Experimental Determination of Kpc via Aliquot Titration',
          },
          steps: [
            {
              label: { zh: '1. 振摇静置平衡', en: '1. Shake & Equilibrate' },
              detail: {
                zh: '将已知初浓度的水相与有机相（{{term:immiscible-solvents}}）充分振摇，静置直到达到 {{term:dynamic-equilibrium}}（`left until there is no further change in concentration`）。',
                en: 'Shake aqueous solute with organic solvent and leave until equilibrium (`left until there is no further change in concentration`).',
              },
            },
            {
              label: { zh: '2. 取样滴定', en: '2. Titrate Aliquot' },
              detail: {
                zh: '移取一小份水相（如 $20.0\\,\\text{cm}^3$）用标准 {{term:strong-acid}}（如 $\\text{HCl}$）滴定，算出取样内溶质的物质的量。',
                en: 'Pipette an aqueous aliquot (e.g. $20.0\\,\\text{cm}^3$) and titrate with standard $\\text{HCl}$ to find moles in the sample.',
              },
            },
            {
              label: { zh: '3. 按体积放大', en: '3. Scale to Full Layer' },
              detail: {
                zh: '乘以放大倍数 $V_{\\text{aq, total}} / V_{\\text{aliquot}}$（如 $\\times 5$），还原整层水相的平衡物质的量与 $[\\text{X}]_{\\text{aq}}$。',
                en: 'Multiply by $V_{\\text{aq, total}} / V_{\\text{aliquot}}$ (e.g. $\\times 5$) to get total aqueous moles and $[\\text{X}]_{\\text{aq}}$.',
              },
            },
            {
              label: { zh: '4. 守恒作差', en: '4. Subtract for Organic' },
              detail: {
                zh: '按守恒作差：$n_{\\text{org}} = n_{\\text{initial}} - n_{\\text{aq, total}}$，再除以有机相体积 $V_{\\text{org}}$ 得到 $[\\text{X}]_{\\text{org}}$。',
                en: '$n_{\\text{org}} = n_{\\text{initial}} - n_{\\text{aq, total}}$, then divide by $V_{\\text{org}}$ for $[\\text{X}]_{\\text{org}}$.',
              },
            },
            {
              label: { zh: '5. 求比值 Kpc', en: '5. Evaluate Kpc' },
              detail: {
                zh: '按题干指定的分子/分母顺序求比值 $[\\text{X}]_{\\text{A}} / [\\text{X}]_{\\text{B}}$，即得无单位的 {{term:partition-coefficient|Kpc}}。',
                en: 'Take the concentration ratio matching the solvent order specified in the question.',
              },
            },
          ],
        },
        {
          type: 'worked-example',
          id: 'we-14-4b',
          title: {
            zh: '典例 14.4B — 滴定分液法测定 NH₃ 在有机相与水之间的 Kpc',
            en: 'Worked Example 14.4B — Experimental Kpc of NH₃ by Aqueous Aliquot Titration',
          },
          prompt: {
            zh: '将 $100.0\\,\\text{cm}^3$ $0.100\\,\\moldm$ $\\text{NH}_3(aq)$ 与 $50.0\\,\\text{cm}^3$ 有机溶剂充分振摇平衡。移取 $20.0\\,\\text{cm}^3$ 水相用 $0.200\\,\\moldm$ $\\text{HCl}(aq)$ 滴定，恰好消耗 $9.40\\,\\text{cm}^3$。计算 $\\Kpc = [\\text{NH}_3]_{\\text{org}} / [\\text{NH}_3]_{\\text{aq}}$。',
            en: '$100.0\\,\\text{cm}^3$ of $0.100\\,\\moldm$ $\\text{NH}_3(aq)$ is equilibrated with $50.0\\,\\text{cm}^3$ of an organic solvent. A $20.0\\,\\text{cm}^3$ aqueous aliquot requires $9.40\\,\\text{cm}^3$ of $0.200\\,\\moldm$ $\\text{HCl}(aq)$. Calculate $\\Kpc = [\\text{NH}_3]_{\\text{org}} / [\\text{NH}_3]_{\\text{aq}}$.',
          },
          steps: [
            {
              label: { zh: '由滴定数据求取样及整层水相的 [NH₃]aq', en: 'Find aqueous moles from titration and scale to 100.0 cm³' },
              explanation: {
                zh: '先由滴定体积算出 $20.0\\,\\text{cm}^3$ 取样中的 $n(\\text{NH}_3)$，再乘以 $100.0 / 20.0 = 5$ 还原回整层水相。',
                en: 'Find moles in the $20.0\\,\\text{cm}^3$ aliquot, then multiply by $100.0 / 20.0 = 5$ for the full aqueous layer.',
              },
              mathTex: 'n(\\text{NH}_3)_{\\text{20}} = 0.200 \\times 0.00940 = 1.88 \\times 10^{-3}\\,\\text{mol} \\implies n(\\text{NH}_3)_{\\text{aq}} = 5 \\times 1.88 \\times 10^{-3} = 9.40 \\times 10^{-3}\\,\\text{mol} \\implies [\\text{NH}_3]_{\\text{aq}} = 0.0940\\,\\moldm',
            },
            {
              label: { zh: '由初始总氨量作差求有机相 [NH₃]org', en: 'Subtract from initial NH₃ moles to get [NH₃]org' },
              explanation: {
                zh: '初始总量为 $0.100 \\times 0.100 = 0.0100\\,\\text{mol}$，减去留水部分就是进入有机相的量，除以 $0.0500\\,\\text{dm}^3$ 即得 $[\\text{NH}_3]_{\\text{org}}$。',
                en: 'Subtract from initial $0.0100\\,\\text{mol}$, then divide by the organic phase volume $0.0500\\,\\text{dm}^3$.',
              },
              mathTex: 'n(\\text{NH}_3)_{\\text{org}} = 0.0100 - 0.00940 = 6.00 \\times 10^{-4}\\,\\text{mol} \\implies [\\text{NH}_3]_{\\text{org}} = \\frac{6.00 \\times 10^{-4}}{0.0500} = 0.0120\\,\\moldm',
            },
            {
              label: { zh: '计算 Kpc（无单位）', en: 'Calculate dimensionless Kpc' },
              explanation: {
                zh: '$\\text{NH}_3$ 能和水形成强 {{term:hydrogen-bonding}}，大部分留在水相里，因此算出的 {{term:partition-coefficient|Kpc}} 远小于 1，非常合理。',
                en: '$\\text{NH}_3$ hydrogen-bonds strongly with water, giving $\\Kpc \\ll 1$.',
              },
              mathTex: '\\Kpc = \\frac{0.0120}{0.0940} = 0.128',
            },
          ],
          finalAnswer: {
            zh: '$K_{pc} = 0.128$（无单位）',
            en: '$\\Kpc = 0.128$ (no units)',
          },
        },
        {
          type: 'checkpoint',
          id: 'cp-14-4b',
          question: {
            zh: '丁酸在苯与水之间的 $K_{pc} = [\\text{benzene}]/[\\text{water}] = 3.01$。将 $0.500\\,\\text{g}$ 丁酸置于 $80.0\\,\\text{cm}^3$ 苯与 $V\\,\\text{cm}^3$ 水中振摇平衡后，测得苯层含 $0.373\\,\\text{g}$、水层含 $0.127\\,\\text{g}$。所用水体积 $V$ 为：',
            en: 'For butanoic acid between benzene and water, $\\Kpc = [\\text{benzene}]/[\\text{water}] = 3.01$. Equilibrating $0.500\\,\\text{g}$ between $80.0\\,\\text{cm}^3$ benzene ($0.373\\,\\text{g}$) and $V\\,\\text{cm}^3$ water ($0.127\\,\\text{g}$) requires water volume $V$:',
          },
          options: [
            { id: 'a', label: { zh: '$41.0\\,\\text{cm}^3$', en: '$41.0\\,\\text{cm}^3$' } },
            { id: 'b', label: { zh: '$82.0\\,\\text{cm}^3$', en: '$82.0\\,\\text{cm}^3$' } },
            { id: 'c', label: { zh: '$100.0\\,\\text{cm}^3$', en: '$100.0\\,\\text{cm}^3$' } },
            { id: 'd', label: { zh: '$27.2\\,\\text{cm}^3$', en: '$27.2\\,\\text{cm}^3$' } },
          ],
          correctId: 'b',
          explanation: {
            zh: '选 **B**！把两相质量各自除以体积直接代进 {{term:partition-coefficient|Kpc}}：$3.01 = \\frac{0.373 / 80.0}{0.127 / V} = \\frac{0.373 V}{80.0 \\times 0.127}$，整理即可解得 $V = \\frac{3.01 \\times 10.16}{0.373} = 82.0\\,\\text{cm}^3$。',
            en: '**B** is correct. Solving $3.01 = \\frac{0.373/80.0}{0.127/V}$ gives $V = \\frac{3.01 \\times 80.0 \\times 0.127}{0.373} = 82.0\\,\\text{cm}^3$.',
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
            zh: '二苯甲酮带着两个大型非极性苯环，又少了 $-\\text{COOH}$ 里的 $-\\text{OH}$ {{term:hydrogen-bonding}} 给体，整体非极性远强于苯甲酸；它在辛-1-醇中 {{term:solubility}} 更高、在水中 {{term:solubility}} 更低，因此 {{term:partition-coefficient|Kpc}} 会显著大于 79.4。',
            en: 'With two bulky hydrophobic phenyl rings and no −OH proton donor, benzophenone is much less polar than benzoic acid — more soluble in octan-1-ol and less soluble in water — giving a higher Kpc.',
          },
        },
      ],
    },
  ],

  /* =========================================================================
     CH.14 GLOSSARY (23 crisp CIE Topic 25 terms)
     ========================================================================= */
  glossary: CH14_GLOSSARY,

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
