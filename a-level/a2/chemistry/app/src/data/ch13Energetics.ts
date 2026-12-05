import type { ChapterData } from '../types/chemistry';
import { CH13_GLOSSARY } from './glossaryChapters';

const FIG_1_1_K2S_BORN_HABER_SVG = `<svg viewBox="0 0 620 400" width="620" height="400" role="img" aria-label="Fig. 1.1 Incomplete Born-Haber cycle for potassium sulfide K2S(s)" style="color:var(--paper-ink);font-family:var(--font-sans);">
  <defs>
    <marker id="bh-arrow-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="bh-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/>
    </marker>
  </defs>

  <!-- Vertical enthalpy axis -->
  <line x1="36" y1="368" x2="36" y2="28" stroke="currentColor" stroke-width="1.5" marker-end="url(#bh-arrow-ink)"/>
  <text x="20" y="200" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor" transform="rotate(-90 20 200)">Enthalpy / H</text>

  <!-- Highest level: Blank (4) = 2K+(g) + S2-(g) -->
  <line x1="370" y1="48" x2="575" y2="48" stroke="currentColor" stroke-width="1.6"/>
  <text x="472" y="39" text-anchor="middle" font-size="12.5" font-family="var(--font-mono)" fill="var(--accent)">(4) ....................................</text>

  <!-- Given level: 2K+(g) + S(g) + 2e- -->
  <line x1="150" y1="118" x2="335" y2="118" stroke="currentColor" stroke-width="1.8"/>
  <text x="242" y="108" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">2K<tspan dy="-4" font-size="9.5">+</tspan><tspan dy="4">(g) + S(g) + 2e</tspan><tspan dy="-4" font-size="9.5">−</tspan></text>

  <!-- Blank (3) = 2K+(g) + S-(g) + e- (dips below 2K+(g)+S(g)+2e-) -->
  <line x1="280" y1="168" x2="460" y2="168" stroke="currentColor" stroke-width="1.6"/>
  <text x="370" y="186" text-anchor="middle" font-size="12.5" font-family="var(--font-mono)" fill="var(--accent)">(3) ....................................</text>

  <!-- Blank (2) = 2K(g) + S(g) -->
  <line x1="76" y1="212" x2="256" y2="212" stroke="currentColor" stroke-width="1.6"/>
  <text x="166" y="203" text-anchor="middle" font-size="12.5" font-family="var(--font-mono)" fill="var(--accent)">(2) ....................................</text>

  <!-- Blank (1) = 2K(g) + S(s) or 2K(s) + S(g) -->
  <line x1="76" y1="262" x2="256" y2="262" stroke="currentColor" stroke-width="1.6"/>
  <text x="166" y="253" text-anchor="middle" font-size="12.5" font-family="var(--font-mono)" fill="var(--accent)">(1) ....................................</text>

  <!-- Elements baseline: 2K(s) + S(s) -->
  <line x1="76" y1="312" x2="285" y2="312" stroke="currentColor" stroke-width="2"/>
  <text x="172" y="303" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">2K(s) + S(s)</text>

  <!-- Ionic solid bottom: K2S(s) -->
  <line x1="165" y1="368" x2="575" y2="368" stroke="currentColor" stroke-width="2"/>
  <text x="370" y="388" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">K<tspan dy="3" font-size="10">2</tspan><tspan dy="-3">S(s)</tspan></text>

  <!-- Upward arrows on left -->
  <line x1="104" y1="310" x2="104" y2="266" stroke="currentColor" stroke-width="1.4" marker-end="url(#bh-arrow-ink)"/>
  <line x1="104" y1="260" x2="104" y2="216" stroke="currentColor" stroke-width="1.4" marker-end="url(#bh-arrow-ink)"/>
  <line x1="172" y1="210" x2="172" y2="122" stroke="currentColor" stroke-width="1.4" marker-end="url(#bh-arrow-ink)"/>

  <!-- EA1 downward arrow -->
  <line x1="308" y1="120" x2="308" y2="164" stroke="currentColor" stroke-width="1.4" marker-end="url(#bh-arrow-ink)"/>
  <text x="316" y="146" font-size="11" fill="var(--ink-secondary)">EA<tspan dy="2" font-size="8.5">1</tspan><tspan dy="-2">(S)</tspan></text>

  <!-- EA2 upward arrow -->
  <line x1="422" y1="166" x2="422" y2="52" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bh-arrow-accent)"/>
  <text x="430" y="114" font-size="11" font-weight="600" fill="var(--accent)">EA<tspan dy="2" font-size="8.5">2</tspan><tspan dy="-2">(S)</tspan></text>

  <!-- Lattice energy downward arrow -->
  <line x1="538" y1="50" x2="538" y2="364" stroke="currentColor" stroke-width="1.8" marker-end="url(#bh-arrow-ink)"/>
  <text x="546" y="214" font-size="11.5" font-weight="600" fill="currentColor">ΔH<tspan dy="-4" font-size="8.5">⊖</tspan><tspan dy="7" font-size="8.5">latt</tspan></text>

  <!-- Formation downward arrow -->
  <line x1="210" y1="314" x2="210" y2="364" stroke="currentColor" stroke-width="1.6" marker-end="url(#bh-arrow-ink)"/>
  <text x="220" y="344" font-size="11.5" fill="var(--ink-secondary)">ΔH<tspan dy="-4" font-size="8.5">⊖</tspan><tspan dy="7" font-size="8.5">f</tspan><tspan dy="-3">(K</tspan><tspan dy="2" font-size="8.5">2</tspan><tspan dy="-2">S)</tspan></text>
</svg>`;

const FIG_2_1_MGCL2_SOLUTION_SVG = `<svg viewBox="0 0 600 280" width="600" height="280" role="img" aria-label="Fig. 2.1 Incomplete enthalpy cycle for magnesium chloride solution and hydration" style="color:var(--paper-ink);font-family:var(--font-sans);">
  <defs>
    <marker id="sol-arrow-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="sol-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/>
    </marker>
  </defs>

  <!-- Top line B: Mg2+(g) + 2Cl-(g) -->
  <line x1="175" y1="42" x2="425" y2="42" stroke="currentColor" stroke-width="2"/>
  <text x="300" y="30" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">line B: Mg<tspan dy="-4" font-size="9.5">2+</tspan><tspan dy="4">(g) + 2Cl</tspan><tspan dy="-4" font-size="9.5">−</tspan><tspan dy="4">(g)</tspan></text>

  <!-- Middle-left line A: MgCl2(s) -->
  <line x1="48" y1="162" x2="232" y2="162" stroke="currentColor" stroke-width="2"/>
  <text x="140" y="151" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">line A: MgCl<tspan dy="3" font-size="9.5">2</tspan><tspan dy="-3">(s)</tspan></text>

  <!-- Bottom line C: blank -->
  <line x1="175" y1="248" x2="435" y2="248" stroke="currentColor" stroke-width="2"/>
  <text x="305" y="268" text-anchor="middle" font-size="13" font-family="var(--font-mono)" fill="var(--accent)">line C: ........................................</text>

  <!-- Change 1 arrow: B -> A (lattice energy) -->
  <line x1="215" y1="46" x2="152" y2="156" stroke="currentColor" stroke-width="1.6" marker-end="url(#sol-arrow-ink)"/>
  <text x="155" y="76" text-anchor="end" font-size="11.5" font-weight="600" fill="currentColor">change 1: lattice energy</text>
  <text x="155" y="92" text-anchor="end" font-size="11" fill="var(--ink-secondary)">of magnesium chloride,</text>
  <text x="155" y="108" text-anchor="end" font-size="11.5" font-weight="600" fill="currentColor">ΔH<tspan dy="3" font-size="8.5">latt</tspan><tspan dy="-3"> MgCl</tspan><tspan dy="3" font-size="8.5">2</tspan><tspan dy="-3">(s)</tspan></text>

  <!-- Change 3 arrow: A -> C (enthalpy change of solution) -->
  <line x1="152" y1="166" x2="215" y2="243" stroke="currentColor" stroke-width="1.6" marker-end="url(#sol-arrow-ink)"/>
  <text x="165" y="206" text-anchor="end" font-size="11.5" font-weight="600" fill="currentColor">change 3: enthalpy change of</text>
  <text x="165" y="222" text-anchor="end" font-size="11" fill="var(--ink-secondary)">solution of magnesium chloride,</text>
  <text x="165" y="238" text-anchor="end" font-size="11.5" font-weight="600" fill="currentColor">ΔH<tspan dy="3" font-size="8.5">sol</tspan><tspan dy="-3"> MgCl</tspan><tspan dy="3" font-size="8.5">2</tspan><tspan dy="-3">(s)</tspan></text>

  <!-- Change 2 arrow: B -> C (hydration, blank) -->
  <line x1="385" y1="46" x2="385" y2="242" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#sol-arrow-accent)"/>
  <text x="400" y="132" font-size="12" font-weight="700" fill="var(--accent)">change 2:</text>
  <text x="400" y="152" font-size="11.5" font-family="var(--font-mono)" fill="var(--accent)">......................................</text>
  <text x="400" y="172" font-size="11.5" font-family="var(--font-mono)" fill="var(--accent)">......................................</text>
</svg>`;

export const CH13_DATA: ChapterData = {
  id: '13',
  numberLabel: 'CH.13',
  cieTopic: 'CIE Topic 23 & 27.1.2',
  accent: 'energetics',
  title: {
    zh: '化学能量学',
    en: 'Chemical Energetics',
  },
  englishSubtitle: 'Lattice Energy, Born–Haber Cycles, Hydration, Entropy & Gibbs Free Energy',
  overview: {
    zh: '这一章带你打通 CIE 9701 Topic 23 的热力学主线：先用 {{term:lattice-energy}} 与 {{term:born-haber-cycle}} 衡量离子晶格强弱，再用 {{term:enthalpy-of-hydration}} 与 {{term:enthalpy-of-solution}} 解释第 2 族盐的 {{term:solubility}} 规律，最后用 {{term:entropy}} ($S$) 与 {{term:gibbs-free-energy|Gibbs free energy}} ($\\Delta G^\\ominus = \\Delta H^\\ominus - T(\\Delta S^\\ominus/1000)$，$\\Delta S^\\ominus$ 须由 $\\text{J}$ 换算为 $\\text{kJ}$) 判断不同温度下的 {{term:thermodynamic-feasibility}}。',
    en: 'Master the thermodynamic core of CIE 9701 Topic 23: quantify ionic lattice strength via {{term:lattice-energy}} and {{term:born-haber-cycle|Born–Haber cycles}}, resolve Group 2 {{term:solubility}} trends through {{term:enthalpy-of-hydration|hydration}} and {{term:enthalpy-of-solution|solution}} cycles, and predict temperature-dependent {{term:thermodynamic-feasibility|feasibility}} with {{term:entropy}} ($S$) and {{term:gibbs-free-energy|Gibbs free energy}} ($\\Delta G^\\ominus = \\Delta H^\\ominus - T(\\Delta S^\\ominus/1000)$, converting $\\Delta S^\\ominus$ from $\\text{J}$ to $\\text{kJ}$).',
  },
  syllabusObjectives: [
    {
      zh: '23.1 准确定义并运用 {{term:enthalpy-of-atomisation}}、{{term:lattice-energy}} 与 {{term:first-electron-affinity}}；构建并计算 +1/+2 阳离子与 −1/−2 阴离子的 {{term:born-haber-cycle}}。',
      en: '23.1 Define and apply {{term:enthalpy-of-atomisation}}, {{term:lattice-energy}}, and {{term:first-electron-affinity}}; construct and solve {{term:born-haber-cycle|Born–Haber cycles}} for +1/+2 cations and −1/−2 anions.',
    },
    {
      zh: '23.2 & 27.1.2 定义 {{term:enthalpy-of-hydration}} 与 {{term:enthalpy-of-solution}}，运用能量循环解释离子电荷、{{term:ionic-radius}} 及第 2 族硫酸盐/氢氧化物 {{term:solubility}} 趋势。',
      en: '23.2 & 27.1.2 Define {{term:enthalpy-of-hydration}} and {{term:enthalpy-of-solution}}, applying energy cycles to explain ionic charge/{{term:ionic-radius}} effects and Group 2 sulfate vs hydroxide {{term:solubility}} trends.',
    },
    {
      zh: '23.3 定义 {{term:entropy}} ($S$)，预测相变、升温及气体分子数变化引起的 {{term:entropy-change}} ($\\Delta S^\\ominus$) 符号，并依据 {{term:standard-molar-entropy}} ($S^\\ominus$) 精确计算 $\\Delta S^\\ominus$。',
      en: '23.3 Define {{term:entropy}} ($S$), predict the sign of {{term:entropy-change}} ($\\Delta S^\\ominus$) across phase changes, temperature shifts and gaseous mole changes, and calculate $\\Delta S^\\ominus$ from {{term:standard-molar-entropy|standard molar entropies}} $S^\\ominus$.',
    },
    {
      zh: '23.4 运用 $\\Delta G^\\ominus = \\Delta H^\\ominus - T(\\Delta S^\\ominus/1000)$ 完成 kJ/J 单位换算、判定 {{term:thermodynamic-feasibility}}，并求解临界温度 $T = \\Delta H^\\ominus / (\\Delta S^\\ominus/1000)$。',
      en: '23.4 Apply $\\Delta G^\\ominus = \\Delta H^\\ominus - T(\\Delta S^\\ominus/1000)$ with rigorous kJ/J unit conversion to determine {{term:thermodynamic-feasibility|feasibility}} and calculate crossover temperatures $T = \\Delta H^\\ominus / (\\Delta S^\\ominus/1000)$.',
    },
  ],
  glossary: CH13_GLOSSARY,
  sections: [
    /* ===================== SECTION 13.1 ===================== */
    {
      id: 'sec-13-1',
      code: '13.1',
      title: {
        zh: '晶格能、电子亲和能与 Born–Haber Cycle',
        en: 'Lattice Energy, Electron Affinity & Born–Haber Cycles',
      },
      syllabusRefs: ['23.1.1', '23.1.2', '23.1.3', '23.1.4', '23.1.5'],
      summary: {
        zh: '带你用 {{term:born-haber-cycle}} 间接求解 {{term:lattice-energy}}，理清 {{term:first-electron-affinity}} / {{term:second-electron-affinity}} 规律、F/O 反常，以及离子电荷与 {{term:ionic-radius}} 如何决定晶格强度。',
        en: 'Determine {{term:lattice-energy|lattice energies}} indirectly via {{term:born-haber-cycle|Born–Haber cycles}}; master EA₁/EA₂ trends, the F/O anomaly, and ionic charge/{{term:ionic-radius}} effects.',
      },
      estimatedMinutes: 25,
      blocks: [
        {
          type: 'prose',
          heading: {
            zh: '为什么必须借 Born–Haber Cycle 间接求 Lattice Energy？',
            en: 'Why Lattice Energy Requires a Born–Haber Cycle',
          },
          paragraphs: [
            {
              zh: '在量热计里把游离气态离子直接拼成 $\\text{NaCl}$ 或 $\\text{MgO}$ 晶体几乎不可能，所以我们要借 {{term:hess-law}} 绕道求解。',
              en: 'Assembling giant ionic lattices like $\\text{NaCl}$ or $\\text{MgO}$ directly from isolated gaseous ions in a calorimeter is impossible, so we route indirectly via {{term:hess-law}}.',
            },
          ],
          bullets: [
            {
              zh: '**闭环反推思路**：{{term:born-haber-cycle}} 把可测得的 {{term:enthalpy-of-formation|formation}} ($\\Delta H_{\\text{f}}^{\\ominus}$)、{{term:enthalpy-of-atomisation|atomisation}} ($\\Delta H_{\\text{at}}^{\\ominus}$)、{{term:first-ionisation-energy|ionisation energy}} ($\\text{IE}$) 和 {{term:first-electron-affinity|electron affinity}} ($\\text{EA}$) 串成闭环，精准反推 {{term:lattice-energy}} ($\\Delta H_{\\text{latt}}^{\\ominus}$)。',
              en: '**Closed-cycle strategy**: A {{term:born-haber-cycle}} links measurable {{term:enthalpy-of-formation|formation}}, {{term:enthalpy-of-atomisation|atomisation}}, {{term:first-ionisation-energy|ionisation energies}}, and {{term:first-electron-affinity|electron affinities}} to determine {{term:lattice-energy}} ($\\Delta H_{\\text{latt}}^{\\ominus}$).',
            },
            {
              zh: '**CIE 放热符号约定**：CIE 将 $\\Delta H_{\\text{latt}}^{\\ominus}$ 严格定义为**气态离子形成 1 mol 离子固体**，因此恒为 {{term:exothermic}}（负值）；数值越负，{{term:ionic-bonding}} 越强。',
              en: '**CIE exothermic convention**: $\\Delta H_{\\text{latt}}^{\\ominus}$ strictly means **forming** 1 mol of solid from gaseous ions, so it is always {{term:exothermic}} (more negative = stronger {{term:ionic-bonding}}).',
            },
            {
              zh: '**解离值换号一步到位**：若题干给出正值的 {{term:lattice-enthalpy-of-dissociation}}（例如 $\\text{CaI}_2$ 为 $+2054\\,\\text{kJ\\,mol}^{-1}$），代入 CIE 形成循环前先取相反数（$-2054\\,\\text{kJ\\,mol}^{-1}$）。',
              en: '**Converting dissociation values**: When a question supplies a positive {{term:lattice-enthalpy-of-dissociation}} (e.g. $+2054\\,\\text{kJ\\,mol}^{-1}$ for $\\text{CaI}_2$), invert its sign ($-2054\\,\\text{kJ\\,mol}^{-1}$) before inserting into a CIE formation cycle.',
            },
            {
              zh: '**AS 衔接速览**：$\\Delta H = H_{\\text{prod}} - H_{\\text{react}}$；巨型离子晶格靠强 {{term:electrostatic-attraction}} 维持高熔沸点，易溶于极性水而不溶于非极性己烷，仅在熔融态或水溶液中导电。',
              en: '**AS bridge**: $\\Delta H = H_{\\text{prod}} - H_{\\text{react}}$; giant ionic lattices have high melting/boiling points from strong {{term:electrostatic-attraction}}, dissolve in polar $\\text{H}_2\\text{O}$ rather than non-polar hexane, and conduct only when molten or aqueous.',
            },
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '表 13.0 — CH.13 必背 10 项定义（附溶解焓应用）速查总表',
            en: 'Table 13.0 — Master Reference of All 10 Core Definitions (+ Solution Application)',
          },
          headers: [
            { zh: '物理量与符号', en: 'Quantity & Symbol' },
            { zh: '吸/放热', en: 'Sign' },
            { zh: '示例热化学方程式', en: 'Example Equation' },
            { zh: 'CIE 核心采分点', en: 'Key CIE Mark-Scheme Phrase' },
          ],
          rows: [
            [
              { zh: '{{term:enthalpy-of-formation}} $\\Delta H_{\\text{f}}^{\\ominus}$', en: '{{term:enthalpy-of-formation|Formation}} $\\Delta H_{\\text{f}}^{\\ominus}$' },
              { zh: '可 {{term:exothermic}} 可 {{term:endothermic}}', en: 'Exo or endo' },
              { zh: '$\\text{Mg(s)} + \\text{Cl}_2\\text{(g)} \\to \\text{MgCl}_2\\text{(s)}$', en: '$\\text{Mg(s)} + \\text{Cl}_2\\text{(g)} \\to \\text{MgCl}_2\\text{(s)}$' },
              { zh: '1 mol 化合物、由标准态单质生成', en: '1 mol compound from elements in standard states' },
            ],
            [
              { zh: '{{term:enthalpy-of-combustion}} $\\Delta H_{\\text{c}}^{\\ominus}$', en: '{{term:enthalpy-of-combustion|Combustion}} $\\Delta H_{\\text{c}}^{\\ominus}$' },
              { zh: '恒 {{term:exothermic}} ($-$)', en: 'Always exo ($-$)' },
              { zh: '$\\text{C(s)} + \\text{O}_2\\text{(g)} \\to \\text{CO}_2\\text{(g)}$', en: '$\\text{C(s)} + \\text{O}_2\\text{(g)} \\to \\text{CO}_2\\text{(g)}$' },
              { zh: '1 mol 物质在过量 $\\text{O}_2$ 中完全燃烧', en: '1 mol substance burnt completely in excess $\\text{O}_2$' },
            ],
            [
              { zh: '{{term:enthalpy-of-atomisation}} $\\Delta H_{\\text{at}}^{\\ominus}$', en: '{{term:enthalpy-of-atomisation|Atomisation}} $\\Delta H_{\\text{at}}^{\\ominus}$' },
              { zh: '恒 {{term:endothermic}} ($+$)', en: 'Always endo ($+$)' },
              { zh: '$\\tfrac{1}{2}\\text{Cl}_2\\text{(g)} \\to \\text{Cl(g)}$', en: '$\\tfrac{1}{2}\\text{Cl}_2\\text{(g)} \\to \\text{Cl(g)}$' },
              { zh: '由标准态单质生成 **1 mol 气态原子**', en: '**1 mol gaseous atoms** from element in standard state' },
            ],
            [
              { zh: '{{term:bond-dissociation-energy}} $E$', en: '{{term:bond-dissociation-energy|Bond energy}} $E$' },
              { zh: '恒 {{term:endothermic}} ($+$)', en: 'Always endo ($+$)' },
              { zh: '$\\text{I}_2\\text{(g)} \\to 2\\text{I(g)}$', en: '$\\text{I}_2\\text{(g)} \\to 2\\text{I(g)}$' },
              { zh: '断开**气态**分子中 1 mol 指定共价键生成气态原子', en: 'Break 1 mol specified bond in **gaseous** molecules to form gaseous atoms' },
            ],
            [
              { zh: '{{term:first-ionisation-energy}} / {{term:second-ionisation-energy}} $\\text{IE}_1, \\text{IE}_2$', en: '{{term:first-ionisation-energy|1st}} & {{term:second-ionisation-energy|2nd IE}}' },
              { zh: '恒 {{term:endothermic}} ($+$)', en: 'Always endo ($+$)' },
              { zh: '$\\text{M}^+\\text{(g)} \\to \\text{M}^{2+}\\text{(g)} + \\text{e}^-$', en: '$\\text{M}^+\\text{(g)} \\to \\text{M}^{2+}\\text{(g)} + \\text{e}^-$' },
              { zh: '从 1 mol 气态原子/$1+$ 离子移去 1 mol $\\text{e}^-$', en: 'Remove 1 mol $\\text{e}^-$ from 1 mol gaseous atoms / $1+$ ions' },
            ],
            [
              { zh: '{{term:first-electron-affinity}} / {{term:second-electron-affinity}} $\\text{EA}_1, \\text{EA}_2$', en: '{{term:first-electron-affinity|1st}} & {{term:second-electron-affinity|2nd EA}}' },
              { zh: '$\\text{EA}_1$ 多 {{term:exothermic}}；$\\text{EA}_2$ 恒 {{term:endothermic}}', en: '$\\text{EA}_1$ exo; $\\text{EA}_2$ always endo' },
              { zh: '$\\text{O}^-\\text{(g)} + \\text{e}^- \\to \\text{O}^{2-}\\text{(g)}$', en: '$\\text{O}^-\\text{(g)} + \\text{e}^- \\to \\text{O}^{2-}\\text{(g)}$' },
              { zh: '$\\text{EA}_2$ 2 分：负离子得电子 + 斥力大于引力', en: '$\\text{EA}_2$ 2 marks: $\\text{e}^-$ added to anion; repulsion $>$ attraction' },
            ],
            [
              { zh: '{{term:lattice-energy}} $\\Delta H_{\\text{latt}}^{\\ominus}$', en: '{{term:lattice-energy|Lattice energy}} $\\Delta H_{\\text{latt}}^{\\ominus}$' },
              { zh: '恒 {{term:exothermic}} ($-$)', en: 'Always exo ($-$)' },
              { zh: '$\\text{Mg}^{2+}\\text{(g)} + 2\\text{Cl}^-\\text{(g)} \\to \\text{MgCl}_2\\text{(s)}$', en: '$\\text{Mg}^{2+}\\text{(g)} + 2\\text{Cl}^-\\text{(g)} \\to \\text{MgCl}_2\\text{(s)}$' },
              { zh: '气态离子形成 1 mol 离子化合物（固体）（{{term:lattice-enthalpy-of-dissociation}} 为正值）', en: '1 mol ionic compound (solid) from gaseous ions (dissociation is $+\\text{value}$)' },
            ],
            [
              { zh: '{{term:enthalpy-of-hydration}} $\\Delta H_{\\text{hyd}}^{\\ominus}$ / {{term:enthalpy-of-solution}} $\\Delta H_{\\text{sol}}^{\\ominus}$', en: '{{term:enthalpy-of-hydration|Hydration}} / {{term:enthalpy-of-solution|Solution}}' },
              { zh: '$\\Delta H_{\\text{hyd}}$ 恒负；$\\Delta H_{\\text{sol}}$ 可正可负', en: 'Hyd always $-$; Sol $\\pm$' },
              { zh: '$\\text{NaCl(s)} + \\text{aq} \\to \\text{Na}^+\\text{(aq)} + \\text{Cl}^-\\text{(aq)}$', en: '$\\text{NaCl(s)} + \\text{aq} \\to \\text{Na}^+\\text{(aq)} + \\text{Cl}^-\\text{(aq)}$' },
              { zh: '足量水形成 {{term:infinitely-dilute-solution}}（离子充分分离互不作用）', en: 'Excess water (`aq`); dissolved ions well separated & non-interacting' },
            ],
          ],
        },
        {
          type: 'definition',
          id: 'def-13-at',
          term: 'Standard enthalpy change of atomisation',
          symbol: '\\Delta H_{\\text{at}}^{\\ominus}',
          en: 'The enthalpy change when 1 mole of gaseous atoms is formed from its element in its standard state under standard conditions (298 K, 101 kPa) (always endothermic).',
          zh: '在 {{term:standard-conditions}} 下，由处于标准态的单质生成 1 mol 气态原子时的焓变（恒为 {{term:endothermic}} 正值）。',
          keywords: ['1 mole of gaseous atoms', 'element in its standard state', 'standard conditions'],
          equationTex: '\\text{Na(s)} \\longrightarrow \\text{Na(g)} \\quad (\\Delta H_{\\text{at}}^{\\ominus} = +107\\,\\kJmol) \\qquad \\tfrac{1}{2}\\text{Cl}_2\\text{(g)} \\longrightarrow \\text{Cl(g)} \\quad (\\Delta H_{\\text{at}}^{\\ominus} = +121\\,\\kJmol)',
          examNote: {
            zh: '把 {{term:enthalpy-of-atomisation}} 和 {{term:bond-dissociation-energy}} 区分开：对气态双原子分子直接取一半，$\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl}) = \\tfrac{1}{2} E(\\text{Cl–Cl})$；对固体单质 $\\text{I}_2\\text{(s)}$ 则要先升华再断键：$\\Delta H_{\\text{at}}^{\\ominus}(\\text{I}) = \\tfrac{1}{2}[\\Delta H_{\\text{sub}}^{\\ominus}(\\text{I}_2) + E(\\text{I–I})]$。',
            en: 'Distinguish {{term:enthalpy-of-atomisation|atomisation}} from {{term:bond-dissociation-energy|bond energy}}: for gaseous $\\text{Cl}_2$, $\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl}) = \\tfrac{1}{2}E(\\text{Cl–Cl})$; for solid $\\text{I}_2\\text{(s)}$, sublimation enthalpy must also be supplied before bond cleavage: $\\Delta H_{\\text{at}}^{\\ominus}(\\text{I}) = \\tfrac{1}{2}[\\Delta H_{\\text{sub}}^{\\ominus}(\\text{I}_2) + E(\\text{I–I})]$.',
          },
        },
        {
          type: 'definition',
          id: 'def-13-latt',
          term: 'Lattice energy',
          symbol: '\\Delta H_{\\text{latt}}^{\\ominus}',
          en: 'The enthalpy change when 1 mole of an ionic compound (solid) is formed from its gaseous ions under standard conditions (298 K, 101 kPa) (always exothermic).',
          zh: '在 {{term:standard-conditions}} 下，由气态离子形成 1 mol 离子化合物（固体）时的焓变（恒为 {{term:exothermic}} 负值）。',
          keywords: ['1 mole of an ionic compound', 'gaseous ions', 'standard conditions'],
          equationTex: '\\text{Mg}^{2+}\\text{(g)} + 2\\text{Cl}^{-}\\text{(g)} \\longrightarrow \\text{MgCl}_2\\text{(s)} \\qquad \\Delta H_{\\text{latt}}^{\\ominus} = -2520\\,\\kJmol',
          examNote: {
            zh: '答题要点：写全 "1 mole of an ionic compound" 与 "gaseous ions"（不是 "elements"），这两处最容易丢掉 1 分。',
            en: 'Examiners penalise omitting "1 mole of an ionic compound" or writing "elements" instead of "gaseous ions".',
          },
        },
        {
          type: 'definition',
          id: 'def-13-ea1',
          term: 'First electron affinity',
          symbol: '\\text{EA}_1',
          en: 'The enthalpy change when 1 mole of electrons is gained by 1 mole of gaseous atoms to form 1 mole of gaseous 1− ions under standard conditions.',
          zh: '在 {{term:standard-conditions}} 下，1 mol 气态原子获得 1 mol 电子生成 1 mol 气态 −1 价阴离子时的焓变。',
          keywords: ['1 mole of electrons', '1 mole of gaseous atoms', '1 mole of gaseous 1− ions', 'standard conditions'],
          equationTex: '\\text{O(g)} + \\text{e}^- \\longrightarrow \\text{O}^-\\text{(g)}\\ (\\text{EA}_1 = -141\\,\\kJmol) \\qquad \\text{O}^-\\text{(g)} + \\text{e}^- \\longrightarrow \\text{O}^{2-}\\text{(g)}\\ (\\text{EA}_2 = +798\\,\\kJmol)',
          examNote: {
            zh: '{{term:first-electron-affinity|First electron affinity}} 通常为 {{term:exothermic}}（原子核吸引外来电子）；{{term:second-electron-affinity}} ($\\text{EA}_2$) **恒为 {{term:endothermic}}**，因为需要吸收能量克服外来电子与负离子（如 $\\text{O}^-$、$\\text{S}^-$）间的静电排斥。',
            en: '{{term:first-electron-affinity|First electron affinity}} is typically {{term:exothermic}} (nuclear attraction for the incoming electron); {{term:second-electron-affinity}} ($\\text{EA}_2$) is **always {{term:endothermic}}** because energy must be supplied to overcome electrostatic repulsion between the incoming electron and the negative ion.',
          },
        },
        {
          type: 'prose',
          heading: {
            zh: 'Electron Affinity 递变、F/O 反常与 Lattice Energy 影响因素',
            en: 'Electron Affinity Trends, the F/O Anomaly & Factors Governing Lattice Energy',
          },
          paragraphs: [
            {
              zh: '无论是 {{term:first-electron-affinity|electron affinity}} 还是 {{term:lattice-energy}}，规律都能回到同一个直觉：电荷多少、尺寸大小与静电作用强弱。',
              en: 'Both {{term:first-electron-affinity|electron affinity}} and {{term:lattice-energy}} trends come down to one intuition: charge, size, and electrostatic interactions.',
            },
          ],
          bullets: [
            {
              zh: '**$\\text{EA}_1$ 的“吸引 vs 排斥”模型**：{{term:first-electron-affinity}} 平衡原子核对**外来电子（incoming electron）**的吸引与核外原有电子的排斥；作答点名 `incoming electron`，区别于 {{term:first-ionisation-energy|ionisation energy}} 的 `outer-shell electron`。',
              en: '**$\\text{EA}_1$ attraction-vs-repulsion model**: {{term:first-electron-affinity}} balances nuclear attraction for the **incoming electron** against repulsion from existing electrons — name `incoming electron` in exam answers (distinct from an {{term:first-ionisation-energy|ionisation energy}}’s `outer-shell electron`).',
            },
            {
              zh: '**沿族向下与跨周期 $\\text{EA}_1$ 趋势**：沿族向下（$\\text{Cl} \\to \\text{Br} \\to \\text{I}$、$\\text{S} \\to \\text{Se}[-195] \\to \\text{Te}[-190]$）半径与屏蔽增大，核对外来电子吸引减弱，故 $\\text{EA}_1$ **更不 {{term:exothermic}}**；跨第 2 周期（$\\text{C}[-122.3] \\to \\text{N}[\\approx 0] \\to \\text{O}[-141] \\to \\text{F}[-328]$），有效核电荷沿周期持续增大，而 $\\text{EA}_1$ 在第 17 族达到最放热峰值（获得 1 个电子恰好形成稳定的稀有气体价层；到第 18 族时外来电子须进入更高能级的新电子层，故 $\\text{EA}_1$ 骤降）。',
              en: '**Down-group & across-period $\\text{EA}_1$**: Down a group ($\\text{Cl} \\to \\text{Br} \\to \\text{I}$; $\\text{S} \\to \\text{Se}[-195] \\to \\text{Te}[-190]$), larger radius and shielding weaken nuclear attraction for the incoming electron, making $\\text{EA}_1$ **less {{term:exothermic}}**. Across Period 2 ($\\text{C}[-122.3] \\to \\text{N}[\\approx 0] \\to \\text{O}[-141] \\to \\text{F}[-328]$), effective nuclear charge increases continuously across the period, while $\\text{EA}_1$ reaches its most exothermic peak at Group 17 because gaining one electron completes a stable noble-gas valence shell (Group 18 drops sharply because an incoming electron must enter a new higher-energy shell).',
            },
            {
              zh: '**F / O 反常与 $\\text{O}^{2-}$ 总亲和能**：$\\text{F}$ ($-328$) 比 $\\text{Cl}$ ($-349$) 更不放热，$\\text{O}$ ($-141$) 弱于 $\\text{S}$ ($-200\\,\\text{kJ\\,mol}^{-1}$)，源于紧凑 2p 轨道内强烈的电子-电子排斥；生成 $\\text{O}^{2-}(\\text{g})$ 总吸热 $\\text{EA}_1 + \\text{EA}_2 = -141 + 798 = +657\\,\\text{kJ\\,mol}^{-1}$。',
              en: '**Period 2 F / O anomaly & total $\\text{O}^{2-}$ affinity**: $\\text{F}$ ($-328$) is less exothermic than $\\text{Cl}$ ($-349$) and $\\text{O}$ ($-141$) less than $\\text{S}$ ($-200\\,\\text{kJ\\,mol}^{-1}$) due to strong inter-electronic repulsion in compact 2p shells; forming $\\text{O}^{2-}(\\text{g})$ overall absorbs $\\text{EA}_1 + \\text{EA}_2 = -141 + 798 = +657\\,\\text{kJ\\,mol}^{-1}$.',
            },
            {
              zh: '**因素 1 — {{term:ionic-radius}}**：电荷相同时，阳离子（$|\\text{NaCl}| > |\\text{KCl}| > |\\text{RbCl}|$）或阴离子（$|\\text{LiF}| > |\\text{LiCl}| > |\\text{LiBr}| > |\\text{LiI}|$；$|\\text{ZnCl}_2| > |\\text{ZnBr}_2|$；$|\\text{AgCl}| > |\\text{AgI}|$）越小，核间距越短，{{term:electrostatic-attraction}} 越强。',
              en: '**Factor 1 — {{term:ionic-radius}}**: At constant charge, smaller cations ($|\\text{NaCl}| > |\\text{KCl}| > |\\text{RbCl}|$) or smaller anions ($|\\text{LiF}| > |\\text{LiCl}| > |\\text{LiBr}| > |\\text{LiI}|$; $|\\text{ZnCl}_2| > |\\text{ZnBr}_2|$; $|\\text{AgCl}| > |\\text{AgI}|$) shorten interionic distance and strengthen {{term:electrostatic-attraction}}.',
            },
            {
              zh: '**同电荷比较答题模板**：比较一对离子盐时先点名**两个离子**并写明 **same charge**——例如 $\\text{Br}^-$ 与 $\\text{Cl}^-$ 电荷相同但半径更大，与 $\\text{Zn}^{2+}$ 的 {{term:electrostatic-attraction}} 更弱。',
              en: '**Same-charge exam wording**: Always name **both ions** and state **same charge** — e.g. $\\text{Br}^-$ has the same charge as $\\text{Cl}^-$ but a larger radius, so its attraction to $\\text{Zn}^{2+}$ is weaker.',
            },
            {
              zh: '**因素 2 — 高电荷与小半径同向叠加**：当电荷更高且 {{term:ionic-radius}} 更小时，{{term:charge-density}} 骤升，{{term:lattice-energy}} 显著更负（如 $\\text{ZnO}\\ -3971$ vs $\\text{ZnCl}_2\\ -2734$；$\\text{MgO}\\ -3841$ vs $\\text{NaCl}\\ -786\\,\\text{kJ\\,mol}^{-1}$）。',
              en: '**Factor 2 — Higher charge + smaller radius reinforcing**: Higher charge paired with smaller {{term:ionic-radius}} sharply boosts {{term:charge-density}} and {{term:lattice-energy}} (e.g. $\\text{ZnO}\\ -3971$ vs $\\text{ZnCl}_2\\ -2734$; $\\text{MgO}\\ -3841$ vs $\\text{NaCl}\\ -786\\,\\text{kJ\\,mol}^{-1}$).',
            },
            {
              zh: '**电荷与半径冲突时——电荷占主导**：例如 $\\text{RaS}$ ($-2612$) 的 $\\text{Ra}^{2+}/\\text{S}^{2-}$ 虽比 $\\text{NaCl}$ ($-786\\,\\text{kJ\\,mol}^{-1}$) 的 $\\text{Na}^+/\\text{Cl}^-$ 更大，但 $+2/-2$ 电荷倍增压倒半径增大（作答时顺手引用题干数值）。',
              en: '**When charge and radius oppose — charge dominates**: $\\text{RaS}$ ($-2612$) is far more exothermic than $\\text{NaCl}$ ($-786\\,\\text{kJ\\,mol}^{-1}$) despite larger $\\text{Ra}^{2+}$ and $\\text{S}^{2-}$ ions because $+2/-2$ charge dominates (cite the given values in your answer).',
            },
            {
              zh: '**用 $\\Delta H_{\\text{f}}^{\\ominus}$ 区分“稳定”与“最易生成”**：$\\Delta H_{\\text{f}}^{\\ominus} < 0$ 表示相对单质热力学稳定。对比 $\\text{CoCl}$ ($+241$)、$\\text{CoCl}_2$ ($-286$)、$\\text{CoCl}_3$ ($-25\\,\\text{kJ\\,mol}^{-1}$)：$\\text{CoCl}_2$ 与 $\\text{CoCl}_3$ 均稳定，但常规条件下最易生成 $\\Delta H_{\\text{f}}^{\\ominus}$ 最负的 $\\text{CoCl}_2$。',
              en: '**Energetic stability vs most likely formula**: Negative $\\Delta H_{\\text{f}}^{\\ominus}$ signals stability relative to elements. Comparing $\\text{CoCl}$ ($+241$), $\\text{CoCl}_2$ ($-286$) and $\\text{CoCl}_3$ ($-25\\,\\text{kJ\\,mol}^{-1}$): **both $\\text{CoCl}_2$ and $\\text{CoCl}_3$ are energetically stable**, while **$\\text{CoCl}_2$ is most likely to form** with the most exothermic $\\Delta H_{\\text{f}}^{\\ominus}$.',
            },
            {
              zh: '**[Extension · 拓展加深] 实验值 vs 纯离子理论值（共价性）**：当 {{term:born-haber-cycle}} 实验测得的 $|\\Delta H_{\\text{latt}}^{\\ominus}|$ 明显高于纯离子理论值，表明阳离子凭借强 {{term:polarising-power}} 极化阴离子电子云，引入额外共价成分（拓展理解，CIE 23.1 不作必考要求；详见下方表 13.1B）。',
              en: '**[Extension] Experimental vs theoretical $\\Delta H_{\\text{latt}}^{\\ominus}$ (covalent character)**: When experimental {{term:born-haber-cycle|Born–Haber}} $|\\Delta H_{\\text{latt}}^{\\ominus}|$ exceeds the purely ionic model, strong cationic {{term:polarising-power}} distorts the anion’s electron cloud, adding covalent character (extension context beyond core CIE 23.1; see Table 13.1B below).',
            },
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '表 13.1 — 第 16/17 族电子亲和能与典型离子化合物晶格能对照',
            en: 'Table 13.1 — Group 16/17 Electron Affinities and Representative Lattice Energies',
          },
          headers: [
            { zh: '物种 / 化合物', en: 'Species / Salt' },
            { zh: '类型与电荷', en: 'Type / Charges' },
            { zh: '数值 ($\\text{kJ\\,mol}^{-1}$)', en: 'Value ($\\text{kJ\\,mol}^{-1}$)' },
            { zh: '核心热力学解读', en: 'Thermodynamic Takeaway' },
          ],
          rows: [
            [
              { zh: '$\\text{F} \\to \\text{F}^-$ vs $\\text{Cl} \\to \\text{Cl}^-$', en: '$\\text{F} \\to \\text{F}^-$ vs $\\text{Cl} \\to \\text{Cl}^-$' },
              { zh: 'Group 17 $\\text{EA}_1$', en: 'Group 17 $\\text{EA}_1$' },
              { zh: '$-328$ vs $-349$', en: '$-328$ vs $-349$' },
              { zh: 'F 原子过小，紧凑 2p 电子斥力使 {{term:first-electron-affinity}} 反常偏弱', en: 'Compact 2p shell in F causes strong repulsion anomaly' },
            ],
            [
              { zh: '$\\text{Cl} \\to \\text{Br} \\to \\text{I}$', en: '$\\text{Cl} \\to \\text{Br} \\to \\text{I}$' },
              { zh: 'Group 17 $\\text{EA}_1$', en: 'Group 17 $\\text{EA}_1$' },
              { zh: '$-349 \\to -325 \\to -295$', en: '$-349 \\to -325 \\to -295$' },
              { zh: '半径与屏蔽递增，核吸引力减弱，渐趋更不 {{term:exothermic}}', en: 'Increasing radius and shielding reduce nuclear attraction' },
            ],
            [
              { zh: '$\\text{O} \\to \\text{S} \\to \\text{Se} \\to \\text{Te}$', en: '$\\text{O} \\to \\text{S} \\to \\text{Se} \\to \\text{Te}$' },
              { zh: 'Group 16 $\\text{EA}_1$', en: 'Group 16 $\\text{EA}_1$' },
              { zh: '$-141$；$-200 \\to -195 \\to -190$', en: '$-141$; $-200 \\to -195 \\to -190$' },
              { zh: 'O 紧凑 2p 电子斥力使 {{term:first-electron-affinity}} 反常弱于 S（$\\text{O} < \\text{S}$）；S 以下沿族半径与屏蔽增大而更不 {{term:exothermic}}', en: 'Compact 2p repulsion makes O anomalously less exothermic than S; down $\\text{S} \\to \\text{Te}$, larger radius and shielding make $\\text{EA}_1$ less {{term:exothermic}}' },
            ],
            [
              { zh: '$\\text{O}^- \\to \\text{O}^{2-}$ / $\\text{S}^- \\to \\text{S}^{2-}$', en: '$\\text{O}^- \\to \\text{O}^{2-}$ / $\\text{S}^- \\to \\text{S}^{2-}$' },
              { zh: 'Group 16 $\\text{EA}_2$', en: 'Group 16 $\\text{EA}_2$' },
              { zh: '$+798$ / $+640$', en: '$+798$ / $+640$' },
              { zh: '克服负离子与外来电子排斥，{{term:second-electron-affinity}} 恒为显著 {{term:endothermic}}', en: 'Always strongly endothermic due to anion–electron repulsion' },
            ],
            [
              { zh: '$\\text{NaCl}$ / $\\text{KCl}$', en: '$\\text{NaCl}$ / $\\text{KCl}$' },
              { zh: '$+1 / -1$ $\\Delta H_{\\text{latt}}^{\\ominus}$', en: '$+1 / -1$ $\\Delta H_{\\text{latt}}^{\\ominus}$' },
              { zh: '$-786$ / $-711$', en: '$-786$ / $-711$' },
              { zh: '$r(\\text{K}^+) > r(\\text{Na}^+)$，{{term:charge-density}} 下降，{{term:lattice-energy}} 变弱', en: 'Larger $\\text{K}^+$ lowers charge density, weakening lattice' },
            ],
            [
              { zh: '$\\text{MgCl}_2$ / $\\text{MgO}$', en: '$\\text{MgCl}_2$ / $\\text{MgO}$' },
              { zh: '$+2/-1$ vs $+2/-2$', en: '$+2/-1$ vs $+2/-2$' },
              { zh: '$-2520$ / $-3841$', en: '$-2520$ / $-3841$' },
              { zh: '高电荷与小 {{term:ionic-radius}} 叠加，强 {{term:electrostatic-attraction}} 造就高熔点', en: 'Doubly charged, small ions produce intense Coulombic attraction' },
            ],
          ],
        },
        {
          type: 'prose',
          heading: {
            zh: '[Extension · 拓展加深] 理论晶格能 vs 实验晶格能：离子极化与共价成分',
            en: '[Extension] Theoretical vs Experimental Lattice Energy: Polarisation & Covalent Character',
          },
          paragraphs: [
            {
              zh: '**拓展说明**：CIE 9701 Topic 23.1 不直接考查纯离子理论晶格能与实验晶格能的数值比较，本段供拓展理解键型共价成分（相关极化思想亦衔接 Topic 27.1.1 第 2 族 {{term:thermal-stability}}）。纯离子点电荷模型假设阴阳离子均为不可变形的完美球体，此时理论 {{term:lattice-energy}} 大小遵循静电标度律 $|\\Delta H_{\\text{latt}}^{\\ominus}| \\propto \\dfrac{|z^+ z^-|}{r^+ + r^-}$。把纯离子理论值与 {{term:born-haber-cycle}} 实验值一比，就能直接看出键型里的共价成分有多强：',
              en: '**Extension context**: Comparing theoretical vs experimental lattice energies is beyond core CIE 9701 Topic 23.1, though the underlying polarisation concept connects to Group 2 {{term:thermal-stability}} (Topic 27.1.1). The purely ionic point-charge model treats ions as rigid, spherical charges whose theoretical {{term:lattice-energy}} scales electrostatically as $|\\Delta H_{\\text{latt}}^{\\ominus}| \\propto \\dfrac{|z^+ z^-|}{r^+ + r^-}$. Comparing this theoretical value against the experimental {{term:born-haber-cycle}} value reveals covalent character directly:',
            },
          ],
          bullets: [
            {
              zh: '**两者接近（差异仅约 2%）**：如 $\\text{NaCl}$，说明离子近似完美球形，键型几乎为纯 {{term:ionic-bonding}}。',
              en: '**Close agreement (Δ ≈ 2%)**: Salts like $\\text{NaCl}$ match the point-charge model closely, confirming almost purely {{term:ionic-bonding|ionic}} character.',
            },
            {
              zh: '**实验值明显更放热（偏差 8%–21%）**：高 {{term:charge-density}} 或高核电荷阳离子具备强 {{term:polarising-power}}，会将较大、较易变形的阴离子电子云拉向自身（极化），在原有 {{term:electrostatic-attraction}} 之上叠加强化的**共价成分（covalent character）**，使实验 $|\\Delta H_{\\text{latt}}^{\\ominus}|$ 远高于纯离子预测值。',
              en: '**Experimental value significantly more exothermic (Δ = 8%–21%)**: A cation with strong {{term:polarising-power}} distorts the electron cloud of a large, easily polarisable anion, adding **covalent character** on top of pure {{term:electrostatic-attraction}} and making experimental $|\\Delta H_{\\text{latt}}^{\\ominus}|$ noticeably more exothermic.',
            },
            {
              zh: '**延伸至第 2 族 {{term:thermal-stability}}**：同样的极化机制也解释了第 2 族碳酸盐与硝酸盐的 {{term:thermal-stability}} 递变——沿族向上（如 $\\text{Mg}^{2+}$）{{term:ionic-radius}} 更小、{{term:charge-density}} 与 {{term:polarising-power}} 更强，更剧烈地极化 $\\text{CO}_3^{2-}$ / $\\text{NO}_3^-$ 的电子云、削弱内部 $\\text{C–O}$ / $\\text{N–O}$ 键，故更易受热分解。',
              en: '**Connection to Group 2 {{term:thermal-stability}}**: The same polarisation principle governs Group 2 carbonate and nitrate {{term:thermal-stability}} — smaller cations such as $\\text{Mg}^{2+}$ have higher {{term:charge-density}} and stronger {{term:polarising-power}}, distorting $\\text{CO}_3^{2-}$ or $\\text{NO}_3^-$ more strongly so they decompose at lower temperatures.',
            },
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '表 13.1B [Extension · 拓展加深] — 纯离子理论晶格能与 Born–Haber 实验晶格能定量对照（CIE 23.1 拓展理解）',
            en: 'Table 13.1B [Extension] — Theoretical (Purely Ionic) vs Experimental (Born–Haber) Lattice Energies (Beyond Core CIE 23.1)',
          },
          headers: [
            { zh: '化合物', en: 'Compound' },
            { zh: '理论值 ($\\text{kJ\\,mol}^{-1}$)', en: 'Theoretical ($\\text{kJ\\,mol}^{-1}$)' },
            { zh: '实验值 ($\\text{kJ\\,mol}^{-1}$)', en: 'Experimental ($\\text{kJ\\,mol}^{-1}$)' },
            { zh: '相对偏差 $\\Delta$', en: 'Discrepancy $\\Delta$' },
            { zh: '键型与极化解读', en: 'Bonding & Polarisation Interpretation' },
          ],
          rows: [
            [
              { zh: '$\\text{NaCl}$', en: '$\\text{NaCl}$' },
              { zh: '$-770$', en: '$-770$' },
              { zh: '$-786$', en: '$-786$' },
              { zh: '$\\approx 2\\%$', en: '$\\approx 2\\%$' },
              { zh: '几乎为纯 {{term:ionic-bonding}}，离子极化可忽略', en: 'Essentially purely {{term:ionic-bonding|ionic}}; negligible polarisation' },
            ],
            [
              { zh: '$\\text{MgCl}_2$', en: '$\\text{MgCl}_2$' },
              { zh: '$-2326$', en: '$-2326$' },
              { zh: '$-2520$', en: '$-2520$' },
              { zh: '$\\approx 8\\%$', en: '$\\approx 8\\%$' },
              { zh: '小而高电荷的 $\\text{Mg}^{2+}$ 对 $\\text{Cl}^-$ 产生轻微极化', en: 'Slight polarisation of $\\text{Cl}^-$ by small, high-{{term:charge-density}} $\\text{Mg}^{2+}$' },
            ],
            [
              { zh: '$\\text{AgCl}$', en: '$\\text{AgCl}$' },
              { zh: '$-770$', en: '$-770$' },
              { zh: '$-905$', en: '$-905$' },
              { zh: '$\\approx 18\\%$', en: '$\\approx 18\\%$' },
              { zh: '$\\text{Ag}^+$ 具强 {{term:polarising-power}}，引入显著共价成分', en: 'Significant covalent character from strongly polarising $\\text{Ag}^+$' },
            ],
            [
              { zh: '$\\text{AgI}$', en: '$\\text{AgI}$' },
              { zh: '$-736$', en: '$-736$' },
              { zh: '$-889$', en: '$-889$' },
              { zh: '$\\approx 21\\%$', en: '$\\approx 21\\%$' },
              { zh: '$\\text{Ag}^+$ 强烈极化大半径、易变形的 $\\text{I}^-$，共价性最显著', en: 'Strong polarisation of large, easily distorted $\\text{I}^-$ by $\\text{Ag}^+$' },
            ],
          ],
        },
        {
          type: 'diagram',
          diagramId: 'lattice-charge-density',
          caption: {
            zh: '高 {{term:charge-density}} 离子（如 $\\text{Mg}^{2+}/\\text{O}^{2-}$）核间距更短且电荷乘积达 4 倍，$|\\Delta H_{\\text{latt}}^{\\ominus}|$ 约为 $\\text{NaCl}$ 的 5 倍。',
            en: 'Higher ionic charges and shorter inter-nuclear separation make $|\\Delta H_{\\text{latt}}^{\\ominus}|$ of $\\text{MgO}$ roughly five times that of $\\text{NaCl}$.',
          },
        },
        {
          type: 'callout',
          variant: 'key-rule',
          title: {
            zh: 'Paper 4 得分清单：Born–Haber Cycle 计量数、键能与物态',
            en: 'Paper 4 Checklist: Stoichiometry, Bond Energy & State Symbols',
          },
          body: {
            zh: '画 {{term:born-haber-cycle}} 或代入公式前，先快速核对这 4 条细节：',
            en: 'Run through these four quick checks before drawing a {{term:born-haber-cycle}} or substituting values:',
          },
          points: [
            {
              zh: '**常见盐计量数**：$\\text{MgCl}_2$ 乘 $2\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl})$ 与 $2\\text{EA}_1(\\text{Cl})$；$\\text{K}_2\\text{S}$ 乘 $2\\Delta H_{\\text{at}}^{\\ominus}(\\text{K})$ 与 $2\\text{IE}_1(\\text{K})$。',
              en: '**Common stoichiometric multipliers**: Use $2\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl})$ and $2\\text{EA}_1(\\text{Cl})$ for $\\text{MgCl}_2$; use $2\\Delta H_{\\text{at}}^{\\ominus}(\\text{K})$ and $2\\text{IE}_1(\\text{K})$ for $\\text{K}_2\\text{S}$.',
            },
            {
              zh: '**[Extension · 超出 CIE 23.1.3（限 +1/+2 阳离子、−1/−2 阴离子）要求] $\\text{M}_2\\text{X}_3$ 双重乘数全展开（$\\text{Al}_2\\text{O}_3$）**：阳离子项全部 **$\\times 2$**、阴离子项全部 **$\\times 3$**。代入 $\\Delta H_{\\text{f}}^{\\ominus} = -1669$、$\\Delta H_{\\text{at}}^{\\ominus}(\\text{Al}) = +314$、$\\Delta H_{\\text{at}}^{\\ominus}(\\text{O}) = +248$、$\\text{IE}_{1\\text{–}3}(\\text{Al}) = 577, 1820, 2740$、$\\text{EA}_{1,2}(\\text{O}) = -142, +844\\,\\text{kJ\\,mol}^{-1}$：算得 $2\\Delta H_{\\text{at}}^{\\ominus}(\\text{Al}) = +628$，$3\\Delta H_{\\text{at}}^{\\ominus}(\\text{O}) = +744$，$2(\\text{IE}_1+\\text{IE}_2+\\text{IE}_3) = 2(5137) = +10274$，$3(\\text{EA}_1+\\text{EA}_2) = 3(+702) = +2106$；气态离子路径总和 $= 628 + 744 + 10274 + 2106 = +13752$，故 $\\Delta H_{\\text{latt}}^{\\ominus}(\\text{Al}_2\\text{O}_3) = -1669 - 13752 = -15421\\,\\text{kJ\\,mol}^{-1}$（注：该拓展例中 $\\text{O}$ 的电子亲和能取自文献参考集，与表 13.1 略有差异，考试一律以题给数值为准）。',
              en: '**[Extension — beyond CIE 23.1.3 (+1/+2 cations, −1/−2 anions limit)] $\\text{M}_2\\text{X}_3$ double multipliers worked out ($\\text{Al}_2\\text{O}_3$)**: Multiply all cation terms by **2** and all anion terms by **3**. Using $\\Delta H_{\\text{f}}^{\\ominus} = -1669$, $\\Delta H_{\\text{at}}^{\\ominus}(\\text{Al}) = +314$, $\\Delta H_{\\text{at}}^{\\ominus}(\\text{O}) = +248$, $\\text{IE}_{1\\text{–}3}(\\text{Al}) = 577, 1820, 2740$, and $\\text{EA}_{1,2}(\\text{O}) = -142, +844\\,\\text{kJ\\,mol}^{-1}$: $2\\Delta H_{\\text{at}}^{\\ominus}(\\text{Al}) = +628$, $3\\Delta H_{\\text{at}}^{\\ominus}(\\text{O}) = +744$, $2(\\text{IE}_1+\\text{IE}_2+\\text{IE}_3) = 2(5137) = +10274$, and $3(\\text{EA}_1+\\text{EA}_2) = 3(+702) = +2106$; gaseous-ion route sum $= 628 + 744 + 10274 + 2106 = +13752$, yielding $\\Delta H_{\\text{latt}}^{\\ominus}(\\text{Al}_2\\text{O}_3) = -1669 - 13752 = -15421\\,\\text{kJ\\,mol}^{-1}$ (note: this extension dataset differs slightly from Table 13.1 for $\\text{O}$ — always calculate with the numbers supplied in the question).',
            },
            {
              zh: '**固态单质用 {{term:bond-dissociation-energy}} 拆步**：若未给 $\\Delta H_{\\text{at}}^{\\ominus}(\\text{I})$，按 $\\text{I}_2\\text{(s)} \\xrightarrow{\\Delta H_{\\text{sub}}} \\text{I}_2\\text{(g)} \\xrightarrow{E(\\text{I–I})} 2\\text{I(g)}$ 分两步写入。',
              en: '**Solid non-metals without $\\Delta H_{\\text{at}}$**: Split into sublimation then {{term:bond-dissociation-energy|bond cleavage}}: $\\text{I}_2\\text{(s)} \\xrightarrow{\\Delta H_{\\text{sub}}} \\text{I}_2\\text{(g)} \\xrightarrow{E(\\text{I–I})} 2\\text{I(g)}$.',
            },
            {
              zh: '**物态、电中性与替代记号**：每条能级线**总电荷之和恒为 0**（游离电子 `+ ne⁻` 写在生成物侧）；真题也常写 $\\Delta H_{\\text{i1}} (=\\text{IE}_1)$、$\\Delta H_{\\text{ea1}} (=\\text{EA}_1)$，且允许先电离金属再原子化非金属。',
              en: '**State symbols, zero net charge & alternate notation**: Every horizontal level must sum to **zero net charge** (keep `+ ne⁻` explicit on the product side); recognise $\\Delta H_{\\text{i1}}$ ($\\text{IE}_1$) and $\\Delta H_{\\text{ea1}}$ ($\\text{EA}_1$), and note that ionising the metal before atomising the non-metal is equally valid.',
            },
          ],
          equationTex: '\\Delta H_{\\text{f}}^{\\ominus} = \\sum \\Delta H_{\\text{at}}^{\\ominus} + \\sum \\text{IE} + \\sum \\text{EA} + \\Delta H_{\\text{latt}}^{\\ominus}',
        },
        {
          type: 'lab',
          labId: 'born-haber',
          caption: {
            zh: '切换 NaCl / MgCl₂ / MgO / Na₂O 逐步播放能级跃迁，留意 MgO 与 Na₂O 里 {{term:endothermic}} 的 {{term:second-electron-affinity}} ($\\text{EA}_2$) 如何逆向折返，还能开启 Paper 4 测验模式练练能级物种填空。',
            en: 'Step through NaCl, MgCl₂, MgO and Na₂O energy-level transitions — observe the {{term:endothermic}} $\\text{EA}_2$ reversal in oxides and toggle Paper 4 Quiz Mode to practise species labelling.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-13-1',
          title: {
            zh: '典例 13.1 — 计算氯化镁 MgCl₂(s) 的晶格能',
            en: 'Worked Example 13.1 — Lattice Energy of Magnesium Chloride, MgCl₂(s)',
          },
          prompt: {
            zh: '利用下面这组 CIE 标准热力学数据（单位 $\\text{kJ\\,mol}^{-1}$），通过 {{term:born-haber-cycle}} 算一算 $\\text{MgCl}_2\\text{(s)}$ 的 {{term:lattice-energy}} $\\Delta H_{\\text{latt}}^{\\ominus}$。',
            en: 'Using the standard enthalpy data below (in $\\text{kJ\\,mol}^{-1}$), calculate the {{term:lattice-energy}} $\\Delta H_{\\text{latt}}^{\\ominus}$ of $\\text{MgCl}_2\\text{(s)}$.',
          },
          givenTex: '\\Delta H_{\\text{f}}^{\\ominus}(\\text{MgCl}_2) = -642,\\; \\Delta H_{\\text{at}}^{\\ominus}(\\text{Mg}) = +148,\\; \\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl}) = +121,\\; \\text{IE}_1(\\text{Mg}) = +736,\\; \\text{IE}_2(\\text{Mg}) = +1450,\\; \\text{EA}_1(\\text{Cl}) = -349',
          steps: [
            {
              label: { zh: '写出生成焓与晶格能基准方程', en: 'Write formation and lattice equations' },
              explanation: {
                zh: '先固定闭合循环的起点（标准态单质，对应 {{term:enthalpy-of-formation}}）和终点（1 mol 离子固体，对应 {{term:lattice-energy}}），确保 2 mol 氯原子都计入。',
                en: 'Anchor the cycle between constituent elements in standard states and 1 mol of solid ionic lattice.',
              },
              mathTex: '\\text{Mg(s)} + \\text{Cl}_2\\text{(g)} \\xrightarrow{\\Delta H_{\\text{f}}^{\\ominus}} \\text{MgCl}_2\\text{(s)} \\qquad \\text{Mg}^{2+}\\text{(g)} + 2\\text{Cl}^{-}\\text{(g)} \\xrightarrow{\\Delta H_{\\text{latt}}^{\\ominus}} \\text{MgCl}_2\\text{(s)}',
            },
            {
              label: { zh: '沿间接路径累加原子化、电离与电子亲和步骤', en: 'Sum the indirect route (atomisation, IE and EA)' },
              explanation: {
                zh: '$\\text{Cl}_2\\text{(g)} \\to 2\\text{Cl(g)}$ 生成 2 mol 气态氯原子，因此 {{term:enthalpy-of-atomisation}} $\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl})$ 与 {{term:first-electron-affinity}} $\\text{EA}_1(\\text{Cl})$ 都要乘以 2；$\\text{Mg}$ 失去两个电子，计入 $\\text{IE}_1 + \\text{IE}_2$。',
                en: 'Multiply both $\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl})$ and $\\text{EA}_1(\\text{Cl})$ by 2 for the two chloride ions, and sum both $\\text{IE}_1$ and $\\text{IE}_2$ for $\\text{Mg}^{2+}$.',
              },
              mathTex: '\\Delta H_{\\text{f}}^{\\ominus} = \\Delta H_{\\text{at}}^{\\ominus}(\\text{Mg}) + 2\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl}) + \\text{IE}_1(\\text{Mg}) + \\text{IE}_2(\\text{Mg}) + 2\\text{EA}_1(\\text{Cl}) + \\Delta H_{\\text{latt}}^{\\ominus}',
            },
            {
              label: { zh: '代入数值并移项求解', en: 'Substitute values and solve for lattice energy' },
              explanation: {
                zh: '先把通往气态离子的各步求和，再与 $\\Delta H_{\\text{f}}^{\\ominus}$ 相减，顺手核查负号与量级。',
                en: 'Evaluate the sum to gaseous ions first, then rearrange carefully while verifying the negative sign.',
              },
              mathTex: '-642 = 148 + 2(121) + 736 + 1450 + 2(-349) + \\Delta H_{\\text{latt}}^{\\ominus} = +1878 + \\Delta H_{\\text{latt}}^{\\ominus}',
            },
          ],
          finalAnswer: {
            zh: '$\\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgCl}_2) = -642 - 1878 = -2520\\,\\text{kJ\\,mol}^{-1}$',
            en: '$\\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgCl}_2) = -642 - 1878 = -2520\\,\\text{kJ\\,mol}^{-1}$',
          },
          trapNote: {
            zh: '漏乘 $2 \\times \\text{EA}_1(\\text{Cl})$ 或 $2 \\times \\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl})$ 会让结果偏差几百 $\\text{kJ\\,mol}^{-1}$；$+2/-1$ 卤化物的 {{term:lattice-energy}} 通常落在 $-2000$ 至 $-2900\\,\\text{kJ\\,mol}^{-1}$，算完可快速验算。（注：13.2 节典例采用另一份 CIE 真题数据集，给出 $-2493\\,\\text{kJ\\,mol}^{-1}$。）',
            en: 'Forgetting the $\\times 2$ multiplier on Cl shifts the answer by hundreds of $\\text{kJ\\,mol}^{-1}$. A quick sanity check: $+2/-1$ halides typically lie around $-2000$ to $-2900\\,\\text{kJ\\,mol}^{-1}$. (Note: section 13.2 uses a different CIE past-paper dataset giving $-2493\\,\\text{kJ\\,mol}^{-1}$.)',
          },
        },
        {
          type: 'worked-example',
          id: 'we-13-1b',
          title: {
            zh: '典例 13.1B — 反向 Born–Haber：由固态 I₂(s) 升华 + 键能反求 EA₁(I)',
            en: 'Worked Example 13.1B — Reverse Born–Haber: Solving EA₁(I) in ZnI₂ via ΔHsub + E(I–I)',
          },
          prompt: {
            zh: '题目没给 $\\Delta H_{\\text{at}}^{\\ominus}(\\text{I})$，而是给了固态碘的升华焓与气态 {{term:bond-dissociation-energy}}。利用下方数据，从 $\\text{ZnI}_2$ 循环反推碘的 {{term:first-electron-affinity}} $\\text{EA}_1(\\text{I})$（单位 $\\text{kJ\\,mol}^{-1}$）。',
            en: 'Given the sublimation enthalpy and gaseous {{term:bond-dissociation-energy|bond energy}} of $\\text{I}_2$ instead of $\\Delta H_{\\text{at}}^{\\ominus}(\\text{I})$, calculate the {{term:first-electron-affinity}} $\\text{EA}_1(\\text{I})$ from the $\\text{ZnI}_2$ cycle.',
          },
          givenTex: '\\Delta H_{\\text{f}}^{\\ominus}(\\text{ZnI}_2) = -208,\\; \\Delta H_{\\text{at}}^{\\ominus}(\\text{Zn}) = +131,\\; \\text{IE}_1(\\text{Zn}) = +908,\\; \\text{IE}_2(\\text{Zn}) = +1730,\\; \\Delta H_{\\text{sub}}^{\\ominus}(\\text{I}_2) = +62,\\; E(\\text{I–I}) = +151,\\; \\Delta H_{\\text{latt}}^{\\ominus}(\\text{ZnI}_2) = -2600',
          steps: [
            {
              label: { zh: '用“升华 + 气态断键”生成 2 mol 气态碘原子', en: 'Replace atomisation with sublimation + gaseous bond cleavage' },
              explanation: {
                zh: '{{term:bond-dissociation-energy|Bond energy}} $E(\\text{I–I})$ 仅适用于气态分子，所以先把 $\\text{I}_2\\text{(s)}$ 升华为 $\\text{I}_2\\text{(g)}$，再断键为 $2\\text{I(g)}$。',
                en: 'Bond energy $E(\\text{I–I})$ applies in the gas phase, so sublime $\\text{I}_2\\text{(s)} \\to \\text{I}_2\\text{(g)}$ before cleaving the bond.',
              },
              mathTex: '\\text{I}_2\\text{(s)} \\xrightarrow{+62} \\text{I}_2\\text{(g)} \\xrightarrow{+151} 2\\text{I(g)} \\qquad (\\text{total} = +213\\,\\kJmol)',
            },
            {
              label: { zh: '代入闭合循环方程并保留 2EA₁(I)', en: 'Substitute into the closed cycle keeping 2EA₁(I)' },
              explanation: {
                zh: '先把除 $2\\text{EA}_1(\\text{I})$ 外的所有已知项合并起来（$\\text{Zn}$ 电离能采用 CIE Data Section Table 2 的 $+908, +1730$）。',
                en: 'Sum every known enthalpy term (using CIE Table 2 values $+908, +1730$ for $\\text{Zn}$) while isolating $2\\text{EA}_1(\\text{I})$.',
              },
              mathTex: '-208 = 131 + 908 + 1730 + 62 + 151 + 2\\text{EA}_1(\\text{I}) + (-2600) = +382 + 2\\text{EA}_1(\\text{I})',
            },
            {
              label: { zh: '移项并除以 2 得每摩尔碘原子的 EA₁(I)', en: 'Rearrange and divide by 2 for per-mole EA₁(I)' },
              explanation: {
                zh: '最后除以化学计量数 2，就得到每摩尔气态碘原子的 {{term:first-electron-affinity}}。',
                en: 'Divide by the stoichiometric factor 2 to obtain $\\text{EA}_1(\\text{I})$ per mole of $\\text{I(g)}$.',
              },
              mathTex: '2\\text{EA}_1(\\text{I}) = -208 - 382 = -590 \\implies \\text{EA}_1(\\text{I}) = -295\\,\\kJmol',
            },
          ],
          finalAnswer: {
            zh: '$\\text{EA}_1(\\text{I}) = -295\\,\\text{kJ\\,mol}^{-1}$',
            en: '$\\text{EA}_1(\\text{I}) = -295\\,\\text{kJ\\,mol}^{-1}$',
          },
          trapNote: {
            zh: '若题目给出正值的 {{term:lattice-enthalpy-of-dissociation}}（$+2600$），先换号为 $-2600$ 再代入，并在末步除以 $2$。',
            en: 'If a positive {{term:lattice-enthalpy-of-dissociation}} ($+2600$) is supplied, invert its sign to $-2600$ first and divide by $2$ at the end.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-13-1c',
          title: {
            zh: '典例 13.1C — +2/−2 氧化物 Born–Haber：由 ΔH⊖f 反求 MgO(s) 晶格能',
            en: 'Worked Example 13.1C — +2/−2 Oxide Born–Haber: Solving ΔH⊖latt(MgO) from ΔH⊖f',
          },
          prompt: {
            zh: '结合上方交互实验的 $\\text{MgO}$ 数据集（单位 $\\text{kJ\\,mol}^{-1}$），完整演练 $+2/-2$ 氧化物的 {{term:born-haber-cycle}}（含 {{term:endothermic}} 的 {{term:second-electron-affinity}} 逆向折返），并由 {{term:enthalpy-of-formation}} $\\Delta H_{\\text{f}}^{\\ominus}$ 反求 $\\text{MgO(s)}$ 的 {{term:lattice-energy}} $\\Delta H_{\\text{latt}}^{\\ominus}$。',
            en: 'Using the $\\text{MgO}$ dataset from the interactive lab above (in $\\text{kJ\\,mol}^{-1}$), solve the $+2/-2$ oxide {{term:born-haber-cycle}} — including the {{term:endothermic}} {{term:second-electron-affinity}} reversal — to calculate $\\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgO})$ from $\\Delta H_{\\text{f}}^{\\ominus}$.',
          },
          givenTex: '\\Delta H_{\\text{f}}^{\\ominus}(\\text{MgO}) = -602,\\; \\Delta H_{\\text{at}}^{\\ominus}(\\text{Mg}) = +148,\\; \\Delta H_{\\text{at}}^{\\ominus}(\\text{O}) = +248,\\; \\text{IE}_1(\\text{Mg}) = +736,\\; \\text{IE}_2(\\text{Mg}) = +1450,\\; \\text{EA}_1(\\text{O}) = -141,\\; \\text{EA}_2(\\text{O}) = +798',
          steps: [
            {
              label: { zh: '写出 1:1 氧化物生成方程与气态离子能级路径', en: 'Write the 1:1 oxide formation equation and gaseous-ion pathway' },
              explanation: {
                zh: '生成 $1\\,\\text{mol}$ $\\text{MgO(s)}$ 只需 $\\tfrac{1}{2}\\,\\text{mol}$ $\\text{O}_2\\text{(g)}$（即 $1 \\times \\Delta H_{\\text{at}}^{\\ominus}(\\text{O}) = \\tfrac{1}{2}E(\\text{O=O}) = +248\\,\\text{kJ\\,mol}^{-1}$，CIE Table 3），再经两级电离形成 $\\text{Mg}^{2+}\\text{(g)} + \\text{O(g)} + 2\\text{e}^-$。',
                en: 'Forming $1\\,\\text{mol}$ of $\\text{MgO(s)}$ requires $\\tfrac{1}{2}\\,\\text{mol}$ of $\\text{O}_2\\text{(g)}$ ($1 \\times \\Delta H_{\\text{at}}^{\\ominus}(\\text{O}) = \\tfrac{1}{2}E(\\text{O=O}) = +248\\,\\text{kJ\\,mol}^{-1}$, CIE Table 3), followed by $\\text{IE}_1 + \\text{IE}_2$ to reach $\\text{Mg}^{2+}\\text{(g)} + \\text{O(g)} + 2\\text{e}^-$.',
              },
              mathTex: '\\text{Mg(s)} + \\tfrac{1}{2}\\text{O}_2\\text{(g)} \\xrightarrow{\\Delta H_{\\text{f}}^{\\ominus}} \\text{MgO(s)} \\qquad \\text{Mg}^{2+}\\text{(g)} + \\text{O}^{2-}\\text{(g)} \\xrightarrow{\\Delta H_{\\text{latt}}^{\\ominus}} \\text{MgO(s)}',
            },
            {
              label: { zh: '追踪 EA₁ 放热下降与 EA₂ 吸热折返两步', en: 'Track the exothermic EA₁ drop and endothermic EA₂ upward reversal' },
              explanation: {
                zh: '$\\text{O(g)}$ 先得第 1 个电子放热下降（$\\text{EA}_1 = -141$），留出中间态 $\\text{Mg}^{2+}\\text{(g)} + \\text{O}^-\\text{(g)} + \\text{e}^-$；再往带负电的 $\\text{O}^-$ 加入第 2 个电子时须克服静电排斥，故 {{term:second-electron-affinity}} $\\text{EA}_2 = +798$ 强吸热向上折返至最高能级 $\\text{Mg}^{2+}\\text{(g)} + \\text{O}^{2-}\\text{(g)}$。',
                en: 'Adding the first electron drops by $\\text{EA}_1 = -141$ to the intermediate level $\\text{Mg}^{2+}\\text{(g)} + \\text{O}^-\\text{(g)} + \\text{e}^-$; adding the second electron to negative $\\text{O}^-$ overcomes electrostatic repulsion, so {{term:second-electron-affinity}} ($\\text{EA}_2 = +798$) reverses sharply upward to $\\text{Mg}^{2+}\\text{(g)} + \\text{O}^{2-}\\text{(g)}$.',
              },
              mathTex: '\\text{EA}_1(\\text{O}) + \\text{EA}_2(\\text{O}) = -141 + 798 = +657\\,\\kJmol',
            },
            {
              label: { zh: '汇总单质到气态离子的完整间接路径', en: 'Sum the full route from elements to gaseous ions' },
              explanation: {
                zh: '把原子化、两级电离与两级电子亲和能全部相加，得到气态离子相对单质的能量高度。',
                en: 'Sum atomisation, both ionisation energies, and both electron affinities to find the total enthalpy from elements to gaseous ions.',
              },
              mathTex: '\\Sigma\\Delta H_{\\text{path}} = 148 + 248 + 736 + 1450 + (-141) + 798 = +3239\\,\\kJmol',
            },
            {
              label: { zh: '由 ΔH⊖f 闭合循环反求晶格能 ΔH⊖latt(MgO)', en: 'Close the cycle from ΔH⊖f to solve ΔH⊖latt(MgO)' },
              explanation: {
                zh: '按 {{term:hess-law}} 列出 $\\Delta H_{\\text{f}}^{\\ominus} = \\Sigma\\Delta H_{\\text{path}} + \\Delta H_{\\text{latt}}^{\\ominus}$，移项即得 $\\text{MgO}$ 巨大的放热 {{term:lattice-energy}}。',
                en: 'Applying {{term:hess-law}}, $\\Delta H_{\\text{f}}^{\\ominus} = \\Sigma\\Delta H_{\\text{path}} + \\Delta H_{\\text{latt}}^{\\ominus}$; rearranging yields the strongly exothermic {{term:lattice-energy}} of $\\text{MgO}$.',
              },
              mathTex: '-602 = +3239 + \\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgO}) \\implies \\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgO}) = -602 - 3239 = -3841\\,\\kJmol',
            },
          ],
          finalAnswer: {
            zh: '$\\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgO}) = -3841\\,\\text{kJ\\,mol}^{-1}$',
            en: '$\\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgO}) = -3841\\,\\text{kJ\\,mol}^{-1}$',
          },
          trapNote: {
            zh: '书写 $+2/-2$ 氧化物能级图时，在 $\\text{EA}_1$ 后的中间能级记得保留剩余的 `+ e⁻`（$\\text{Mg}^{2+}\\text{(g)} + \\text{O}^-\\text{(g)} + \\text{e}^-$），并且 $\\tfrac{1}{2}\\text{O}_2\\text{(g)} \\to \\text{O(g)}$ 只计 $1 \\times \\Delta H_{\\text{at}}^{\\ominus}(\\text{O})$；算完可核查 $+2/-2$ 氧化物的典型量级（约 $-3500$ 至 $-4000\\,\\text{kJ\\,mol}^{-1}$）。',
            en: 'Keep the remaining `+ e⁻` explicit on the post-$\\text{EA}_1$ level ($\\text{Mg}^{2+}\\text{(g)} + \\text{O}^-\\text{(g)} + \\text{e}^-$), and use $1 \\times \\Delta H_{\\text{at}}^{\\ominus}(\\text{O})$ for $\\tfrac{1}{2}\\text{O}_2\\text{(g)} \\to \\text{O(g)}$; $+2/-2$ oxides typically lie around $-3500$ to $-4000\\,\\text{kJ\\,mol}^{-1}$.',
          },
        },
        {
          type: 'checkpoint',
          id: 'chk-13-1',
          question: {
            zh: '关于 {{term:second-electron-affinity}} ($\\text{EA}_2$) 及 {{term:lattice-energy}}，下列哪项表述完全正确？',
            en: 'Which statement regarding {{term:second-electron-affinity}} ($\\text{EA}_2$) and {{term:lattice-energy}} is completely accurate?',
          },
          options: [
            {
              id: 'a',
              label: {
                zh: '$\\text{O}^-\\text{(g)} + \\text{e}^- \\to \\text{O}^{2-}\\text{(g)}$ 放热，且 $|\\Delta H_{\\text{latt}}^{\\ominus}(\\text{NaCl})| > |\\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgO})|$',
                en: '$\\text{O}^-\\text{(g)} + \\text{e}^- \\to \\text{O}^{2-}\\text{(g)}$ is exothermic, and $|\\Delta H_{\\text{latt}}^{\\ominus}(\\text{NaCl})| > |\\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgO})|$',
              },
            },
            {
              id: 'b',
              label: {
                zh: '$\\text{EA}_2(\\text{O})$ 为吸热（克服电子与 $\\text{O}^-$ 间的静电排斥），且 $\\text{MgO}$ 比 $\\text{NaCl}$ 具有更负的 {{term:lattice-energy}}',
                en: '$\\text{EA}_2(\\text{O})$ is endothermic (overcoming repulsion between $\\text{e}^-$ and $\\text{O}^-$), and $\\text{MgO}$ has a much more negative lattice energy than $\\text{NaCl}$',
              },
            },
            {
              id: 'c',
              label: {
                zh: '$\\text{F}$ 的 $\\text{EA}_1$ 比 $\\text{Cl}$ 更放热，因为氟原子半径更小',
                en: 'Fluorine has a more exothermic $\\text{EA}_1$ than chlorine because the fluorine atom has a smaller radius',
              },
            },
            {
              id: 'd',
              label: {
                zh: '{{term:lattice-energy|Lattice energy}} 定义为断裂 1 mol 离子晶体生成气态离子所吸收的能量，因此恒为正值',
                en: 'Lattice energy is defined in CIE as the energy absorbed to break 1 mol of solid into gaseous ions, so it is always positive',
              },
            },
          ],
          correctId: 'b',
          explanation: {
            zh: '答案选 **B**。往已带负电的 $\\text{O}^-$ 加入第二个电子必须克服静电排斥，故 {{term:second-electron-affinity}} $\\text{EA}_2 > 0$（{{term:endothermic}}）；$\\text{Mg}^{2+}$ 与 $\\text{O}^{2-}$ 电荷更高、{{term:ionic-radius}} 更小，{{term:lattice-energy}} 远比 $\\text{NaCl}$ 更负。C 忽略了氟紧凑 2p 轨道的排斥反常；D 违背 CIE 定义（CIE 定义为成晶格过程，恒为负值）。',
            en: '**B** is correct. Adding an electron to $\\text{O}^-$ requires energy to overcome anion–electron repulsion ($\\text{EA}_2 > 0$), while doubly charged, smaller $\\text{Mg}^{2+}$ and $\\text{O}^{2-}$ yield a far more exothermic {{term:lattice-energy}} than $\\text{NaCl}$. C misses the fluorine repulsion anomaly, and D reverses the CIE sign convention.',
          },
        },
      ],
    },

    /* ===================== SECTION 13.2 ===================== */
    {
      id: 'sec-13-2',
      code: '13.2',
      title: {
        zh: '水合焓、溶解焓与第 2 族溶解度趋势',
        en: 'Enthalpies of Hydration, Solution & Group 2 Solubility',
      },
      syllabusRefs: ['23.2.1', '23.2.2', '23.2.3', '23.2.4', '27.1.2'],
      summary: {
        zh: '用 {{term:lattice-energy}} 与 {{term:enthalpy-of-hydration}} 的能量博弈看懂溶解过程，掌握第 2 族硫酸盐与氢氧化物相反 {{term:solubility}} 趋势的 4 分答题模板。',
        en: 'Resolve ionic dissolution through the competition between {{term:lattice-energy|lattice breaking}} and {{term:enthalpy-of-hydration|ion hydration}}, mastering the opposing Group 2 sulfate and hydroxide {{term:solubility}} trends.',
      },
      estimatedMinutes: 22,
      blocks: [
        {
          type: 'prose',
          heading: {
            zh: '溶解的微观两步：拆散晶格 vs 水合放热',
            en: 'Dissolving in Two Energetic Steps: Lattice Breaking vs Hydration',
          },
          paragraphs: [
            {
              zh: '想看懂离子固体为什么能溶或难溶，按 {{term:hess-law}} 把溶解拆成“拆晶格”和“水合”这两步就行：',
              en: 'By {{term:hess-law}}, dissolving an ionic solid splits cleanly into two competing energetic steps:',
            },
          ],
          bullets: [
            {
              zh: '**第 1 步 — 拆散晶格（$-\\Delta H_{\\text{latt}}^{\\ominus} > 0$，{{term:endothermic}}）**：$\\text{NaCl(s)} \\to \\text{Na}^+\\text{(g)} + \\text{Cl}^-\\text{(g)}$，吸收能量克服 {{term:ionic-bonding}}，将离子拉散为气态。',
              en: '**Step 1 — Break the lattice ($-\\Delta H_{\\text{latt}}^{\\ominus} > 0$, {{term:endothermic}})**: $\\text{NaCl(s)} \\to \\text{Na}^+\\text{(g)} + \\text{Cl}^-\\text{(g)}$, supplying energy to overcome {{term:ionic-bonding}}.',
            },
            {
              zh: '**第 2 步 — 离子水合（$\\sum \\Delta H_{\\text{hyd}}^{\\ominus} < 0$，{{term:exothermic}}）**：$\\text{Na}^+\\text{(g)} + \\text{aq} \\to \\text{Na}^+\\text{(aq)}$、$\\text{Cl}^-\\text{(g)} + \\text{aq} \\to \\text{Cl}^-\\text{(aq)}$，极性水分子形成 {{term:ion-dipole-attraction}} 放热（`aq` 指极过量水形成的 {{term:infinitely-dilute-solution}}）。',
              en: '**Step 2 — Hydrate gaseous ions ($\\sum \\Delta H_{\\text{hyd}}^{\\ominus} < 0$, {{term:exothermic}})**: $\\text{Na}^+\\text{(g)} + \\text{aq} \\to \\text{Na}^+\\text{(aq)}$ and $\\text{Cl}^-\\text{(g)} + \\text{aq} \\to \\text{Cl}^-\\text{(aq)}$ via {{term:ion-dipole-attraction|ion–dipole attractions}} (`aq` denotes vast excess water forming an {{term:infinitely-dilute-solution}}).',
            },
            {
              zh: '**沿族向下 {{term:enthalpy-of-hydration|hydration}} 3 分链**：沿 $\\text{F}^-(-506) \\to \\text{Cl}^-(-364) \\to \\text{Br}^-(-336) \\to \\text{I}^-(-295)$ 或 $\\text{Li}^+ \\to \\text{Na}^+ \\to \\text{K}^+$，同电荷但 {{term:ionic-radius}} 增大 $\\Rightarrow$ {{term:charge-density}} 降低 $\\Rightarrow$ {{term:ion-dipole-attraction}} 变弱，水合放热更少（**less {{term:exothermic}}**）。',
              en: '**Down-group {{term:enthalpy-of-hydration|hydration}} 3-mark chain**: Down $\\text{F}^-(-506) \\to \\text{Cl}^-(-364) \\to \\text{Br}^-(-336) \\to \\text{I}^-(-295)$ or $\\text{Li}^+ \\to \\text{Na}^+ \\to \\text{K}^+$, same charge with larger {{term:ionic-radius}} lowers {{term:charge-density}}, weakens {{term:ion-dipole-attraction}}, and releases less energy (**less {{term:exothermic}}**).',
            },
            {
              zh: '**同周期跨离子对比（如 $\\text{K}^+$ vs $\\text{Ca}^{2+}$）**：$\\text{Ca}^{2+}$ 电荷更高且 {{term:ionic-radius}} 更小，{{term:charge-density}} 骤升，与水分子的 {{term:ion-dipole-attraction}} 强得多，因此 {{term:enthalpy-of-hydration}} 远更 {{term:exothermic}}。',
              en: '**Across-period comparison (e.g. $\\text{K}^+$ vs $\\text{Ca}^{2+}$)**: Higher charge and smaller {{term:ionic-radius}} sharply raise {{term:charge-density}} in $\\text{Ca}^{2+}$, creating much stronger {{term:ion-dipole-attraction}} and a far more {{term:exothermic}} {{term:enthalpy-of-hydration}}.',
            },
          ],
        },
        {
          type: 'definition',
          id: 'def-13-hyd',
          term: 'Standard enthalpy change of hydration',
          symbol: '\\Delta H_{\\text{hyd}}^{\\ominus}',
          en: 'The enthalpy change when 1 mole of specified gaseous ions dissolves in sufficient water to form an infinitely dilute solution under standard conditions.',
          zh: '在 {{term:standard-conditions}} 下，1 mol 特定气态离子溶于足量水形成 {{term:infinitely-dilute-solution}} 时的焓变（恒为 {{term:exothermic}} 负值）。',
          keywords: ['1 mole', 'gaseous ions', 'sufficient water', 'infinitely dilute solution'],
          equationTex: '\\text{Ca}^{2+}\\text{(g)} + \\text{aq} \\longrightarrow \\text{Ca}^{2+}\\text{(aq)} \\qquad \\Delta H_{\\text{hyd}}^{\\ominus} = -1650\\,\\kJmol',
          examNote: {
            zh: '和 {{term:lattice-energy}} 一样，离子电荷越高、{{term:ionic-radius}} 越小，{{term:charge-density}} 越高，与水分子的 {{term:ion-dipole-attraction}} 越强，$\\Delta H_{\\text{hyd}}^{\\ominus}$ 越 {{term:exothermic}}（如 $|\\text{Al}^{3+}| > |\\text{Mg}^{2+}| > |\\text{Na}^+|$）。',
            en: 'Higher ionic charge and smaller {{term:ionic-radius}} raise {{term:charge-density}}, strengthening {{term:ion-dipole-attraction}} to water and making $\\Delta H_{\\text{hyd}}^{\\ominus}$ more {{term:exothermic}} ($|\\text{Al}^{3+}| > |\\text{Mg}^{2+}| > |\\text{Na}^+|$).',
          },
        },
        {
          type: 'definition',
          id: 'def-13-sol',
          term: 'Standard enthalpy change of solution',
          symbol: '\\Delta H_{\\text{sol}}^{\\ominus}',
          en: 'The enthalpy change when 1 mole of an ionic solid dissolves in sufficient water to form a very dilute solution under standard conditions.',
          zh: '在 {{term:standard-conditions}} 下，1 mol 离子固体溶于足量水形成极稀溶液时的焓变（可 {{term:exothermic}} 或 {{term:endothermic}}）。',
          keywords: ['1 mole of an ionic solid', 'sufficient water', 'very dilute solution', 'standard conditions'],
          equationTex: '\\text{MgCl}_2\\text{(s)} + \\text{aq} \\longrightarrow \\text{Mg}^{2+}\\text{(aq)} + 2\\text{Cl}^{-}\\text{(aq)} \\qquad \\Delta H_{\\text{sol}}^{\\ominus} = -155\\,\\kJmol',
          examNote: {
            zh: '① 替代定义措辞：溶于足量水使离子充分分离且互不作用（`well separated and do not interact`）。② 方程式右侧写**独立水合离子**（如 $\\text{Na}^+\\text{(aq)} + \\text{Cl}^-\\text{(aq)}$，不合并写 `NaCl(aq)`）；单盐表达式保留负号：$\\Delta H_{\\text{sol}}^{\\ominus}(\\text{NaCl}) = -\\Delta H_{\\text{latt}}^{\\ominus}(\\text{NaCl}) + \\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Na}^+) + \\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Cl}^-)$。③ {{term:solubility}} 对照：$\\text{F}^-$ 半径极小、水合极放热（$-506\\,\\text{kJ\\,mol}^{-1}$），使 $\\text{AgF}$ 放热易溶（$-15\\,\\text{kJ\\,mol}^{-1}$），鲜明对比强吸热难溶的 $\\text{AgCl}$ ($+65.5\\,\\text{kJ\\,mol}^{-1}$)。',
            en: '(1) Alternate CIE wording: sufficient water so dissolved ions are **well separated and do not interact**. (2) Always write **separated aqueous ions** on the right (e.g. $\\text{Na}^+\\text{(aq)} + \\text{Cl}^-\\text{(aq)}$, not `NaCl(aq)`), and keep the minus sign in single-salt expressions: $\\Delta H_{\\text{sol}}^{\\ominus}(\\text{NaCl}) = -\\Delta H_{\\text{latt}}^{\\ominus}(\\text{NaCl}) + \\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Na}^+) + \\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Cl}^-)$. (3) Solubility contrast: tiny $\\text{F}^-$ ($-506\\,\\text{kJ\\,mol}^{-1}$) makes $\\text{AgF}$ exothermic and soluble ($-15\\,\\text{kJ\\,mol}^{-1}$), unlike insoluble $\\text{AgCl}$ ($+65.5\\,\\text{kJ\\,mol}^{-1}$).',
          },
        },
        {
          type: 'formula-band',
          items: [
            {
              label: { zh: '溶解-水合循环方程', en: 'Solution–Hydration Cycle' },
              tex: '\\Delta H_{\\text{sol}}^{\\ominus} = -\\Delta H_{\\text{latt}}^{\\ominus} + \\sum \\Delta H_{\\text{hyd}}^{\\ominus}',
              units: 'kJ mol⁻¹',
              note: { zh: '等价形式：$\\Delta H_{\\text{latt}}^{\\ominus} + \\Delta H_{\\text{sol}}^{\\ominus} = \\sum \\Delta H_{\\text{hyd}}^{\\ominus}$', en: 'Equivalently: $\\Delta H_{\\text{latt}}^{\\ominus} + \\Delta H_{\\text{sol}}^{\\ominus} = \\sum \\Delta H_{\\text{hyd}}^{\\ominus}$' },
            },
            {
              label: { zh: 'MX₂ 型盐计量展开', en: 'MX₂ Stoichiometric Expansion' },
              tex: '\\Delta H_{\\text{sol}}^{\\ominus}(\\text{MX}_2) = -\\Delta H_{\\text{latt}}^{\\ominus} + \\Delta H_{\\text{hyd}}^{\\ominus}(\\text{M}^{2+}) + 2\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{X}^-)',
              units: 'kJ mol⁻¹',
              note: { zh: '阴离子 {{term:enthalpy-of-hydration}} 务必乘以 2', en: 'Multiply anion {{term:enthalpy-of-hydration}} by 2' },
            },
          ],
        },
        {
          type: 'diagram',
          diagramId: 'hydration-shell',
          caption: {
            zh: '水分子偶极定向形成水合壳层（$\\delta^-\\,\\text{O}$ 朝向阳离子、$\\delta^+\\,\\text{H}$ 朝向阴离子），右侧 {{term:hess-law}} 三角直接给出 $\\Delta H_{\\text{sol}}^{\\ominus} = -\\Delta H_{\\text{latt}}^{\\ominus} + \\sum\\Delta H_{\\text{hyd}}^{\\ominus}$。',
            en: 'Oriented water dipoles form {{term:ion-dipole-attraction|ion–dipole}} hydration shells ($\\delta^-\\,\\text{O}$ towards cations, $\\delta^+\\,\\text{H}$ towards anions), linked by the {{term:hess-law}} solution triangle.',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '第 2 族硫酸盐 ↓ vs 氢氧化物 ↑：相反溶解度趋势对比（$\\text{Mg} \\to \\text{Ba}$）',
            en: 'Group 2 Sulfates (↓) vs Hydroxides (↑): Opposing Solubility Trends ($\\text{Mg} \\to \\text{Ba}$)',
          },
          columns: [
            {
              title: { zh: '第 2 族硫酸盐 $\\text{MSO}_4$', en: 'Group 2 Sulfates ($\\text{MSO}_4$)' },
              subtitle: { zh: '沿族向下溶解度递减 ↓', en: 'Solubility decreases down group ↓' },
              tone: 'accent',
              points: [
                {
                  zh: '**大阴离子**：$\\text{SO}_4^{2-}$（$r \\approx 242\\,\\text{pm}$）远大于阳离子，使 $(r_+ + r_-)$ 相对变化小。',
                  en: '**Large anion**: $\\text{SO}_4^{2-}$ ($r \\approx 242\\,\\text{pm}$) dampens fractional change in $(r_+ + r_-)$.',
                },
                {
                  zh: '**共同方向**：{{term:lattice-energy}} ($\\Delta H_{\\text{latt}}^{\\ominus}$) 与 {{term:enthalpy-of-hydration}} ($\\Delta H_{\\text{hyd}}^{\\ominus}$) 均变得**更不 {{term:exothermic}}**（less exothermic）。',
                  en: '**Shared direction**: Both {{term:lattice-energy}} ($\\Delta H_{\\text{latt}}^{\\ominus}$) and {{term:enthalpy-of-hydration}} ($\\Delta H_{\\text{hyd}}^{\\ominus}$) become **less {{term:exothermic}}**.',
                },
                {
                  zh: '**主导变化项**：$\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{M}^{2+})$ 下降幅度更大（**hydration 占主导**，$\\Delta H_{\\text{latt}}^{\\ominus}$ 变化小）。',
                  en: '**Dominant term**: $\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{M}^{2+})$ drops more (**hydration dominates**; $\\Delta H_{\\text{latt}}^{\\ominus}$ changes less).',
                },
                {
                  zh: '**净结果**：{{term:enthalpy-of-solution}} ($\\Delta H_{\\text{sol}}^{\\ominus}$) 更 {{term:endothermic}}（$-91 \\to +26\\,\\text{kJ\\,mol}^{-1}$），{{term:solubility}} 递减：$\\text{MgSO}_4 > \\text{CaSO}_4 > \\text{SrSO}_4 > \\text{BaSO}_4$。',
                  en: '**Net result**: {{term:enthalpy-of-solution}} ($\\Delta H_{\\text{sol}}^{\\ominus}$) turns more {{term:endothermic}} ($-91 \\to +26\\,\\text{kJ\\,mol}^{-1}$): $\\text{MgSO}_4 > \\text{CaSO}_4 > \\text{SrSO}_4 > \\text{BaSO}_4$.',
                },
              ],
            },
            {
              title: { zh: '第 2 族氢氧化物 $\\text{M(OH)}_2$', en: 'Group 2 Hydroxides ($\\text{M(OH)}_2$)' },
              subtitle: { zh: '沿族向下溶解度递增 ↑', en: 'Solubility increases down group ↑' },
              tone: 'ok',
              points: [
                {
                  zh: '**小阴离子**：$\\text{OH}^-$（$r \\approx 137\\,\\text{pm}$）使 $(r_+ + r_-)$ 随 $r_+$ 增大而显著拉大。',
                  en: '**Small anion**: $\\text{OH}^-$ ($r \\approx 137\\,\\text{pm}$) causes a large fractional rise in $(r_+ + r_-)$.',
                },
                {
                  zh: '**共同方向**：{{term:lattice-energy}} ($\\Delta H_{\\text{latt}}^{\\ominus}$) 与 {{term:enthalpy-of-hydration}} ($\\Delta H_{\\text{hyd}}^{\\ominus}$) 均变得**更不 {{term:exothermic}}**（less exothermic）。',
                  en: '**Shared direction**: Both {{term:lattice-energy}} ($\\Delta H_{\\text{latt}}^{\\ominus}$) and {{term:enthalpy-of-hydration}} ($\\Delta H_{\\text{hyd}}^{\\ominus}$) become **less {{term:exothermic}}**.',
                },
                {
                  zh: '**主导变化项**：$\\Delta H_{\\text{latt}}^{\\ominus}$ 下降幅度更大（**lattice energy 占主导**，$\\Delta H_{\\text{hyd}}^{\\ominus}$ 变化小）。',
                  en: '**Dominant term**: $\\Delta H_{\\text{latt}}^{\\ominus}$ drops more (**lattice energy dominates**; $\\Delta H_{\\text{hyd}}^{\\ominus}$ changes less).',
                },
                {
                  zh: '**净结果**：{{term:enthalpy-of-solution}} ($\\Delta H_{\\text{sol}}^{\\ominus}$) 更 {{term:exothermic}}（$+3 \\to -52\\,\\text{kJ\\,mol}^{-1}$），{{term:solubility}} 递增：$\\text{Mg(OH)}_2 < \\text{Ca(OH)}_2 < \\text{Sr(OH)}_2 < \\text{Ba(OH)}_2$。',
                  en: '**Net result**: {{term:enthalpy-of-solution}} ($\\Delta H_{\\text{sol}}^{\\ominus}$) turns more {{term:exothermic}} ($+3 \\to -52\\,\\text{kJ\\,mol}^{-1}$): $\\text{Mg(OH)}_2 < \\text{Ca(OH)}_2 < \\text{Sr(OH)}_2 < \\text{Ba(OH)}_2$.',
                },
              ],
            },
          ],
        },
        {
          type: 'flow',
          heading: {
            zh: 'CIE 4 分满分答题逻辑链：解释第 2 族溶解度趋势',
            en: 'CIE 4-Mark Causal Chain: Explaining Group 2 Solubility Trends',
          },
          steps: [
            {
              label: { zh: '阳离子尺寸与电荷密度', en: 'Cation Radius & Charge Density' },
              detail: {
                zh: '沿族向下 {{term:ionic-radius}} $r_+\\uparrow$、{{term:charge-density}} $\\downarrow$。',
                en: 'Down Group 2, {{term:ionic-radius}} $r_+\\uparrow$ and {{term:charge-density}} $\\downarrow$.',
              },
            },
            {
              label: { zh: '两项焓变同向减弱', en: 'Both Enthalpies Less Exothermic' },
              detail: {
                zh: '$\\Delta H_{\\text{latt}}^{\\ominus}$ 与 $\\Delta H_{\\text{hyd}}^{\\ominus}$ **均更不 {{term:exothermic}}（less exothermic）**。',
                en: 'Both $\\Delta H_{\\text{latt}}^{\\ominus}$ and $\\Delta H_{\\text{hyd}}^{\\ominus}$ become **less {{term:exothermic}} / less negative**.',
              },
            },
            {
              label: { zh: '判定主导变化项', en: 'State Dominant Term' },
              detail: {
                zh: '硫酸盐：$\\Delta H_{\\text{hyd}}^{\\ominus}$ 主导；氢氧化物：$\\Delta H_{\\text{latt}}^{\\ominus}$ 主导。',
                en: 'Sulfates: $\\Delta H_{\\text{hyd}}^{\\ominus}$ dominates; hydroxides: $\\Delta H_{\\text{latt}}^{\\ominus}$ dominates.',
              },
            },
            {
              label: { zh: '推出 $\\Delta H_{\\text{sol}}^{\\ominus}$ 与溶解度', en: 'Conclude $\\Delta H_{\\text{sol}}^{\\ominus}$ & Trend' },
              detail: {
                zh: '硫酸盐 $\\Delta H_{\\text{sol}}^{\\ominus}$ 更 {{term:endothermic}}（{{term:solubility}} $\\downarrow$）；氢氧化物更 {{term:exothermic}}（{{term:solubility}} $\\uparrow$）。',
                en: 'Sulfates: $\\Delta H_{\\text{sol}}^{\\ominus}$ more {{term:endothermic}} ($\\downarrow$); hydroxides: more {{term:exothermic}} ($\\uparrow$).',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'exam-tip',
          title: {
            zh: 'CIE 精准措辞准则：始终用 Exothermic / Endothermic 描述负焓变',
            en: 'CIE Precision Rule: Always Use Exothermic / Endothermic Wording',
          },
          body: {
            zh: '因为 {{term:lattice-energy}} 和 {{term:enthalpy-of-hydration}} 都是负值，写“变大/变小”容易造成正负号歧义；记住这两句考场习惯：',
            en: 'Because {{term:lattice-energy}} and {{term:enthalpy-of-hydration}} are negative, "bigger/smaller" is ambiguous — use two clear phrasing habits:',
          },
          points: [
            {
              zh: '**描述 $\\Delta H_{\\text{latt}}^{\\ominus}$ 与 $\\Delta H_{\\text{hyd}}^{\\ominus}$**：直接写 **less exothermic / less negative**（或 **more exothermic / more negative**），让强弱变化方向一目了然。',
              en: '**For $\\Delta H_{\\text{latt}}^{\\ominus}$ and $\\Delta H_{\\text{hyd}}^{\\ominus}$**: State **less exothermic / less negative** (or **more exothermic / more negative**) so every sign direction is crystal clear.',
            },
            {
              zh: '**描述 $\\Delta H_{\\text{sol}}^{\\ominus}$ 净变化**：写清 **more endothermic / more positive**（{{term:solubility}} 下降）或 **more exothermic / more negative**（{{term:solubility}} 上升）。',
              en: '**For net $\\Delta H_{\\text{sol}}^{\\ominus}$**: State **more endothermic / more positive** (lower {{term:solubility}}) or **more exothermic / more negative** (higher {{term:solubility}}).',
            },
          ],
        },
        {
          type: 'lab',
          labId: 'hydration-solution',
          caption: {
            zh: '在真实盐库里依次点选 MgSO₄ → CaSO₄ → SrSO₄ → BaSO₄ 与 Mg(OH)₂ → Ba(OH)₂ 对比三角循环箭头，再切到电荷/半径沙盒体验大、小阴离子如何翻转主导项。',
            en: 'Compare real salts across the Group 2 sulfate and hydroxide series in the energy-cycle triangle, then switch to the Charge & Radius Sandbox to see why anion radius flips the dominant term.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-13-2',
          title: {
            zh: '典例 13.2 — 由溶解-水合循环求解 MgCl₂(s) 的溶解焓',
            en: 'Worked Example 13.2 — Enthalpy of Solution of Magnesium Chloride',
          },
          prompt: {
            zh: '已知 $\\text{MgCl}_2\\text{(s)}$ 的 {{term:lattice-energy}} 为 $-2493\\,\\text{kJ\\,mol}^{-1}$，$\\text{Mg}^{2+}$ 与 $\\text{Cl}^-$ 的 {{term:enthalpy-of-hydration}} 分别为 $-1920$ 与 $-364\\,\\text{kJ\\,mol}^{-1}$。计算 {{term:enthalpy-of-solution}} $\\Delta H_{\\text{sol}}^{\\ominus}(\\text{MgCl}_2)$。',
            en: 'Given $\\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgCl}_2) = -2493\\,\\text{kJ\\,mol}^{-1}$, $\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Mg}^{2+}) = -1920\\,\\text{kJ\\,mol}^{-1}$, and $\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Cl}^-) = -364\\,\\text{kJ\\,mol}^{-1}$, calculate {{term:enthalpy-of-solution}} $\\Delta H_{\\text{sol}}^{\\ominus}(\\text{MgCl}_2)$.',
          },
          steps: [
            {
              label: { zh: '写出盖斯循环关系式', en: 'Write the Hess’s law cycle equation' },
              explanation: {
                zh: '按 {{term:hess-law}}，由气态离子直接水合的焓变，等于先形成晶格再溶解的两步之和。',
                en: 'By {{term:hess-law}}, direct hydration from gaseous ions equals lattice formation followed by dissolution.',
              },
              mathTex: '\\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgCl}_2) + \\Delta H_{\\text{sol}}^{\\ominus}(\\text{MgCl}_2) = \\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Mg}^{2+}) + 2\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Cl}^-)',
            },
            {
              label: { zh: '计算总水合焓（含 2 mol 氯离子）', en: 'Calculate total hydration enthalpy (including 2 mol Cl⁻)' },
              explanation: {
                zh: '1 mol $\\text{MgCl}_2$ 含 2 mol 氯离子，先把 $\\text{Cl}^-$ 的 {{term:enthalpy-of-hydration}} 乘以 2，再与 $\\text{Mg}^{2+}$ 相加。',
                en: 'Multiply $\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Cl}^-)$ by 2 before summing with $\\text{Mg}^{2+}$.',
              },
              mathTex: '\\sum \\Delta H_{\\text{hyd}}^{\\ominus} = -1920 + 2(-364) = -1920 - 728 = -2648\\,\\kJmol',
            },
            {
              label: { zh: '代入求解溶解焓', en: 'Solve for enthalpy change of solution' },
              explanation: {
                zh: '移项时把拆晶格那一步看作 $-\\Delta H_{\\text{latt}}^{\\ominus} = +2493\\,\\text{kJ\\,mol}^{-1}$，再加总 {{term:enthalpy-of-hydration}}。',
                en: 'Note that breaking the lattice contributes $-\\Delta H_{\\text{latt}}^{\\ominus} = +2493\\,\\text{kJ\\,mol}^{-1}$.',
              },
              mathTex: '\\Delta H_{\\text{sol}}^{\\ominus} = -(-2493) + (-2648) = +2493 - 2648 = -155\\,\\kJmol',
            },
          ],
          finalAnswer: {
            zh: '$\\Delta H_{\\text{sol}}^{\\ominus}(\\text{MgCl}_2) = -155\\,\\text{kJ\\,mol}^{-1}$（显著 {{term:exothermic}}，易溶于水）',
            en: '$\\Delta H_{\\text{sol}}^{\\ominus}(\\text{MgCl}_2) = -155\\,\\text{kJ\\,mol}^{-1}$ (strongly {{term:exothermic}}, highly soluble)',
          },
          trapNote: {
            zh: '数据小贴士：13.1 节 {{term:born-haber-cycle}} 表求得 $\\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgCl}_2) = -2520\\,\\text{kJ\\,mol}^{-1}$，本例使用 9701/42/O/N/24 Q2 水合-溶解表（$-2493\\,\\text{kJ\\,mol}^{-1}$），约 $1\\%$ 差异源于不同实验循环数据来源。',
            en: 'Data note: the {{term:born-haber-cycle}} table in 13.1 yields $\\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgCl}_2) = -2520\\,\\text{kJ\\,mol}^{-1}$, whereas this example uses the O/N 24 Q2 hydration table ($-2493\\,\\text{kJ\\,mol}^{-1}$); the ~1% offset reflects minor variation across experimental sources.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-13-2b',
          title: {
            zh: '典例 13.2B — 不含晶格能的四步联合循环反求单离子 ΔH⊖hyd(F⁻)（9701/O/N/24 题型）',
            en: 'Worked Example 13.2B — 4-Process Cycle Omitting Lattice Energy: Solving ΔH⊖hyd(F⁻)',
          },
          prompt: {
            zh: '近年 CIE 考题常把单质直接经 `Process 1`（正式名称：**enthalpy change of formation of gaseous ions**，$\\Delta H_{\\text{f}}(\\text{gaseous ions})$）转化为气态离子 $\\text{Ca}^{2+}\\text{(g)} + 2\\text{F}^-\\text{(g)}$，再经 `Process 2`（{{term:enthalpy-of-hydration|hydration}}）与 `Process 3 + 4`（生成固体 $\\to$ 溶解）闭合，全程不出现 {{term:lattice-energy}}。① 列出构成 `Process 1` 的 5 项标准焓变；② 反求单摩尔 $\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{F}^-)$。',
            en: 'A combined 4-process cycle links $\\text{Ca(s)} + \\text{F}_2\\text{(g)}$ to $\\text{Ca}^{2+}\\text{(aq)} + 2\\text{F}^-\\text{(aq)}$ via `Process 1` (**enthalpy change of formation of gaseous ions**, $\\Delta H_{\\text{f}}(\\text{gaseous ions})$) + `Process 2` ({{term:enthalpy-of-hydration|hydration}}) and via solid $\\text{CaF}_2\\text{(s)}$ (`Process 3` + `Process 4`), omitting $\\Delta H_{\\text{latt}}^{\\ominus}$. (1) Identify the 5 enthalpy changes making up `Process 1`. (2) Solve for $\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{F}^-)$.',
          },
          givenTex: '\\Delta H_1 = +1395,\\; \\Delta H_3 = \\Delta H_{\\text{f}}^{\\ominus}(\\text{CaF}_2) = -1214,\\; \\Delta H_4 = \\Delta H_{\\text{sol}}^{\\ominus}(\\text{CaF}_2) = +13,\\; \\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Ca}^{2+}) = -1650\\,\\kJmol',
          steps: [
            {
              label: { zh: '拆解 Process 1（单质 → 气态离子）的 5 项焓变', en: 'Decompose Process 1 (elements → gaseous ions) into 5 enthalpy changes' },
              explanation: {
                zh: '把 $\\text{Ca(s)} + \\text{F}_2\\text{(g)}$ 逐级变成 $\\text{Ca}^{2+}\\text{(g)} + 2\\text{F}^-\\text{(g)}$，需依次经历 {{term:enthalpy-of-atomisation}}、{{term:first-ionisation-energy}}、{{term:second-ionisation-energy}} 与 {{term:first-electron-affinity}}。',
                en: 'Converting $\\text{Ca(s)} + \\text{F}_2\\text{(g)}$ into $\\text{Ca}^{2+}\\text{(g)} + 2\\text{F}^-\\text{(g)}$ combines {{term:enthalpy-of-atomisation|atomisation}} of both elements, two ionisations, and {{term:first-electron-affinity}}.',
              },
              mathTex: '\\Delta H_1 = \\Delta H_{\\text{at}}^{\\ominus}(\\text{Ca}) + 2\\Delta H_{\\text{at}}^{\\ominus}(\\text{F}) + \\text{IE}_1(\\text{Ca}) + \\text{IE}_2(\\text{Ca}) + 2\\text{EA}_1(\\text{F})',
            },
            {
              label: { zh: '由盖斯定律闭合四步循环求解总水合焓 Process 2', en: 'Close the 4-process cycle to find total hydration enthalpy' },
              explanation: {
                zh: '两条路径起点都是标准态单质、终点都是水溶液离子，按 {{term:hess-law}} 有 $\\Delta H_1 + \\Delta H_2 = \\Delta H_3 + \\Delta H_4$。',
                en: 'Both routes connect standard elements to aqueous ions, so by {{term:hess-law}}, $\\Delta H_1 + \\Delta H_2 = \\Delta H_3 + \\Delta H_4$.',
              },
              mathTex: '\\Delta H_2 = \\sum\\Delta H_{\\text{hyd}}^{\\ominus} = (-1214 + 13) - 1395 = -2596\\,\\kJmol',
            },
            {
              label: { zh: '扣除阳离子水合焓并除以 2 得 ΔH⊖hyd(F⁻)', en: 'Subtract cation hydration enthalpy and divide by 2' },
              explanation: {
                zh: '总 {{term:enthalpy-of-hydration}} 包含 1 mol $\\text{Ca}^{2+}$ 与 2 mol $\\text{F}^-$，扣除钙离子后除以 2 即可。',
                en: 'Total hydration equals $\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Ca}^{2+}) + 2\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{F}^-)$.',
              },
              mathTex: '2\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{F}^-) = -2596 - (-1650) = -946 \\implies \\Delta H_{\\text{hyd}}^{\\ominus}(\\text{F}^-) = -473\\,\\kJmol',
            },
          ],
          finalAnswer: {
            zh: '① $\\Delta H_{\\text{at}}^{\\ominus}(\\text{Ca}), \\Delta H_{\\text{at}}^{\\ominus}(\\text{F}), \\text{IE}_1(\\text{Ca}), \\text{IE}_2(\\text{Ca}), \\text{EA}_1(\\text{F})$；② $\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{F}^-) = -473\\,\\text{kJ\\,mol}^{-1}$。',
            en: '(1) $\\Delta H_{\\text{at}}^{\\ominus}(\\text{Ca}), \\Delta H_{\\text{at}}^{\\ominus}(\\text{F}), \\text{IE}_1(\\text{Ca}), \\text{IE}_2(\\text{Ca}), \\text{EA}_1(\\text{F})$; (2) $\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{F}^-) = -473\\,\\text{kJ\\,mol}^{-1}$.',
          },
          trapNote: {
            zh: '数据小贴士：本节前文 13.2 参考表采用标准数据手册值 $\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{F}^-) = -506\\,\\text{kJ\\,mol}^{-1}$，而不同 CIE 真题会给出略有差异但内部自洽的数据集（本题表 2.1 算得 $-473\\,\\text{kJ\\,mol}^{-1}$）——考试时一律严格按题干所给数值代入计算。',
            en: 'Data note: reference tables earlier in 13.2 quote the standard data-booklet value $\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{F}^-) = -506\\,\\text{kJ\\,mol}^{-1}$, whereas individual CIE exam questions supply slightly different self-consistent datasets ($-473\\,\\text{kJ\\,mol}^{-1}$ here) — always compute with the numbers given in the question.',
          },
        },
        {
          type: 'checkpoint',
          id: 'chk-13-2',
          question: {
            zh: '为什么从 $\\text{Mg(OH)}_2$ 到 $\\text{Ba(OH)}_2$，第 2 族氢氧化物在水中的 {{term:solubility}} 逐渐增大？',
            en: 'Why does the {{term:solubility}} of Group 2 hydroxides increase from $\\text{Mg(OH)}_2$ to $\\text{Ba(OH)}_2$?',
          },
          options: [
            {
              id: 'a',
              label: {
                zh: '向下 $\\Delta H_{\\text{hyd}}^{\\ominus}$ 变得更放热，而 $\\Delta H_{\\text{latt}}^{\\ominus}$ 保持不变',
                en: '$\\Delta H_{\\text{hyd}}^{\\ominus}$ becomes more exothermic down the group while $\\Delta H_{\\text{latt}}^{\\ominus}$ stays constant',
              },
            },
            {
              id: 'b',
              label: {
                zh: '两者均更不放热，但 $\\Delta H_{\\text{latt}}^{\\ominus}$ 下降幅度大于 $\\Delta H_{\\text{hyd}}^{\\ominus}$，使 $\\Delta H_{\\text{sol}}^{\\ominus}$ 更放热',
                en: 'Both become less exothermic, but $\\Delta H_{\\text{latt}}^{\\ominus}$ decreases by a greater extent than $\\Delta H_{\\text{hyd}}^{\\ominus}$, making $\\Delta H_{\\text{sol}}^{\\ominus}$ more exothermic',
              },
            },
            {
              id: 'c',
              label: {
                zh: '两者均更不放热，但 $\\Delta H_{\\text{hyd}}^{\\ominus}$ 下降幅度大于 $\\Delta H_{\\text{latt}}^{\\ominus}$，使 $\\Delta H_{\\text{sol}}^{\\ominus}$ 更吸热',
                en: 'Both become less exothermic, but $\\Delta H_{\\text{hyd}}^{\\ominus}$ decreases by a greater extent than $\\Delta H_{\\text{latt}}^{\\ominus}$, making $\\Delta H_{\\text{sol}}^{\\ominus}$ more endothermic',
              },
            },
            {
              id: 'd',
              label: {
                zh: '$\\text{Ba}^{2+}$ 的 {{term:charge-density}} 高于 $\\text{Mg}^{2+}$，能形成更强的 {{term:ion-dipole-attraction}}',
                en: '$\\text{Ba}^{2+}$ has a higher charge density than $\\text{Mg}^{2+}$, forming stronger ion–dipole bonds',
              },
            },
          ],
          correctId: 'b',
          explanation: {
            zh: '答案选 **B**。因为 $\\text{OH}^-$ 的 {{term:ionic-radius}} 较小，阳离子变大时，{{term:lattice-energy}} 减弱的幅度大于 {{term:enthalpy-of-hydration}}（$\\Delta H_{\\text{latt}}^{\\ominus}$ 占主导），于是 {{term:enthalpy-of-solution}} 变得更 {{term:exothermic}}，{{term:solubility}} 升高。C 描述的是第 2 族硫酸盐的趋势。',
            en: '**B** is correct. Because $\\text{OH}^-$ is a small anion, increasing cationic radius reduces {{term:lattice-energy}} ($\\Delta H_{\\text{latt}}^{\\ominus}$) more steeply than {{term:enthalpy-of-hydration}} ($\\Delta H_{\\text{hyd}}^{\\ominus}$), making $\\Delta H_{\\text{sol}}^{\\ominus}$ more {{term:exothermic}}. Option C describes Group 2 sulfates instead.',
          },
        },
      ],
    },

    /* ===================== SECTION 13.3 ===================== */
    {
      id: 'sec-13-3',
      code: '13.3',
      title: {
        zh: '熵与标准熵变 ΔS⊖',
        en: 'Entropy S & Standard Entropy Change ΔS⊖',
      },
      syllabusRefs: ['23.3.1', '23.3.2', '23.3.3'],
      summary: {
        zh: '从微观粒子与能量排布建立 {{term:entropy}} 直觉，快速判断相变、溶解、升温与气体分子数变化的 {{term:entropy-change}} ($\\Delta S^{\\ominus}$) 符号，并用 {{term:standard-molar-entropy}} 精确计算。',
        en: 'Understand {{term:entropy}} as particle and energy dispersal, predict the sign of {{term:entropy-change}} ($\\Delta S^{\\ominus}$) across phase and gas-mole changes, and compute $\\Delta S^{\\ominus}$ from {{term:standard-molar-entropy}} tables.',
      },
      estimatedMinutes: 20,
      blocks: [
        {
          type: 'prose',
          heading: {
            zh: '为何吸热反应也能自发进行？',
            en: 'Why Endothermic Processes Can Still Be Spontaneous',
          },
          paragraphs: [
            {
              zh: '不少 {{term:endothermic}} 过程无需持续加热也能自发发生——背后推动它们的，正是第二股热力学驱动力 {{term:entropy}} ($S$)。',
              en: 'Many {{term:endothermic}} processes happen spontaneously despite absorbing heat — driven by a second thermodynamic force, {{term:entropy}} ($S$).',
            },
          ],
          bullets: [
            {
              zh: '**经典吸热自发实例**：$\\text{NH}_4\\text{NO}_3$ 溶解（$+26\\,\\text{kJ\\,mol}^{-1}$）与 $\\text{CaCO}_3$ 高温分解（$+178\\,\\text{kJ\\,mol}^{-1}$）虽然吸热，却因体系无序度大增而能自发推进。',
              en: '**Classic endothermic examples**: $\\text{NH}_4\\text{NO}_3$ dissolution ($+26\\,\\text{kJ\\,mol}^{-1}$) and high-temperature $\\text{CaCO}_3$ decomposition ($+178\\,\\text{kJ\\,mol}^{-1}$) proceed spontaneously as disorder rises.',
            },
            {
              zh: '**2025 真题常温强吸热案例**：$\\text{BaCl}_2\\cdot 2\\text{H}_2\\text{O(s)} + 2\\text{SOCl}_2\\text{(l)} \\to \\text{BaCl}_2\\text{(s)} + 2\\text{SO}_2\\text{(g)} + 4\\text{HCl(g)}$ 的 $\\Delta H_{\\text{r}}^{\\ominus} = +131\\,\\text{kJ\\,mol}^{-1}$，但放出 $6\\,\\text{mol}$ 气体使 $\\Delta S^{\\ominus} = +768\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$，常温 $298\\,\\text{K}$ 即得 $\\Delta G^{\\ominus} = -97.9\\,\\text{kJ\\,mol}^{-1} < 0$。',
              en: '**Room-temperature gas-releasing example**: $\\text{BaCl}_2\\cdot 2\\text{H}_2\\text{O(s)} + 2\\text{SOCl}_2\\text{(l)} \\to \\text{BaCl}_2\\text{(s)} + 2\\text{SO}_2\\text{(g)} + 4\\text{HCl(g)}$ has $\\Delta H_{\\text{r}}^{\\ominus} = +131\\,\\text{kJ\\,mol}^{-1}$, yet releasing $6\\,\\text{mol}$ of gas gives $\\Delta S^{\\ominus} = +768\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ and $\\Delta G^{\\ominus}(298\\,\\text{K}) = -97.9\\,\\text{kJ\\,mol}^{-1} < 0$.',
            },
            {
              zh: '**{{term:entropy|Entropy}} 的核心直觉**：自然界同时趋向于使**粒子空间排布与能量量子分配方式数**最大化。',
              en: '**Core intuition of {{term:entropy}}**: Nature favours dispersing particles and energy across the greatest number of possible arrangements.',
            },
            {
              zh: '**298 K 下纯物质与单质均满足 $S^{\\ominus} > 0$**：包括 $\\text{O}_2\\text{(g)}$、$\\text{Ca(s)}$ 等单质在内，所有纯物质在 $298\\,\\text{K}$ 下的 {{term:standard-molar-entropy}} ($S^{\\ominus}$) 都为正值（仅 $0\\,\\text{K}$ 完美晶体满足 $S = 0$；按约定 $S^{\\ominus}[\\text{H}^+\\text{(aq)}] = 0$，部分水合离子可为负值）。',
              en: '**Positive $S^{\\ominus}$ for pure substances & elements at 298 K**: Every pure substance — including elements like $\\text{O}_2\\text{(g)}$ and $\\text{Ca(s)}$ — has $S^{\\ominus} > 0$ at $298\\,\\text{K}$ ($S = 0$ only for a perfect crystal at $0\\,\\text{K}$; by convention $S^{\\ominus}[\\text{H}^+\\text{(aq)}] = 0$ and some hydrated ions have negative values).',
            },
          ],
        },
        {
          type: 'definition',
          id: 'def-13-entropy',
          term: 'Entropy',
          symbol: 'S',
          en: 'A measure of the number of possible arrangements of the particles and their energy in a given system (entropy S has units J K⁻¹; standard molar entropy S⊖ has units J K⁻¹ mol⁻¹).',
          zh: '衡量给定体系中微观粒子及其能量可能排列方式数目的物理量（体系熵 $S$ 的单位为 $\\text{J\\,K}^{-1}$，而 {{term:standard-molar-entropy}} $S^{\\ominus}$ 的单位为 $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$）。',
          keywords: ['number of possible arrangements', 'particles', 'energy', 'given system'],
          examNote: {
            zh: 'CIE 阅卷要点：定义里一定要同时写出 **particles** 和 **energy**，只写 "degree of disorder" 往往拿不满定义分。',
            en: 'Recent CIE mark schemes explicitly require both **particles** and **energy** in the definition.',
          },
        },
        {
          type: 'formula-band',
          items: [
            {
              label: { zh: '体系标准熵变', en: 'System Entropy Change' },
              tex: '\\Delta S_{\\text{system}}^{\\ominus} = \\sum S^{\\ominus}(\\text{products}) - \\sum S^{\\ominus}(\\text{reactants})',
              units: 'J K⁻¹ mol⁻¹',
              note: { zh: '各项均乘以配平方程式的化学计量数', en: 'Include all stoichiometric coefficients' },
            },
            {
              label: { zh: '环境熵变（Extension · 热力学推导背景）', en: 'Surroundings Entropy Change (Extension — derivation background)' },
              tex: '\\Delta S_{\\text{surroundings}}^{\\ominus} = -\\frac{\\Delta H_{\\text{r}}^{\\ominus}}{T}',
              units: 'J K⁻¹ mol⁻¹',
              note: { zh: 'CIE 23.3.3 明文不要求计算 $\\Delta S_{\\text{total}}^{\\ominus}$；$\\Delta H_{\\text{r}}^{\\ominus}$ 须乘 1000 化为 $\\text{J\\,mol}^{-1}$', en: 'Not required under CIE 23.3.3; convert $\\Delta H_{\\text{r}}^{\\ominus}$ to $\\text{J\\,mol}^{-1}$ ($\\times 1000$)' },
            },
            {
              label: { zh: '总熵变判据（Extension · CIE 23.3.3 不要求）', en: 'Total Entropy Criterion (Extension — not required in CIE 23.3.3)' },
              tex: '\\Delta S_{\\text{total}}^{\\ominus} = \\Delta S_{\\text{system}}^{\\ominus} + \\Delta S_{\\text{surroundings}}^{\\ominus} > 0',
              units: 'J K⁻¹ mol⁻¹',
              note: { zh: '热力学推导背景；Paper 4 统一使用 $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000)$ 判定可行性', en: 'Derivation background only; CIE Paper 4 uses $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000)$' },
            },
          ],
        },
        {
          type: 'prose',
          heading: {
            zh: '预测 ΔS⊖ 符号的三大核心维度',
            en: 'Three Core Rules for Predicting the Sign of ΔS⊖',
          },
          paragraphs: [
            {
              zh: '想快速判断一个过程的 {{term:entropy-change}} ($\\Delta S^{\\ominus}$) 是正还是负，按顺序检查这几条就够了：',
              en: 'Predict the sign of {{term:entropy-change}} ($\\Delta S^{\\ominus}$) qualitatively by checking these rules in order:',
            },
          ],
          bullets: [
            {
              zh: '**物态变化与溶解**：$S(\\text{gas}) \\gg S(\\text{liquid}) > S(\\text{solid})$。熔化、汽化与溶解都释放粒子自由度（$\\Delta S^{\\ominus} > 0$）；汽化要完全克服分子间作用力并伴随体积与粒子的剧烈分散，所以 **$\\Delta S_{\\text{vap}} \\gg \\Delta S_{\\text{fus}}$**。',
              en: '**Phase changes & dissolving**: $S(\\text{gas}) \\gg S(\\text{liquid}) > S(\\text{solid})$. Melting, boiling and dissolving increase freedom ($\\Delta S^{\\ominus} > 0$), with **$\\Delta S_{\\text{vap}} \\gg \\Delta S_{\\text{fus}}$** due to overcoming intermolecular forces and vast volume/particle dispersal.',
            },
            {
              zh: '**温度升高（气体升温 2 分因果链）**：$T\\uparrow \\to$ 粒子平均动能与速率升高 $\\to$ 拥有更多能量排列方式（more ways to arrange energy）$\\to$ 无序度增大 $\\to S\\uparrow$，同一物态内 $S$ 随 $T$ 平滑上升。',
              en: '**Temperature rise (2-mark microscopic gas chain)**: $T\\uparrow \\to$ greater particle kinetic energy and speed $\\to$ more ways to arrange energy and particles $\\to$ greater disorder $\\to S\\uparrow$ smoothly within each phase.',
            },
            {
              zh: '**气体分子数变化（$\\Delta n_{\\text{gas}}$）**：生成更多气体（$\\Delta n_{\\text{gas}} > 0$，如 $\\text{CaCO}_3\\text{(s)} \\to \\text{CaO(s)} + \\text{CO}_2\\text{(g)}$）给 $\\Delta S^{\\ominus} > 0$；消耗气体（$\\Delta n_{\\text{gas}} < 0$，如 $2\\text{Ca} + \\text{O}_2 \\to 2\\text{CaO}$）给 $\\Delta S^{\\ominus} < 0$。',
              en: '**Gaseous moles ($\\Delta n_{\\text{gas}}$)**: Producing more gas ($\\Delta n_{\\text{gas}} > 0$, e.g. $\\text{CaCO}_3\\text{(s)} \\to \\text{CaO(s)} + \\text{CO}_2\\text{(g)}$) gives $\\Delta S^{\\ominus} > 0$, while consuming gas ($\\Delta n_{\\text{gas}} < 0$, e.g. $2\\text{Ca} + \\text{O}_2 \\to 2\\text{CaO}$) gives $\\Delta S^{\\ominus} < 0$.',
            },
            {
              zh: '**分子复杂度与刚性结构**：同物态下，分子越复杂 {{term:standard-molar-entropy}} 越高；像金刚石这样刚性极强的三维共价网，熵值极低（$2.4\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$）。',
              en: '**Molecular complexity & rigid lattices**: Within the same phase, more complex molecules have higher {{term:standard-molar-entropy}}, whereas rigid giant lattices like diamond ($2.4\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$) hold minimal {{term:entropy}}.',
            },
            {
              zh: '**CIE 23.3.3 考纲边界（仅计算体系 $\\Delta S^{\\ominus}$）**：CIE 9701 明文不要求使用 $\\Delta S_{\\text{total}}^{\\ominus} = \\Delta S_{\\text{system}}^{\\ominus} + \\Delta S_{\\text{surroundings}}^{\\ominus}$；Paper 4 只需由 $\\sum S^{\\ominus}(\\text{products}) - \\sum S^{\\ominus}(\\text{reactants})$ 计算体系 {{term:entropy-change}}，并统一使用 13.4 节 $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000)$ 判定可行性（$\\Delta S_{\\text{total}}^{\\ominus}$ 仅作拓展推导背景）。',
              en: '**CIE 23.3.3 syllabus boundary (system $\\Delta S^{\\ominus}$ only)**: CIE 9701 explicitly does not require $\\Delta S_{\\text{total}}^{\\ominus} = \\Delta S_{\\text{system}}^{\\ominus} + \\Delta S_{\\text{surroundings}}^{\\ominus}$. In Paper 4, evaluate system {{term:entropy-change}} via $\\sum S^{\\ominus}(\\text{products}) - \\sum S^{\\ominus}(\\text{reactants})$ and determine feasibility with $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000)$ in Section 13.4 ($\\Delta S_{\\text{total}}^{\\ominus}$ is extension background only).',
            },
          ],
        },
        {
          type: 'diagram',
          diagramId: 'entropy-phase-steps',
          caption: {
            zh: '左图：$S\\text{–}T$ 相变阶跃曲线（$T_{\\text{m}}$ 熔化跳变 $\\Delta S_1 \\ll T_{\\text{b}}$ 沸腾跳变 $\\Delta S_2$）；右图：纯水蒸发 {{term:gibbs-free-energy|Gibbs free energy}}（$\\Delta G^{\\ominus}\\text{–}T$）直线在 $100\\,^\\circ\\text{C}$ 穿过零点进入自发区。',
            en: 'Left: $S\\text{–}T$ phase-change step curve ($\\Delta S_2 \\gg \\Delta S_1$); Right: water evaporation $\\Delta G^{\\ominus}\\text{–}T$ line crossing zero at $T_{\\text{b}} = 100\\,^\\circ\\text{C}$.',
          },
        },
        {
          type: 'table',
          caption: {
            zh: '表 13.3A — 常见物质标准摩尔熵 S⊖ 对照（物态、键型与分子复杂度规律）',
            en: 'Table 13.3A — Comparing Standard Molar Entropies S⊖ Across States, Bonding & Complexity',
          },
          headers: [
            { zh: '物质与物态', en: 'Substance & State' },
            { zh: '$S^{\\ominus}$ ($\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$)', en: '$S^{\\ominus}$ ($\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$)' },
            { zh: '核心对比规律', en: 'Comparison Principle' },
          ],
          rows: [
            [
              { zh: '金刚石 $\\text{C(s)}$ vs 石墨 $\\text{C(s)}$', en: 'Diamond $\\text{C(s)}$ vs Graphite $\\text{C(s)}$' },
              { zh: '$2.4$ vs $5.7$', en: '$2.4$ vs $5.7$' },
              { zh: '3D 刚性共价网振动极受限；石墨层状结构自由度略高', en: 'Rigid 3D covalent network is most ordered; layered graphite has slightly higher $S^{\\ominus}$' },
            ],
            [
              { zh: '$\\text{CaO(s)}$ vs $\\text{CaCO}_3\\text{(s)}$', en: '$\\text{CaO(s)}$ vs $\\text{CaCO}_3\\text{(s)}$' },
              { zh: '$39.7$ vs $92.9$', en: '$39.7$ vs $92.9$' },
              { zh: '同为固体，化学式含原子数越多、结构越复杂，{{term:standard-molar-entropy}} 越高', en: 'More atoms per formula unit (higher complexity) increases $S^{\\ominus}$' },
            ],
            [
              { zh: '$\\text{H}_2\\text{O(l)}$ / $\\text{Hg(l)}$ / $\\text{Br}_2\\text{(l)}$', en: '$\\text{H}_2\\text{O(l)}$ / $\\text{Hg(l)}$ / $\\text{Br}_2\\text{(l)}$' },
              { zh: '$69.9$ / $76.0$ / $152.2$', en: '$69.9$ / $76.0$ / $152.2$' },
              { zh: '液态粒子可平动，$S^{\\ominus}$ 普遍高于简单固体；重双原子液态更高', en: 'Liquid translational freedom raises $S^{\\ominus}$ above simple solids' },
            ],
            [
              { zh: '$\\text{He(g)}$ / $\\text{H}_2\\text{O(g)}$ / $\\text{CO}_2\\text{(g)}$', en: '$\\text{He(g)}$ / $\\text{H}_2\\text{O(g)}$ / $\\text{CO}_2\\text{(g)}$' },
              { zh: '$126.0$ / $188.7$ / $213.8$', en: '$126.0$ / $188.7$ / $213.8$' },
              { zh: '气态 {{term:entropy}} 最高，且多原子气体因转动/振动模式高于单原子气体', en: 'Gases hold highest $S^{\\ominus}$; polyatomic gases exceed monatomic $\\text{He}$' },
            ],
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '表 13.3 — 典型化学与物理过程的 ΔS⊖ 符号速查',
            en: 'Table 13.3 — Predicting the Sign of ΔS⊖ Across Common Processes',
          },
          headers: [
            { zh: '典型过程 / 反应', en: 'Process / Reaction' },
            { zh: '$\\Delta S^{\\ominus}$ 符号', en: 'Sign of $\\Delta S^{\\ominus}$' },
            { zh: 'CIE 判分关键理由', en: 'CIE Mark-Scheme Rationale' },
          ],
          rows: [
            [
              { zh: '$\\text{H}_2\\text{O(l)} \\to \\text{H}_2\\text{O(g)}$', en: '$\\text{H}_2\\text{O(l)} \\to \\text{H}_2\\text{O(g)}$' },
              { zh: '显著为正 ($\\gg 0$)', en: 'Strongly positive ($\\gg 0$)' },
              { zh: '液相变为气相，粒子自由度与能量排布方式激增', en: 'Liquid to gas: vastly more arrangements of particles and energy' },
            ],
            [
              { zh: '$\\text{CaCO}_3\\text{(s)} \\to \\text{CaO(s)} + \\text{CO}_2\\text{(g)}$', en: '$\\text{CaCO}_3\\text{(s)} \\to \\text{CaO(s)} + \\text{CO}_2\\text{(g)}$' },
              { zh: '正值 ($+160.5\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$)', en: 'Positive ($+160.5\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$)' },
              { zh: '生成 1 mol 气体分子（$\\Delta n_{\\text{gas}} = +1$）', en: 'Increase in number of gaseous moles ($\\Delta n_{\\text{gas}} = +1$)' },
            ],
            [
              { zh: '$2\\text{N}_2\\text{O}_5\\text{(g)} \\to 4\\text{NO}_2\\text{(g)} + \\text{O}_2\\text{(g)}$', en: '$2\\text{N}_2\\text{O}_5\\text{(g)} \\to 4\\text{NO}_2\\text{(g)} + \\text{O}_2\\text{(g)}$' },
              { zh: '正值 ($> 0$)', en: 'Positive ($> 0$)' },
              { zh: '气体由 2 mol 增至 5 mol（$\\Delta n_{\\text{gas}} = +3$）', en: '2 mol gas expands to 5 mol gas ($\\Delta n_{\\text{gas}} = +3$)' },
            ],
            [
              { zh: '$\\text{N}_2\\text{(g)} + 3\\text{H}_2\\text{(g)} \\to 2\\text{NH}_3\\text{(g)}$', en: '$\\text{N}_2\\text{(g)} + 3\\text{H}_2\\text{(g)} \\to 2\\text{NH}_3\\text{(g)}$' },
              { zh: '负值 ($-199\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$)', en: 'Negative ($-199\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$)' },
              { zh: '气体由 4 mol 减至 2 mol（$\\Delta n_{\\text{gas}} = -2$）', en: '4 mol gas contracts to 2 mol gas ($\\Delta n_{\\text{gas}} = -2$)' },
            ],
            [
              { zh: '$\\text{Ag}^+\\text{(aq)} + \\text{Cl}^-\\text{(aq)} \\to \\text{AgCl(s)}$', en: '$\\text{Ag}^+\\text{(aq)} + \\text{Cl}^-\\text{(aq)} \\to \\text{AgCl(s)}$' },
              { zh: '负值 ($< 0$)', en: 'Negative ($< 0$)' },
              { zh: '自由水合离子固定于有序离子晶格中', en: 'Mobile aqueous ions locked into an ordered solid lattice' },
            ],
            [
              { zh: '$\\text{CuSO}_4\\text{(s)} + 5\\text{H}_2\\text{O(l)} \\to \\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O(s)}$', en: '$\\text{CuSO}_4\\text{(s)} + 5\\text{H}_2\\text{O(l)} \\to \\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O(s)}$' },
              { zh: '负值 ($< 0$)', en: 'Negative ($< 0$)' },
              { zh: '液态水分子被锁入结晶水固体晶格，无序度降低', en: 'Liquid water molecules become locked into an ordered hydrated crystal' },
            ],
            [
              { zh: '$\\text{NaCl(s)} + \\text{aq} \\to \\text{Na}^+\\text{(aq)} + \\text{Cl}^-\\text{(aq)}$', en: '$\\text{NaCl(s)} + \\text{aq} \\to \\text{Na}^+\\text{(aq)} + \\text{Cl}^-\\text{(aq)}$' },
              { zh: '正值 ($> 0$)', en: 'Positive ($> 0$)' },
              { zh: '有序离子晶格瓦解为可在溶液中自由移动的离子（反过程如凝固 $\\text{H}_2\\text{O(l)}\\to\\text{s}$ 则 $\\Delta S < 0$）', en: 'Ordered lattice breaks into mobile ions (reverse freezing $\\text{H}_2\\text{O(l)}\\to\\text{s}$ gives $\\Delta S < 0$)' },
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'key-rule',
          title: {
            zh: 'CIE 核心规则：单质的 Standard Molar Entropy ($S^{\\ominus}$) 恒为正值',
            en: 'CIE Key Rule: Elements Always Have Positive S⊖ Values',
          },
          body: {
            zh: '查表算 {{term:entropy-change}} 时，记住单质的规则和 {{term:enthalpy-of-formation|formation enthalpy}} 刚好相反：',
            en: 'When reading data tables to calculate {{term:entropy-change}}, keep elements distinct from {{term:enthalpy-of-formation|formation enthalpies}}:',
          },
          points: [
            {
              zh: '**{{term:enthalpy-of-formation}}**：处于标准态的单质（如 $\\text{O}_2\\text{(g)}$、$\\text{Ca(s)}$）满足 $\\Delta H_{\\text{f}}^{\\ominus} = 0$。',
              en: '**{{term:enthalpy-of-formation}}**: Elements in their standard states (e.g. $\\text{O}_2\\text{(g)}$, $\\text{Ca(s)}$) have $\\Delta H_{\\text{f}}^{\\ominus} = 0$.',
            },
            {
              zh: '**{{term:standard-molar-entropy}}**：在 $298\\,\\text{K}$ 下所有纯物质与单质均满足 $S^{\\ominus} > 0$（如 $S^{\\ominus}[\\text{O}_2\\text{(g)}] = 205.0\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$，部分数据手册亦列为 $205.2$；按约定 $S^{\\ominus}[\\text{H}^+\\text{(aq)}] = 0$，部分水合离子可为负值），求和时每一种反应物和产物都要代入。',
              en: '**{{term:standard-molar-entropy}}**: Every pure substance and element at $298\\,\\text{K}$ has $S^{\\ominus} > 0$ (e.g. $S^{\\ominus}[\\text{O}_2\\text{(g)}] = 205.0\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$, quoted as $205.2$ in some data booklets; by convention $S^{\\ominus}[\\text{H}^+\\text{(aq)}] = 0$ and some hydrated ions have negative values), so include every reactant and product when summing $\\Delta S^{\\ominus}$.',
            },
          ],
        },
        {
          type: 'worked-example',
          id: 'we-13-3',
          title: {
            zh: '典例 13.3 — 钙在氧气中燃烧的体系熵变 ΔS⊖system（附 Extension：ΔS⊖total 推导衔接）',
            en: 'Worked Example 13.3 — System Entropy ΔS⊖system for Calcium Oxidation (with Extension: ΔS⊖total Derivation)',
          },
          prompt: {
            zh: '计算反应 $2\\text{Ca(s)} + \\text{O}_2\\text{(g)} \\to 2\\text{CaO(s)}$ 在 $298\\,\\text{K}$ 下的体系 {{term:entropy-change}}（$\\Delta S_{\\text{system}}^{\\ominus}$，CIE 23.3.3 核心要求）；并作为热力学推导背景（Extension），进一步计算环境熵变（$\\Delta S_{\\text{surroundings}}^{\\ominus}$）与总熵变（$\\Delta S_{\\text{total}}^{\\ominus}$）以衔接 {{term:gibbs-free-energy}}（CIE 23.3.3 明文不要求使用 $\\Delta S_{\\text{total}}^{\\ominus}$，Paper 4 统一使用 $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000)$）。',
            en: 'Calculate system {{term:entropy-change}} ($\\Delta S_{\\text{system}}^{\\ominus}$, core CIE 23.3.3) at $298\\,\\text{K}$ for $2\\text{Ca(s)} + \\text{O}_2\\text{(g)} \\to 2\\text{CaO(s)}$; then, as extension derivation background, evaluate $\\Delta S_{\\text{surroundings}}^{\\ominus}$ and $\\Delta S_{\\text{total}}^{\\ominus}$ to bridge into {{term:gibbs-free-energy}} (CIE 23.3.3 does not require $\\Delta S_{\\text{total}}^{\\ominus}$; Paper 4 uses $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000)$ directly).',
          },
          givenTex: 'S^{\\ominus}[\\text{Ca(s)}] = 41.40,\\; S^{\\ominus}[\\text{O}_2\\text{(g)}] = 205.0,\\; S^{\\ominus}[\\text{CaO(s)}] = 39.70\\,\\JKmol; \\quad \\Delta H_{\\text{r}}^{\\ominus} = -1270.2\\,\\kJmol',
          steps: [
            {
              label: { zh: '计算体系标准熵变 ΔS⊖system（CIE 23.3.3 核心）', en: 'Calculate ΔS⊖system from S⊖ values (Core CIE 23.3.3)' },
              explanation: {
                zh: '用产物的 {{term:standard-molar-entropy}} 总和减去反应物总和，$\\text{Ca}$ 与 $\\text{CaO}$ 都要乘以 2，单质 $\\text{O}_2$ 与 $\\text{Ca}$ 的 $S^{\\ominus}$ 也要计入。',
                en: 'Subtract total reactant entropies from product entropies, including the $\\times 2$ factors for $\\text{Ca}$ and $\\text{CaO}$.',
              },
              mathTex: '\\Delta S_{\\text{system}}^{\\ominus} = 2(39.70) - [2(41.40) + 205.0] = 79.40 - 287.80 = -208.4\\,\\JKmol',
            },
            {
              label: { zh: '[Extension] 换算单位并计算环境熵变 ΔS⊖surroundings', en: '[Extension] Convert kJ to J and calculate ΔS⊖surroundings' },
              explanation: {
                zh: '拓展推导步骤：先把 {{term:enthalpy-of-reaction}} $\\Delta H_{\\text{r}}^{\\ominus}$ 乘以 1000 化为 $\\text{J\\,mol}^{-1}$，再代入 $-\\Delta H_{\\text{r}}^{\\ominus} / T$。',
                en: 'Extension derivation step: multiply $\\Delta H_{\\text{r}}^{\\ominus}$ by 1000 to obtain $\\text{J\\,mol}^{-1}$ before dividing by $298\\,\\text{K}$.',
              },
              mathTex: '\\Delta S_{\\text{surroundings}}^{\\ominus} = -\\frac{-1270.2 \\times 1000}{298} = +4262.4\\,\\JKmol',
            },
            {
              label: { zh: '[Extension] 求和得总熵变并衔接 ΔG⊖', en: '[Extension] Sum for ΔS⊖total and bridge to ΔG⊖' },
              explanation: {
                zh: '拓展推导步骤：虽然消耗气体让体系 {{term:entropy}} 减小，但剧烈 {{term:exothermic}} 释放的热量带来的环境熵增远大于体系熵减。',
                en: 'Extension derivation step: although consuming $\\text{O}_2\\text{(g)}$ decreases system entropy, the massive exothermic heat release overwhelms it.',
              },
              mathTex: '\\Delta S_{\\text{total}}^{\\ominus} = -208.4 + 4262.4 = +4054.0\\,\\JKmol > 0',
            },
          ],
          finalAnswer: {
            zh: '核心结论：$\\Delta S_{\\text{system}}^{\\ominus} = -208.4\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$；拓展推导：$\\Delta S_{\\text{total}}^{\\ominus} = +4054\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1} > 0$，等价于 Paper 4 统一判据 $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000) = -1270.2 - 298(-0.2084) = -1208.1\\,\\text{kJ\\,mol}^{-1} < 0$（$298\\,\\text{K}$ 具 {{term:thermodynamic-feasibility}}）。',
            en: 'Core result: $\\Delta S_{\\text{system}}^{\\ominus} = -208.4\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$. Extension derivation: $\\Delta S_{\\text{total}}^{\\ominus} = +4054\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1} > 0$, equivalent to the Paper 4 criterion $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000) = -1270.2 - 298(-0.2084) = -1208.1\\,\\text{kJ\\,mol}^{-1} < 0$ (feasible at $298\\,\\text{K}$).',
          },
          trapNote: {
            zh: '考纲边界（CIE 23.3.3）：CIE 9701 明文不要求使用 $\\Delta S_{\\text{total}}^{\\ominus} = \\Delta S_{\\text{system}}^{\\ominus} + \\Delta S_{\\text{surroundings}}^{\\ominus}$；第 2–3 步仅作热力学推导背景，Paper 4 统一用 $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000)$ 判定可行性。',
            en: 'Syllabus boundary (CIE 23.3.3): CIE 9701 explicitly omits $\\Delta S_{\\text{total}}^{\\ominus} = \\Delta S_{\\text{system}}^{\\ominus} + \\Delta S_{\\text{surroundings}}^{\\ominus}$; Steps 2–3 serve as derivation background only, and Paper 4 evaluates feasibility via $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000)$.',
          },
        },
        {
          type: 'checkpoint',
          id: 'chk-13-3',
          question: {
            zh: '下面哪一个反应的体系 {{term:entropy-change}}（$\\Delta S^{\\ominus}$）最明显为**正值**？',
            en: 'For which reaction is the {{term:entropy-change}} of the system, $\\Delta S^{\\ominus}$, most clearly **positive**?',
          },
          options: [
            { id: 'a', label: { zh: '$2\\text{SO}_2\\text{(g)} + \\text{O}_2\\text{(g)} \\to 2\\text{SO}_3\\text{(g)}$', en: '$2\\text{SO}_2\\text{(g)} + \\text{O}_2\\text{(g)} \\to 2\\text{SO}_3\\text{(g)}$' } },
            { id: 'b', label: { zh: '$\\text{NH}_3\\text{(g)} + \\text{HCl(g)} \\to \\text{NH}_4\\text{Cl(s)}$', en: '$\\text{NH}_3\\text{(g)} + \\text{HCl(g)} \\to \\text{NH}_4\\text{Cl(s)}$' } },
            { id: 'c', label: { zh: '$2\\text{NaHCO}_3\\text{(s)} \\to \\text{Na}_2\\text{CO}_3\\text{(s)} + \\text{CO}_2\\text{(g)} + \\text{H}_2\\text{O(l)}$', en: '$2\\text{NaHCO}_3\\text{(s)} \\to \\text{Na}_2\\text{CO}_3\\text{(s)} + \\text{CO}_2\\text{(g)} + \\text{H}_2\\text{O(l)}$' } },
            { id: 'd', label: { zh: '$\\text{Ba}^{2+}\\text{(aq)} + \\text{SO}_4^{2-}\\text{(aq)} \\to \\text{BaSO}_4\\text{(s)}$', en: '$\\text{Ba}^{2+}\\text{(aq)} + \\text{SO}_4^{2-}\\text{(aq)} \\to \\text{BaSO}_4\\text{(s)}$' } },
          ],
          correctId: 'c',
          explanation: {
            zh: '答案选 **C**。纯固体分解生成 1 mol 气体 $\\text{CO}_2\\text{(g)}$ 与 1 mol 液体 $\\text{H}_2\\text{O(l)}$，粒子运动自由度与排列方式数剧增，故 {{term:entropy-change}} $\\Delta S^{\\ominus} > 0$。A（3 mol 气 → 2 mol 气）、B（2 mol 气 → 固体）与 D（溶液沉淀）都会让体系更有序（$\\Delta S^{\\ominus} < 0$）。',
            en: '**C** is correct. Decomposing a solid produces gaseous $\\text{CO}_2\\text{(g)}$ and liquid $\\text{H}_2\\text{O(l)}$, strongly increasing particle and energy arrangements ($\\Delta S^{\\ominus} > 0$). Options A, B and D all reduce freedom of movement ($\\Delta S^{\\ominus} < 0$).',
          },
        },
      ],
    },

    /* ===================== SECTION 13.4 ===================== */
    {
      id: 'sec-13-4',
      code: '13.4',
      title: {
        zh: 'Gibbs Free Energy 与热力学可行性',
        en: 'Gibbs Free Energy ΔG⊖ & Thermodynamic Feasibility',
      },
      syllabusRefs: ['23.4.1', '23.4.2', '23.4.3', '23.4.4'],
      summary: {
        zh: '打通 {{term:gibbs-free-energy}} 方程 $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000)$ 与四大符号象限，攻克 kJ/J 单位换算与临界温度求解，并用相变图建立直觉。',
        en: 'Master {{term:gibbs-free-energy}} ($\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000)$) across all four sign quadrants, eliminate kJ/J unit traps, and solve crossover temperatures graphically and algebraically.',
      },
      estimatedMinutes: 25,
      blocks: [
        {
          type: 'prose',
          heading: {
            zh: '从总熵变推导出 Gibbs Equation（推导过程为 Extension 背景）',
            en: 'Deriving the Gibbs Equation from Total Entropy (Extension Background)',
          },
          paragraphs: [
            {
              zh: '在热力学推导背景（Extension；CIE 23.3.3 明文不要求计算 $\\Delta S_{\\text{total}}^{\\ominus}$）中，把总熵变公式两边同乘 $-T$，即可仅靠体系自身参数得到 CIE Paper 4 统一使用的 {{term:gibbs-free-energy}} 方程：$\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000)$（$\\Delta H^{\\ominus}$ 用 $\\text{kJ\\,mol}^{-1}$、$\\Delta S^{\\ominus}$ 用 $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ 时须除以 $1000$ 化为 $\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$）。',
              en: 'As thermodynamic derivation background (Extension — CIE 23.3.3 explicitly does not require $\\Delta S_{\\text{total}}^{\\ominus}$), multiplying $\\Delta S_{\\text{total}}^{\\ominus}$ by $-T$ yields the CIE Paper 4 {{term:gibbs-free-energy}} equation using system quantities alone: $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000)$ (dividing $\\Delta S^{\\ominus}$ in $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ by $1000$ to match $\\Delta H^{\\ominus}$ in $\\text{kJ\\,mol}^{-1}$).',
            },
          ],
          bullets: [
            {
              zh: '**推导背景（Extension）与 {{term:thermodynamic-feasibility}} 判据**：由 $-T\\Delta S_{\\text{total}}^{\\ominus} = -T(\\Delta S_{\\text{system}}^{\\ominus} - \\Delta H^{\\ominus}/T) = \\Delta G^{\\ominus}$ 且 $T > 0$ 可理解方程由来；CIE Paper 4 统一直接以 $\\Delta G^{\\ominus}$ 判定：**$\\Delta G^{\\ominus} < 0$**（标准条件下正向可行），$\\Delta G^{\\ominus} = 0$（平衡态），$\\Delta G^{\\ominus} > 0$（正向不可行）。',
              en: '**Derivation background (Extension) & {{term:thermodynamic-feasibility}} criterion**: Writing $-T\\Delta S_{\\text{total}}^{\\ominus} = -T(\\Delta S_{\\text{system}}^{\\ominus} - \\Delta H^{\\ominus}/T) = \\Delta G^{\\ominus}$ ($T > 0$) explains the equation’s origin; in CIE Paper 4, judge feasibility directly from $\\Delta G^{\\ominus}$: **$\\Delta G^{\\ominus} < 0$** (feasible under standard conditions), $\\Delta G^{\\ominus} = 0$ (equilibrium), and $\\Delta G^{\\ominus} > 0$ (not feasible).',
            },
            {
              zh: '**热力学 vs 动力学边界**：$\\Delta G^{\\ominus} < 0$ 只反映能量趋势；若活化能 $E_{\\text{a}}$ 极高，可行反应在 $298\\,\\text{K}$ 下仍可能慢到几乎不发生。',
              en: '**Thermodynamics vs kinetics**: $\\Delta G^{\\ominus} < 0$ indicates energetic feasibility only; a high activation energy $E_{\\text{a}}$ can still keep a feasible reaction negligibly slow at $298\\,\\text{K}$.',
            },
            {
              zh: '**相变平衡点（$\\Delta G = 0$）**：熔化与沸腾都满足 $\\Delta H > 0, \\Delta S > 0$；低于 $T_{\\text{m}}/T_{\\text{b}}$ 时 $\\Delta G > 0$，达到 $T_{\\text{m}}/T_{\\text{b}}$ 时 **$\\Delta G = 0$**（两相平衡），高于沸点时 $\\Delta G < 0$。',
              en: '**Phase-change equilibrium ($\\Delta G = 0$)**: Melting and boiling satisfy $\\Delta H > 0, \\Delta S > 0$; $\\Delta G > 0$ below $T_{\\text{m}}/T_{\\text{b}}$, **$\\Delta G = 0$** at $T_{\\text{m}}/T_{\\text{b}}$, and $\\Delta G < 0$ above.',
            },
            {
              zh: '**Paper 4 两点作图法（$\\Delta G^{\\ominus}\\text{–}T$ 直线，2 分）**：假定 $\\Delta H^{\\ominus}, \\Delta S^{\\ominus}$ 随 $T$ 基本不变，先锚定题干已知点（如水蒸发 $25\\,^\\circ\\text{C}, +8.6\\,\\text{kJ}$）与**特殊零点** $(T_{\\text{b}} = 100\\,^\\circ\\text{C}, 0)$，再用直尺连线并延伸覆盖完整给定温区（如 $25\\text{–}150\\,^\\circ\\text{C}$）进入负值区（见 13.3 节相变图）。',
              en: '**Paper 4 two-point $\\Delta G^{\\ominus}\\text{–}T$ sketch (2 marks)**: Assuming constant $\\Delta H^{\\ominus}$ and $\\Delta S^{\\ominus}$, plot the given point (e.g. water evaporation at $25\\,^\\circ\\text{C}, +8.6\\,\\text{kJ}$) and the **special phase-change point** $(T_{\\text{b}} = 100\\,^\\circ\\text{C}, 0)$, then rule a straight line across the full specified temperature range (e.g. $25\\text{–}150\\,^\\circ\\text{C}$) into the negative feasible region.',
            },
          ],
        },
        {
          type: 'definition',
          id: 'def-13-gf',
          term: 'Standard molar Gibbs free energy of formation [Extension]',
          symbol: '\\Delta G_{\\text{f}}^{\\ominus}',
          en: '[Extension — not a required CIE 9701 Mark-Scheme definition] The Gibbs free energy change when 1 mole of a compound is formed from its elements in their standard states under standard conditions (298 K, 101 kPa).',
          zh: '[Extension · 拓展加深，非 CIE 9701 必背定义] 在 {{term:standard-conditions}}（$298\\,\\text{K}, 101\\,\\text{kPa}$）下，由处于标准态的组成单质生成 1 mol 某化合物时的 {{term:gibbs-free-energy-of-formation}}（标准态单质 $\\Delta G_{\\text{f}}^{\\ominus} = 0$）。',
          keywords: ['1 mole of a compound', 'elements in their standard states', 'standard conditions'],
          equationTex: '\\Delta G_{\\text{r}}^{\\ominus} = \\sum \\Delta G_{\\text{f}}^{\\ominus}(\\text{products}) - \\sum \\Delta G_{\\text{f}}^{\\ominus}(\\text{reactants})',
          examNote: {
            zh: '拓展边界：CIE 9701 Topic 23.4 仅要求掌握 $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000)$，不要求背诵 $\\Delta G_{\\text{f}}^{\\ominus}$ 定义。{{term:hess-law}} 风格自由能循环拓展例：$2\\text{NaHCO}_3\\text{(s)} \\to \\text{Na}_2\\text{CO}_3\\text{(s)} + \\text{CO}_2\\text{(g)} + \\text{H}_2\\text{O(l)}$，$\\Delta G_{\\text{r}}^{\\ominus} = (-1044.4 - 394.4 - 237.1) - 2(-851.0) = +26.1\\,\\text{kJ\\,mol}^{-1}$（$298\\,\\text{K}$ 不可行）。',
            en: 'Extension scope: CIE 9701 Topic 23.4 tests $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000)$ and does not require memorising a Mark-Scheme definition for $\\Delta G_{\\text{f}}^{\\ominus}$. Extension Hess-style Gibbs cycle example: for $2\\text{NaHCO}_3\\text{(s)} \\to \\text{Na}_2\\text{CO}_3\\text{(s)} + \\text{CO}_2\\text{(g)} + \\text{H}_2\\text{O(l)}$, $\\Delta G_{\\text{r}}^{\\ominus} = (-1044.4 - 394.4 - 237.1) - 2(-851.0) = +26.1\\,\\text{kJ\\,mol}^{-1}$ (non-feasible at 298 K).',
          },
        },
        {
          type: 'definition',
          id: 'def-13-gibbs',
          term: 'Gibbs free energy change',
          symbol: '\\Delta G^{\\ominus}',
          en: 'The thermodynamic quantity combining standard enthalpy change and entropy change at temperature T (ΔG⊖ = ΔH⊖ − T(ΔS⊖/1000), with ΔH⊖ in kJ mol⁻¹ and ΔS⊖ in J K⁻¹ mol⁻¹); under standard conditions a reaction is thermodynamically feasible when ΔG⊖ < 0 (equilibrium at ΔG⊖ = 0; not feasible when ΔG⊖ > 0).',
          zh: '综合体系标准焓变与 {{term:entropy-change}} 的热力学判据（$\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T(\\Delta S^{\\ominus}/1000)$，$\\Delta H^{\\ominus}$ 用 $\\text{kJ\\,mol}^{-1}$、$\\Delta S^{\\ominus}$ 用 $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$）；在 {{term:standard-conditions}} 下，当 $\\Delta G^{\\ominus} < 0$ 时反应具备 {{term:thermodynamic-feasibility}}（$\\Delta G^{\\ominus} = 0$ 为平衡态，$\\Delta G^{\\ominus} > 0$ 不可行）。',
          keywords: ['enthalpy change', 'entropy change', 'temperature T', 'thermodynamically feasible', 'ΔG⊖ < 0'],
          equationTex: '\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\,\\frac{\\Delta S^{\\ominus}}{1000} \\quad (\\Delta H^{\\ominus}\\text{ in }\\kJmol,\\; \\Delta S^{\\ominus}\\text{ in }\\JKmol)',
          examNote: {
            zh: '当反应刚好处于可行与不可行的临界平衡点时，令 $\\Delta G^{\\ominus} = 0$，先将 $\\Delta S^{\\ominus}$ 除以 $1000$ 再解出临界温度：$T = \\Delta H^{\\ominus} / (\\Delta S^{\\ominus}/1000) = 1000\\,\\Delta H^{\\ominus} / \\Delta S^{\\ominus}$。',
            en: 'At the feasibility boundary (equilibrium), set $\\Delta G^{\\ominus} = 0$ and convert $\\Delta S^{\\ominus}$ from J to kJ first: $T = \\Delta H^{\\ominus} / (\\Delta S^{\\ominus}/1000) = 1000\\,\\Delta H^{\\ominus} / \\Delta S^{\\ominus}$.',
          },
        },
        {
          type: 'formula-band',
          items: [
            {
              label: { zh: 'Gibbs 核心方程', en: 'Gibbs Equation' },
              tex: '\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\,\\frac{\\Delta S^{\\ominus}}{1000}',
              units: 'kJ mol⁻¹ (ΔH⊖ in kJ mol⁻¹, ΔS⊖ in J K⁻¹ mol⁻¹)',
              note: { zh: '$\\Delta S^{\\ominus}$ 以 $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ 代入须除以 $1000$（化为 $\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$）', en: 'Divide $\\Delta S^{\\ominus}$ (in $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$) by $1000$ (converting to $\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$)' },
            },
            {
              label: { zh: '临界可行温度', en: 'Crossover Temperature' },
              tex: 'T_{\\text{crossover}} = \\frac{\\Delta H^{\\ominus}}{\\Delta S^{\\ominus}/1000} = \\frac{1000\\,\\Delta H^{\\ominus}}{\\Delta S^{\\ominus}} \\quad (\\Delta G^{\\ominus} = 0)',
              units: 'K (ΔH⊖ in kJ mol⁻¹, ΔS⊖ in J K⁻¹ mol⁻¹)',
              note: { zh: '仅当 $\\Delta H^{\\ominus}$ 与 $\\Delta S^{\\ominus}$ 同号时存在物理正温度；速验：$178.3 / (160.5 / 1000) = 1111\\,\\text{K}$（若直接相除会得出不合理的 $1.11\\,\\text{K}$）', en: 'Exists ($T > 0$) only when $\\Delta H^{\\ominus}$ and $\\Delta S^{\\ominus}$ share the same sign; quick check: $178.3 / (160.5 / 1000) = 1111\\,\\text{K}$ (dividing directly gives $1.11\\,\\text{K}$)' },
            },
            {
              label: { zh: 'ΔG⊖–T 直线解析', en: 'Linear ΔG⊖ vs T Graph' },
              tex: 'y = m x + c \\implies \\text{gradient} = -\\frac{\\Delta S^{\\ominus}}{1000},\\quad c = \\Delta H^{\\ominus}',
              units: 'gradient: kJ K⁻¹ mol⁻¹; intercept: kJ mol⁻¹',
              note: { zh: '斜率取反并乘 $1000$ 即得 $\\Delta S^{\\ominus}$ ($\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$)', en: 'Multiply $(-\\text{gradient})$ by $1000$ to get $\\Delta S^{\\ominus}$ in $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$' },
            },
            {
              label: { zh: '由标准生成自由能求算（Extension · 拓展加深）', en: 'From ΔG⊖f Cycle (Extension)' },
              tex: '\\Delta G_{\\text{r}}^{\\ominus} = \\sum \\Delta G_{\\text{f}}^{\\ominus}(\\text{products}) - \\sum \\Delta G_{\\text{f}}^{\\ominus}(\\text{reactants})',
              units: 'kJ mol⁻¹',
              note: { zh: '拓展公式（非 CIE 23.4 必考）；处于标准态单质的 $\\Delta G_{\\text{f}}^{\\ominus} = 0$', en: 'Extension formula beyond CIE 23.4; $\\Delta G_{\\text{f}}^{\\ominus} = 0$ for elements in standard states' },
            },
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '表 13.4 — ΔH⊖ 与 ΔS⊖ 四大符号象限的温度可行性判定',
            en: 'Table 13.4 — Feasibility Across All Four (ΔH⊖, ΔS⊖) Sign Quadrants',
          },
          headers: [
            { zh: '$\\Delta H^{\\ominus}$', en: '$\\Delta H^{\\ominus}$' },
            { zh: '$\\Delta S^{\\ominus}$', en: '$\\Delta S^{\\ominus}$' },
            { zh: '升温 ($T\\uparrow$) 时 $\\Delta G^{\\ominus}$ 变化', en: 'Effect of $T\\uparrow$ on $\\Delta G^{\\ominus}$' },
            { zh: '温度可行性结论', en: 'Feasibility Condition' },
            { zh: '典型 CIE 反应实例', en: 'Classic CIE Example' },
          ],
          rows: [
            [
              { zh: '负（{{term:exothermic}}）', en: 'Negative ({{term:exothermic|exo}})' },
              { zh: '正（熵增）', en: 'Positive' },
              { zh: '$-T\\Delta S^{\\ominus}$ 更负 $\\Rightarrow \\Delta G^{\\ominus}$ 更负', en: '$-T\\Delta S^{\\ominus}$ more negative $\\Rightarrow \\Delta G^{\\ominus}$ more negative' },
              { zh: '**所有温度下均可行**（$\\Delta G^{\\ominus} < 0$）', en: '**Feasible at all $T$** ($\\Delta G^{\\ominus} < 0$)' },
              { zh: '$\\text{H}_2\\text{(g)} + \\text{Cl}_2\\text{(g)} \\to 2\\text{HCl(g)}$', en: '$\\text{H}_2\\text{(g)} + \\text{Cl}_2\\text{(g)} \\to 2\\text{HCl(g)}$' },
            ],
            [
              { zh: '负（{{term:exothermic}}）', en: 'Negative ({{term:exothermic|exo}})' },
              { zh: '负（熵减）', en: 'Negative' },
              { zh: '$T\\Delta S^{\\ominus}$ 更负（即 $-T\\Delta S^{\\ominus}$ 更正）$\\Rightarrow \\Delta G^{\\ominus}$ 更正 / 更不负（可行性下降）', en: '$T\\Delta S^{\\ominus}$ more negative (i.e. $-T\\Delta S^{\\ominus}$ more positive) $\\Rightarrow \\Delta G^{\\ominus}$ less negative / more positive (less feasible)' },
              { zh: '**仅低温下可行**（$T < \\Delta H^{\\ominus}/(\\Delta S^{\\ominus}/1000)$，$|\\Delta H| > |T\\Delta S|$）', en: '**Feasible at low $T$** ($T < \\Delta H^{\\ominus}/(\\Delta S^{\\ominus}/1000)$, $|\\Delta H| > |T\\Delta S|$)' },
              { zh: '$\\text{N}_2\\text{(g)} + 3\\text{H}_2\\text{(g)} \\to 2\\text{NH}_3\\text{(g)}$', en: '$\\text{N}_2\\text{(g)} + 3\\text{H}_2\\text{(g)} \\to 2\\text{NH}_3\\text{(g)}$' },
            ],
            [
              { zh: '正（{{term:endothermic}}）', en: 'Positive ({{term:endothermic|endo}})' },
              { zh: '正（熵增）', en: 'Positive' },
              { zh: '$-T\\Delta S^{\\ominus}$ 更负 $\\Rightarrow \\Delta G^{\\ominus}$ 减小并转负', en: '$-T\\Delta S^{\\ominus}$ more negative $\\Rightarrow \\Delta G^{\\ominus}$ drops below $0$' },
              { zh: '**仅高温下可行**（$T > \\Delta H^{\\ominus}/(\\Delta S^{\\ominus}/1000)$）', en: '**Feasible at high $T$** ($T > \\Delta H^{\\ominus}/(\\Delta S^{\\ominus}/1000)$)' },
              { zh: '$\\text{CaCO}_3\\text{(s)} \\to \\text{CaO(s)} + \\text{CO}_2\\text{(g)}$', en: '$\\text{CaCO}_3\\text{(s)} \\to \\text{CaO(s)} + \\text{CO}_2\\text{(g)}$' },
            ],
            [
              { zh: '正（{{term:endothermic}}）', en: 'Positive ({{term:endothermic|endo}})' },
              { zh: '负（熵减）', en: 'Negative' },
              { zh: '$-T\\Delta S^{\\ominus}$ 更正 $\\Rightarrow \\Delta G^{\\ominus}$ 恒为更大正值', en: '$-T\\Delta S^{\\ominus}$ more positive $\\Rightarrow \\Delta G^{\\ominus}$ stays even more positive' },
              { zh: '**任何温度下均不可行**（$\\Delta G^{\\ominus} > 0$）', en: '**Never feasible** ($\\Delta G^{\\ominus} > 0$)' },
              { zh: '$3\\text{O}_2\\text{(g)} \\to 2\\text{O}_3\\text{(g)}$', en: '$3\\text{O}_2\\text{(g)} \\to 2\\text{O}_3\\text{(g)}$' },
            ],
          ],
        },
        {
          type: 'diagram',
          diagramId: 'gibbs-quadrants',
          caption: {
            zh: '只要看清 $\\Delta H^{\\ominus}$ 与 {{term:entropy-change}}（$\\Delta S^{\\ominus}$）的符号组合，就能立刻锁定四个 {{term:thermodynamic-feasibility}} 象限，临界温度满足 $T_c = \\Delta H^{\\ominus}/(\\Delta S^{\\ominus}/1000)$。',
            en: 'The signs of $\\Delta H^{\\ominus}$ and {{term:entropy-change}} ($\\Delta S^{\\ominus}$) immediately classify {{term:thermodynamic-feasibility|feasibility}} across four quadrants, with crossover temperature $T_c = \\Delta H^{\\ominus}/(\\Delta S^{\\ominus}/1000)$.',
          },
        },
        {
          type: 'callout',
          variant: 'key-rule',
          title: {
            zh: '关键换算准则：统一 kJ/J、开尔文温度 K 与升温答题模板',
            en: 'Key Unit Rule: Match kJ/J, Kelvin Conversion & T↑ Wording',
          },
          body: {
            zh: '数据表中 $\\Delta H^{\\ominus}$ 用 $\\text{kJ\\,mol}^{-1}$，而 {{term:entropy-change}}（$\\Delta S^{\\ominus}$）用 $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$（相差 **1000 倍**），计算与问答牢记这 4 条：',
            en: '$\\Delta H^{\\ominus}$ is given in $\\text{kJ\\,mol}^{-1}$ while {{term:entropy-change}} ($\\Delta S^{\\ominus}$) is in $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ (a **1000×** gap) — keep four habits in mind:',
          },
          points: [
            {
              zh: '**正向求 {{term:gibbs-free-energy}}（$\\Delta G^{\\ominus}$）**：先把 $\\Delta S^{\\ominus} \\div 1000$ 化为 $\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$，再代入 $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus}$。',
              en: '**Solving forward for $\\Delta G^{\\ominus}$**: Divide $\\Delta S^{\\ominus}$ by $1000$ into $\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$ before substituting into $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus}$.',
            },
            {
              zh: '**反向求 $\\Delta S^{\\ominus}$ 的全焦耳法**：直接把 $\\Delta G^{\\ominus}$ 与 $\\Delta H^{\\ominus}$ 乘以 $1000$ 化成焦耳（例如 $6000 = 30000 - 298\\Delta S \\Rightarrow \\Delta S = +80.5\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$），一步输出 $\\text{J}$ 单位。',
              en: '**Reverse-solving for $\\Delta S^{\\ominus}$ (all-Joules shortcut)**: Multiply $\\Delta G^{\\ominus}$ and $\\Delta H^{\\ominus}$ by $1000$ into all-Joules (e.g. $6000 = 30000 - 298\\Delta S \\Rightarrow \\Delta S = +80.5\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$) to output $\\text{J}$ directly.',
            },
            {
              zh: '**升温可行性 2 分符号模板**：当 $\\Delta S^{\\ominus} < 0$ 且升温时，准确写出 **`TΔS becomes more negative`** 或 **`−TΔS becomes more positive`** $\\Rightarrow \\Delta G$ 更正 / 更不负 $\\Rightarrow$ `less feasible`。',
              en: '**2-mark $T\\uparrow$ sign-chain template**: When $\\Delta S^{\\ominus} < 0$ and $T$ rises, state **`TΔS becomes more negative`** or **`−TΔS becomes more positive`** $\\Rightarrow \\Delta G$ becomes more positive / less negative $\\Rightarrow$ `less feasible`.',
            },
            {
              zh: '**开尔文换算、有效数字与逆推**：显式写出 $^\\circ\\text{C} \\to \\text{K}$（如 $450 + 273 = 723\\,\\text{K}$）并保留 **3 s.f.**；遇到“仅低温可行”直接反推 $\\Delta H^{\\ominus} < 0$ 且 $\\Delta S^{\\ominus} < 0$。',
              en: '**Kelvin conversion, 3 s.f. & reverse deduction**: Show $^\\circ\\text{C} \\to \\text{K}$ explicitly ($450 + 273 = 723\\,\\text{K}$) and round to **3 s.f.**; "feasible only at low $T$" directly implies $\\Delta H^{\\ominus} < 0$ and $\\Delta S^{\\ominus} < 0$.',
            },
          ],
        },
        {
          type: 'lab',
          labId: 'gibbs-entropy',
          caption: {
            zh: '标签 1 交互拖动 $\\Delta H^{\\ominus}$、$\\Delta S^{\\ominus}$ 与温度指针，实时观察 {{term:gibbs-free-energy|Gibbs free energy}} 直线穿越可行域与临界温度；标签 2 滑动纯水 $S\\text{–}T$ 相变阶梯，在右侧微态箱里直观看到 $\\Delta S_{\\text{vap}} \\gg \\Delta S_{\\text{fus}}$ 的由来。',
            en: 'Tab 1 plots $\\Delta G^{\\ominus}(T)$ live across all four sign quadrants with crossover temperature tracking; Tab 2 pairs the $S\\text{–}T$ phase curve with an animated microstate box showing why $\\Delta S_{\\text{vap}} \\gg \\Delta S_{\\text{fus}}$.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-13-4',
          title: {
            zh: '典例 13.4 — 碳酸钙热分解的可行性与最低分解温度',
            en: 'Worked Example 13.4 — Feasibility & Minimum Decomposition Temperature of CaCO₃',
          },
          prompt: {
            zh: '碳酸钙受热分解：$\\text{CaCO}_3\\text{(s)} \\to \\text{CaO(s)} + \\text{CO}_2\\text{(g)}$。已知 $\\Delta H^{\\ominus} = +178.3\\,\\text{kJ\\,mol}^{-1}$，$\\Delta S^{\\ominus} = +160.5\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$。（1）计算 $298\\,\\text{K}$ 时的 {{term:gibbs-free-energy}}（$\\Delta G^{\\ominus}$）并判定 {{term:thermodynamic-feasibility}}；（2）计算反应变得可行的最低温度（单位 $\\text{K}$）。',
            en: 'For $\\text{CaCO}_3\\text{(s)} \\to \\text{CaO(s)} + \\text{CO}_2\\text{(g)}$, $\\Delta H^{\\ominus} = +178.3\\,\\text{kJ\\,mol}^{-1}$ and $\\Delta S^{\\ominus} = +160.5\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$. (1) Calculate {{term:gibbs-free-energy}} ($\\Delta G^{\\ominus}$) at $298\\,\\text{K}$ and comment on {{term:thermodynamic-feasibility|feasibility}}. (2) Calculate the minimum temperature (in $\\text{K}$) for feasibility.',
          },
          steps: [
            {
              label: { zh: '将 ΔS⊖ 换算为 kJ K⁻¹ mol⁻¹ 并计算 298 K 的 ΔG⊖', en: 'Convert ΔS⊖ to kJ K⁻¹ mol⁻¹ and evaluate ΔG⊖ at 298 K' },
              explanation: {
                zh: '先把 {{term:entropy-change}} $+160.5\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ 除以 1000 化为 $+0.1605\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$，再代入 Gibbs 方程。',
                en: 'Divide $+160.5$ by $1000$ to obtain $+0.1605\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$, then substitute into $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus}$.',
              },
              mathTex: '\\Delta G^{\\ominus}(298\\,\\text{K}) = +178.3 - 298 \\times 0.1605 = 178.3 - 47.83 = +130.5\\,\\kJmol',
            },
            {
              label: { zh: '判定 298 K 可行性', en: 'Assess feasibility at 298 K' },
              explanation: {
                zh: '由于 $\\Delta G^{\\ominus} = +130.5\\,\\text{kJ\\,mol}^{-1} > 0$，碳酸钙在室温下**不可行**，不会自发分解。',
                en: 'Since $\\Delta G^{\\ominus} > 0$, thermal decomposition is **not feasible** at $298\\,\\text{K}$.',
              },
            },
            {
              label: { zh: '令 ΔG⊖ = 0 求解最低可行温度', en: 'Set ΔG⊖ = 0 to find minimum feasible temperature' },
              explanation: {
                zh: '因为 $\\Delta H^{\\ominus} > 0$ 且 $\\Delta S^{\\ominus} > 0$，温度越高 $-T\\Delta S^{\\ominus}$ 越负；只要 $T > \\Delta H^{\\ominus}/(\\Delta S^{\\ominus}/1000)$，就会进入 $\\Delta G^{\\ominus} < 0$ 的可行区。',
                en: 'Because both $\\Delta H^{\\ominus}$ and $\\Delta S^{\\ominus}$ are positive, feasibility begins once $T > \\Delta H^{\\ominus}/(\\Delta S^{\\ominus}/1000)$.',
              },
              mathTex: 'T_{\\min} = \\frac{\\Delta H^{\\ominus}}{\\Delta S^{\\ominus}/1000} = \\frac{178.3}{0.1605} = 1110.9\\,\\text{K} \\approx 1111\\,\\text{K}',
            },
          ],
          finalAnswer: {
            zh: '(1) $\\Delta G^{\\ominus} = +130.5\\,\\text{kJ\\,mol}^{-1} > 0$（$298\\,\\text{K}$ 不可行）；(2) 最低可行温度 $T_{\\min} = 1111\\,\\text{K}$（$838\\,^\\circ\\text{C}$）。',
            en: '(1) $\\Delta G^{\\ominus} = +130.5\\,\\text{kJ\\,mol}^{-1} > 0$ (not feasible at 298 K); (2) minimum temperature $T_{\\min} = 1111\\,\\text{K}$ ($838\\,^\\circ\\text{C}$).',
          },
        },
        {
          type: 'checkpoint',
          id: 'chk-13-4',
          question: {
            zh: '某反应以 {{term:gibbs-free-energy}} $\\Delta G^{\\ominus}$ ($\\text{kJ\\,mol}^{-1}$) 对 $T$ ($\\text{K}$) 作图，得到斜率为 $-0.160\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$、纵截距为 $+178\\,\\text{kJ\\,mol}^{-1}$ 的直线。据此判断该反应的 {{term:entropy-change}} $\\Delta S^{\\ominus}$ 为：',
            en: 'A plot of {{term:gibbs-free-energy}} $\\Delta G^{\\ominus}$ ($\\text{kJ\\,mol}^{-1}$) against $T$ ($\\text{K}$) gives a straight line with gradient $-0.160\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$ and y-intercept $+178\\,\\text{kJ\\,mol}^{-1}$. What is $\\Delta S^{\\ominus}$?',
          },
          options: [
            { id: 'a', label: { zh: '$-160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$', en: '$-160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$' } },
            { id: 'b', label: { zh: '$+160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$', en: '$+160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$' } },
            { id: 'c', label: { zh: '$+0.160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$', en: '$+0.160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$' } },
            { id: 'd', label: { zh: '$-0.160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$', en: '$-0.160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$' } },
          ],
          correctId: 'b',
          explanation: {
            zh: '答案选 **B**。对照直线方程 $\\Delta G^{\\ominus} = (-\\Delta S^{\\ominus})T + \\Delta H^{\\ominus}$ 可知，直线斜率 $= -\\Delta S^{\\ominus}$，因此 {{term:entropy-change}} $\\Delta S^{\\ominus} = -(-0.160\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}) = +0.160\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1} = +160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$。',
            en: '**B** is correct. Comparing $\\Delta G^{\\ominus} = (-\\Delta S^{\\ominus})T + \\Delta H^{\\ominus}$ with $y = mx + c$, $\\Delta S^{\\ominus} = -\\text{gradient} = +0.160\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1} = +160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-13-4b',
          title: {
            zh: '典例 13.4B — 三步逆推非 298 K 下的单物质标准熵 S⊖[CO(g)]（9701/42/M/J/25 Q3(c)）',
            en: 'Worked Example 13.4B — 3-Step Reverse Solve for Individual S⊖[CO(g)] at 450 °C (9701/42/M/J/25)',
          },
          prompt: {
            zh: '高炉炼铁核心反应 $\\text{Fe}_2\\text{O}_3\\text{(s)} + 3\\text{CO(g)} \\to 2\\text{Fe(s)} + 3\\text{CO}_2\\text{(g)}$ 在 $450\\,^\\circ\\text{C}$ 下测得 {{term:gibbs-free-energy}} $\\Delta G^{\\ominus} = -36.2\\,\\text{kJ\\,mol}^{-1}$。根据下方数据分三步反求 {{term:standard-molar-entropy}} $S^{\\ominus}[\\text{CO(g)}]$（保留 3 位有效数字）。',
            en: 'For the blast-furnace reduction $\\text{Fe}_2\\text{O}_3\\text{(s)} + 3\\text{CO(g)} \\to 2\\text{Fe(s)} + 3\\text{CO}_2\\text{(g)}$, $\\Delta G^{\\ominus} = -36.2\\,\\text{kJ\\,mol}^{-1}$ at $450\\,^\\circ\\text{C}$. Calculate {{term:standard-molar-entropy}} $S^{\\ominus}[\\text{CO(g)}]$ to 3 s.f.',
          },
          givenTex: '\\Delta H_{\\text{f}}^{\\ominus}:\\ \\text{Fe}_2\\text{O}_3 = -824.2,\\; \\text{CO} = -110.5,\\; \\text{CO}_2 = -393.5\\,\\kJmol;\\quad S^{\\ominus}:\\ \\text{Fe}_2\\text{O}_3 = 87.4,\\; \\text{Fe} = 27.3,\\; \\text{CO}_2 = 213.8\\,\\JKmol',
          steps: [
            {
              label: { zh: '第 1 步：由标准生成焓求 ΔH⊖r', en: 'Step 1: Calculate ΔH⊖r from ΔH⊖f values' },
              explanation: {
                zh: '标准态单质 $\\text{Fe(s)}$ 满足 {{term:enthalpy-of-formation}} $\\Delta H_{\\text{f}}^{\\ominus} = 0$，其余化合物乘以计量数即得 {{term:enthalpy-of-reaction}}。',
                en: 'Elemental $\\text{Fe(s)}$ has $\\Delta H_{\\text{f}}^{\\ominus} = 0$; multiply all compounds by stoichiometric coefficients.',
              },
              mathTex: '\\Delta H_{\\text{r}}^{\\ominus} = 3(-393.5) - [-824.2 + 3(-110.5)] = -1180.5 - (-1155.7) = -24.8\\,\\kJmol',
            },
            {
              label: { zh: '第 2 步：写出 T 换算并用全焦耳法由 ΔG⊖ 反推 ΔS⊖', en: 'Step 2: Convert °C → K and solve ΔS⊖ in Joules' },
              explanation: {
                zh: '先显式写出 $450 + 273 = 723\\,\\text{K}$，再用全焦耳法把 $\\Delta H^{\\ominus}, \\Delta G^{\\ominus}$ 乘以 $1000$ 化为 $\\text{J\\,mol}^{-1}$，一步算出 {{term:entropy-change}} $\\Delta S^{\\ominus}$。',
                en: 'Write $T = 450 + 273 = 723\\,\\text{K}$ explicitly and multiply $\\Delta H^{\\ominus}, \\Delta G^{\\ominus}$ by $1000$ into $\\text{J\\,mol}^{-1}$.',
              },
              mathTex: 'T = 450 + 273 = 723\\,\\text{K} \\implies \\Delta S^{\\ominus} = \\frac{(-24.8 - (-36.2)) \\times 1000}{723} = \\frac{+11400}{723} = +15.8\\,\\JKmol',
            },
            {
              label: { zh: '第 3 步：展开 ΔS⊖ 并除以 3 求单摩尔 S⊖[CO(g)]', en: 'Step 3: Expand ΔS⊖ and divide by 3 for S⊖[CO(g)]' },
              explanation: {
                zh: '把单质 $\\text{Fe(s)}$ 的正值 {{term:standard-molar-entropy}}（$27.3$）一起计入，移项解出 $3S^{\\ominus}(\\text{CO})$ 后再除以 3。',
                en: 'Include the positive $S^{\\ominus}$ of $\\text{Fe(s)}$, rearrange for $3S^{\\ominus}(\\text{CO})$, and divide by 3.',
              },
              mathTex: '+15.8 = [2(27.3) + 3(213.8)] - [87.4 + 3S^{\\ominus}(\\text{CO})] \\implies S^{\\ominus}(\\text{CO}) = \\frac{696.0 - 87.4 - 15.8}{3} = 197.6 \\approx 198\\,\\JKmol',
            },
          ],
          finalAnswer: {
            zh: '$S^{\\ominus}[\\text{CO(g)}] = 198\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$（3 s.f.）',
            en: '$S^{\\ominus}[\\text{CO(g)}] = 198\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ (3 s.f.)',
          },
        },
        {
          type: 'checkpoint',
          id: 'chk-13-4b',
          question: {
            zh: '氯化银溶解 $\\text{AgCl(s)} \\to \\text{Ag}^+\\text{(aq)} + \\text{Cl}^-\\text{(aq)}$ 的 {{term:enthalpy-of-solution}} $\\Delta H_{\\text{sol}}^{\\ominus} = +65.5\\,\\text{kJ\\,mol}^{-1}$，溶解 {{term:entropy-change}} $\\Delta S_{\\text{sol}}^{\\ominus} = +33.0\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$。据此证明 $\\text{AgCl}$ 在 $298\\,\\text{K}$ 难溶的准确结论是：',
            en: 'For $\\text{AgCl(s)} \\to \\text{Ag}^+\\text{(aq)} + \\text{Cl}^-\\text{(aq)}$, $\\Delta H_{\\text{sol}}^{\\ominus} = +65.5\\,\\text{kJ\\,mol}^{-1}$ and $\\Delta S_{\\text{sol}}^{\\ominus} = +33.0\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$. What proves $\\text{AgCl}$ is insoluble at $298\\,\\text{K}$?',
          },
          options: [
            { id: 'a', label: { zh: '$\\Delta G^{\\ominus} = +65.5 - 298(0.0330) = +55.7\\,\\text{kJ\\,mol}^{-1} > 0$，溶解不具 {{term:thermodynamic-feasibility}}', en: '$\\Delta G^{\\ominus} = +65.5 - 298(0.0330) = +55.7\\,\\text{kJ\\,mol}^{-1} > 0$, so dissolution is not feasible' } },
            { id: 'b', label: { zh: '$\\Delta G^{\\ominus} = +65.5 - 298(33.0) = -9768\\,\\text{kJ\\,mol}^{-1} < 0$，仅因动力学太慢', en: '$\\Delta G^{\\ominus} = +65.5 - 298(33.0) = -9768\\,\\text{kJ\\,mol}^{-1} < 0$, only kinetically slow' } },
            { id: 'c', label: { zh: '因 $\\Delta S_{\\text{sol}}^{\\ominus} > 0$，室温必然易溶', en: 'Because $\\Delta S_{\\text{sol}}^{\\ominus} > 0$, it must dissolve readily at 298 K' } },
            { id: 'd', label: { zh: '任何温度下 $\\Delta G^{\\ominus}$ 均恒大于 0', en: '$\\Delta G^{\\ominus}$ remains positive at every possible temperature' } },
          ],
          correctId: 'a',
          explanation: {
            zh: '答案选 **A**。先把 $+33.0\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ 化为 $+0.0330\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$，算得 {{term:gibbs-free-energy}} $\\Delta G^{\\ominus} = +55.7\\,\\text{kJ\\,mol}^{-1} > 0$，证明熵增项 $T\\Delta S$ 远不足以抵消强 {{term:endothermic}} 的 {{term:enthalpy-of-solution}}，故 $298\\,\\text{K}$ 下溶解不具 {{term:thermodynamic-feasibility}}。',
            en: '**A** is correct. Converting $+33.0\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ to $+0.0330\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$ yields $\\Delta G^{\\ominus} = +55.7\\,\\text{kJ\\,mol}^{-1} > 0$, proving dissolution is thermodynamically non-feasible at $298\\,\\text{K}$.',
          },
        },
      ],
    },
  ],

  /* ===================== AUTHENTIC CIE PAPER 4 PAST PAPER ===================== */
  pastPaper: {
    paperTitle: 'CH.13 Chemical Energetics — CIE 9701 Paper 4 Practice',
    durationMinutes: 40,
    totalMarks: 32,
    questions: [
      /* ---------- QUESTION 1: 9701/42/M/J/24 Q1 (13 marks) ---------- */
      {
        id: 'ch13-q1',
        number: 1,
        paperCode: '9701/42/M/J/24 Q1',
        year: 2024,
        topicTag: {
          zh: '第 2 族硫酸盐溶解度 · 晶格能 · Born–Haber Cycle',
          en: 'Group 2 Sulfate Solubility · Lattice Energy · Born–Haber Cycle',
        },
        totalMarks: 13,
        stemEn:
          'This question investigates the solubility of Group 2 sulfates, the factors governing lattice energy, and the Born–Haber cycle for potassium sulfide, $\\text{K}_2\\text{S(s)}$.',
        stemZh:
          '本题综合考查第 2 族硫酸盐的水中 {{term:solubility}} 递变、{{term:lattice-energy}} 的影响因素，以及硫化钾 $\\text{K}_2\\text{S(s)}$ 的 {{term:born-haber-cycle}} 构建与计算。',
        parts: [
          {
            id: 'q1-a',
            label: '(a)',
            promptEn:
              'Describe the trend in the solubility of the sulfates of magnesium, calcium and strontium. Explain your answer.\n\n`........................ > ........................ > ........................`  (most soluble → least soluble)',
            promptZh:
              '描述镁、钙、锶三种第 2 族硫酸盐 {{term:solubility}} 的变化趋势（从最易溶到最难溶排序），并从热力学角度解释原因。',
            marks: 4,
            lines: 6,
            markScheme: [
              {
                code: 'M1',
                en: 'magnesium (sulfate) > calcium (sulfate) > strontium (sulfate)',
                zh: '溶解度排序正确：$\\text{MgSO}_4 > \\text{CaSO}_4 > \\text{SrSO}_4$（镁 > 钙 > 锶）。',
              },
              {
                code: 'M2',
                en: '$\\Delta H_{\\text{latt}}$ and $\\Delta H_{\\text{hyd}}$ both become less exothermic / less negative (down the group).',
                zh: '沿族向下，$\\Delta H_{\\text{latt}}$ 与 $\\Delta H_{\\text{hyd}}$ **均变得更不放热 / 更不负**。',
              },
              {
                code: 'M3',
                en: '$\\Delta H_{\\text{latt}}$ changes less OR $\\Delta H_{\\text{hyd}}$ is the dominant factor (changes more).',
                zh: '$\\Delta H_{\\text{latt}}$ 变化幅度更小，或 $\\Delta H_{\\text{hyd}}$ 下降幅度更大（为**主导因素**）。',
              },
              {
                code: 'M4',
                en: '$\\Delta H_{\\text{sol}}$ becomes less exothermic / less negative / more positive / more endothermic.',
                zh: '因此 $\\Delta H_{\\text{sol}}$ 变得**更不放热 / 更吸热 / 更正**，溶解度降低。',
              },
            ],
            examinerNote: {
              zh: 'M2 须使用精准放热措辞“both become less exothermic / less negative”，明确表达负焓变绝对值减小。',
              en: 'For M2, write "both become less exothermic / less negative" to express the negative enthalpy trend unambiguously.',
            },
          },
          {
            id: 'q1-b',
            label: '(b)',
            promptEn: 'Define lattice energy, $\\Delta H_{\\text{latt}}$.',
            promptZh: '写出 {{term:lattice-energy|lattice energy}}（$\\Delta H_{\\text{latt}}$）的标准定义。',
            marks: 2,
            lines: 3,
            markScheme: [
              {
                code: 'M1',
                en: '$\\Delta H$ / enthalpy change / energy change when 1 mole of an ionic solid / compound is formed',
                zh: '生成 **1 mol 固态离子化合物**时的焓变（或能量变化）。',
              },
              {
                code: 'M2',
                en: 'from its gaseous ions (under standard conditions).',
                zh: '由其**气态离子**形成（在标准状态下）。',
              },
            ],
          },
          {
            id: 'q1-c',
            label: '(c)',
            promptEn: 'State and explain the main factors that affect the magnitude of lattice energies.',
            promptZh: '指出并解释影响 {{term:lattice-energy|lattice energy}} 数值大小的两个主要因素。',
            marks: 2,
            lines: 4,
            markScheme: [
              {
                code: 'M1',
                en: 'As ionic radii increase, $\\Delta H_{\\text{latt}}$ becomes less exothermic / smaller in magnitude (weaker electrostatic attraction).',
                zh: '**离子半径增大**，$\\Delta H_{\\text{latt}}$ 变得更不放热（电荷密度降低，静电吸引减弱）。',
              },
              {
                code: 'M2',
                en: 'As ionic charge increases, $\\Delta H_{\\text{latt}}$ increases in magnitude / becomes more exothermic (stronger electrostatic attraction).',
                zh: '**离子电荷增大**，$\\Delta H_{\\text{latt}}$ 变得更放热（数值绝对值更大，静电吸引增强）。',
              },
            ],
          },
          {
            id: 'q1-di',
            label: '(d)(i)',
            promptEn:
              'Table 1.1 shows some energy changes. Born–Haber cycles can be used to determine the lattice energies of ionic compounds. Complete the Born–Haber cycle in Fig. 1.1 for potassium sulfide, $\\text{K}_2\\text{S(s)}$, by giving the species on lines **(1)** to **(4)**. Include state symbols for all of the species.',
            promptZh:
              '表 1.1 给出了一组标准热力学数据。补全图 1.1 中硫化钾 $\\text{K}_2\\text{S(s)}$ 的 {{term:born-haber-cycle|Born–Haber cycle}}，依次写出横线 **(1)** 至 **(4)** 处的物种，所有物种均须标明物态符号与电子。',
            marks: 3,
            lines: 4,
            table: {
              title: 'Table 1.1',
              headers: ['energy change', 'value / $\\text{kJ\\,mol}^{-1}$'],
              rows: [
                ['standard enthalpy change of atomisation of potassium', '$+89$'],
                ['first ionisation energy of potassium', '$+419$'],
                ['second ionisation energy of potassium', '$+3070$'],
                ['standard enthalpy change of atomisation of sulfur', '$+279$'],
                ['S–S bond energy', '$+265$'],
                ['first ionisation energy of sulfur', '$+1000$'],
                ['second ionisation energy of sulfur', '$+2260$'],
                ['first electron affinity of sulfur', '$-200$'],
                ['second electron affinity of sulfur', '$+640$'],
                ['standard enthalpy change of formation of potassium sulfide, $\\text{K}_2\\text{S(s)}$', '$-381$'],
              ],
            },
            figure: {
              id: 'fig-1-1',
              label: 'Fig. 1.1',
              captionEn: 'Incomplete Born–Haber cycle for potassium sulfide, K₂S(s).',
              captionZh: '硫化钾 K₂S(s) 的不完整 Born–Haber cycle 能级图（需填写 (1)–(4)）。',
              svg: FIG_1_1_K2S_BORN_HABER_SVG,
            },
            markScheme: [
              {
                code: 'M1',
                en: 'Any two correct levels (with state symbols & electrons): **(1)** `2K(g) + S(s)` [or `2K(s) + S(g)`], **(2)** `2K(g) + S(g)`, **(3)** `2K⁺(g) + S⁻(g) + e⁻`, **(4)** `2K⁺(g) + S²⁻(g)`.',
                zh: '4 个空位中任意填对 **2 处**（含物态与电子）得 1 分：(1) `2K(g) + S(s)`（或 `2K(s) + S(g)`）；(2) `2K(g) + S(g)`；(3) `2K⁺(g) + S⁻(g) + e⁻`；(4) `2K⁺(g) + S²⁻(g)`。',
              },
              {
                code: 'M2',
                en: 'Any three of the four levels completely correct with state symbols and electrons.',
                zh: '4 个空位中任意填对 **3 处**（物态、电荷及 `e⁻` 均正确）再得 1 分。',
              },
              {
                code: 'M3',
                en: 'All four levels completely correct: **(1)** `2K(g) + S(s)` [or `2K(s) + S(g)`]; **(2)** `2K(g) + S(g)`; **(3)** `2K⁺(g) + S⁻(g) + e⁻`; **(4)** `2K⁺(g) + S²⁻(g)`.',
                zh: '**4 处全部正确**拿满 3 分（特别留意第 (3) 层还剩 1 个游离电子 `+ e⁻`，第 (4) 层电子已全部结合不再写 `e⁻`）。',
              },
            ],
            examinerNote: {
              zh: '常见失误是在第 (3) 层漏写 `+ e⁻`，或在最高层 (4) 多写了电子；记住每层总电荷之和必须恒为 0！',
              en: 'Quick verification: total net charge on every horizontal level must sum to zero (e.g., `2K⁺ + S⁻ + e⁻` = $+2 - 1 - 1 = 0$).',
            },
          },
          {
            id: 'q1-dii',
            label: '(d)(ii)',
            promptEn:
              'Calculate the lattice energy, $\\Delta H_{\\text{latt}}^{\\ominus}$, of $\\text{K}_2\\text{S(s)}$ using relevant data from Table 1.1. Show your working.',
            promptZh:
              '从表 1.1 中选取相关数据，计算 $\\text{K}_2\\text{S(s)}$ 的 {{term:lattice-energy|lattice energy}} $\\Delta H_{\\text{latt}}^{\\ominus}$，并写出完整步骤。',
            marks: 2,
            lines: 4,
            answerPrefix: '$\\Delta H_{\\text{latt}}^{\\ominus}$ of $\\text{K}_2\\text{S(s)} =$',
            answerSuffix: '$\\text{kJ\\,mol}^{-1}$',
            markScheme: [
              {
                code: 'M1',
                en: 'Selection of ONLY the six correct values ($-381, +89, +419, +279, -200, +640$) AND use of $\\times 2$ as the only multiplier with K: $-381 = (89 \\times 2) + (419 \\times 2) + 279 + (-200) + 640 + \\Delta H_{\\text{latt}}^{\\ominus}$.',
                zh: '仅选用 6 个正确数据（排除 S–S 键能、K 第二电离能及 S 的电离能），且仅对 K 的原子化焓与第一电离能乘以 2。',
              },
              {
                code: 'M2',
                en: 'Correct evaluation: $-381 = 178 + 838 + 279 - 200 + 640 + \\Delta H_{\\text{latt}}^{\\ominus} = 1735 + \\Delta H_{\\text{latt}}^{\\ominus} \\implies \\Delta H_{\\text{latt}}^{\\ominus} = -2116\\,\\text{kJ\\,mol}^{-1}$.',
                zh: '准确移项计算：$\\Delta H_{\\text{latt}}^{\\ominus} = -381 - 1735 = -2116\\,\\text{kJ\\,mol}^{-1}$。',
              },
            ],
            examinerNote: {
              zh: '表 1.1 特意设置了 4 个干扰数据（$\\text{IE}_2(\\text{K})$、S–S {{term:bond-dissociation-energy|bond energy}}、$\\text{IE}_1(\\text{S})$、$\\text{IE}_2(\\text{S})$）；形成 $\\text{K}^+$ 与 $\\text{S}^{2-}$ 只需 K 失 1 个电子、S 原子化后得 2 个电子。',
              en: 'Table 1.1 includes four distractors ($\\text{IE}_2(\\text{K})$, S–S bond energy, and S ionisation energies) — select only the six steps forming $2\\text{K}^+\\text{(g)} + \\text{S}^{2-}\\text{(g)}$.',
            },
          },
        ],
      },

      /* ---------- QUESTION 2: 9701/42/O/N/24 Q2 (14 marks) ---------- */
      {
        id: 'ch13-q2',
        number: 2,
        paperCode: '9701/42/O/N/24 Q2',
        year: 2024,
        topicTag: {
          zh: '水合焓递变 · 溶解循环 · 熵定义 · ΔG 与溶解度',
          en: 'Hydration Enthalpy · Solution Cycle · Entropy · ΔG & Solubility',
        },
        totalMarks: 14,
        stemEn:
          'This question covers hydration enthalpies across Period 3 cations, an enthalpy cycle for $\\text{MgCl}_2\\text{(s)}$, and the thermodynamics of dissolving compound Z.',
        stemZh:
          '本题涵盖第 3 周期阳离子 {{term:enthalpy-of-hydration|enthalpy change of hydration}} 变化规律、$\\text{MgCl}_2\\text{(s)}$ 的溶解-水合循环，以及化合物 Z 溶解过程中的 {{term:entropy|entropy}} 与 {{term:gibbs-free-energy|Gibbs free energy}} 分析。',
        parts: [
          {
            id: 'q2-a',
            label: '(a)',
            promptEn:
              'Predict and explain the variation in enthalpy change of hydration for the ions $\\text{Na}^+$, $\\text{Mg}^{2+}$ and $\\text{Al}^{3+}$.',
            promptZh: '预测并解释 $\\text{Na}^+$、$\\text{Mg}^{2+}$ 与 $\\text{Al}^{3+}$ 三种离子 {{term:enthalpy-of-hydration|enthalpy change of hydration}} 的变化规律。',
            marks: 3,
            lines: 5,
            markScheme: [
              {
                code: 'M1',
                en: '$\\Delta H_{\\text{hyd}}$ increases (becomes more exothermic / more negative) from $\\text{Na}^+$ to $\\text{Al}^{3+}$ due to increase in ionic charge ($+1 \\to +2 \\to +3$).',
                zh: '从 $\\text{Na}^+$ 到 $\\text{Al}^{3+}$，因**离子电荷递增**，$\\Delta H_{\\text{hyd}}$ 数值增大（变得更放热 / 更负）。',
              },
              {
                code: 'M2',
                en: 'Ionic radius decreases from left to right ($\\text{Na}^+ > \\text{Mg}^{2+} > \\text{Al}^{3+}$) [giving higher charge density].',
                zh: '从左到右**离子半径递减**（电荷密度显著升高）。',
              },
              {
                code: 'M3',
                en: 'Causing increased / stronger electrostatic attraction (ion–dipole attraction) to water molecules.',
                zh: '导致阳离子对极性水分子的**静电吸引力（ion–dipole attraction）增强**，水合时释放更多能量。',
              },
            ],
          },
          {
            id: 'q2-bi',
            label: '(b)(i)',
            promptEn: 'Fig. 2.1 shows an incomplete energy cycle. Complete **line C** on Fig. 2.1. Include state symbols.',
            promptZh: '图 2.1 展示了氯化镁的不完整能量循环。写出 **line C** 处的离子物种（必须包含物态符号）。',
            marks: 1,
            lines: 2,
            figure: {
              id: 'fig-2-1',
              label: 'Fig. 2.1',
              captionEn: 'Incomplete enthalpy cycle linking lattice energy, hydration and solution for MgCl₂(s).',
              captionZh: '氯化镁晶格能、水合焓与溶解焓的不完整能量循环。',
              svg: FIG_2_1_MGCL2_SOLUTION_SVG,
            },
            markScheme: [
              {
                code: 'M1',
                en: '`Mg²⁺(aq) + 2Cl⁻(aq)` (exact stoichiometry, charges and `(aq)` state symbols required).',
                zh: '`Mg²⁺(aq) + 2Cl⁻(aq)`（化学计量数 2、离子电荷及 `(aq)` 状态符号缺一不可）。',
              },
            ],
          },
          {
            id: 'q2-bii',
            label: '(b)(ii)',
            promptEn:
              'Use both words and symbols to identify **change 2** on Fig. 2.1. Use changes 1 and 3 as examples of how this should be done.',
            promptZh: '参照 change 1 与 change 3 的标注格式，同时用**文字与符号**写出图 2.1 中 **change 2** 的名称与表达式。',
            marks: 2,
            lines: 3,
            markScheme: [
              {
                code: 'M1',
                en: 'Words: enthalpy change of hydration of magnesium ions and chloride ions.',
                zh: '文字描述：镁离子与氯离子的水合焓（enthalpy change of hydration of magnesium ions and chloride ions）。',
              },
              {
                code: 'M2',
                en: 'Symbols: $\\Delta H_{\\text{hyd}}\\text{Mg}^{2+} + 2\\Delta H_{\\text{hyd}}\\text{Cl}^-$.',
                zh: '符号表达：$\\Delta H_{\\text{hyd}}\\text{Mg}^{2+} + 2\\Delta H_{\\text{hyd}}\\text{Cl}^-$（氯离子前须有系数 2）。',
              },
            ],
          },
          {
            id: 'q2-biii',
            label: '(b)(iii)',
            promptEn:
              'Calculate a value for the lattice energy of magnesium chloride, $\\Delta H_{\\text{latt}}\\ \\text{MgCl}_2\\text{(s)}$, by selecting and using appropriate data from Table 2.1.',
            promptZh: '从表 2.1 中挑选恰当数据，利用图 2.1 循环计算氯化镁的 {{term:lattice-energy}} $\\Delta H_{\\text{latt}}\\ \\text{MgCl}_2\\text{(s)}$。',
            marks: 3,
            lines: 4,
            answerPrefix: '$\\Delta H_{\\text{latt}}\\ \\text{MgCl}_2\\text{(s)} =$',
            answerSuffix: '$\\text{kJ\\,mol}^{-1}$',
            table: {
              title: 'Table 2.1',
              headers: ['energy change', 'value / $\\text{kJ\\,mol}^{-1}$'],
              rows: [
                ['enthalpy change of solution of magnesium chloride', '$-155$'],
                ['enthalpy change of formation of magnesium chloride', '$-642$'],
                ['first ionisation energy of magnesium', '$+736$'],
                ['second ionisation energy of magnesium', '$+1450$'],
                ['electron affinity of chlorine', '$-349$'],
                ['enthalpy change of hydration of $\\text{Mg}^{2+}$', '$-1920$'],
                ['enthalpy change of hydration of $\\text{Cl}^-$', '$-364$'],
              ],
            },
            markScheme: [
              {
                code: 'M1',
                en: 'Selects $-155$, $-1920$ and $-364$ ONLY (ignores Born–Haber distractors since atomisation enthalpies are absent).',
                zh: '仅选取 $-155$、$-1920$ 与 $-364$ 三个数据（表中未给原子化焓，无法走 Born–Haber 路线）。',
              },
              {
                code: 'M2',
                en: 'Correctly applies stoichiometry $2 \\times (-364) = -728$: $\\Delta H_{\\text{latt}} + (-155) = -1920 + 2(-364) = -2648$.',
                zh: '正确对氯离子水合焓乘以 2：$2 \\times (-364) = -728$，总水合焓为 $-2648\\,\\text{kJ\\,mol}^{-1}$。',
              },
              {
                code: 'M3',
                en: '$\\Delta H_{\\text{latt}} = -2648 - (-155) = -2493\\,\\text{kJ\\,mol}^{-1}$.',
                zh: '正确移项求得：$\\Delta H_{\\text{latt}} = -2648 + 155 = -2493\\,\\text{kJ\\,mol}^{-1}$。',
              },
            ],
          },
          {
            id: 'q2-c',
            label: '(c)',
            promptEn: 'Define entropy.',
            promptZh: '写出 {{term:entropy|entropy}} 的定义。',
            marks: 1,
            lines: 2,
            markScheme: [
              {
                code: 'M1',
                en: 'The number of (possible) arrangements of the particles AND of the energy in the system.',
                zh: '体系中**粒子**与**能量**可能排列方式的数目（必须同时提及 particles 和 energy）。',
              },
            ],
          },
          {
            id: 'q2-d',
            label: '(d)',
            promptEn:
              'At $25\\,^\\circ\\text{C}$ the enthalpy change of solution of compound **Z** is $+26\\,\\text{kJ\\,mol}^{-1}$. The entropy change of solution of **Z** at the same temperature is $+52\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$. Calculate the value of the Gibbs free energy change, $\\Delta G$, for the solution of **Z** at $25\\,^\\circ\\text{C}$.',
            promptZh:
              '在 $25\\,^\\circ\\text{C}$ 下，化合物 **Z** 的 {{term:enthalpy-of-solution}} 为 $+26\\,\\text{kJ\\,mol}^{-1}$，溶解 {{term:entropy-change}} 为 $+52\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$。计算该温度下 **Z** 溶解过程的 $\\Delta G$。',
            marks: 2,
            lines: 3,
            answerPrefix: '$\\Delta G =$',
            answerSuffix: '$\\text{kJ\\,mol}^{-1}$',
            markScheme: [
              {
                code: 'M1',
                en: '$\\Delta G = \\Delta H - T\\Delta S = +26 - (298 \\times 0.052)$ (correct formula, $T = 298\\,\\text{K}$, and $\\div 1000$ unit conversion).',
                zh: '正确写出 $\\Delta G = \\Delta H - T\\Delta S$，将 $25\\,^\\circ\\text{C}$ 换算为 $298\\,\\text{K}$，并将 $\\Delta S$ 除以 1000 化为 $0.052\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$。',
              },
              {
                code: 'M2',
                en: '$\\Delta G = 26 - 15.496 = +10.5\\,\\text{kJ\\,mol}^{-1}$.',
                zh: '准确计算得出 $\\Delta G = +10.5\\,\\text{kJ\\,mol}^{-1}$。',
              },
            ],
          },
          {
            id: 'q2-ei',
            label: '(e)(i)',
            promptEn:
              'Use your answer to **(d)** to predict whether or not **Z** is soluble in water at $25\\,^\\circ\\text{C}$. Explain your answer.',
            promptZh: '根据 **(d)** 的计算结果，预测化合物 **Z** 在 $25\\,^\\circ\\text{C}$ 下是否溶于水并说明理由。',
            marks: 1,
            lines: 2,
            markScheme: [
              {
                code: 'M1',
                en: 'No (not soluble), because $\\Delta G$ is positive ($\\Delta G > 0$, so dissolution is not thermodynamically feasible).',
                zh: '**不溶（No）**，因为 $\\Delta G$ 为正值（$> 0$，溶解在热力学上不可行）。',
              },
            ],
          },
          {
            id: 'q2-eii',
            label: '(e)(ii)',
            promptEn:
              'Predict whether **Z** becomes more or less soluble as the water is heated from $25\\,^\\circ\\text{C}$ to $95\\,^\\circ\\text{C}$. Explain your answer.',
            promptZh: '预测将水温从 $25\\,^\\circ\\text{C}$ 加热至 $95\\,^\\circ\\text{C}$ 时，**Z** 的 {{term:solubility}} 会增大还是减小？解释原因。',
            marks: 1,
            lines: 2,
            markScheme: [
              {
                code: 'M1',
                en: 'Becomes more soluble because $-T\\Delta S$ becomes more negative (as $T$ increases and $\\Delta S > 0$), so $\\Delta G$ becomes less positive / smaller / closer to zero.',
                zh: '**更易溶（more soluble）**，因为 $\\Delta S > 0$，升温使 $-T\\Delta S$ 更负，从而令 $\\Delta G$ 变得更小 / 更不具正值 / 更接近零。',
              },
            ],
          },
        ],
      },

      /* ---------- QUESTION 3: 9701/42/M/J/24 Q3 (5 marks) ---------- */
      {
        id: 'ch13-q3',
        number: 3,
        paperCode: '9701/42/M/J/24 Q3',
        year: 2024,
        topicTag: {
          zh: '由表求算 ΔH⊖ / ΔS⊖ / ΔG⊖ · 最高可行温度',
          en: 'Computing ΔH⊖, ΔS⊖, ΔG⊖ from Data · Maximum Feasible Temperature',
        },
        totalMarks: 5,
        stemEn:
          'Carbon disulfide, $\\text{CS}_2$, is flammable and reacts readily with oxygen, as shown in **reaction 1**. Table 3.1 shows the standard enthalpy of formation, $\\Delta H_{\\text{f}}^{\\ominus}$, and the standard entropy, $S^{\\ominus}$, for some substances.',
        stemZh:
          '二硫化碳 $\\text{CS}_2$ 易燃且易与氧气反应（**reaction 1**）。表 3.1 给出了相关物质的 {{term:enthalpy-of-formation}} $\\Delta H_{\\text{f}}^{\\ominus}$ 与 {{term:standard-molar-entropy}} $S^{\\ominus}$。',
        stemEquationTex: '\\text{reaction 1:} \\quad \\text{CS}_2\\text{(g)} + 3\\text{O}_2\\text{(g)} \\longrightarrow \\text{CO}_2\\text{(g)} + 2\\text{SO}_2\\text{(g)}',
        stemTable: {
          title: 'Table 3.1',
          headers: ['', '$\\text{CS}_2\\text{(g)}$', '$\\text{O}_2\\text{(g)}$', '$\\text{CO}_2\\text{(g)}$', '$\\text{SO}_2\\text{(g)}$'],
          rows: [
            ['$\\Delta H_{\\text{f}}^{\\ominus} / \\text{kJ\\,mol}^{-1}$', '$+116.7$', '$0.0$', '$-393.5$', '$-296.8$'],
            ['$S^{\\ominus} / \\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$', '$237.8$', '$205.2$', '$213.8$', '$248.2$'],
          ],
        },
        parts: [
          {
            id: 'q3-a',
            label: '(a)',
            promptEn:
              'Calculate the standard Gibbs free energy change, $\\Delta G^{\\ominus}$, in $\\text{kJ\\,mol}^{-1}$, for **reaction 1** at $25\\,^\\circ\\text{C}$.',
            promptZh: '计算 **reaction 1** 在 $25\\,^\\circ\\text{C}$ 下的标准 {{term:gibbs-free-energy|Gibbs free energy change}} $\\Delta G^{\\ominus}$（单位 $\\text{kJ\\,mol}^{-1}$）。',
            marks: 3,
            lines: 5,
            answerPrefix: '$\\Delta G^{\\ominus} =$',
            answerSuffix: '$\\text{kJ\\,mol}^{-1}$',
            markScheme: [
              {
                code: 'M1',
                en: '$\\Delta S^{\\ominus} = (213.8 + 2 \\times 248.2) - (237.8 + 3 \\times 205.2) = 710.2 - 853.4 = -143.2\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$.',
                zh: '计算反应熵变：$\\Delta S^{\\ominus} = 710.2 - 853.4 = -143.2\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$（务必包含 $3 \\times 205.2$ 的氧气标准熵）。',
              },
              {
                code: 'M2',
                en: '$\\Delta H^{\\ominus} = (-393.5 + 2 \\times -296.8) - (116.7 + 0) = -987.1 - 116.7 = -1103.8\\,\\text{kJ\\,mol}^{-1}$.',
                zh: '计算反应焓变：$\\Delta H^{\\ominus} = -987.1 - 116.7 = -1103.8\\,\\text{kJ\\,mol}^{-1}$。',
              },
              {
                code: 'M3',
                en: '$\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus} = -1103.8 - (298 \\times -0.1432) = -1103.8 + 42.67 = -1061.1\\,\\text{kJ\\,mol}^{-1}$ (accept $-1061.1$ to $-1061.4$, min 3 sf).',
                zh: '换算单位并代入：$\\Delta G^{\\ominus} = -1103.8 - 298 \\times (-0.1432) = -1061.1\\,\\text{kJ\\,mol}^{-1}$（$-1061.1$ 至 $-1061.4$ 均可，至少 3 位有效数字）。',
              },
            ],
            examinerNote: {
              zh: '符号核查：$\\Delta S^{\\ominus} < 0$ 使 $-T\\Delta S^{\\ominus} = -(298)(-0.1432) = +42.67\\,\\text{kJ\\,mol}^{-1}$ 为正值，相加得 $-1103.8 + 42.67 = -1061.1\\,\\text{kJ\\,mol}^{-1}$。',
              en: 'Sign check: because $\\Delta S^{\\ominus}$ is negative, $-T\\Delta S^{\\ominus} = -(298)(-0.1432) = +42.67\\,\\text{kJ\\,mol}^{-1}$ is added to $-1103.8$.',
            },
          },
          {
            id: 'q3-b',
            label: '(b)',
            promptEn:
              'Carbon disulfide reacts with chlorine to form tetrachloromethane, as shown in **reaction 2**. Calculate the **maximum** temperature, in $\\text{K}$, for **reaction 2** to be feasible.',
            promptZh: '二硫化碳与氯气发生 **reaction 2** 生成四氯化碳。计算 **reaction 2** 保持 {{term:thermodynamic-feasibility|thermodynamically feasible}} 的**最高**温度（单位 $\\text{K}$）。',
            equationTex: '\\text{reaction 2:} \\quad \\text{CS}_2 + 3\\text{Cl}_2 \\longrightarrow \\text{CCl}_4 + \\text{S}_2\\text{Cl}_2 \\qquad \\Delta H^{\\ominus} = -261.6\\,\\kJmol,\\; \\Delta S^{\\ominus} = -365.5\\,\\JKmol',
            marks: 2,
            lines: 3,
            answerPrefix: 'temperature $=$',
            answerSuffix: '$\\text{K}$',
            markScheme: [
              {
                code: 'M1',
                en: 'Set $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus} = 0$ OR $T = \\Delta H^{\\ominus} / \\Delta S^{\\ominus}$.',
                zh: '令临界状态 $\\Delta G^{\\ominus} = 0$，列出 $T = \\Delta H^{\\ominus} / \\Delta S^{\\ominus}$。',
              },
              {
                code: 'M2',
                en: '$T = (-261.6) \\div (-0.3655) = 715.7\\,\\text{K}$ (accept $715.7$ / $716$ / $715\\,\\text{K}$, min 3 sf).',
                zh: '统一单位求解：$T = 261.6 \\div 0.3655 = 716\\,\\text{K}$（$715.7 / 716 / 715\\,\\text{K}$ 均可）。',
              },
            ],
            examinerNote: {
              zh: '本题处于 $\\Delta H^{\\ominus} < 0, \\Delta S^{\\ominus} < 0$ 象限，故仅在 $T < 716\\,\\text{K}$ 的低温下可行，$716\\,\\text{K}$ 为最高可行温度。',
              en: 'Since both $\\Delta H^{\\ominus}$ and $\\Delta S^{\\ominus}$ are negative, the reaction is feasible only below $716\\,\\text{K}$ (maximum feasible temperature).',
            },
          },
        ],
      },
    ],
  },
};
