import type { ChapterData } from '../types/chemistry';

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
  cieTopic: 'CIE Topic 23',
  accent: 'energetics',
  title: {
    zh: '化学能量学',
    en: 'Chemical Energetics',
  },
  englishSubtitle: 'Lattice Energy, Born–Haber Cycles, Hydration, Entropy & Gibbs Free Energy',
  overview: {
    zh: '系统掌握 CIE 9701 Topic 23 核心热力学主线：从 {{term:lattice-energy|lattice energy}} 与 {{term:born-haber-cycle|Born–Haber cycle}} 量化离子晶格强度，经 {{term:enthalpy-of-hydration|enthalpy change of hydration}} 与 {{term:enthalpy-of-solution|enthalpy change of solution}} 推导第 2 族溶解度规律，最终以 {{term:entropy|entropy}} ($S$) 与 {{term:gibbs-free-energy|Gibbs free energy}} ($\\Delta G^\\ominus = \\Delta H^\\ominus - T\\Delta S^\\ominus$) 判定化学反应的温度可行性。',
    en: 'Master the thermodynamic core of CIE 9701 Topic 23: quantify ionic lattice strength via {{term:lattice-energy|lattice energy}} and {{term:born-haber-cycle|Born–Haber cycles}}, resolve Group 2 solubility trends through {{term:enthalpy-of-hydration|hydration}} and {{term:enthalpy-of-solution|solution}} cycles, and predict temperature-dependent feasibility with {{term:entropy|entropy}} ($S$) and {{term:gibbs-free-energy|Gibbs free energy}} ($\\Delta G^\\ominus = \\Delta H^\\ominus - T\\Delta S^\\ominus$).',
  },
  syllabusObjectives: [
    {
      zh: '23.1 准确定义并使用 {{term:enthalpy-of-atomisation|enthalpy change of atomisation}}、{{term:lattice-energy|lattice energy}} 及 {{term:first-electron-affinity|first electron affinity}}；构建并计算 +1/+2 阳离子与 −1/−2 阴离子的 {{term:born-haber-cycle|Born–Haber cycle}}。',
      en: '23.1 Define and apply {{term:enthalpy-of-atomisation|enthalpy change of atomisation}}, {{term:lattice-energy|lattice energy}}, and {{term:first-electron-affinity|first electron affinity}}; construct and solve {{term:born-haber-cycle|Born–Haber cycles}} for +1/+2 cations and −1/−2 anions.',
    },
    {
      zh: '23.2 定义 {{term:enthalpy-of-hydration|enthalpy change of hydration}} 与 {{term:enthalpy-of-solution|enthalpy change of solution}}，运用循环关系式解释离子电荷、半径及第 2 族硫酸盐/氢氧化物溶解度趋势。',
      en: '23.2 Define {{term:enthalpy-of-hydration|enthalpy change of hydration}} and {{term:enthalpy-of-solution|enthalpy change of solution}}, applying energy cycles to explain ionic charge/radius effects and Group 2 sulfate vs hydroxide solubility trends.',
    },
    {
      zh: '23.3 定义 {{term:entropy|entropy}} ($S$)，预测相变、升温及气体分子数变化引起的 $\\Delta S^\\ominus$ 符号，并依据标准摩尔熵 $S^\\ominus$ 精确计算 $\\Delta S^\\ominus$。',
      en: '23.3 Define {{term:entropy|entropy}} ($S$), predict the sign of $\\Delta S^\\ominus$ across phase changes, temperature shifts and gaseous mole changes, and calculate $\\Delta S^\\ominus$ from standard molar entropies $S^\\ominus$.',
    },
    {
      zh: '23.4 运用 $\\Delta G^\\ominus = \\Delta H^\\ominus - T\\Delta S^\\ominus$ 进行标准单位换算、反应可行性判定及临界温度 $T = \\Delta H^\\ominus / \\Delta S^\\ominus$ 求解。',
      en: '23.4 Apply $\\Delta G^\\ominus = \\Delta H^\\ominus - T\\Delta S^\\ominus$ with rigorous kJ/J unit conversion to determine feasibility and calculate crossover temperatures $T = \\Delta H^\\ominus / \\Delta S^\\ominus$.',
    },
  ],
  glossary: [
    {
      id: 'lattice-energy',
      en: 'lattice energy',
      zh: '晶格能',
      symbol: '\\Delta H_{\\text{latt}}^{\\ominus}',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '在标准状态下，由气态离子形成 1 mol 固态离子化合物时的焓变（CIE 定义恒为放热负值）。',
        en: 'The enthalpy change when 1 mole of an ionic solid is formed from its gaseous ions under standard conditions (always exothermic in CIE).',
      },
      examCue: {
        zh: '定义须明确写出 "1 mole of an ionic solid" 与 "from its gaseous ions"，始态为气态离子而非元素单质。',
        en: 'Specify "1 mole of an ionic solid" formed from "gaseous ions" (starting from gaseous ions rather than elements).',
      },
    },
    {
      id: 'enthalpy-of-atomisation',
      en: 'enthalpy change of atomisation',
      zh: '标准原子化焓',
      symbol: '\\Delta H_{\\text{at}}^{\\ominus}',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '在标准状态下，由处于标准态的单质生成 1 mol 气态原子时的焓变（恒为吸热正值）。',
        en: 'The enthalpy change when 1 mole of gaseous atoms is formed from its element in its standard state under standard conditions (always endothermic).',
      },
      examCue: {
        zh: '对双原子气体（如 Cl₂），$\\Delta H_{\\text{at}}^{\\ominus} = \\tfrac{1}{2} E(\\text{Cl–Cl})$；对固体单质 I₂(s)，还包含升华焓。',
        en: 'For gaseous diatomics like Cl₂, $\\Delta H_{\\text{at}}^{\\ominus} = \\tfrac{1}{2} E(\\text{Cl–Cl})$; for solid I₂(s), sublimation is also included.',
      },
    },
    {
      id: 'bond-dissociation-energy',
      en: 'bond dissociation energy',
      zh: '键离解能（键能）',
      symbol: 'E(\\text{X–X})',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '在气态下断裂 1 mol 特定共价键生成气态原子所需的能量。',
        en: 'The enthalpy change required to break 1 mole of a specific covalent bond in the gaseous state.',
      },
      examCue: {
        zh: '断裂 1 mol Cl₂(g) 生成 2 mol Cl(g)，故 $E(\\text{Cl–Cl}) = 2\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl})$；若题表给出键能，生成 2 mol Cl(g) 直接代入一次 $E(\\text{Cl–Cl})$ 即可。',
        en: 'Breaking 1 mol Cl₂(g) yields 2 mol Cl(g), so $E(\\text{Cl–Cl}) = 2\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl})$; substitute $E(\\text{Cl–Cl})$ once when forming 2 mol Cl(g).',
      },
    },
    {
      id: 'first-ionisation-energy',
      en: 'first ionisation energy',
      zh: '第一电离能',
      symbol: '\\text{IE}_1',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '从 1 mol 气态原子中移除 1 mol 电子生成 1 mol 气态 +1 价阳离子所需的能量。',
        en: 'The energy required to remove 1 mole of electrons from 1 mole of gaseous atoms to form 1 mole of gaseous 1+ ions.',
      },
      examCue: {
        zh: '对 +2 价阳离子（如 Mg²⁺），Born–Haber 循环必须同时计入 $\\text{IE}_1 + \\text{IE}_2$。',
        en: 'For +2 cations such as Mg²⁺, both $\\text{IE}_1$ and $\\text{IE}_2$ must be included in the Born–Haber cycle.',
      },
    },
    {
      id: 'first-electron-affinity',
      en: 'first electron affinity',
      zh: '第一电子亲和能',
      symbol: '\\text{EA}_1',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '标准状态下，1 mol 气态原子获得 1 mol 电子生成 1 mol 气态 −1 价阴离子时的焓变（通常为放热负值）。',
        en: 'The enthalpy change when 1 mole of electrons is gained by 1 mole of gaseous atoms to form 1 mole of gaseous 1− ions under standard conditions.',
      },
      examCue: {
        zh: '第 17 族 F 与第 16 族 O 因 2p 轨道体积小、电子间斥力大，其 $\\text{EA}_1$ 反常地比 Cl 和 S 更不放热。',
        en: 'F and O are anomalously less exothermic than Cl and S due to strong electron–electron repulsion in compact 2p shells.',
      },
    },
    {
      id: 'second-electron-affinity',
      en: 'second electron affinity',
      zh: '第二电子亲和能',
      symbol: '\\text{EA}_2',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '1 mol 气态 −1 价阴离子再获得 1 mol 电子生成 1 mol 气态 −2 价阴离子时的焓变（恒为吸热正值）。',
        en: 'The enthalpy change when 1 mole of electrons is added to 1 mole of gaseous 1− ions to form 1 mole of gaseous 2− ions (always endothermic).',
      },
      examCue: {
        zh: '必须写明：需吸收能量克服进入电子与负离子之间的静电排斥力（repulsion between incoming electron and negative ion）。',
        en: 'Always state that energy is required to overcome electrostatic repulsion between the incoming electron and the negative ion.',
      },
    },
    {
      id: 'enthalpy-of-formation',
      en: 'standard enthalpy change of formation',
      zh: '标准生成焓',
      symbol: '\\Delta H_{\\text{f}}^{\\ominus}',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '标准状态下，由处于标准态的组成元素生成 1 mol 化合物时的焓变。',
        en: 'The enthalpy change when 1 mole of a compound is formed from its constituent elements in their standard states under standard conditions.',
      },
      examCue: {
        zh: '处于最稳定标准态的单质（如 O₂(g)、K(s)）满足 $\\Delta H_{\\text{f}}^{\\ominus} = 0$，但其标准摩尔熵 $S^{\\ominus}$ 在 298 K 下恒为正值。',
        en: 'Elements in their standard states have $\\Delta H_{\\text{f}}^{\\ominus} = 0$, whereas their standard molar entropy $S^{\\ominus}$ is strictly positive at 298 K.',
      },
    },
    {
      id: 'born-haber-cycle',
      en: 'Born–Haber cycle',
      zh: '玻恩-哈伯循环',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '将离子化合物生成过程中的原子化、电离、电子亲和与晶格能通过盖斯定律串联起来的闭合热化学循环。',
        en: 'A closed Hess’s law energy cycle linking standard enthalpy of formation, atomisation, ionisation energies, electron affinities and lattice energy.',
      },
      examCue: {
        zh: '补全能级图时，每条能级线必须包含全部物种、化学计量数、电荷与物态符号 `(g)`/`(s)` 及电子 `e⁻`。',
        en: 'Every horizontal level must display all species, stoichiometric coefficients, charges, state symbols and any free electrons `e⁻`.',
      },
    },
    {
      id: 'charge-density',
      en: 'charge density',
      zh: '电荷密度',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '离子所带电荷与其离子半径（体积）之比，决定离子与异性离子或水偶极的静电吸引强度。',
        en: 'The ratio of ionic charge to ionic size (radius/volume), governing the strength of electrostatic attraction to oppositely charged ions or water dipoles.',
      },
      examCue: {
        zh: '半径越小、电荷越高 → 电荷密度越大 → 晶格能与水合焓均越放热（数值越负）。',
        en: 'Smaller radius and higher charge give higher charge density, making both $\\Delta H_{\\text{latt}}^{\\ominus}$ and $\\Delta H_{\\text{hyd}}^{\\ominus}$ more exothermic.',
      },
    },
    {
      id: 'ionic-radius',
      en: 'ionic radius',
      zh: '离子半径',
      symbol: 'r',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '离子在晶格或溶液中的有效半径；同族从上到下增大，同周期等电子阳离子（Na⁺ → Mg²⁺ → Al³⁺）逐渐减小。',
        en: 'The effective radius of an ion; increases down a group and decreases across isoelectronic cations (Na⁺ → Mg²⁺ → Al³⁺).',
      },
    },
    {
      id: 'electrostatic-attraction',
      en: 'electrostatic attraction',
      zh: '静电吸引力',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '异性电荷离子之间按库仑定律作用的吸引力，强度随电荷乘积增大而增强、随核间距增大而减弱。',
        en: 'The Coulombic attractive force between oppositely charged ions, increasing with ionic charge product and decreasing with interionic separation.',
      },
    },
    {
      id: 'enthalpy-of-hydration',
      en: 'enthalpy change of hydration',
      zh: '标准水合焓',
      symbol: '\\Delta H_{\\text{hyd}}^{\\ominus}',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '标准状态下，1 mol 特定气态离子溶于足量水形成无限稀释溶液时的焓变（恒为放热负值）。',
        en: 'The enthalpy change when 1 mole of specified gaseous ions dissolves in sufficient water to form an infinitely dilute solution (always exothermic).',
      },
      examCue: {
        zh: '计算多离子盐（如 MgCl₂）时，按化学式计量数累加各离子水合焓：$2\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Cl}^-)$。',
        en: 'Multiply each ion’s hydration enthalpy by its stoichiometric coefficient — e.g., $2\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Cl}^-)$ for MgCl₂.',
      },
    },
    {
      id: 'enthalpy-of-solution',
      en: 'enthalpy change of solution',
      zh: '标准溶解焓',
      symbol: '\\Delta H_{\\text{sol}}^{\\ominus}',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '标准状态下，1 mol 离子固体溶于足量水形成极稀溶液时的焓变（可正可负）。',
        en: 'The enthalpy change when 1 mole of an ionic solid dissolves in sufficient water to form a very dilute solution (may be exothermic or endothermic).',
      },
      examCue: {
        zh: '$\\Delta H_{\\text{sol}}^{\\ominus} = -\\Delta H_{\\text{latt}}^{\\ominus} + \\sum\\Delta H_{\\text{hyd}}^{\\ominus}$；越放热（或越不吸热）通常溶解度越高。',
        en: '$\\Delta H_{\\text{sol}}^{\\ominus} = -\\Delta H_{\\text{latt}}^{\\ominus} + \\sum\\Delta H_{\\text{hyd}}^{\\ominus}$; more exothermic values generally correspond to higher solubility.',
      },
    },
    {
      id: 'ion-dipole-attraction',
      en: 'ion–dipole attraction',
      zh: '离子-偶极相互作用',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '离子与极性水分子之间的静电吸引：水分子带 $\\delta^-$ 的氧原子指向阳离子，带 $\\delta^+$ 的氢原子指向阴离子。',
        en: 'Electrostatic attraction between ions and polar water molecules: $\\delta^-$ oxygen points toward cations while $\\delta^+$ hydrogen points toward anions.',
      },
    },
    {
      id: 'infinitely-dilute-solution',
      en: 'infinitely dilute solution',
      zh: '无限稀释溶液',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '溶质离子间距离足够远、再继续加水也不再产生任何额外热效应的极稀水溶液状态（符号 `(aq)`）。',
        en: 'A solution so dilute that ions are fully separated and adding further water causes no additional enthalpy change (denoted `(aq)`).',
      },
    },
    {
      id: 'entropy',
      en: 'entropy',
      zh: '熵',
      symbol: 'S',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '衡量给定体系中微观粒子及其能量的可能排列方式数目的热力学状态函数。',
        en: 'A measure of the number of possible arrangements of the particles and their energy in a given system.',
      },
      examCue: {
        zh: 'CIE 标准定义必须同时包含 "particles" 与 "energy" 两个关键词，仅写 "disorder" 常丢分。',
        en: 'CIE mark schemes specifically require both "particles" and "energy" — stating "disorder" alone risks losing the mark.',
      },
    },
    {
      id: 'standard-molar-entropy',
      en: 'standard molar entropy',
      zh: '标准摩尔熵',
      symbol: 'S^{\\ominus}',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '标准状态（298 K、101 kPa）下 1 mol 纯物质的绝对熵，单位为 $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$，恒为正值。',
        en: 'The absolute entropy of 1 mole of a substance in its standard state at 298 K and 101 kPa, in $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ (always positive).',
      },
    },
    {
      id: 'entropy-change',
      en: 'entropy change',
      zh: '熵变',
      symbol: '\\Delta S^{\\ominus}',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '化学反应或物理过程中产物总熵与反应物总熵之差：$\\Delta S^{\\ominus} = \\sum S^{\\ominus}(\\text{products}) - \\sum S^{\\ominus}(\\text{reactants})$。',
        en: 'The difference between total standard entropies of products and reactants: $\\Delta S^{\\ominus} = \\sum S^{\\ominus}(\\text{products}) - \\sum S^{\\ominus}(\\text{reactants})$.',
      },
      examCue: {
        zh: '代入 Gibbs 方程前务必除以 1000，将 $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ 换算为 $\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$。',
        en: 'Divide by 1000 to convert $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ into $\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$ before substituting into $\\Delta G^{\\ominus}$.',
      },
    },
    {
      id: 'gibbs-free-energy',
      en: 'Gibbs free energy change',
      zh: '吉布斯自由能变',
      symbol: '\\Delta G^{\\ominus}',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '综合体系焓变与熵变的热力学判据：$\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus}$；当 $\\Delta G^{\\ominus} \\le 0$ 时反应热力学可行。',
        en: 'The combined enthalpy–entropy criterion $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus}$; a reaction is thermodynamically feasible when $\\Delta G^{\\ominus} \\le 0$.',
      },
      examCue: {
        zh: '作 $\\Delta G^{\\ominus}$ 对 $T$ 直线图时，斜率 $= -\\Delta S^{\\ominus}$，纵截距 $= \\Delta H^{\\ominus}$，横截距为临界温度 $T = \\Delta H^{\\ominus}/\\Delta S^{\\ominus}$。',
        en: 'On a plot of $\\Delta G^{\\ominus}$ against $T$, gradient $= -\\Delta S^{\\ominus}$, y-intercept $= \\Delta H^{\\ominus}$, and x-intercept $= \\Delta H^{\\ominus}/\\Delta S^{\\ominus}$.',
      },
    },
    {
      id: 'thermodynamic-feasibility',
      en: 'thermodynamic feasibility',
      zh: '热力学可行性（自发性）',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '反应在给定温度下无需持续外界做功即可自发正向进行的趋势（$\\Delta G^{\\ominus} \\le 0$ 或 $\\Delta S_{\\text{total}}^{\\ominus} \\ge 0$）。',
        en: 'Whether a reaction is energetically capable of proceeding spontaneously at a given temperature ($\\Delta G^{\\ominus} \\le 0$, i.e. $\\Delta S_{\\text{total}}^{\\ominus} \\ge 0$).',
      },
      examCue: {
        zh: '热力学可行不等于反应速率快——若活化能 $E_{\\text{a}}$ 极高，反应在常温下可能呈动力学惰性。',
        en: 'Thermodynamic feasibility does not guarantee a measurable rate; a high activation energy $E_{\\text{a}}$ can render a feasible reaction kinetically inert.',
      },
    },
    {
      id: 'exothermic',
      en: 'exothermic',
      zh: '放热',
      symbol: '\\Delta H < 0',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '体系向环境释放热能的过程，产物总焓低于反应物，焓变为负值。',
        en: 'A process that transfers thermal energy from the system to the surroundings, giving a negative enthalpy change ($\\Delta H < 0$).',
      },
    },
    {
      id: 'endothermic',
      en: 'endothermic',
      zh: '吸热',
      symbol: '\\Delta H > 0',
      chapter: '13',
      category: 'energetics',
      definition: {
        zh: '体系从环境吸收热能的过程，产物总焓高于反应物，焓变为正值。',
        en: 'A process that absorbs thermal energy from the surroundings, giving a positive enthalpy change ($\\Delta H > 0$).',
      },
    },
  ],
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
        zh: '用 Born–Haber cycle 间接求解晶格能，掌握 EA₁/EA₂ 规律、F/O 反常与电荷/半径对晶格强度的控制机制。',
        en: 'Determine lattice energies indirectly via Born–Haber cycles; master EA₁/EA₂ trends, the F/O anomaly, and ionic charge/radius effects.',
      },
      estimatedMinutes: 25,
      blocks: [
        {
          type: 'prose',
          heading: {
            zh: '为什么晶格能必须通过 Born–Haber Cycle 间接求解？',
            en: 'Why Lattice Energy Requires a Born–Haber Cycle',
          },
          paragraphs: [
            {
              zh: '巨型三维离子晶体（如 $\\text{NaCl}$、$\\text{MgO}$）无法在量热计中由游离气态离子直接合成测热，因此必须借助 {{term:hess-law|Hess’s law}} 间接求解。',
              en: 'Giant ionic lattices such as $\\text{NaCl}$ and $\\text{MgO}$ cannot be assembled from isolated gaseous ions inside a calorimeter, so {{term:hess-law|Hess’s law}} provides the indirect route.',
            },
          ],
          bullets: [
            {
              zh: '**闭合热化学循环（{{term:born-haber-cycle|Born–Haber cycle}}）**：将可测得的 {{term:enthalpy-of-formation|standard enthalpy change of formation}} ($\\Delta H_{\\text{f}}^{\\ominus}$)、{{term:enthalpy-of-atomisation|enthalpy change of atomisation}} ($\\Delta H_{\\text{at}}^{\\ominus}$)、{{term:first-ionisation-energy|ionisation energy}} ($\\text{IE}$) 与 {{term:first-electron-affinity|electron affinity}} ($\\text{EA}$) 串联，精确反推 {{term:lattice-energy|lattice energy}} ($\\Delta H_{\\text{latt}}^{\\ominus}$)。',
              en: '**Closed {{term:born-haber-cycle|Born–Haber cycle}}**: Links measurable {{term:enthalpy-of-formation|formation}}, {{term:enthalpy-of-atomisation|atomisation}}, {{term:first-ionisation-energy|ionisation energies}}, and {{term:first-electron-affinity|electron affinities}} to determine {{term:lattice-energy|lattice energy}} ($\\Delta H_{\\text{latt}}^{\\ominus}$).',
            },
            {
              zh: '**CIE 放热符号约定**：$\\Delta H_{\\text{latt}}^{\\ominus}$ 严格定义为**气态离子形成 1 mol 离子固体**的过程，因此恒为 {{term:exothermic|exothermic}}（负值）；数值越负，离子键越强。',
              en: '**CIE exothermic convention**: $\\Delta H_{\\text{latt}}^{\\ominus}$ strictly refers to **forming** 1 mol of solid from gaseous ions, so it is always {{term:exothermic|exothermic}} (more negative = stronger ionic bonding).',
            },
          ],
        },
        {
          type: 'definition',
          id: 'def-13-at',
          term: 'Standard enthalpy change of atomisation',
          symbol: '\\Delta H_{\\text{at}}^{\\ominus}',
          en: 'The enthalpy change when 1 mole of gaseous atoms is formed from its element in its standard state under standard conditions (298 K, 101 kPa).',
          zh: '在 {{term:standard-conditions|standard conditions}} 下，由处于标准态的单质生成 1 mol 气态原子时的焓变（恒为 {{term:endothermic|endothermic}} 正值）。',
          keywords: ['1 mole of gaseous atoms', 'element in its standard state', 'standard conditions'],
          equationTex: '\\text{Na(s)} \\longrightarrow \\text{Na(g)} \\quad (\\Delta H_{\\text{at}}^{\\ominus} = +107\\,\\kJmol) \\qquad \\tfrac{1}{2}\\text{Cl}_2\\text{(g)} \\longrightarrow \\text{Cl(g)} \\quad (\\Delta H_{\\text{at}}^{\\ominus} = +121\\,\\kJmol)',
          examNote: {
            zh: '区分 {{term:enthalpy-of-atomisation|enthalpy of atomisation}} 与 {{term:bond-dissociation-energy|bond dissociation energy}}：对气态双原子分子，$\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl}) = \\tfrac{1}{2} E(\\text{Cl–Cl})$；对固体单质 $\\text{I}_2\\text{(s)}$，需先升华再断键：$\\Delta H_{\\text{at}}^{\\ominus}(\\text{I}) = \\tfrac{1}{2}[\\Delta H_{\\text{sub}}^{\\ominus}(\\text{I}_2) + E(\\text{I–I})]$。',
            en: 'Distinguish {{term:enthalpy-of-atomisation|atomisation}} from {{term:bond-dissociation-energy|bond energy}}: for gaseous $\\text{Cl}_2$, $\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl}) = \\tfrac{1}{2}E(\\text{Cl–Cl})$; for solid $\\text{I}_2\\text{(s)}$, sublimation enthalpy must also be supplied before bond cleavage.',
          },
        },
        {
          type: 'definition',
          id: 'def-13-latt',
          term: 'Lattice energy',
          symbol: '\\Delta H_{\\text{latt}}^{\\ominus}',
          en: 'The enthalpy change when 1 mole of an ionic solid is formed from its gaseous ions under standard conditions (298 K, 101 kPa).',
          zh: '在 {{term:standard-conditions|standard conditions}} 下，由气态离子形成 1 mol 固态离子化合物时的焓变（恒为负值）。',
          keywords: ['1 mole of an ionic solid', 'gaseous ions', 'standard conditions'],
          equationTex: '\\text{Mg}^{2+}\\text{(g)} + 2\\text{Cl}^{-}\\text{(g)} \\longrightarrow \\text{MgCl}_2\\text{(s)} \\qquad \\Delta H_{\\text{latt}}^{\\ominus} = -2520\\,\\kJmol',
          examNote: {
            zh: 'CIE 判分关键：缺 "1 mole" 或将 "gaseous ions" 错写为 "elements" 将直接丢失 1 分。',
            en: 'Examiners penalise omitting "1 mole" or writing "elements" instead of "gaseous ions".',
          },
        },
        {
          type: 'definition',
          id: 'def-13-ea1',
          term: 'First electron affinity',
          symbol: '\\text{EA}_1',
          en: 'The enthalpy change when 1 mole of electrons is gained by 1 mole of gaseous atoms to form 1 mole of gaseous 1− ions under standard conditions.',
          zh: '在 {{term:standard-conditions|standard conditions}} 下，1 mol 气态原子获得 1 mol 电子生成 1 mol 气态 −1 价阴离子时的焓变。',
          keywords: ['1 mole of electrons', '1 mole of gaseous atoms', '1 mole of gaseous 1− ions', 'standard conditions'],
          equationTex: '\\text{O(g)} + \\text{e}^- \\longrightarrow \\text{O}^-\\text{(g)}\\ (\\text{EA}_1 = -141\\,\\kJmol) \\qquad \\text{O}^-\\text{(g)} + \\text{e}^- \\longrightarrow \\text{O}^{2-}\\text{(g)}\\ (\\text{EA}_2 = +798\\,\\kJmol)',
          examNote: {
            zh: '{{term:first-electron-affinity|First electron affinity}} 通常放热（核电荷吸引外来电子）；{{term:second-electron-affinity|second electron affinity}} ($\\text{EA}_2$) **恒为吸热**，因为必须吸收能量克服外来电子与负离子（如 $\\text{O}^-$、$\\text{S}^-$）之间的静电排斥力。',
            en: '{{term:first-electron-affinity|First electron affinity}} is typically exothermic (nuclear attraction for the incoming electron); {{term:second-electron-affinity|second electron affinity}} ($\\text{EA}_2$) is **always endothermic** because energy must be supplied to overcome electrostatic repulsion between the incoming electron and the negative ion.',
          },
        },
        {
          type: 'prose',
          heading: {
            zh: '电子亲和能周期规律、F/O 反常与晶格能影响因素',
            en: 'Electron Affinity Trends, the F/O Anomaly & Factors Governing Lattice Energy',
          },
          paragraphs: [
            {
              zh: '电子亲和能与晶格能的递变均由核电荷、原子/离子尺寸与静电相互作用共同决定：',
              en: 'Both electron affinity and lattice energy trends follow directly from nuclear/ionic charge, size, and electrostatic interactions:',
            },
          ],
          bullets: [
            {
              zh: '**第 16、17 族 $\\text{EA}_1$ 递变**：沿族向下（$\\text{Cl} \\to \\text{Br} \\to \\text{I}$、$\\text{S} \\to \\text{Se} \\to \\text{Te}$），半径与内层屏蔽（shielding）增大，核对外来电子吸引减弱，$\\text{EA}_1$ **更不放热（less negative）**；同周期向右（$\\text{S} \\to \\text{Cl}$）核电荷升高、半径缩小，$\\text{EA}_1$ 更放热。',
              en: '**Group 16 & 17 $\\text{EA}_1$ trend**: Down a group ($\\text{Cl} \\to \\text{Br} \\to \\text{I}$, $\\text{S} \\to \\text{Se} \\to \\text{Te}$), larger radius and shielding weaken nuclear attraction so $\\text{EA}_1$ becomes **less exothermic**; across a period ($\\text{S} \\to \\text{Cl}$), higher nuclear charge makes $\\text{EA}_1$ more exothermic.',
            },
            {
              zh: '**第二周期 F / O 反常**：$\\text{F}$ ($-328$) 比 $\\text{Cl}$ ($-349$) 更不放热，$\\text{O}$ ($-141$) 弱于 $\\text{S}$ ($-200\\,\\text{kJ\\,mol}^{-1}$)，源于紧凑 2p 轨道内强烈的电子-电子排斥（inter-electronic repulsion）。',
              en: '**Period 2 F / O anomaly**: $\\text{F}$ ($-328$) is less exothermic than $\\text{Cl}$ ($-349$) and $\\text{O}$ ($-141$) less than $\\text{S}$ ($-200\\,\\text{kJ\\,mol}^{-1}$) because compact 2p valence shells create strong inter-electronic repulsion.',
            },
            {
              zh: '**因素 1 — {{term:ionic-radius|Ionic radius}}**：电荷相同时，离子半径越小，核间距越短、{{term:charge-density|charge density}} 越高、{{term:electrostatic-attraction|electrostatic attraction}} 越强，晶格能越放热（$|\\text{NaCl}| > |\\text{KCl}| > |\\text{RbCl}|$）。',
              en: '**Factor 1 — {{term:ionic-radius|Ionic radius}}**: Smaller ions pack closer with higher {{term:charge-density|charge density}} and stronger {{term:electrostatic-attraction|electrostatic attraction}}, making $\\Delta H_{\\text{latt}}^{\\ominus}$ more exothermic ($|\\text{NaCl}| > |\\text{KCl}|$).',
            },
            {
              zh: '**因素 2 — 离子电荷（Ionic charge）**：电荷乘积 $|z_+ z_-|$ 增大使库仑吸引急剧增强（$+2/-2$ 的 $\\text{MgO}$ 为 $-3842$，接近 $+1/-1$ 的 $\\text{NaCl}$ $-786\\,\\text{kJ\\,mol}^{-1}$ 的 5 倍）。',
              en: '**Factor 2 — Ionic charge**: Higher charge product $|z_+ z_-|$ steeply raises Coulombic attraction ($\\text{MgO}$ at $-3842$ vs $\\text{NaCl}$ at $-786\\,\\text{kJ\\,mol}^{-1}$).',
            },
            {
              zh: '**实验值 vs 纯离子理论值（共价性判据）**：当实验 {{term:born-haber-cycle|Born–Haber cycle}} 测得的 $|\\Delta H_{\\text{latt}}^{\\ominus}|$ 明显高于纯离子理论值时，表明高电荷密度阳离子极化（polarisation）了阴离子电子云，引入了额外的共价成分（covalent character）。',
              en: '**Experimental vs theoretical $\\Delta H_{\\text{latt}}^{\\ominus}$ (covalent character)**: Experimental {{term:born-haber-cycle|Born–Haber}} $|\\Delta H_{\\text{latt}}^{\\ominus}|$ values exceeding the purely ionic theoretical model signal extra covalent character from cation polarisation of the anion.',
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
              { zh: 'F 原子过小，2p 电子间斥力导致反常偏小', en: 'Compact 2p shell in F causes strong repulsion anomaly' },
            ],
            [
              { zh: '$\\text{Cl} \\to \\text{Br} \\to \\text{I}$', en: '$\\text{Cl} \\to \\text{Br} \\to \\text{I}$' },
              { zh: 'Group 17 $\\text{EA}_1$', en: 'Group 17 $\\text{EA}_1$' },
              { zh: '$-349 \\to -325 \\to -295$', en: '$-349 \\to -325 \\to -295$' },
              { zh: '半径与屏蔽递增，核吸引力减弱，渐趋不放热', en: 'Increasing radius and shielding reduce nuclear attraction' },
            ],
            [
              { zh: '$\\text{O}^- \\to \\text{O}^{2-}$ / $\\text{S}^- \\to \\text{S}^{2-}$', en: '$\\text{O}^- \\to \\text{O}^{2-}$ / $\\text{S}^- \\to \\text{S}^{2-}$' },
              { zh: 'Group 16 $\\text{EA}_2$', en: 'Group 16 $\\text{EA}_2$' },
              { zh: '$+798$ / $+640$', en: '$+798$ / $+640$' },
              { zh: '克服负离子与外来电子排斥，恒为显著吸热', en: 'Always strongly endothermic due to anion–electron repulsion' },
            ],
            [
              { zh: '$\\text{NaCl}$ / $\\text{KCl}$', en: '$\\text{NaCl}$ / $\\text{KCl}$' },
              { zh: '$+1 / -1$ $\\Delta H_{\\text{latt}}^{\\ominus}$', en: '$+1 / -1$ $\\Delta H_{\\text{latt}}^{\\ominus}$' },
              { zh: '$-786$ / $-711$', en: '$-786$ / $-711$' },
              { zh: '$r(\\text{K}^+) > r(\\text{Na}^+)$，电荷密度下降，晶格能变弱', en: 'Larger $\\text{K}^+$ lowers charge density, weakening lattice' },
            ],
            [
              { zh: '$\\text{MgCl}_2$ / $\\text{MgO}$', en: '$\\text{MgCl}_2$ / $\\text{MgO}$' },
              { zh: '$+2/-1$ vs $+2/-2$', en: '$+2/-1$ vs $+2/-2$' },
              { zh: '$-2520$ / $-3842$', en: '$-2520$ / $-3842$' },
              { zh: '高电荷与小半径叠加强化静电吸引，高熔点根源', en: 'Doubly charged, small ions produce intense Coulombic attraction' },
            ],
          ],
        },
        {
          type: 'diagram',
          diagramId: 'lattice-charge-density',
          caption: {
            zh: '高电荷密度离子（如 $\\text{Mg}^{2+}/\\text{O}^{2-}$）核间距更短且电荷乘积达 4 倍，$|\\Delta H_{\\text{latt}}^{\\ominus}|$ 约为 $\\text{NaCl}$ 的 5 倍。',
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
            zh: '① **计量数乘数**：$\\text{MgCl}_2$ 乘 $2\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl})$ 与 $2\\text{EA}_1(\\text{Cl})$；$\\text{K}_2\\text{S}$ 乘 $2\\Delta H_{\\text{at}}^{\\ominus}(\\text{K})$ 与 $2\\text{IE}_1(\\text{K})$。② **键能换算**：若给定 $E(\\text{Cl–Cl}) = +242$ 而非 $\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl}) = +121$，生成 $2\\text{Cl(g)}$ 直接代入一次 $+242$。③ **物态与电荷守恒**：每条能级线均标明 `(s)`/`(g)` 与平衡电子 `e⁻`（如 `2K⁺(g) + S(g) + 2e⁻`）。',
            en: '(1) **Stoichiometric multipliers**: Use $2\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl})$ and $2\\text{EA}_1(\\text{Cl})$ for $\\text{MgCl}_2$; use $2\\Delta H_{\\text{at}}^{\\ominus}(\\text{K})$ and $2\\text{IE}_1(\\text{K})$ for $\\text{K}_2\\text{S}$. (2) **Bond energy vs atomisation**: When $E(\\text{Cl–Cl}) = +242$ is given instead of $\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl})$, add $+242$ once for $\\text{Cl}_2\\text{(g)} \\to 2\\text{Cl(g)}$. (3) **State symbols & electrons**: Show `(s)`/`(g)` and charge-balanced electrons `e⁻` on every level.',
          },
          equationTex: '\\Delta H_{\\text{f}}^{\\ominus} = \\sum \\Delta H_{\\text{at}}^{\\ominus} + \\sum \\text{IE} + \\sum \\text{EA} + \\Delta H_{\\text{latt}}^{\\ominus}',
        },
        {
          type: 'lab',
          labId: 'born-haber',
          caption: {
            zh: '切换 NaCl / MgCl₂ / MgO / Na₂O 逐步播放能级跃迁，注意 MgO 与 Na₂O 中吸热 EA₂ 的逆向折返，并开启 Paper 4 测验模式训练能级物种填空。',
            en: 'Step through NaCl, MgCl₂, MgO and Na₂O energy-level transitions — observe the endothermic EA₂ reversal in oxides and toggle Paper 4 Quiz Mode to practise species labelling.',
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
            zh: '根据下列 CIE 标准热力学数据（单位 $\\text{kJ\\,mol}^{-1}$），运用 {{term:born-haber-cycle|Born–Haber cycle}} 计算 $\\text{MgCl}_2\\text{(s)}$ 的 {{term:lattice-energy|lattice energy}} $\\Delta H_{\\text{latt}}^{\\ominus}$。',
            en: 'Using the standard enthalpy data below (in $\\text{kJ\\,mol}^{-1}$), calculate the {{term:lattice-energy|lattice energy}} $\\Delta H_{\\text{latt}}^{\\ominus}$ of $\\text{MgCl}_2\\text{(s)}$.',
          },
          givenTex: '\\Delta H_{\\text{f}}^{\\ominus}(\\text{MgCl}_2) = -642,\\; \\Delta H_{\\text{at}}^{\\ominus}(\\text{Mg}) = +148,\\; \\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl}) = +121,\\; \\text{IE}_1(\\text{Mg}) = +736,\\; \\text{IE}_2(\\text{Mg}) = +1450,\\; \\text{EA}_1(\\text{Cl}) = -349',
          steps: [
            {
              label: { zh: '写出生成焓与晶格能基准方程', en: 'Write formation and lattice equations' },
              explanation: {
                zh: '先固定闭合循环的起点（标准态单质）与终点（1 mol 离子固体），确保两摩尔氯原子均被计入。',
                en: 'Anchor the cycle between constituent elements in standard states and 1 mol of solid ionic lattice.',
              },
              mathTex: '\\text{Mg(s)} + \\text{Cl}_2\\text{(g)} \\xrightarrow{\\Delta H_{\\text{f}}^{\\ominus}} \\text{MgCl}_2\\text{(s)} \\qquad \\text{Mg}^{2+}\\text{(g)} + 2\\text{Cl}^{-}\\text{(g)} \\xrightarrow{\\Delta H_{\\text{latt}}^{\\ominus}} \\text{MgCl}_2\\text{(s)}',
            },
            {
              label: { zh: '沿间接路径累加原子化、电离与电子亲和步骤', en: 'Sum the indirect route (atomisation, IE and EA)' },
              explanation: {
                zh: '注意 $\\text{Cl}_2\\text{(g)} \\to 2\\text{Cl(g)}$ 产生 2 mol 气态氯原子，因此 $\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl})$ 与 $\\text{EA}_1(\\text{Cl})$ 均须乘以 2；$\\text{Mg}$ 失去两个电子需计入 $\\text{IE}_1 + \\text{IE}_2$。',
                en: 'Multiply both $\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl})$ and $\\text{EA}_1(\\text{Cl})$ by 2 for the two chloride ions, and sum both $\\text{IE}_1$ and $\\text{IE}_2$ for $\\text{Mg}^{2+}$.',
              },
              mathTex: '\\Delta H_{\\text{f}}^{\\ominus} = \\Delta H_{\\text{at}}^{\\ominus}(\\text{Mg}) + 2\\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl}) + \\text{IE}_1(\\text{Mg}) + \\text{IE}_2(\\text{Mg}) + 2\\text{EA}_1(\\text{Cl}) + \\Delta H_{\\text{latt}}^{\\ominus}',
            },
            {
              label: { zh: '代入数值并移项求解', en: 'Substitute values and solve for lattice energy' },
              explanation: {
                zh: '先合并气态离子形成总焓变，再与 $\\Delta H_{\\text{f}}^{\\ominus}$ 相减并核查负号与量级。',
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
            zh: '若漏乘 $2 \\times \\text{EA}_1(\\text{Cl})$ 或 $2 \\times \\Delta H_{\\text{at}}^{\\ominus}(\\text{Cl})$，结果会偏离数百 $\\text{kJ\\,mol}^{-1}$；$+2/-1$ 卤化物的晶格能通常落在 $-2000$ 至 $-2900\\,\\text{kJ\\,mol}^{-1}$ 区间，可用来快速验算。',
            en: 'Forgetting the $\\times 2$ multiplier on Cl shifts the answer by hundreds of $\\text{kJ\\,mol}^{-1}$. A quick sanity check: $+2/-1$ halides typically lie around $-2000$ to $-2900\\,\\text{kJ\\,mol}^{-1}$.',
          },
        },
        {
          type: 'checkpoint',
          id: 'chk-13-1',
          question: {
            zh: '关于 {{term:second-electron-affinity|second electron affinity}} ($\\text{EA}_2$) 及 {{term:lattice-energy|lattice energy}}，下列哪项表述完全正确？',
            en: 'Which statement regarding {{term:second-electron-affinity|second electron affinity}} ($\\text{EA}_2$) and {{term:lattice-energy|lattice energy}} is completely accurate?',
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
                zh: '$\\text{EA}_2(\\text{O})$ 为吸热（克服电子与 $\\text{O}^-$ 间的静电排斥），且 $\\text{MgO}$ 比 $\\text{NaCl}$ 具有更负的晶格能',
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
                zh: '晶格能定义为断裂 1 mol 离子晶体生成气态离子所吸收的能量，因此恒为正值',
                en: 'Lattice energy is defined in CIE as the energy absorbed to break 1 mol of solid into gaseous ions, so it is always positive',
              },
            },
          ],
          correctId: 'b',
          explanation: {
            zh: '正确答案为 **B**。向已带负电的 $\\text{O}^-$ 加入第二个电子必须克服静电排斥，故 $\\text{EA}_2 > 0$；$\\text{Mg}^{2+}$ 与 $\\text{O}^{2-}$ 电荷更高、半径更小，晶格能远比 $\\text{NaCl}$ 更负。C 忽略了氟 2p 电子间排斥反常；D 违背 CIE 定义（CIE 定义为成晶格过程，恒为负值）。',
            en: '**B** is correct. Adding an electron to $\\text{O}^-$ requires energy to overcome anion–electron repulsion ($\\text{EA}_2 > 0$), while doubly charged, smaller $\\text{Mg}^{2+}$ and $\\text{O}^{2-}$ yield a far more exothermic lattice energy than $\\text{NaCl}$. C misses the fluorine repulsion anomaly, and D reverses the CIE sign convention.',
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
      syllabusRefs: ['23.2.1', '23.2.2', '23.2.3', '23.2.4'],
      summary: {
        zh: '利用晶格能与水合能的竞争关系解析溶解热力学，精准掌握第 2 族硫酸盐与氢氧化物相反溶解度趋势的四分答题模板。',
        en: 'Resolve ionic dissolution through the competition between lattice breaking and ion hydration, mastering the opposing Group 2 sulfate and hydroxide trends.',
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
              zh: '按 {{term:hess-law|Hess’s law}}，离子固体的溶解可分解为两个相互抗衡的热力学步骤：',
              en: 'By {{term:hess-law|Hess’s law}}, dissolving an ionic solid partitions into two competing energetic steps:',
            },
          ],
          bullets: [
            {
              zh: '**第 1 步 — 拆散离子晶格（$-\\Delta H_{\\text{latt}}^{\\ominus} > 0$，{{term:endothermic|endothermic}}）**：吸收能量克服离子键，将晶体分离为游离气态离子。',
              en: '**Step 1 — Break the lattice ($-\\Delta H_{\\text{latt}}^{\\ominus} > 0$, {{term:endothermic|endothermic}})**: Supply energy to separate the ionic solid into gaseous ions.',
            },
            {
              zh: '**第 2 步 — 气态离子水合（$\\sum \\Delta H_{\\text{hyd}}^{\\ominus} < 0$，{{term:exothermic|exothermic}}）**：极性水分子与离子形成 {{term:ion-dipole-attraction|ion–dipole attraction}}（$\\delta^-$ 氧指向阳离子，$\\delta^+$ 氢指向阴离子），释放水合能。',
              en: '**Step 2 — Hydrate gaseous ions ($\\sum \\Delta H_{\\text{hyd}}^{\\ominus} < 0$, {{term:exothermic|exothermic}})**: Form {{term:ion-dipole-attraction|ion–dipole attractions}} ($\\delta^-$ oxygen to cations; $\\delta^+$ hydrogen to anions), releasing energy.',
            },
          ],
        },
        {
          type: 'definition',
          id: 'def-13-hyd',
          term: 'Standard enthalpy change of hydration',
          symbol: '\\Delta H_{\\text{hyd}}^{\\ominus}',
          en: 'The enthalpy change when 1 mole of specified gaseous ions dissolves in sufficient water to form an infinitely dilute solution under standard conditions.',
          zh: '在 {{term:standard-conditions|standard conditions}} 下，1 mol 特定气态离子溶于足量水形成 {{term:infinitely-dilute-solution|infinitely dilute solution}} 时的焓变（恒为负值）。',
          keywords: ['1 mole', 'gaseous ions', 'sufficient water', 'infinitely dilute solution'],
          equationTex: '\\text{Ca}^{2+}\\text{(g)} + \\text{aq} \\longrightarrow \\text{Ca}^{2+}\\text{(aq)} \\qquad \\Delta H_{\\text{hyd}}^{\\ominus} = -1650\\,\\kJmol',
          examNote: {
            zh: '与晶格能相同，离子电荷越高、{{term:ionic-radius|ionic radius}} 越小，{{term:charge-density|charge density}} 越高，与水分子的 {{term:ion-dipole-attraction|ion–dipole attraction}} 越强，$\\Delta H_{\\text{hyd}}^{\\ominus}$ 越放热（如 $|\\text{Al}^{3+}| > |\\text{Mg}^{2+}| > |\\text{Na}^+|$）。',
            en: 'Higher ionic charge and smaller {{term:ionic-radius|ionic radius}} raise {{term:charge-density|charge density}}, strengthening {{term:ion-dipole-attraction|ion–dipole attraction}} to water and making $\\Delta H_{\\text{hyd}}^{\\ominus}$ more exothermic ($|\\text{Al}^{3+}| > |\\text{Mg}^{2+}| > |\\text{Na}^+|$).',
          },
        },
        {
          type: 'definition',
          id: 'def-13-sol',
          term: 'Standard enthalpy change of solution',
          symbol: '\\Delta H_{\\text{sol}}^{\\ominus}',
          en: 'The enthalpy change when 1 mole of an ionic solid dissolves in sufficient water to form a very dilute solution under standard conditions.',
          zh: '在 {{term:standard-conditions|standard conditions}} 下，1 mol 离子固体溶于足量水形成极稀溶液时的焓变（可放热或吸热）。',
          keywords: ['1 mole of an ionic solid', 'sufficient water', 'very dilute solution', 'standard conditions'],
          equationTex: '\\text{MgCl}_2\\text{(s)} + \\text{aq} \\longrightarrow \\text{Mg}^{2+}\\text{(aq)} + 2\\text{Cl}^{-}\\text{(aq)} \\qquad \\Delta H_{\\text{sol}}^{\\ominus} = -155\\,\\kJmol',
          examNote: {
            zh: '经验判据：$\\Delta H_{\\text{sol}}^{\\ominus}$ 为负值或很小的正值（如 $\\text{NaCl}$ 为 $+4\\,\\text{kJ\\,mol}^{-1}$）时盐通常易溶；若为较大正值则通常难溶。',
            en: 'Salts with negative or slightly positive $\\Delta H_{\\text{sol}}^{\\ominus}$ (e.g., $\\text{NaCl}$, $+4\\,\\text{kJ\\,mol}^{-1}$) are generally soluble; strongly endothermic values usually indicate low solubility.',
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
              note: { zh: '阴离子水合焓务必乘以 2', en: 'Multiply anion hydration enthalpy by 2' },
            },
          ],
        },
        {
          type: 'diagram',
          diagramId: 'hydration-shell',
          caption: {
            zh: '水分子偶极定向形成水合壳层（$\\delta^-\\,\\text{O}$ 朝向阳离子、$\\delta^+\\,\\text{H}$ 朝向阴离子），右侧 Hess 三角直接给出 $\\Delta H_{\\text{sol}}^{\\ominus} = -\\Delta H_{\\text{latt}}^{\\ominus} + \\sum\\Delta H_{\\text{hyd}}^{\\ominus}$。',
            en: 'Oriented water dipoles form ion–dipole hydration shells ($\\delta^-\\,\\text{O}$ towards cations, $\\delta^+\\,\\text{H}$ towards anions), linked by the Hess solution triangle.',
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
                  zh: '**大阴离子**：$\\text{SO}_4^{2-}$（$r \\approx 242\\,\\text{pm}$）使 $(r_+ + r_-)$ 相对变化小。',
                  en: '**Large anion**: $\\text{SO}_4^{2-}$ ($r \\approx 242\\,\\text{pm}$) dampens fractional change in $(r_+ + r_-)$.',
                },
                {
                  zh: '**共同方向**：$\\Delta H_{\\text{latt}}^{\\ominus}$ 与 $\\Delta H_{\\text{hyd}}^{\\ominus}$ 均变得**更不放热**（less exothermic）。',
                  en: '**Shared direction**: Both $\\Delta H_{\\text{latt}}^{\\ominus}$ and $\\Delta H_{\\text{hyd}}^{\\ominus}$ become **less exothermic**.',
                },
                {
                  zh: '**主导变化项**：$\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{M}^{2+})$ 下降幅度更大（**水合焓占主导**，$\\Delta H_{\\text{latt}}^{\\ominus}$ 变化小）。',
                  en: '**Dominant term**: $\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{M}^{2+})$ drops more (**hydration dominates**; $\\Delta H_{\\text{latt}}^{\\ominus}$ changes less).',
                },
                {
                  zh: '**净结果**：$\\Delta H_{\\text{sol}}^{\\ominus}$ 更吸热（$-91 \\to +26\\,\\text{kJ\\,mol}^{-1}$），$\\text{MgSO}_4 > \\text{CaSO}_4 > \\text{SrSO}_4 > \\text{BaSO}_4$。',
                  en: '**Net result**: $\\Delta H_{\\text{sol}}^{\\ominus}$ turns more endothermic ($-91 \\to +26\\,\\text{kJ\\,mol}^{-1}$): $\\text{MgSO}_4 > \\text{CaSO}_4 > \\text{SrSO}_4 > \\text{BaSO}_4$.',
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
                  zh: '**共同方向**：$\\Delta H_{\\text{latt}}^{\\ominus}$ 与 $\\Delta H_{\\text{hyd}}^{\\ominus}$ 均变得**更不放热**（less exothermic）。',
                  en: '**Shared direction**: Both $\\Delta H_{\\text{latt}}^{\\ominus}$ and $\\Delta H_{\\text{hyd}}^{\\ominus}$ become **less exothermic**.',
                },
                {
                  zh: '**主导变化项**：$\\Delta H_{\\text{latt}}^{\\ominus}$ 下降幅度更大（**晶格能占主导**，$\\Delta H_{\\text{hyd}}^{\\ominus}$ 变化小）。',
                  en: '**Dominant term**: $\\Delta H_{\\text{latt}}^{\\ominus}$ drops more (**lattice energy dominates**; $\\Delta H_{\\text{hyd}}^{\\ominus}$ changes less).',
                },
                {
                  zh: '**净结果**：$\\Delta H_{\\text{sol}}^{\\ominus}$ 更放热（$+3 \\to -52\\,\\text{kJ\\,mol}^{-1}$），$\\text{Mg(OH)}_2 < \\text{Ca(OH)}_2 < \\text{Sr(OH)}_2 < \\text{Ba(OH)}_2$。',
                  en: '**Net result**: $\\Delta H_{\\text{sol}}^{\\ominus}$ turns more exothermic ($+3 \\to -52\\,\\text{kJ\\,mol}^{-1}$): $\\text{Mg(OH)}_2 < \\text{Ca(OH)}_2 < \\text{Sr(OH)}_2 < \\text{Ba(OH)}_2$.',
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
                zh: '沿族向下 $r_+\\uparrow$、{{term:charge-density|charge density}} $\\downarrow$。',
                en: 'Down Group 2, $r_+\\uparrow$ and {{term:charge-density|charge density}} $\\downarrow$.',
              },
            },
            {
              label: { zh: '两项焓变同向减弱', en: 'Both Enthalpies Less Exothermic' },
              detail: {
                zh: '$\\Delta H_{\\text{latt}}^{\\ominus}$ 与 $\\Delta H_{\\text{hyd}}^{\\ominus}$ **均更不放热（less exothermic）**。',
                en: 'Both $\\Delta H_{\\text{latt}}^{\\ominus}$ and $\\Delta H_{\\text{hyd}}^{\\ominus}$ become **less exothermic / less negative**.',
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
                zh: '硫酸盐 $\\Delta H_{\\text{sol}}^{\\ominus}$ 更吸热（溶解度 $\\downarrow$）；氢氧化物更放热（溶解度 $\\uparrow$）。',
                en: 'Sulfates: $\\Delta H_{\\text{sol}}^{\\ominus}$ more endothermic ($\\downarrow$); hydroxides: more exothermic ($\\uparrow$).',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'exam-tip',
          title: {
            zh: 'CIE 精准措辞准则：始终使用 Exothermic / Endothermic 描述负焓变',
            en: 'CIE Precision Rule: Always Use Exothermic / Endothermic Wording',
          },
          body: {
            zh: '由于晶格能与水合焓均为负值，作答时直接写出 **less exothermic / less negative** 与 **more endothermic / more exothermic**，让每条热力学变化方向在正负号语义上完全无歧义。',
            en: 'Because lattice and hydration enthalpies are negative, state **less exothermic / less negative** and **more endothermic / more exothermic** verbatim so every sign direction is unambiguous.',
          },
        },
        {
          type: 'lab',
          labId: 'hydration-solution',
          caption: {
            zh: '在真实盐库中依次点击 MgSO₄ → CaSO₄ → SrSO₄ → BaSO₄ 与 Mg(OH)₂ → Ba(OH)₂ 对比三角循环箭头，再切换至电荷/半径沙盒检验大阴离子与小阴离子的敏感度差异。',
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
            zh: '已知 $\\text{MgCl}_2\\text{(s)}$ 的 {{term:lattice-energy|lattice energy}} 为 $-2493\\,\\text{kJ\\,mol}^{-1}$，$\\text{Mg}^{2+}$ 与 $\\text{Cl}^-$ 的 {{term:enthalpy-of-hydration|enthalpy change of hydration}} 分别为 $-1920$ 与 $-364\\,\\text{kJ\\,mol}^{-1}$。计算 $\\Delta H_{\\text{sol}}^{\\ominus}(\\text{MgCl}_2)$。',
            en: 'Given $\\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgCl}_2) = -2493\\,\\text{kJ\\,mol}^{-1}$, $\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Mg}^{2+}) = -1920\\,\\text{kJ\\,mol}^{-1}$, and $\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Cl}^-) = -364\\,\\text{kJ\\,mol}^{-1}$, calculate $\\Delta H_{\\text{sol}}^{\\ominus}(\\text{MgCl}_2)$.',
          },
          steps: [
            {
              label: { zh: '写出盖斯循环关系式', en: 'Write the Hess’s law cycle equation' },
              explanation: {
                zh: '由气态离子直接水合的焓变等于先形成晶格再溶解的焓变之和。',
                en: 'Direct hydration from gaseous ions equals lattice formation followed by dissolution.',
              },
              mathTex: '\\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgCl}_2) + \\Delta H_{\\text{sol}}^{\\ominus}(\\text{MgCl}_2) = \\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Mg}^{2+}) + 2\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Cl}^-)',
            },
            {
              label: { zh: '计算总水合焓（含 2 mol 氯离子）', en: 'Calculate total hydration enthalpy (including 2 mol Cl⁻)' },
              explanation: {
                zh: '将 $\\text{Cl}^-$ 水合焓乘以 2 后与 $\\text{Mg}^{2+}$ 水合焓相加。',
                en: 'Multiply $\\Delta H_{\\text{hyd}}^{\\ominus}(\\text{Cl}^-)$ by 2 before summing with $\\text{Mg}^{2+}$.',
              },
              mathTex: '\\sum \\Delta H_{\\text{hyd}}^{\\ominus} = -1920 + 2(-364) = -1920 - 728 = -2648\\,\\kJmol',
            },
            {
              label: { zh: '代入求解溶解焓', en: 'Solve for enthalpy change of solution' },
              explanation: {
                zh: '移项时注意拆晶格项为 $-\\Delta H_{\\text{latt}}^{\\ominus} = +2493\\,\\text{kJ\\,mol}^{-1}$。',
                en: 'Note that breaking the lattice contributes $-\\Delta H_{\\text{latt}}^{\\ominus} = +2493\\,\\text{kJ\\,mol}^{-1}$.',
              },
              mathTex: '\\Delta H_{\\text{sol}}^{\\ominus} = -(-2493) + (-2648) = +2493 - 2648 = -155\\,\\kJmol',
            },
          ],
          finalAnswer: {
            zh: '$\\Delta H_{\\text{sol}}^{\\ominus}(\\text{MgCl}_2) = -155\\,\\text{kJ\\,mol}^{-1}$（显著放热，易溶于水）',
            en: '$\\Delta H_{\\text{sol}}^{\\ominus}(\\text{MgCl}_2) = -155\\,\\text{kJ\\,mol}^{-1}$ (strongly exothermic, highly soluble)',
          },
          trapNote: {
            zh: '数据来源说明：13.1 节 Born–Haber 数据表求得 $\\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgCl}_2) = -2520\\,\\text{kJ\\,mol}^{-1}$，本例使用 9701/42/O/N/24 Q2 水合-溶解数据表（$-2493\\,\\text{kJ\\,mol}^{-1}$），约 $1\\%$ 差异源于不同实验循环数据来源。',
            en: 'Data note: the Born–Haber table in 13.1 yields $\\Delta H_{\\text{latt}}^{\\ominus}(\\text{MgCl}_2) = -2520\\,\\text{kJ\\,mol}^{-1}$, whereas this example uses the O/N 24 Q2 hydration table ($-2493\\,\\text{kJ\\,mol}^{-1}$); the ~1% offset reflects minor variation across experimental sources.',
          },
        },
        {
          type: 'checkpoint',
          id: 'chk-13-2',
          question: {
            zh: '为什么从 $\\text{Mg(OH)}_2$ 到 $\\text{Ba(OH)}_2$，第 2 族氢氧化物在水中的溶解度逐渐增大？',
            en: 'Why does the solubility of Group 2 hydroxides increase from $\\text{Mg(OH)}_2$ to $\\text{Ba(OH)}_2$?',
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
                zh: '$\\text{Ba}^{2+}$ 电荷密度高于 $\\text{Mg}^{2+}$，能形成更强的离子-偶极键',
                en: '$\\text{Ba}^{2+}$ has a higher charge density than $\\text{Mg}^{2+}$, forming stronger ion–dipole bonds',
              },
            },
          ],
          correctId: 'b',
          explanation: {
            zh: '正确答案为 **B**。由于 $\\text{OH}^-$ 半径较小，阳离子半径增大导致晶格能下降幅度超过水合焓下降幅度（$\\Delta H_{\\text{latt}}^{\\ominus}$ 占主导），因此 $\\Delta H_{\\text{sol}}^{\\ominus}$ 变得更放热（或更不吸热），溶解度升高。C 描述的是第 2 族硫酸盐的趋势。',
            en: '**B** is correct. Because $\\text{OH}^-$ is a small anion, increasing cationic radius reduces $\\Delta H_{\\text{latt}}^{\\ominus}$ more steeply than $\\Delta H_{\\text{hyd}}^{\\ominus}$, making $\\Delta H_{\\text{sol}}^{\\ominus}$ more exothermic. Option C describes Group 2 sulfates instead.',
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
        zh: '从微观粒子与能量分布理解熵的本质，快速判断相变、溶解、升温与气体分子数变化的 ΔS⊖ 符号，并用 S⊖ 精确计算反应熵变。',
        en: 'Understand entropy as particle and energy dispersal, predict the sign of ΔS⊖ across phase and gas-mole changes, and compute ΔS⊖ from S⊖ tables.',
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
              zh: '$\\text{NH}_4\\text{NO}_3$ 溶解（$+26\\,\\text{kJ\\,mol}^{-1}$）与 $\\text{CaCO}_3$ 高温分解（$+178\\,\\text{kJ\\,mol}^{-1}$）虽为吸热过程，却能自发发生。',
              en: '$\\text{NH}_4\\text{NO}_3$ dissolution ($+26\\,\\text{kJ\\,mol}^{-1}$) and high-temperature $\\text{CaCO}_3$ decomposition ($+178\\,\\text{kJ\\,mol}^{-1}$) are endothermic yet spontaneous.',
            },
          ],
          bullets: [
            {
              zh: '**第二驱动力 — {{term:entropy|entropy}} ($S$)**：自然界同时趋向于使**粒子空间排布与能量量子分配方式数**最大化。',
              en: '**Second driving force — {{term:entropy|entropy}} ($S$)**: Nature also favours dispersing particles and energy across the greatest number of possible arrangements.',
            },
            {
              zh: '**298 K 下恒为正值**：包括 $\\text{O}_2\\text{(g)}$、$\\text{Ca(s)}$ 等单质在内，所有物质的 {{term:standard-molar-entropy|standard molar entropy}} ($S^{\\ominus}$) 均为正值（仅 $0\\,\\text{K}$ 完美晶体满足 $S = 0$）。',
              en: '**Strictly positive at 298 K**: Every substance — including elements like $\\text{O}_2\\text{(g)}$ and $\\text{Ca(s)}$ — has positive {{term:standard-molar-entropy|standard molar entropy}} $S^{\\ominus}$ ($S = 0$ only for a perfect crystal at $0\\,\\text{K}$).',
            },
          ],
        },
        {
          type: 'definition',
          id: 'def-13-entropy',
          term: 'Entropy',
          symbol: 'S',
          en: 'A measure of the number of possible arrangements of the particles and their energy in a given system.',
          zh: '衡量给定体系中微观粒子及其能量的可能排列方式数目的物理量，单位为 $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$。',
          keywords: ['number of possible arrangements', 'particles', 'energy', 'given system'],
          examNote: {
            zh: 'CIE 考官特别强调：定义中必须同时写出 **particles** 与 **energy**；仅写 "degree of disorder" 在近年真题中通常不足以拿满定义分。',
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
              label: { zh: '环境熵变', en: 'Surroundings Entropy Change' },
              tex: '\\Delta S_{\\text{surroundings}}^{\\ominus} = -\\frac{\\Delta H_{\\text{r}}^{\\ominus}}{T}',
              units: 'J K⁻¹ mol⁻¹',
              note: { zh: '$\\Delta H_{\\text{r}}^{\\ominus}$ 须乘 1000 化为 $\\text{J\\,mol}^{-1}$', en: 'Convert $\\Delta H_{\\text{r}}^{\\ominus}$ to $\\text{J\\,mol}^{-1}$ ($\\times 1000$)' },
            },
            {
              label: { zh: '总熵变判据', en: 'Total Entropy Criterion' },
              tex: '\\Delta S_{\\text{total}}^{\\ominus} = \\Delta S_{\\text{system}}^{\\ominus} + \\Delta S_{\\text{surroundings}}^{\\ominus} > 0',
              units: 'J K⁻¹ mol⁻¹',
              note: { zh: '放热反应向环境释热使 $\\Delta S_{\\text{surr}}^{\\ominus} > 0$', en: 'Exothermic reactions increase surroundings entropy' },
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
              zh: '定性判定反应或物理过程的 {{term:entropy-change|entropy change}} 符号，依次核对以下三项：',
              en: 'Predict the sign of {{term:entropy-change|entropy change}} ($\\Delta S^{\\ominus}$) qualitatively using three rules:',
            },
          ],
          bullets: [
            {
              zh: '**物态变化与溶解**：$S(\\text{gas}) \\gg S(\\text{liquid}) > S(\\text{solid})$。熔化、汽化与晶体溶解均释放粒子自由度（$\\Delta S^{\\ominus} > 0$）；汽化时分子间作用力彻底断裂且体积剧烈膨胀，故 **$\\Delta S_{\\text{vap}} \\gg \\Delta S_{\\text{fus}}$**。',
              en: '**Phase changes & dissolving**: $S(\\text{gas}) \\gg S(\\text{liquid}) > S(\\text{solid})$. Melting, boiling and dissolving increase freedom ($\\Delta S^{\\ominus} > 0$), with **$\\Delta S_{\\text{vap}} \\gg \\Delta S_{\\text{fus}}$** due to complete bond cleavage and vast volume expansion.',
            },
            {
              zh: '**温度升高**：升温增大粒子平均动能并开放更多量子能级，同一物态内 $S$ 随 $T$ 平滑上升。',
              en: '**Temperature rise**: Higher $T$ raises kinetic energy and accessible quantum levels, increasing $S$ smoothly within any phase.',
            },
            {
              zh: '**气体分子数（$\\Delta n_{\\text{gas}}$）与结构复杂度**：$\\Delta n_{\\text{gas}} > 0$（如 $\\text{CaCO}_3\\text{(s)} \\to \\text{CaO(s)} + \\text{CO}_2\\text{(g)}$）给 $\\Delta S^{\\ominus} > 0$；$\\Delta n_{\\text{gas}} < 0$（如 $2\\text{Ca} + \\text{O}_2 \\to 2\\text{CaO}$）给 $\\Delta S^{\\ominus} < 0$。同态下分子越复杂熵越高，刚性巨晶如金刚石熵极低（$2.4\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$）。',
              en: '**Gaseous moles ($\\Delta n_{\\text{gas}}$) & complexity**: $\\Delta n_{\\text{gas}} > 0$ gives $\\Delta S^{\\ominus} > 0$ while $\\Delta n_{\\text{gas}} < 0$ gives $\\Delta S^{\\ominus} < 0$. Within the same phase, more complex molecules have higher $S^{\\ominus}$, whereas rigid giant lattices like diamond ($2.4\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$) have minimal entropy.',
            },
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
              { zh: '正值 ($+161\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$)', en: 'Positive ($+161\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$)' },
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
          ],
        },
        {
          type: 'callout',
          variant: 'key-rule',
          title: {
            zh: 'CIE 核心规则：单质的标准摩尔熵 S⊖ 恒为正值',
            en: 'CIE Key Rule: Elements Always Have Positive S⊖ Values',
          },
          body: {
            zh: '计算 $\\Delta H^{\\ominus}$ 时处于标准态的单质满足 $\\Delta H_{\\text{f}}^{\\ominus} = 0$；而在计算 {{term:entropy-change|entropy change}} 时，所有反应物与产物（包括 $\\text{O}_2\\text{(g)}$、金属单质等）均具有正值 $S^{\\ominus}$（如 $S^{\\ominus}[\\text{O}_2\\text{(g)}] = 205.2\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$），求和时须全部计入。',
            en: 'Whereas elements in their standard states have $\\Delta H_{\\text{f}}^{\\ominus} = 0$, every substance at $298\\,\\text{K}$ possesses a strictly positive $S^{\\ominus}$ (e.g., $S^{\\ominus}[\\text{O}_2\\text{(g)}] = 205.2\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$). Include every reactant and product when summing $\\Delta S^{\\ominus}$.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-13-3',
          title: {
            zh: '典例 13.3 — 钙在氧气中燃烧的体系熵变与总熵变',
            en: 'Worked Example 13.3 — System, Surroundings & Total Entropy for Calcium Oxidation',
          },
          prompt: {
            zh: '计算反应 $2\\text{Ca(s)} + \\text{O}_2\\text{(g)} \\to 2\\text{CaO(s)}$ 在 $298\\,\\text{K}$ 下的 $\\Delta S_{\\text{system}}^{\\ominus}$、$\\Delta S_{\\text{surroundings}}^{\\ominus}$ 与 $\\Delta S_{\\text{total}}^{\\ominus}$，并判断其自发性。',
            en: 'Calculate $\\Delta S_{\\text{system}}^{\\ominus}$, $\\Delta S_{\\text{surroundings}}^{\\ominus}$ and $\\Delta S_{\\text{total}}^{\\ominus}$ at $298\\,\\text{K}$ for $2\\text{Ca(s)} + \\text{O}_2\\text{(g)} \\to 2\\text{CaO(s)}$ and state whether it is spontaneous.',
          },
          givenTex: 'S^{\\ominus}[\\text{Ca(s)}] = 41.40,\\; S^{\\ominus}[\\text{O}_2\\text{(g)}] = 205.0,\\; S^{\\ominus}[\\text{CaO(s)}] = 39.70\\,\\JKmol; \\quad \\Delta H_{\\text{r}}^{\\ominus} = -1270.2\\,\\kJmol',
          steps: [
            {
              label: { zh: '计算体系标准熵变 ΔS⊖system', en: 'Calculate ΔS⊖system from S⊖ values' },
              explanation: {
                zh: '用产物标准熵总和减去反应物标准熵总和，注意 $\\text{Ca}$ 与 $\\text{CaO}$ 均乘以 2。',
                en: 'Subtract total reactant entropies from product entropies, including the $\\times 2$ factors for $\\text{Ca}$ and $\\text{CaO}$.',
              },
              mathTex: '\\Delta S_{\\text{system}}^{\\ominus} = 2(39.70) - [2(41.40) + 205.0] = 79.40 - 287.80 = -208.4\\,\\JKmol',
            },
            {
              label: { zh: '换算单位并计算环境熵变 ΔS⊖surroundings', en: 'Convert kJ to J and calculate ΔS⊖surroundings' },
              explanation: {
                zh: '先将 $\\Delta H_{\\text{r}}^{\\ominus}$ 乘以 1000 化为 $\\text{J\\,mol}^{-1}$，再代入 $-\\Delta H_{\\text{r}}^{\\ominus} / T$。',
                en: 'Multiply $\\Delta H_{\\text{r}}^{\\ominus}$ by 1000 to obtain $\\text{J\\,mol}^{-1}$ before dividing by $298\\,\\text{K}$.',
              },
              mathTex: '\\Delta S_{\\text{surroundings}}^{\\ominus} = -\\frac{-1270.2 \\times 1000}{298} = +4262.4\\,\\JKmol',
            },
            {
              label: { zh: '求和得总熵变并作出判定', en: 'Sum to find ΔS⊖total and conclude' },
              explanation: {
                zh: '尽管反应消耗气体导致体系熵减少，但剧烈放热带来的环境熵增远大于体系熵减。',
                en: 'Although consuming $\\text{O}_2\\text{(g)}$ decreases system entropy, the massive exothermic heat release overwhelms it.',
              },
              mathTex: '\\Delta S_{\\text{total}}^{\\ominus} = -208.4 + 4262.4 = +4054.0\\,\\JKmol > 0',
            },
          ],
          finalAnswer: {
            zh: '$\\Delta S_{\\text{system}}^{\\ominus} = -208.4\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$；$\\Delta S_{\\text{total}}^{\\ominus} = +4054\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1} > 0$，反应在 $298\\,\\text{K}$ 下热力学自发。衔接 Gibbs 判据：$\\Delta G^{\\ominus} = -T\\Delta S_{\\text{total}}^{\\ominus} = -298 \\times 4.054 = -1208.1\\,\\text{kJ\\,mol}^{-1}$。',
            en: '$\\Delta S_{\\text{system}}^{\\ominus} = -208.4\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$; $\\Delta S_{\\text{total}}^{\\ominus} = +4054\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1} > 0$ (spontaneous at $298\\,\\text{K}$). Bridging to Gibbs: $\\Delta G^{\\ominus} = -T\\Delta S_{\\text{total}}^{\\ominus} = -298 \\times 4.054 = -1208.1\\,\\text{kJ\\,mol}^{-1}$.',
          },
        },
        {
          type: 'checkpoint',
          id: 'chk-13-3',
          question: {
            zh: '下列哪一个反应的体系标准熵变 $\\Delta S^{\\ominus}$ 最可能为**正值**？',
            en: 'For which reaction is the standard entropy change of the system, $\\Delta S^{\\ominus}$, most clearly **positive**?',
          },
          options: [
            { id: 'a', label: { zh: '$2\\text{SO}_2\\text{(g)} + \\text{O}_2\\text{(g)} \\to 2\\text{SO}_3\\text{(g)}$', en: '$2\\text{SO}_2\\text{(g)} + \\text{O}_2\\text{(g)} \\to 2\\text{SO}_3\\text{(g)}$' } },
            { id: 'b', label: { zh: '$\\text{NH}_3\\text{(g)} + \\text{HCl(g)} \\to \\text{NH}_4\\text{Cl(s)}$', en: '$\\text{NH}_3\\text{(g)} + \\text{HCl(g)} \\to \\text{NH}_4\\text{Cl(s)}$' } },
            { id: 'c', label: { zh: '$2\\text{NaHCO}_3\\text{(s)} \\to \\text{Na}_2\\text{CO}_3\\text{(s)} + \\text{CO}_2\\text{(g)} + \\text{H}_2\\text{O(l)}$', en: '$2\\text{NaHCO}_3\\text{(s)} \\to \\text{Na}_2\\text{CO}_3\\text{(s)} + \\text{CO}_2\\text{(g)} + \\text{H}_2\\text{O(l)}$' } },
            { id: 'd', label: { zh: '$\\text{Ba}^{2+}\\text{(aq)} + \\text{SO}_4^{2-}\\text{(aq)} \\to \\text{BaSO}_4\\text{(s)}$', en: '$\\text{Ba}^{2+}\\text{(aq)} + \\text{SO}_4^{2-}\\text{(aq)} \\to \\text{BaSO}_4\\text{(s)}$' } },
          ],
          correctId: 'c',
          explanation: {
            zh: '正确答案为 **C**。纯固体分解生成 1 mol 气体 $\\text{CO}_2\\text{(g)}$ 与 1 mol 液体 $\\text{H}_2\\text{O(l)}$，粒子运动自由度与排列方式数剧增，故 $\\Delta S^{\\ominus} > 0$。A（3 mol 气 → 2 mol 气）、B（2 mol 气 → 固体）与 D（溶液沉淀）均为 $\\Delta S^{\\ominus} < 0$。',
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
        zh: '打通 ΔG⊖ = ΔH⊖ − TΔS⊖ 与四大符号象限，攻克 kJ/J 单位换算与临界温度求解，并用相空间曲线与 S–T 曲线建立直觉。',
        en: 'Master ΔG⊖ = ΔH⊖ − TΔS⊖ across all four sign quadrants, eliminate kJ/J unit traps, and solve crossover temperatures graphically and algebraically.',
      },
      estimatedMinutes: 25,
      blocks: [
        {
          type: 'prose',
          heading: {
            zh: '从总熵变推导出 Gibbs Equation',
            en: 'Deriving the Gibbs Equation from Total Entropy',
          },
          paragraphs: [
            {
              zh: '将 $\\Delta S_{\\text{total}}^{\\ominus} = \\Delta S_{\\text{system}}^{\\ominus} - \\Delta H^{\\ominus}/T$ 两边同乘 $-T$，即可仅用体系自身参数定义 {{term:gibbs-free-energy|Gibbs free energy change}}：$-T\\Delta S_{\\text{total}}^{\\ominus} \\equiv \\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus}$。',
              en: 'Multiplying $\\Delta S_{\\text{total}}^{\\ominus} = \\Delta S_{\\text{system}}^{\\ominus} - \\Delta H^{\\ominus}/T$ by $-T$ defines {{term:gibbs-free-energy|Gibbs free energy change}} purely from system properties: $-T\\Delta S_{\\text{total}}^{\\ominus} \\equiv \\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus}$.',
            },
          ],
          bullets: [
            {
              zh: '**{{term:thermodynamic-feasibility|Thermodynamic feasibility}} 判据**：因 $T > 0$，$\\Delta S_{\\text{total}}^{\\ominus} \\ge 0$ 完全等价于 **$\\Delta G^{\\ominus} \\le 0$**（正向可行）；$\\Delta G^{\\ominus} > 0$ 则正向不可行。',
              en: '**{{term:thermodynamic-feasibility|Thermodynamic feasibility}} criterion**: Because $T > 0$, $\\Delta S_{\\text{total}}^{\\ominus} \\ge 0$ is equivalent to **$\\Delta G^{\\ominus} \\le 0$** (feasible); $\\Delta G^{\\ominus} > 0$ is non-feasible.',
            },
            {
              zh: '**热力学 vs 动力学边界**：$\\Delta G^{\\ominus} < 0$ 仅反映能量趋势；若活化能 $E_{\\text{a}}$ 极高，可行反应在 $298\\,\\text{K}$ 下仍可能呈动力学惰性。',
              en: '**Thermodynamics vs kinetics**: $\\Delta G^{\\ominus} < 0$ indicates energetic feasibility only; a high activation energy $E_{\\text{a}}$ can still keep a feasible reaction negligibly slow at $298\\,\\text{K}$.',
            },
          ],
        },
        {
          type: 'definition',
          id: 'def-13-gibbs',
          term: 'Gibbs free energy change',
          symbol: '\\Delta G^{\\ominus}',
          en: 'The thermodynamic quantity combining standard enthalpy change and entropy change at temperature T (ΔG⊖ = ΔH⊖ − TΔS⊖); a reaction is thermodynamically feasible when ΔG⊖ ≤ 0.',
          zh: '综合体系标准焓变与熵变的热力学判据（$\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus}$）；当 $\\Delta G^{\\ominus} \\le 0$ 时反应热力学可行。',
          keywords: ['enthalpy change', 'entropy change', 'temperature T', 'thermodynamically feasible', 'ΔG⊖ ≤ 0'],
          equationTex: '\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus}',
          examNote: {
            zh: '当反应恰好由不可行转为可行（平衡临界点）时，令 $\\Delta G^{\\ominus} = 0$，得临界温度 $T = \\Delta H^{\\ominus} / \\Delta S^{\\ominus}$。',
            en: 'At the feasibility boundary, set $\\Delta G^{\\ominus} = 0$ to find the crossover temperature $T = \\Delta H^{\\ominus} / \\Delta S^{\\ominus}$.',
          },
        },
        {
          type: 'formula-band',
          items: [
            {
              label: { zh: 'Gibbs 核心方程', en: 'Gibbs Equation' },
              tex: '\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\,\\frac{\\Delta S^{\\ominus}}{1000}',
              units: 'kJ mol⁻¹',
              note: { zh: '$\\Delta S^{\\ominus}$ 以 $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ 代入须除以 1000', en: 'Divide $\\Delta S^{\\ominus}$ (in $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$) by 1000' },
            },
            {
              label: { zh: '临界可行温度', en: 'Crossover Temperature' },
              tex: 'T_{\\text{crossover}} = \\frac{\\Delta H^{\\ominus}}{\\Delta S^{\\ominus}} \\quad (\\Delta G^{\\ominus} = 0)',
              units: 'K',
              note: { zh: '仅当 $\\Delta H^{\\ominus}$ 与 $\\Delta S^{\\ominus}$ 同号时存在物理正温度', en: 'Exists ($T > 0$) only when $\\Delta H^{\\ominus}$ and $\\Delta S^{\\ominus}$ share the same sign' },
            },
            {
              label: { zh: 'ΔG⊖–T 直线解析', en: 'Linear ΔG⊖ vs T Graph' },
              tex: 'y = m x + c \\implies \\text{gradient} = -\\Delta S^{\\ominus},\\quad c = \\Delta H^{\\ominus}',
              units: 'kJ K⁻¹ mol⁻¹',
              note: { zh: '斜率取反并乘 1000 即得 $\\Delta S^{\\ominus}$ ($\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$)', en: 'Multiply $(-\\text{gradient})$ by 1000 to get $\\Delta S^{\\ominus}$ in $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$' },
            },
            {
              label: { zh: '由标准生成自由能求算', en: 'From ΔG⊖f Cycle' },
              tex: '\\Delta G_{\\text{r}}^{\\ominus} = \\sum \\Delta G_{\\text{f}}^{\\ominus}(\\text{products}) - \\sum \\Delta G_{\\text{f}}^{\\ominus}(\\text{reactants})',
              units: 'kJ mol⁻¹',
              note: { zh: '处于标准态单质的 $\\Delta G_{\\text{f}}^{\\ominus} = 0$', en: '$\\Delta G_{\\text{f}}^{\\ominus} = 0$ for elements in standard states' },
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
            { zh: '$-T\\Delta S^{\\ominus}$', en: '$-T\\Delta S^{\\ominus}$' },
            { zh: '温度可行性结论', en: 'Feasibility Condition' },
            { zh: '典型 CIE 反应实例', en: 'Classic CIE Example' },
          ],
          rows: [
            [
              { zh: '负（放热）', en: 'Negative (exo)' },
              { zh: '正（熵增）', en: 'Positive' },
              { zh: '恒负', en: 'Always negative' },
              { zh: '**所有温度下均可行**（$\\Delta G^{\\ominus} < 0$）', en: '**Feasible at all $T$** ($\\Delta G^{\\ominus} < 0$)' },
              { zh: '$\\text{H}_2\\text{(g)} + \\text{Cl}_2\\text{(g)} \\to 2\\text{HCl(g)}$', en: '$\\text{H}_2\\text{(g)} + \\text{Cl}_2\\text{(g)} \\to 2\\text{HCl(g)}$' },
            ],
            [
              { zh: '负（放热）', en: 'Negative (exo)' },
              { zh: '负（熵减）', en: 'Negative' },
              { zh: '恒正', en: 'Always positive' },
              { zh: '**仅低温下可行**（$T < \\Delta H^{\\ominus}/\\Delta S^{\\ominus}$）', en: '**Feasible at low $T$** ($T < \\Delta H^{\\ominus}/\\Delta S^{\\ominus}$)' },
              { zh: '$\\text{N}_2\\text{(g)} + 3\\text{H}_2\\text{(g)} \\to 2\\text{NH}_3\\text{(g)}$', en: '$\\text{N}_2\\text{(g)} + 3\\text{H}_2\\text{(g)} \\to 2\\text{NH}_3\\text{(g)}$' },
            ],
            [
              { zh: '正（吸热）', en: 'Positive (endo)' },
              { zh: '正（熵增）', en: 'Positive' },
              { zh: '恒负', en: 'Always negative' },
              { zh: '**仅高温下可行**（$T > \\Delta H^{\\ominus}/\\Delta S^{\\ominus}$）', en: '**Feasible at high $T$** ($T > \\Delta H^{\\ominus}/\\Delta S^{\\ominus}$)' },
              { zh: '$\\text{CaCO}_3\\text{(s)} \\to \\text{CaO(s)} + \\text{CO}_2\\text{(g)}$', en: '$\\text{CaCO}_3\\text{(s)} \\to \\text{CaO(s)} + \\text{CO}_2\\text{(g)}$' },
            ],
            [
              { zh: '正（吸热）', en: 'Positive (endo)' },
              { zh: '负（熵减）', en: 'Negative' },
              { zh: '恒正', en: 'Always positive' },
              { zh: '**任何温度下均不可行**（$\\Delta G^{\\ominus} > 0$）', en: '**Never feasible** ($\\Delta G^{\\ominus} > 0$)' },
              { zh: '$3\\text{O}_2\\text{(g)} \\to 2\\text{O}_3\\text{(g)}$', en: '$3\\text{O}_2\\text{(g)} \\to 2\\text{O}_3\\text{(g)}$' },
            ],
          ],
        },
        {
          type: 'diagram',
          diagramId: 'gibbs-quadrants',
          caption: {
            zh: '由 $\\Delta H^{\\ominus}$ 与 $\\Delta S^{\\ominus}$ 的符号组合即可瞬间锁定四个可行性象限，临界温度满足 $T_c = \\Delta H^{\\ominus}/\\Delta S^{\\ominus}$。',
            en: 'The signs of $\\Delta H^{\\ominus}$ and $\\Delta S^{\\ominus}$ immediately classify feasibility across four quadrants, with crossover temperature $T_c = \\Delta H^{\\ominus}/\\Delta S^{\\ominus}$.',
          },
        },
        {
          type: 'callout',
          variant: 'key-rule',
          title: {
            zh: '关键换算准则：统一 kJ/J 与开尔文温度 K',
            en: 'Key Unit Rule: Match kJ/J and Convert °C to Kelvin',
          },
          body: {
            zh: '数据表中 $\\Delta H^{\\ominus}$ 以 $\\text{kJ\\,mol}^{-1}$ 给出，而 $\\Delta S^{\\ominus}$ 以 $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ 给出（相差 **1000 倍**）。代入 Gibbs 方程前将 $\\Delta S^{\\ominus}$ 除以 1000 化为 $\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$，并将摄氏度换算为开尔文（$25\\,^\\circ\\text{C} = 298\\,\\text{K}$）；求临界温度 $T = \\Delta H^{\\ominus}/\\Delta S^{\\ominus}$ 时保持分子与分母同为 $\\text{kJ}$ 或同为 $\\text{J}$。',
            en: '$\\Delta H^{\\ominus}$ is tabulated in $\\text{kJ\\,mol}^{-1}$ while $\\Delta S^{\\ominus}$ is in $\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ (a factor of **1000**). Divide $\\Delta S^{\\ominus}$ by 1000 and convert Celsius to Kelvin ($25\\,^\\circ\\text{C} = 298\\,\\text{K}$) before evaluating $\\Delta G^{\\ominus}$ or $T = \\Delta H^{\\ominus}/\\Delta S^{\\ominus}$.',
          },
        },
        {
          type: 'lab',
          labId: 'gibbs-entropy',
          caption: {
            zh: '标签 1 交互拖动 ΔH⊖、ΔS⊖ 与温度指针观察 ΔG⊖(T) 直线穿越可行域与临界温度；标签 2 滑动纯水 S–T 相变阶梯并观察右侧粒子微态箱中 ΔSvap ≫ ΔSfus 的物理根源。',
            en: 'Tab 1 plots ΔG⊖(T) live across all four sign quadrants with crossover temperature tracking; Tab 2 pairs the S–T phase curve with an animated microstate box showing why ΔSvap ≫ ΔSfus.',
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
            zh: '碳酸钙受热分解：$\\text{CaCO}_3\\text{(s)} \\to \\text{CaO(s)} + \\text{CO}_2\\text{(g)}$。已知 $\\Delta H^{\\ominus} = +178.3\\,\\text{kJ\\,mol}^{-1}$，$\\Delta S^{\\ominus} = +160.5\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$。（1）计算 $298\\,\\text{K}$ 时的 $\\Delta G^{\\ominus}$ 并判定可行性；（2）计算该反应变得热力学可行的最低温度（单位 $\\text{K}$）。',
            en: 'For $\\text{CaCO}_3\\text{(s)} \\to \\text{CaO(s)} + \\text{CO}_2\\text{(g)}$, $\\Delta H^{\\ominus} = +178.3\\,\\text{kJ\\,mol}^{-1}$ and $\\Delta S^{\\ominus} = +160.5\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$. (1) Calculate $\\Delta G^{\\ominus}$ at $298\\,\\text{K}$ and comment on feasibility. (2) Calculate the minimum temperature (in $\\text{K}$) for feasibility.',
          },
          steps: [
            {
              label: { zh: '将 ΔS⊖ 换算为 kJ K⁻¹ mol⁻¹ 并计算 298 K 的 ΔG⊖', en: 'Convert ΔS⊖ to kJ K⁻¹ mol⁻¹ and evaluate ΔG⊖ at 298 K' },
              explanation: {
                zh: '把 $+160.5\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$ 除以 1000 得 $+0.1605\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$，再代入 Gibbs 方程。',
                en: 'Divide $+160.5$ by $1000$ to obtain $+0.1605\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$, then substitute into $\\Delta G^{\\ominus} = \\Delta H^{\\ominus} - T\\Delta S^{\\ominus}$.',
              },
              mathTex: '\\Delta G^{\\ominus}(298\\,\\text{K}) = +178.3 - 298 \\times 0.1605 = 178.3 - 47.83 = +130.5\\,\\kJmol',
            },
            {
              label: { zh: '判定 298 K 可行性', en: 'Assess feasibility at 298 K' },
              explanation: {
                zh: '由于 $\\Delta G^{\\ominus} = +130.5\\,\\text{kJ\\,mol}^{-1} > 0$，碳酸钙在室温下**不可行**（不会自发分解）。',
                en: 'Since $\\Delta G^{\\ominus} > 0$, thermal decomposition is **not feasible** at $298\\,\\text{K}$.',
              },
            },
            {
              label: { zh: '令 ΔG⊖ = 0 求解最低可行温度', en: 'Set ΔG⊖ = 0 to find minimum feasible temperature' },
              explanation: {
                zh: '因为 $\\Delta H^{\\ominus} > 0$ 且 $\\Delta S^{\\ominus} > 0$，温度升高时 $-T\\Delta S^{\\ominus}$ 更负，当 $T > \\Delta H^{\\ominus}/\\Delta S^{\\ominus}$ 时 $\\Delta G^{\\ominus} < 0$。',
                en: 'Because both $\\Delta H^{\\ominus}$ and $\\Delta S^{\\ominus}$ are positive, feasibility begins once $T > \\Delta H^{\\ominus}/\\Delta S^{\\ominus}$.',
              },
              mathTex: 'T_{\\min} = \\frac{\\Delta H^{\\ominus}}{\\Delta S^{\\ominus}} = \\frac{178.3}{0.1605} = 1110.9\\,\\text{K} \\approx 1111\\,\\text{K}',
            },
          ],
          finalAnswer: {
            zh: '(1) $\\Delta G^{\\ominus} = +130.5\\,\\text{kJ\\,mol}^{-1} > 0$（298 K 不可行）；(2) 最低可行温度 $T_{\\min} = 1111\\,\\text{K}$（$838\\,^\\circ\\text{C}$）。',
            en: '(1) $\\Delta G^{\\ominus} = +130.5\\,\\text{kJ\\,mol}^{-1} > 0$ (not feasible at 298 K); (2) minimum temperature $T_{\\min} = 1111\\,\\text{K}$ ($838\\,^\\circ\\text{C}$).',
          },
        },
        {
          type: 'checkpoint',
          id: 'chk-13-4',
          question: {
            zh: '某反应以 $\\Delta G^{\\ominus}$ ($\\text{kJ\\,mol}^{-1}$) 对 $T$ ($\\text{K}$) 作图，得到一条斜率为 $-0.160\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$、纵截距为 $+178\\,\\text{kJ\\,mol}^{-1}$ 的直线。据此判断该反应的 $\\Delta S^{\\ominus}$ 为：',
            en: 'A plot of $\\Delta G^{\\ominus}$ ($\\text{kJ\\,mol}^{-1}$) against $T$ ($\\text{K}$) gives a straight line with gradient $-0.160\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}$ and y-intercept $+178\\,\\text{kJ\\,mol}^{-1}$. What is $\\Delta S^{\\ominus}$?',
          },
          options: [
            { id: 'a', label: { zh: '$-160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$', en: '$-160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$' } },
            { id: 'b', label: { zh: '$+160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$', en: '$+160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$' } },
            { id: 'c', label: { zh: '$+0.160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$', en: '$+0.160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$' } },
            { id: 'd', label: { zh: '$-0.160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$', en: '$-0.160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$' } },
          ],
          correctId: 'b',
          explanation: {
            zh: '正确答案为 **B**。由 $\\Delta G^{\\ominus} = (-\\Delta S^{\\ominus})T + \\Delta H^{\\ominus}$ 可知，直线斜率 $= -\\Delta S^{\\ominus}$，因此 $\\Delta S^{\\ominus} = -(-0.160\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1}) = +0.160\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1} = +160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$。',
            en: '**B** is correct. Comparing $\\Delta G^{\\ominus} = (-\\Delta S^{\\ominus})T + \\Delta H^{\\ominus}$ with $y = mx + c$, $\\Delta S^{\\ominus} = -\\text{gradient} = +0.160\\,\\text{kJ\\,K}^{-1}\\text{\\,mol}^{-1} = +160\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$.',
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
          '本题综合考查第 2 族硫酸盐的水中溶解度递变、{{term:lattice-energy|lattice energy}} 的影响因素，以及硫化钾 $\\text{K}_2\\text{S(s)}$ 的 {{term:born-haber-cycle|Born–Haber cycle}} 构建与计算。',
        parts: [
          {
            id: 'q1-a',
            label: '(a)',
            promptEn:
              'Describe the trend in the solubility of the sulfates of magnesium, calcium and strontium. Explain your answer.\n\n`........................ > ........................ > ........................`  (most soluble → least soluble)',
            promptZh:
              '描述镁、钙、锶三种第 2 族硫酸盐溶解度的变化趋势（从最易溶到最难溶排序），并从热力学角度解释原因。',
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
              zh: '表 1.1 特意设置了 4 个干扰数据（$\\text{IE}_2(\\text{K})$、S–S 键能、$\\text{IE}_1(\\text{S})$、$\\text{IE}_2(\\text{S})$）；形成 $\\text{K}^+$ 与 $\\text{S}^{2-}$ 只需 K 失 1 个电子、S 原位原子化后得 2 个电子。',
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
            promptZh: '从表 2.1 中挑选恰当数据，利用图 2.1 循环计算氯化镁的晶格能 $\\Delta H_{\\text{latt}}\\ \\text{MgCl}_2\\text{(s)}$。',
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
              '在 $25\\,^\\circ\\text{C}$ 下，化合物 **Z** 的溶解焓为 $+26\\,\\text{kJ\\,mol}^{-1}$，溶解熵变为 $+52\\,\\text{J\\,K}^{-1}\\text{\\,mol}^{-1}$。计算该温度下 **Z** 溶解过程的 $\\Delta G$。',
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
            promptZh: '预测将水温从 $25\\,^\\circ\\text{C}$ 加热至 $95\\,^\\circ\\text{C}$ 时，**Z** 的溶解度会增大还是减小？解释原因。',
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
          '二硫化碳 $\\text{CS}_2$ 易燃且易与氧气反应（**reaction 1**）。表 3.1 给出了相关物质的标准生成焓 $\\Delta H_{\\text{f}}^{\\ominus}$ 与标准摩尔熵 $S^{\\ominus}$。',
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
            promptZh: '二硫化碳与氯气发生 **reaction 2** 生成四氯化碳。计算 **reaction 2** 保持热力学可行的**最高**温度（单位 $\\text{K}$）。',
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
