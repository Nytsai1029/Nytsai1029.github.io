import type { ChapterData } from '../types/chemistry';

const Q1_DIAGRAM_SVG = `<svg viewBox="0 0 640 168" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Electrophilic substitution mechanism of benzene with Cl+">
  <defs>
    <marker id="ch15-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="currentColor" />
    </marker>
    <marker id="ch15-curly" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent)" />
    </marker>
  </defs>
  <g stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" style="color: var(--ink);">
    <!-- Diagram 1: Benzene + Cl+ -->
    <polygon points="78,34 114,55 114,97 78,118 42,97 42,55" />
    <circle cx="78" cy="76" r="22" />
    <text x="148" y="60" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="15" font-weight="600">Cl⁺</text>
    <!-- Curly arrow x: ring to Cl+ -->
    <path d="M 97 65 Q 119 42 143 52" stroke="var(--accent)" stroke-width="2" marker-end="url(#ch15-curly)" />
    <text x="116" y="38" fill="var(--accent)" stroke="none" font-family="var(--font-serif)" font-style="italic" font-size="14" font-weight="600">x</text>
    <text x="78" y="148" text-anchor="middle" fill="var(--ink-secondary)" stroke="none" font-family="var(--font-sans)" font-size="12">diagram 1</text>

    <!-- Step 1 arrow -->
    <line x1="184" y1="76" x2="236" y2="76" marker-end="url(#ch15-arr)" />
    <text x="210" y="65" text-anchor="middle" fill="var(--ink-secondary)" stroke="none" font-family="var(--font-sans)" font-size="11.5">step 1</text>

    <!-- Diagram 2: Arenium horseshoe intermediate -->
    <polygon points="306,34 342,55 342,97 306,118 270,97 270,55" />
    <!-- Horseshoe arc open towards top-right carbon (342,55) -->
    <path d="M 327.3 81.7 A 22 22 0 1 1 311.7 54.7" />
    <text x="306" y="81" text-anchor="middle" fill="var(--accent)" stroke="none" font-family="var(--font-mono)" font-size="16" font-weight="700">+</text>
    <!-- C-Cl and C-H bonds on top-right vertex (342,55) -->
    <line x1="342" y1="55" x2="368" y2="39" />
    <text x="372" y="38" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="14" font-weight="600">Cl</text>
    <line x1="342" y1="55" x2="371" y2="66" />
    <text x="376" y="72" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="14" font-weight="600">H</text>
    <!-- Curly arrow y: C-H bond into ring -->
    <path d="M 358 62 Q 348 82 325 78" stroke="var(--accent)" stroke-width="2" marker-end="url(#ch15-curly)" />
    <text x="357" y="92" fill="var(--accent)" stroke="none" font-family="var(--font-serif)" font-style="italic" font-size="14" font-weight="600">y</text>
    <text x="310" y="148" text-anchor="middle" fill="var(--ink-secondary)" stroke="none" font-family="var(--font-sans)" font-size="12">diagram 2</text>

    <!-- Step 2 arrow -->
    <line x1="406" y1="76" x2="458" y2="76" marker-end="url(#ch15-arr)" />
    <text x="432" y="65" text-anchor="middle" fill="var(--ink-secondary)" stroke="none" font-family="var(--font-sans)" font-size="11.5">step 2</text>

    <!-- Diagram 3: Chlorobenzene + H+ -->
    <polygon points="520,34 556,55 556,97 520,118 484,97 484,55" />
    <circle cx="520" cy="76" r="22" />
    <line x1="556" y1="55" x2="582" y2="40" />
    <text x="586" y="40" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="14" font-weight="600">Cl</text>
    <text x="595" y="81" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="14">+ H⁺</text>
    <text x="530" y="148" text-anchor="middle" fill="var(--ink-secondary)" stroke="none" font-family="var(--font-sans)" font-size="12">diagram 3</text>
  </g>
</svg>`;

const Q2_FIG61_SVG = `<svg viewBox="0 0 560 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fig 6.1 Reactions of ethanedioic acid">
  <defs>
    <marker id="q2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="currentColor" />
    </marker>
  </defs>
  <g stroke="currentColor" stroke-width="1.6" fill="none" style="color: var(--ink);">
    <!-- Box G on left -->
    <rect x="24" y="28" width="108" height="54" rx="5" stroke-dasharray="4 3" fill="var(--bg-subtle)" />
    <text x="78" y="60" text-anchor="middle" fill="var(--accent)" stroke="none" font-family="var(--font-mono)" font-size="15" font-weight="700">G</text>
    <!-- Arrow left: excess SOCl2 -->
    <line x1="228" y1="55" x2="142" y2="55" marker-end="url(#q2-arr)" />
    <text x="185" y="34" text-anchor="middle" fill="var(--ink-secondary)" stroke="none" font-family="var(--font-sans)" font-size="11.5">an excess</text>
    <text x="185" y="48" text-anchor="middle" fill="var(--ink-secondary)" stroke="none" font-family="var(--font-mono)" font-size="11.5">of SOCl₂</text>
    <!-- Centre: HOOCCOOH -->
    <text x="288" y="60" text-anchor="middle" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="15" font-weight="600">HOOCCOOH</text>
    <!-- Arrow right: oxidation -->
    <line x1="350" y1="55" x2="426" y2="55" marker-end="url(#q2-arr)" />
    <text x="388" y="45" text-anchor="middle" fill="var(--ink-secondary)" stroke="none" font-family="var(--font-sans)" font-size="11.5">oxidation</text>
    <!-- Right product: 2CO2 + H2O -->
    <text x="486" y="60" text-anchor="middle" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="15" font-weight="600">2CO₂ + H₂O</text>
  </g>
</svg>`;

const Q2_FIG62_SVG = `<svg viewBox="0 0 600 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fig 6.2 Two-step synthesis of benzene-1,4-dicarboxylic acid">
  <defs>
    <marker id="q2b-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="currentColor" />
    </marker>
  </defs>
  <g stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round" style="color: var(--ink);">
    <!-- Benzene -->
    <polygon points="74,26 106,44 106,82 74,100 42,82 42,44" />
    <circle cx="74" cy="63" r="19" />
    <text x="74" y="120" text-anchor="middle" fill="var(--ink-secondary)" stroke="none" font-family="var(--font-sans)" font-size="12">benzene</text>

    <!-- Step 1 -->
    <line x1="128" y1="63" x2="196" y2="63" marker-end="url(#q2b-arr)" />
    <text x="162" y="52" text-anchor="middle" fill="var(--ink-secondary)" stroke="none" font-family="var(--font-sans)" font-size="12">step 1</text>

    <!-- Box J -->
    <rect x="210" y="26" width="116" height="74" rx="6" stroke-dasharray="4 3" fill="var(--bg-subtle)" />
    <text x="268" y="68" text-anchor="middle" fill="var(--accent)" stroke="none" font-family="var(--font-mono)" font-size="16" font-weight="700">J</text>

    <!-- Step 2 -->
    <line x1="340" y1="63" x2="408" y2="63" marker-end="url(#q2b-arr)" />
    <text x="374" y="52" text-anchor="middle" fill="var(--ink-secondary)" stroke="none" font-family="var(--font-sans)" font-size="12">step 2</text>

    <!-- Benzene-1,4-dicarboxylic acid (para vertices at left/right) -->
    <polygon points="538,63 520,94 484,94 466,63 484,32 520,32" />
    <circle cx="502" cy="63" r="19" />
    <line x1="466" y1="63" x2="446" y2="63" />
    <text x="442" y="68" text-anchor="end" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="13" font-weight="600">HOOC</text>
    <line x1="538" y1="63" x2="558" y2="63" />
    <text x="562" y="68" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="13" font-weight="600">COOH</text>
    <text x="502" y="120" text-anchor="middle" fill="var(--ink-secondary)" stroke="none" font-family="var(--font-sans)" font-size="11.5">benzene-1,4-dicarboxylic acid</text>
  </g>
</svg>`;

const Q3_FIG81_SVG = `<svg viewBox="0 0 640 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fig 8.1 Mechanism template for benzoyl chloride with ammonia">
  <defs>
    <marker id="q3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="currentColor" />
    </marker>
  </defs>
  <g stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round" style="color: var(--ink);">
    <!-- Benzoyl chloride -->
    <polygon points="56,52 84,68 84,100 56,116 28,100 28,68" />
    <circle cx="56" cy="84" r="16" />
    <line x1="84" y1="68" x2="114" y2="56" />
    <text x="118" y="61" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="14" font-weight="600">C</text>
    <!-- C=O double bond -->
    <line x1="121" y1="45" x2="121" y2="25" />
    <line x1="127" y1="45" x2="127" y2="25" />
    <text x="118" y="20" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="14" font-weight="600">O</text>
    <!-- C-Cl -->
    <line x1="132" y1="61" x2="154" y2="75" />
    <text x="157" y="83" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="14" font-weight="600">Cl</text>
    <!-- NH3 below -->
    <text x="115" y="132" fill="var(--accent)" stroke="none" font-family="var(--font-mono)" font-size="14" font-weight="600">NH₃</text>

    <!-- Arrow 1 -->
    <line x1="190" y1="78" x2="234" y2="78" marker-end="url(#q3-arr)" />

    <!-- Organic intermediate box -->
    <rect x="248" y="28" width="154" height="100" rx="6" stroke-dasharray="4 3" fill="var(--bg-subtle)" />
    <text x="325" y="75" text-anchor="middle" fill="var(--ink-secondary)" stroke="none" font-family="var(--font-sans)" font-size="12.5">organic</text>
    <text x="325" y="92" text-anchor="middle" fill="var(--ink-secondary)" stroke="none" font-family="var(--font-sans)" font-size="12.5">intermediate</text>

    <!-- Arrow 2 -->
    <line x1="416" y1="78" x2="458" y2="78" marker-end="url(#q3-arr)" />

    <!-- Benzamide + HCl -->
    <polygon points="502,52 530,68 530,100 502,116 474,100 474,68" />
    <circle cx="502" cy="84" r="16" />
    <line x1="530" y1="68" x2="560" y2="56" />
    <text x="564" y="61" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="14" font-weight="600">C</text>
    <line x1="567" y1="45" x2="567" y2="25" />
    <line x1="573" y1="45" x2="573" y2="25" />
    <text x="564" y="20" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="14" font-weight="600">O</text>
    <line x1="578" y1="61" x2="596" y2="73" />
    <text x="598" y="81" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="14" font-weight="600">NH₂</text>
    <text x="572" y="128" fill="currentColor" stroke="none" font-family="var(--font-mono)" font-size="14">+ HCl</text>
  </g>
</svg>`;

export const CH15_DATA: ChapterData = {
  id: '15',
  numberLabel: 'CH.15',
  cieTopic: 'CIE Topics 29–34 & 36',
  accent: 'organic',
  title: {
    zh: '有机化学进阶',
    en: 'Organic Chemistry',
  },
  englishSubtitle: 'Arenes, Phenol, Carboxylic Acids, Acyl Chlorides, Amines, Amino Acids & Chirality',
  overview: {
    zh: '系统掌握 A2 有机化学六大核心模块：{{term:benzene}} 离域 $\\pi$ 体系与{{term:electrophilic-substitution|electrophilic substitution}}机理、{{term:phenol}}与羧酸酸性排序、{{term:acyl-chloride|acyl chloride}} 亲核加成-消除、胺/酰胺碱性与{{term:diazonium-salt|diazonium salt}}偶联、{{term:amino-acid|amino acid}} {{term:zwitterion}} 与{{term:electrophoresis}}分离，以及手性分子{{term:enantiomers}}与药物光学纯度。',
    en: 'Master the six pillars of CIE A2 organic chemistry: delocalised arene bonding and electrophilic substitution, phenol and carboxylic acid relative acidities, acyl chloride nucleophilic addition–elimination, amine/amide basicities and diazonium coupling, amino acid zwitterions and electrophoresis, and optical isomerism in chiral drugs.',
  },
  syllabusObjectives: [
    {
      zh: '29.3 / 30.1 用 $sp^2$ 杂化、$p$ 轨道侧向重叠与{{term:delocalised-pi-system|delocalised π system}}解释{{term:benzene}}键长均一性及为何优先发生{{term:electrophilic-substitution|electrophilic substitution}}而非加成。',
      en: '29.3 / 30.1 Explain the planar structure, equal bond lengths and predominance of electrophilic substitution over addition in benzene using sp² hybridisation and π-electron delocalisation.',
    },
    {
      zh: '30.1 熟练书写卤化、{{term:nitration}}、{{term:friedel-crafts-alkylation|Friedel–Crafts alkylation}} 与 {{term:friedel-crafts-acylation|Friedel–Crafts acylation}} 的亲电试剂生成方程、马蹄形中间体弯箭头机理及取代基 2,4-/3-{{term:directing-effect|directing effect}}。',
      en: '30.1 Write electrophile generation equations, curly-arrow mechanisms via the arenium intermediate, and predict 2,4- vs 3-directing effects for substituted arenes.',
    },
    {
      zh: '31.1 / 32.1–32.2 / 33.1 / 33.3 阐释{{term:chloroethanoic-acid|chloroethanoic acid}}、benzoic acid、ethanoic acid、{{term:phenol}}、水与乙醇的相对酸性，以及 {{term:acyl-chloride|acyl chloride}}、(chloromethyl)benzene、chloroalkane 与 aryl chloride 的水解活性差异。',
      en: '31.1 / 32.1–32.2 / 33.1 / 33.3 Explain relative acidities across chloroethanoic acids, carboxylic acids, phenol, water and ethanol, and contrast hydrolysis rates of acyl chlorides, (chloromethyl)benzene, chloroalkanes and aryl chlorides.',
    },
    {
      zh: '34.1–34.3 比较脂肪胺、氨、{{term:phenylamine}}与{{term:amide}}的{{term:basicity}}，掌握胺的合成、重氮化（$<10\\,^\\circ\\text{C}$）制备{{term:phenol}}及{{term:azo-dye|azo dye}}偶联，以及{{term:amide}}的酸碱水解。',
      en: '34.1–34.3 Explain the basicity order of alkylamines, ammonia, phenylamine and amides; synthesise amines, diazonium salts (<10 °C), azo dyes and hydrolyse amides.',
    },
    {
      zh: '34.4 预测不同 pH 下{{term:amino-acid|amino acid}}与肽段的{{term:zwitterion}}及带电形态，依据电荷与 $M_r$ 推演{{term:electrophoresis}}迁移方向与距离。',
      en: '34.4 Predict dominant ionic structures of amino acids and peptides across pH relative to the isoelectric point and interpret gel electrophoresis separations.',
    },
    {
      zh: '29.4 / 36.1 识别{{term:chiral-centre|chiral centre}}并绘制三维不可重叠镜像{{term:enantiomers}}，解释{{term:optical-activity|optical activity}}、{{term:racemic-mixture|racemic mixture}}及单对映体手性药物合成策略。',
      en: '29.4 / 36.1 Identify chiral centres, draw 3D non-superimposable enantiomers, and explain optical activity, racemic mixtures and single-enantiomer chiral synthesis.',
    },
  ],
  sections: [
    /* =====================================================================
       SECTION 15.1 — Arenes
       ===================================================================== */
    {
      id: '15-1-arenes',
      code: '15.1',
      title: {
        zh: '芳香烃：苯环结构、亲电取代机理与定位效应',
        en: 'Arenes: Structure of Benzene, Electrophilic Substitution & Directing Effects',
      },
      syllabusRefs: ['29.3', '30.1'],
      summary: {
        zh: '从 $sp^2$ 离域 $\\pi$ 环与芳香稳定化出发，贯通苯及甲苯的卤化、硝化、傅克反应、侧链氧化、催化加氢与 2,4-/3-定位规律。',
        en: 'Connect benzene’s sp² delocalised π ring and aromatic stabilisation to halogenation, nitration, Friedel–Crafts reactions, side-chain oxidation, hydrogenation and directing effects.',
      },
      estimatedMinutes: 30,
      blocks: [
        {
          type: 'prose',
          heading: {
            zh: '为什么 Kekulé 结构不成立？',
            en: 'Why the Kekulé Structure Fails',
          },
          paragraphs: [
            {
              zh: '{{term:benzene}}（$\\text{C}_6\\text{H}_6$）是全部键角为 $120^\\circ$ 的平面正六边形分子，三条独立证据直接否定交替双键模型：',
              en: '{{term:benzene|Benzene}} ($\\text{C}_6\\text{H}_6$) is a planar regular hexagon ($120^\\circ$ bond angles) whose bonding refutes alternating double bonds on three independent grounds:',
            },
          ],
          bullets: [
            {
              zh: '**键长完全均一**：X 射线衍射显示全部六个碳碳键长均为 $0.139\\text{ nm}$，介于 $\\text{C}-\\text{C}$ 单键（$0.154\\text{ nm}$）与 $\\text{C}=\\text{C}$ 双键（$0.134\\text{ nm}$）之间。',
              en: '**Equal bond lengths**: all six carbon–carbon bonds measure $0.139\\text{ nm}$, intermediate between $\\text{C}-\\text{C}$ ($0.154\\text{ nm}$) and $\\text{C}=\\text{C}$ ($0.134\\text{ nm}$).',
            },
            {
              zh: '**加氢焓差 $152\\text{ kJ mol}^{-1}$**：实测完全加氢焓变 $-208\\text{ kJ mol}^{-1}$ 远少于假想 cyclohexa-1,3,5-triene（$-360\\text{ kJ mol}^{-1}$），差值即{{term:aromatic-stabilisation|aromatic stabilisation}}。',
              en: '**$152\\text{ kJ mol}^{-1}$ extra stability**: hydrogenation releases $-208\\text{ kJ mol}^{-1}$ vs $-360\\text{ kJ mol}^{-1}$ for theoretical cyclohexa-1,3,5-triene, quantifying {{term:aromatic-stabilisation}}.',
            },
            {
              zh: '**取代优于加成**：室温下不使溴水褪色，优先发生保留芳香环的{{term:electrophilic-substitution|electrophilic substitution}}。',
              en: '**Substitution over addition**: no decolourisation of $\\text{Br}_2(\\text{aq})$ at room temperature; reactions favour {{term:electrophilic-substitution}} to preserve the ring.',
            },
          ],
          takeaway: {
            zh: '6 个未杂化 $p$ 电子在环平面上下方连续离域，使苯环在能量上更倾向“保环取代”而非破坏离域的加成。',
            en: 'Six continuously delocalised $\\pi$ electrons stabilise the ring, favouring aromaticity-preserving substitution over addition.',
          },
        },
        {
          type: 'definition',
          id: 'def-benzene-bonding',
          term: 'Delocalised Bonding & Reactivity of Benzene',
          symbol: '\\text{C}_6\\text{H}_6',
          en: 'Each carbon atom in benzene is sp2 hybridised, forming three planar sigma bonds at 120° (two C-C and one C-H). The remaining unhybridised p-orbital on each carbon overlaps sideways continuously around the ring to form a delocalised pi-electron system above and below the plane. Substitution predominates over addition because the substitution product retains this aromatic stabilisation (delocalised pi-ring), whereas addition destroys delocalisation.',
          zh: '{{term:benzene}}中每个碳原子采用 $sp^2$ 杂化，形成三个共面 $\\sigma$ 键，键角 $120^\\circ$；每个碳剩余一个未杂化的 $p$ 轨道与两侧相邻碳的 $p$ 轨道连续侧向重叠，在环平面上下方形成 6 电子{{term:delocalised-pi-system|delocalised π system}}。由于取代产物保留了完整的离域 $\\pi$ 环（{{term:aromatic-stabilisation|aromatic stabilisation}}），而加成会破坏离域体系，因此苯优先发生{{term:electrophilic-substitution|electrophilic substitution}}。',
          keywords: [
            'sp2 hybridised',
            '120°',
            'p-orbital',
            'overlaps sideways',
            'delocalised pi-electron system',
            'aromatic stabilisation',
            'destroys delocalisation',
          ],
          examNote: {
            zh: 'CIE Paper 4 高频问法："Explain why benzene undergoes substitution rather than addition." 需同时点明取代产物保留 delocalised π system（更稳定），加成会破坏它。',
            en: 'For "Explain why substitution occurs rather than addition", always contrast retaining the stabilised delocalised π system in substitution against losing delocalisation in addition.',
          },
        },
        {
          type: 'diagram',
          diagramId: 'benzene-pi-orbitals',
          caption: {
            zh: '六个未杂化 $2p$ 轨道连续侧向重叠形成上下离域 $\\pi$ 环，使实测氢化焓比假设三烯低 $152\\,\\text{kJ\\,mol}^{-1}$（芳香稳定化能）。',
            en: 'Continuous sideways overlap of six $2p$ orbitals produces upper and lower delocalised $\\pi$ rings, lowering the enthalpy of hydrogenation by $152\\,\\text{kJ\\,mol}^{-1}$ relative to Kekulé cyclohexa-1,3,5-triene.',
          },
        },
        {
          type: 'flow',
          heading: {
            zh: '芳香亲电取代三步核心机理链',
            en: 'Three-Step Electrophilic Substitution Sequence',
          },
          steps: [
            {
              label: { zh: '生成强亲电试剂 $\\text{E}^+$', en: 'Generate Electrophile $\\text{E}^+$' },
              detail: {
                zh: '混酸制 $\\text{NO}_2^+$，或无水 {{term:halogen-carrier}} 制 $\\text{X}^+$ / $\\text{R}^+$ / $\\text{RCO}^+$',
                en: 'Mixed acids give $\\text{NO}_2^+$; anhydrous {{term:halogen-carrier}} generates $\\text{X}^+$ / $\\text{R}^+$ / $\\text{RCO}^+$',
              },
            },
            {
              label: { zh: '$\\pi$ 环进攻形成芳正离子', en: '$\\pi$-Ring Attack → Arenium Ion' },
              detail: {
                zh: '弯箭头由环内指向 $\\text{E}^+$，生成含 1 个 $sp^3$ 碳与 5 碳马蹄弧的{{term:arenium-ion|arenium ion}}',
                en: 'Curly arrow from ring to $\\text{E}^+$ forms horseshoe {{term:arenium-ion}} (1 $sp^3$ C, 5 $sp^2$ C)',
              },
            },
            {
              label: { zh: '脱去 $\\text{H}^+$ 恢复芳香性', en: 'Lose $\\text{H}^+$ & Restore Ring' },
              detail: {
                zh: '弯箭头由 $\\text{C}-\\text{H}$ 键指向环内，归还电子对重建 6 电子 $\\pi$ 环并再生催化剂',
                en: 'Curly arrow from $\\text{C}-\\text{H}$ bond into ring restores the 6$\\pi$ system and catalyst',
              },
            },
          ],
        },
        {
          type: 'formula-band',
          items: [
            {
              label: { zh: '硝化亲电试剂生成', en: 'Nitronium Ion Generation' },
              tex: '\\text{HNO}_3 + 2\\text{H}_2\\text{SO}_4 \\rightarrow \\text{NO}_2^+ + 2\\text{HSO}_4^- + \\text{H}_3\\text{O}^+',
              note: {
                zh: '也可写一步式：$\\text{HNO}_3 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{NO}_2^+ + \\text{HSO}_4^- + \\text{H}_2\\text{O}$',
                en: 'CIE also accepts the single-proton stoichiometry $\\text{HNO}_3 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{NO}_2^+ + \\text{HSO}_4^- + \\text{H}_2\\text{O}$.',
              },
            },
            {
              label: { zh: '卤素载体生成卤正离子', en: 'Halogenation Electrophile' },
              tex: '\\text{Br}_2 + \\text{AlBr}_3 \\rightarrow \\text{Br}^+ + \\text{AlBr}_4^-',
              note: {
                zh: '氯化用无水 $\\text{AlCl}_3$ 或 $\\text{FeCl}_3$ 生成 $\\text{Cl}^+$ 与 $\\text{AlCl}_4^-$。',
                en: 'Chlorination uses anhydrous $\\text{AlCl}_3$ or $\\text{FeCl}_3$ to generate $\\text{Cl}^+$ and $\\text{AlCl}_4^-$.',
              },
            },
            {
              label: { zh: '傅克酰基化亲电试剂', en: 'Friedel–Crafts Acylium Ion' },
              tex: '\\text{CH}_3\\text{COCl} + \\text{AlCl}_3 \\rightarrow \\text{CH}_3\\text{C}^+=\\text{O} + \\text{AlCl}_4^-',
              note: {
                zh: '烷基化则由 $\\text{RCl} + \\text{AlCl}_3 \\rightarrow \\text{R}^+ + \\text{AlCl}_4^-$ 生成碳正离子。',
                en: 'Alkylation analogously forms a carbocation $\\text{R}^+$ via $\\text{RCl} + \\text{AlCl}_3 \\rightarrow \\text{R}^+ + \\text{AlCl}_4^-$.',
              },
            },
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '表 15.1 · Benzene 与 Methylbenzene 的七类核心反应（CIE 30.1）',
            en: 'Table 15.1 · Core Reactions of Benzene and Methylbenzene (CIE 30.1)',
          },
          headers: [
            { zh: '反应类型', en: 'Reaction' },
            { zh: '试剂与条件', en: 'Reagents & Conditions' },
            { zh: '产物与反应特征', en: 'Products & Key Notes' },
          ],
          rows: [
            [
              { zh: '环上卤化（{{term:electrophilic-substitution|ES}}）', en: 'Ring halogenation (ES)' },
              {
                zh: '$\\text{Cl}_2$ 或 $\\text{Br}_2$，无水 {{term:halogen-carrier}}（$\\text{AlCl}_3 / \\text{FeCl}_3 / \\text{AlBr}_3$），室温避光',
                en: '$\\text{Cl}_2$ or $\\text{Br}_2$, anhydrous {{term:halogen-carrier}} ($\\text{AlCl}_3 / \\text{FeCl}_3 / \\text{AlBr}_3$), r.t., dark',
              },
              {
                zh: 'Chlorobenzene / bromobenzene + $\\text{HX}$；methylbenzene 得 2- 与 4-卤代甲苯混合物',
                en: 'Halogenoarene + $\\text{HX}$; methylbenzene yields 2- and 4-substituted isomers',
              },
            ],
            [
              { zh: '侧链卤化（自由基取代）', en: 'Side-chain halogenation (FRS)' },
              {
                zh: '$\\text{Cl}_2$ 或 $\\text{Br}_2$，**UV 光照**（或加热回流），无催化剂',
                en: '$\\text{Cl}_2$ or $\\text{Br}_2$, **UV light** (or boiling methylbenzene), no catalyst',
              },
              {
                zh: '$\\text{C}_6\\text{H}_5\\text{CH}_3 \\rightarrow \\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$（进而至 $\\text{C}_6\\text{H}_5\\text{CCl}_3$）+ $\\text{HCl}$；苯环不受破坏',
                en: '$\\text{C}_6\\text{H}_5\\text{CH}_3 \\rightarrow \\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$ (up to $\\text{C}_6\\text{H}_5\\text{CCl}_3$) + $\\text{HCl}$; ring untouched',
              },
            ],
            [
              { zh: '{{term:nitration|Nitration}}（ES）', en: '{{term:nitration|Nitration}} (ES)' },
              {
                zh: 'conc. $\\text{HNO}_3$ + conc. $\\text{H}_2\\text{SO}_4$，**$50\\text{--}55\\,^\\circ\\text{C}$**（benzene $25\\text{--}60\\,^\\circ\\text{C}$；methylbenzene $<30\\,^\\circ\\text{C}$）',
                en: 'conc. $\\text{HNO}_3$ + conc. $\\text{H}_2\\text{SO}_4$, **$50\\text{--}55\\,^\\circ\\text{C}$** (benzene); **$<30\\,^\\circ\\text{C}$** for methylbenzene',
              },
              {
                zh: 'Nitrobenzene + $\\text{H}_2\\text{O}$；温度过高会继续硝化生成 1,3-dinitrobenzene',
                en: 'Nitrobenzene + $\\text{H}_2\\text{O}$; higher temperature causes dinitration (1,3-dinitrobenzene)',
              },
            ],
            [
              { zh: '{{term:friedel-crafts-alkylation|Friedel–Crafts alkylation}}', en: '{{term:friedel-crafts-alkylation|Friedel–Crafts alkylation}}' },
              {
                zh: '卤代烷 $\\text{RCl}$ + 无水 $\\text{AlCl}_3$，加热回流（dry conditions）',
                en: 'Haloalkane $\\text{RCl}$ + anhydrous $\\text{AlCl}_3$, heat under reflux',
              },
              {
                zh: 'Alkylbenzene + $\\text{HCl}$；烷基活化苯环，易发生多烷基化副反应',
                en: 'Alkylbenzene + $\\text{HCl}$; alkyl group activates ring, prone to polyalkylation',
              },
            ],
            [
              { zh: '{{term:friedel-crafts-acylation|Friedel–Crafts acylation}}', en: '{{term:friedel-crafts-acylation|Friedel–Crafts acylation}}' },
              {
                zh: '{{term:acyl-chloride|Acyl chloride}} $\\text{RCOCl}$ + 无水 $\\text{AlCl}_3$，加热回流',
                en: '{{term:acyl-chloride|Acyl chloride}} $\\text{RCOCl}$ + anhydrous $\\text{AlCl}_3$, heat under reflux',
              },
              {
                zh: 'Aryl ketone（如 phenylethanone $\\text{C}_6\\text{H}_5\\text{COCH}_3$）+ $\\text{HCl}$；$-\\text{COR}$ 钝化苯环，停在单取代',
                en: 'Aryl ketone (e.g. phenylethanone) + $\\text{HCl}$; $-\\text{COR}$ deactivates ring, stopping at mono-substitution',
              },
            ],
            [
              { zh: '侧链完全氧化', en: 'Complete side-chain oxidation' },
              {
                zh: '(i) 热碱性 $\\text{KMnO}_4(\\text{aq})$ 回流；(ii) 滴加稀酸（如 dil. $\\text{H}_2\\text{SO}_4$）酸化',
                en: '(i) hot alkaline $\\text{KMnO}_4(\\text{aq})$, reflux; (ii) acidify with dilute acid',
              },
              {
                zh: '任何含至少一个苄位 $\\text{C}-\\text{H}$ 的烷基侧链均氧化为 $-\\text{COOH}$（benzoic acid）；多余碳变为 $\\text{CO}_2$',
                en: 'Any alkyl side-chain with a benzylic $\\text{C}-\\text{H}$ oxidises to $-\\text{COOH}$ (benzoic acid); extra carbons form $\\text{CO}_2$',
              },
            ],
            [
              { zh: '催化加氢（Addition）', en: 'Catalytic hydrogenation' },
              {
                zh: '$3\\text{H}_2$，Ni 或 Pt 催化剂，高温高压（如 $150\\,^\\circ\\text{C}$）',
                en: '$3\\text{H}_2$, Ni or Pt catalyst, heat and high pressure',
              },
              {
                zh: '生成 cyclohexane（甲苯生成 methylcyclohexane），完全破坏离域 $\\pi$ 体系',
                en: 'Forms cyclohexane (or methylcyclohexane), destroying the delocalised $\\pi$ ring',
              },
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: {
            zh: '马蹄形中间体与弯箭头的规范画法',
            en: 'Drawing Standard: The Horseshoe Intermediate & Curly Arrows',
          },
          body: {
            zh: '绘制{{term:arenium-ion|arenium ion}}时，马蹄缺口正对同时连有 $-\\text{H}$ 与亲电基团 $-\\text{E}$ 的 **$sp^3$ 杂化碳原子**，圆弧跨越其余 5 个 $sp^2$ 碳原子，正号 `+` 标于环内。第二步弯箭头从 $\\text{C}-\\text{H}$ 键中点出发指向环内，将成键电子对归还离域 $\\pi$ 体系以恢复芳香性。',
            en: 'In the {{term:arenium-ion}} (Wheland intermediate), orient the open end of the horseshoe toward the single **$sp^3$ carbon** bonded to both $\\text{H}$ and $\\text{E}$, with the arc spanning the remaining five $sp^2$ carbons and `+` inside. Draw the second curly arrow from the $\\text{C}-\\text{H}$ bond into the ring to return the bonding electron pair to the delocalised $\\pi$ system.',
          },
        },
        {
          type: 'table',
          caption: {
            zh: '表 15.2 · 取代苯的定位效应与环活性（CIE 30.1）',
            en: 'Table 15.2 · Substituent Directing Effects & Ring Reactivity (CIE 30.1)',
          },
          headers: [
            { zh: '取代基类别', en: 'Substituent Group' },
            { zh: '电子效应', en: 'Electronic Effect' },
            { zh: '定位位置', en: 'Directing Positions' },
            { zh: '相对苯的反应活性', en: 'Reactivity vs Benzene' },
          ],
          rows: [
            [
              { zh: '$-\\text{NH}_2$，$-\\text{OH}$', en: '$-\\text{NH}_2$, $-\\text{OH}$' },
              {
                zh: 'N/O 孤对电子重叠进入 $\\pi$ 环（强给电子共振，压倒 $-I$）',
                en: 'Lone pair on N/O delocalises into $\\pi$ ring (strong $+M$ outweighs $-I$)',
              },
              { zh: '**2,4-（邻/对位）**；过量 $\\text{Br}_2(\\text{aq})$ 直接 2,4,6-三取代', en: '**2,4-directing**; rapid 2,4,6-trisubstitution with $\\text{Br}_2(\\text{aq})$' },
              { zh: '强活化（无需卤素载体）', en: 'Strongly activating (no catalyst needed)' },
            ],
            [
              { zh: '$-\\text{R}$（如 $-\\text{CH}_3$）', en: '$-\\text{R}$ (e.g. $-\\text{CH}_3$)' },
              {
                zh: '烷基正{{term:inductive-effect|inductive effect}}（$+I$），向环推电子',
                en: 'Positive {{term:inductive-effect}} ($+I$) donates electron density to ring',
              },
              { zh: '**2,4-（邻/对位）**', en: '**2,4-directing**' },
              { zh: '中等活化（硝化 $<30\\,^\\circ\\text{C}$）', en: 'Moderately activating (nitration $<30\\,^\\circ\\text{C}$)' },
            ],
            [
              { zh: '$-\\text{Cl}$，$-\\text{Br}$', en: '$-\\text{Cl}$, $-\\text{Br}$' },
              {
                zh: '强吸电子 $-I$ 钝化环，但卤素孤对电子稳定 2,4-中间体',
                en: 'Strong $-I$ withdraws electron density, while lone pair stabilises 2,4-arenium ions',
              },
              { zh: '**2,4-（邻/对位）**（例外：钝化却邻对位定位）', en: '**2,4-directing** (deactivating yet 2,4-directing)' },
              { zh: '弱钝化', en: 'Weakly deactivating' },
            ],
            [
              { zh: '$-\\text{NO}_2$，$-\\text{COOH}$，$-\\text{COR}$', en: '$-\\text{NO}_2$, $-\\text{COOH}$, $-\\text{COR}$' },
              {
                zh: '吸电子基团（$-I$ 与 $-M$），降低苯环 $\\pi$ 电子云密度',
                en: 'Electron-withdrawing ($-I$ and $-M$) decreases ring $\\pi$ electron density',
              },
              { zh: '**3-（间位 / 3,5-位）**', en: '**3-directing** (meta / 3,5-positions)' },
              { zh: '强钝化（nitrobenzene 不能发生 Friedel–Crafts 反应）', en: 'Strongly deactivating (nitrobenzene fails Friedel–Crafts)' },
            ],
          ],
        },
        {
          type: 'lab',
          labId: 'aromatic-mechanism',
          caption: {
            zh: '分步播放硝化、溴化、傅克酰基化与酰氯加成-消除的电子对弯箭头动画，并切换不同取代基直观观察 2,4-/3-定位效应。',
            en: 'Step through curly-arrow mechanisms for nitration, bromination, Friedel–Crafts acylation and acyl chloride addition–elimination, and inspect substituent directing effects.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-15-1-synthesis-order',
          title: {
            zh: '合成路线顺序决定异构体：3-nitrobenzoic acid vs 4-nitrobenzoic acid',
            en: 'Controlling Isomer Selectivity: 3-Nitrobenzoic Acid vs 4-Nitrobenzoic Acid',
          },
          prompt: {
            zh: '以 methylbenzene（$\\text{C}_6\\text{H}_5\\text{CH}_3$）为原料，分别设计两步合成路线制备 (a) 3-nitrobenzoic acid 与 (b) 4-nitrobenzoic acid。',
            en: 'Starting from methylbenzene ($\\text{C}_6\\text{H}_5\\text{CH}_3$), devise two-step syntheses for (a) 3-nitrobenzoic acid and (b) 4-nitrobenzoic acid.',
          },
          steps: [
            {
              label: { zh: '分析定位效应', en: 'Compare directing effects' },
              explanation: {
                zh: '$-\\text{CH}_3$ 是 2,4-定位基，而 $-\\text{COOH}$ 是 3-定位基。因此“先氧化还是先硝化”直接决定硝基进入 3 位还是 2/4 位。',
                en: '$-\\text{CH}_3$ is 2,4-directing whereas $-\\text{COOH}$ is 3-directing. Reversing oxidation and nitration switches the regioselectivity.',
              },
            },
            {
              label: { zh: '(a) 合成 3-nitrobenzoic acid', en: '(a) Route to 3-nitrobenzoic acid' },
              explanation: {
                zh: '先将侧链氧化为 3-定位基 $-\\text{COOH}$，再进行硝化。',
                en: 'Oxidise the methyl group first to install the 3-directing $-\\text{COOH}$ group, then nitrate.',
              },
              mathTex: '\\text{C}_6\\text{H}_5\\text{CH}_3 \\xrightarrow{\\text{1. hot alk. KMnO}_4\\;\\text{2. H}^+} \\text{C}_6\\text{H}_5\\text{COOH} \\xrightarrow{\\text{conc. HNO}_3 / \\text{conc. H}_2\\text{SO}_4} \\text{3-O}_2\\text{NC}_6\\text{H}_4\\text{COOH}',
            },
            {
              label: { zh: '(b) 合成 4-nitrobenzoic acid', en: '(b) Route to 4-nitrobenzoic acid' },
              explanation: {
                zh: '先在低温下硝化利用 $-\\text{CH}_3$ 的 2,4-定位效应得到 1-methyl-4-nitrobenzene（与 2-异构体分离），再氧化侧链。',
                en: 'Nitrate methylbenzene first below $30\\,^\\circ\\text{C}$ to leverage 2,4-direction, separate the 4-isomer, then oxidise the methyl side-chain.',
              },
              mathTex: '\\text{C}_6\\text{H}_5\\text{CH}_3 \\xrightarrow{\\text{conc. HNO}_3 / \\text{H}_2\\text{SO}_4,\\,<30\\,^\\circ\\text{C}} \\text{4-O}_2\\text{NC}_6\\text{H}_4\\text{CH}_3 \\xrightarrow{\\text{1. hot alk. KMnO}_4\\;\\text{2. H}^+} \\text{4-O}_2\\text{NC}_6\\text{H}_4\\text{COOH}',
            },
          ],
          finalAnswer: {
            zh: '制 3-异构体须先氧化后硝化；制 4-异构体须先硝化（$<30\\,^\\circ\\text{C}$）后氧化。',
            en: '3-isomer: oxidise then nitrate; 4-isomer: nitrate ($<30\\,^\\circ\\text{C}$) then oxidise.',
          },
          trapNote: {
            zh: '用热碱性 $\\text{KMnO}_4$ 氧化后，产物最初是苯甲酸钾盐（$\\text{ArCOO}^-\\text{K}^+$），需补写 “acidify with dilute acid” 酸化得到中性 benzoic acid。',
            en: 'Hot alkaline $\\text{KMnO}_4$ produces the potassium benzoate salt ($\\text{ArCOO}^-\\text{K}^+$); follow with dilute acid to isolate neutral benzoic acid.',
          },
        },
        {
          type: 'checkpoint',
          id: 'cp-15-1-arenes',
          question: {
            zh: '向 ethylbenzene（$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH}_3$）中通入 $\\text{Cl}_2$ 并在强烈 UV 光照下反应（无催化剂），主要有机产物是什么？若改为室温加无水 $\\text{AlCl}_3$ 避光，又得什么？',
            en: 'Ethylbenzene reacts with $\\text{Cl}_2$ under UV light (no catalyst) versus with anhydrous $\\text{AlCl}_3$ in the dark. Which pair of major products is correct?',
          },
          options: [
            {
              id: 'a',
              label: {
                zh: 'UV：2-chloroethylbenzene；$\\text{AlCl}_3$：(1-chloroethyl)benzene',
                en: 'UV: 2-chloroethylbenzene; $\\text{AlCl}_3$: (1-chloroethyl)benzene',
              },
            },
            {
              id: 'b',
              label: {
                zh: 'UV：侧链氯代（如 (1-chloroethyl)benzene）；$\\text{AlCl}_3$：2- 与 4-chloroethylbenzene 混合物',
                en: 'UV: side-chain substitution (e.g. (1-chloroethyl)benzene); $\\text{AlCl}_3$: 2- and 4-chloroethylbenzene',
              },
            },
            {
              id: 'c',
              label: {
                zh: 'UV：侧链氯代；$\\text{AlCl}_3$：3-chloroethylbenzene',
                en: 'UV: side-chain substitution; $\\text{AlCl}_3$: 3-chloroethylbenzene',
              },
            },
            {
              id: 'd',
              label: {
                zh: '两种条件均主要得到 1,2,3,4,5,6-hexachlorocyclohexane 衍生物',
                en: 'Both conditions yield hexachlorocyclohexane addition products',
              },
            },
          ],
          correctId: 'b',
          explanation: {
            zh: 'UV 光照产生 $\\text{Cl}\\cdot$ 自由基，在烷基侧链发生自由基取代；无水 $\\text{AlCl}_3$ 生成 $\\text{Cl}^+$，而给电子乙基（$+I$）引导亲电取代进入环上 2 位和 4 位。',
            en: 'UV light initiates free-radical substitution on the alkyl side-chain, whereas anhydrous $\\text{AlCl}_3$ generates $\\text{Cl}^+$ for electrophilic substitution directed to positions 2 and 4 by the $+I$ ethyl group.',
          },
        },
      ],
    },

    /* =====================================================================
       SECTION 15.2 — Phenol, Carboxylic Acids & Acyl Chlorides
       ===================================================================== */
    {
      id: '15-2-phenol-acids-acyl',
      code: '15.2',
      title: {
        zh: '苯酚、羧酸相对酸性与酰氯反应机理',
        en: 'Phenol, Carboxylic Acids & Acyl Chlorides',
      },
      syllabusRefs: ['31.1', '32.1', '32.2', '33.1', '33.3'],
      summary: {
        zh: '深度解析 phenol 环活化、跨官能团酸性排序（含 chloroethanoic acid 与 benzoic acid）、methanoic/ethanedioic acid 特殊氧化，以及 acyl chloride 的亲核加成-消除与含氯化合物水解对比。',
        en: 'Master phenol ring activation, relative acidity trends (including chloroethanoic and benzoic acids), oxidation of methanoic and ethanedioic acids, acyl chloride addition–elimination, and organochlorine hydrolysis rates.',
      },
      estimatedMinutes: 35,
      blocks: [
        {
          type: 'prose',
          heading: {
            zh: 'Phenol 的双重特性：弱酸性与超活化苯环',
            en: 'Dual Chemistry of Phenol: Weak Acid & Hyperactivated Ring',
          },
          paragraphs: [
            {
              zh: '{{term:phenol}}（$\\text{C}_6\\text{H}_5\\text{OH}$）是微溶于水的白色晶体（熔点 $43\\,^\\circ\\text{C}$），$-\\text{OH}$ 氧原子的一对孤对电子与苯环{{term:delocalised-pi-system|delocalised π system}}重叠，带来两大核心性质：',
              en: '{{term:phenol|Phenol}} ($\\text{C}_6\\text{H}_5\\text{OH}$) is a crystalline solid slightly soluble in water. Overlap of an oxygen lone pair with the benzene {{term:delocalised-pi-system}} produces two hallmark behaviours:',
            },
          ],
          bullets: [
            {
              zh: '**弱酸性**：{{term:phenoxide-ion|phenoxide ion}}（$\\text{C}_6\\text{H}_5\\text{O}^-$）负电荷部分离域分散入苯环，可与 $\\text{Na}$ 及 $\\text{NaOH(aq)}$ 反应，但**不与 $\\text{Na}_2\\text{CO}_3(\\text{aq})$ 反应**。',
              en: '**Weak acidity**: partial charge delocalisation in the {{term:phenoxide-ion}} ($\\text{C}_6\\text{H}_5\\text{O}^-$) enables reaction with $\\text{Na}$ and $\\text{NaOH(aq)}$, but **not** $\\text{Na}_2\\text{CO}_3(\\text{aq})$.',
            },
            {
              zh: '**强活化苯环**：环上 2, 4, 6 位电子云密度显著增大，室温无需卤素载体催化剂即可迅速发生亲电取代。',
              en: '**Hyperactivated ring**: raised electron density at positions 2, 4 and 6 drives rapid, catalyst-free electrophilic substitution at room temperature.',
            },
          ],
          takeaway: {
            zh: '同一对氧孤对电子的离域效应，既稳定了共轭碱 $\\text{C}_6\\text{H}_5\\text{O}^-$，又极大增强了苯环的亲电取代活性。',
            en: 'A single effect—oxygen lone-pair delocalisation into the ring—explains both phenol’s weak acidity and its rapid catalyst-free substitution.',
          },
        },
        {
          type: 'diagram',
          diagramId: 'phenol-vs-benzene-activation',
          caption: {
            zh: '酚羟基氧原子孤对电子侧向离域入苯环，显著提高 2, 4, 6 位电子云密度，无需催化剂即刻与溴水生成白色沉淀 2,4,6-tribromophenol。',
            en: 'Sideways overlap of the oxygen lone pair raises electron density at C-2, C-4 and C-6, driving catalyst-free room-temperature bromination to white 2,4,6-tribromophenol.',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '溴化反应对比：Benzene vs Phenol',
            en: 'Bromination Side-by-Side: Benzene vs Phenol',
          },
          columns: [
            {
              title: { zh: 'Benzene', en: 'Benzene' },
              subtitle: { zh: '$\\text{C}_6\\text{H}_6$ · 未活化苯环', en: '$\\text{C}_6\\text{H}_6$ · Unactivated ring' },
              tone: 'cool',
              points: [
                {
                  zh: '室温下不与 $\\text{Br}_2(\\text{aq})$ 反应',
                  en: 'No reaction with $\\text{Br}_2(\\text{aq})$ at room temperature',
                },
                {
                  zh: '需纯液溴 + 无水 {{term:halogen-carrier}}（$\\text{AlBr}_3 / \\text{FeBr}_3$）',
                  en: 'Requires $\\text{Br}_2(l)$ + anhydrous {{term:halogen-carrier}} ($\\text{AlBr}_3 / \\text{FeBr}_3$)',
                },
                {
                  zh: '单取代生成 bromobenzene + $\\text{HBr}$',
                  en: 'Mono-substitution to bromobenzene + $\\text{HBr}$',
                },
              ],
            },
            {
              title: { zh: 'Phenol', en: 'Phenol' },
              subtitle: { zh: '$\\text{C}_6\\text{H}_5\\text{OH}$ · 孤对电子强活化', en: '$\\text{C}_6\\text{H}_5\\text{OH}$ · Lone-pair activated' },
              tone: 'accent',
              points: [
                {
                  zh: '室温与 $\\text{Br}_2(\\text{aq})$ 立即反应，无需催化剂',
                  en: 'Reacts instantaneously with $\\text{Br}_2(\\text{aq})$ at r.t., no catalyst',
                },
                {
                  zh: '橙色溴水褪色，析出白色沉淀',
                  en: 'Orange bromine water decolourises and white precipitate forms',
                },
                {
                  zh: '直接三取代生成 2,4,6-tribromophenol + $3\\text{HBr}$',
                  en: 'Trisubstitution to 2,4,6-tribromophenol + $3\\text{HBr}$',
                },
              ],
            },
          ],
        },
        {
          type: 'definition',
          id: 'def-phenol-reactivity',
          term: 'Why Phenol Reacts Much Faster with Br2(aq) / Dilute HNO3 than Benzene',
          symbol: '\\text{C}_6\\text{H}_5\\text{OH}',
          en: 'A lone pair of electrons in a p-orbital on the oxygen atom of the -OH group overlaps with and is delocalised into the pi-electron system of the benzene ring. This increases the electron density of the ring (especially at positions 2, 4 and 6), so the ring polarises electrophiles such as Br2 much more strongly and undergoes electrophilic substitution readily at room temperature without a halogen carrier catalyst.',
          zh: '{{term:phenol}}中 $-\\text{OH}$ 氧原子 $p$ 轨道上的一对孤对电子与苯环{{term:delocalised-pi-system|delocalised π system}}重叠并离域入环，显著提高苯环（特别是 2, 4, 6 位）的电子云密度，因此能更强地极化 $\\text{Br}_2$ 等{{term:electrophile}}分子，在室温下无需卤素载体催化剂即可迅速发生{{term:electrophilic-substitution|electrophilic substitution}}。',
          keywords: [
            'lone pair of electrons',
            'p-orbital',
            'delocalised into the pi-electron system',
            'increases the electron density',
            'polarises electrophiles',
            'without a halogen carrier catalyst',
          ],
          equationTex: '\\text{C}_6\\text{H}_5\\text{OH} + 3\\text{Br}_2(\\text{aq}) \\rightarrow \\text{2,4,6-Br}_3\\text{C}_6\\text{H}_2\\text{OH}\\downarrow\\;(\\text{white ppt}) + 3\\text{HBr}',
          examNote: {
            zh: '现象描述满分要素：橙色溴水褪色（orange/brown to colourless）、生成**白色沉淀**（white precipitate of 2,4,6-tribromophenol）、带有消毒水气味。与稀 $\\text{HNO}_3$ 室温生成 2-nitrophenol 与 4-nitrophenol 混合物（浓 $\\text{HNO}_3$ 生成 2,4,6-trinitrophenol）。',
            en: 'Required observations with $\\text{Br}_2(\\text{aq})$: bromine water decolourises AND a white precipitate (2,4,6-tribromophenol) forms. With dilute $\\text{HNO}_3$ at room temperature, a mixture of 2-nitrophenol and 4-nitrophenol forms.',
          },
        },
        {
          type: 'definition',
          id: 'def-relative-acidity',
          term: 'Relative Acidities: Chloroethanoic Acids > Benzoic Acid > Ethanoic Acid > Phenol > Water > Ethanol',
          symbol: '\\pKa',
          en: 'Acidity depends on the stability of the conjugate base anion and the ease of O-H bond dissociation. In chloroethanoic acids, strongly electronegative Cl atoms exert a negative inductive effect (-I), withdrawing electron density from the -COO- group, dispersing its negative charge and stabilising the anion (and weakening the O-H bond). Benzoic acid (pKa 4.20) is stronger than ethanoic acid (pKa 4.76) because the sp2 phenyl ring exerts a weak -I effect compared with the +I methyl group, stabilising C6H5COO-. Carboxylate ions delocalise the negative charge equally over two electronegative oxygen atoms, making carboxylic acids stronger acids than phenol, where charge delocalisation into the benzene ring is less effective. In ethanol, the electron-donating alkyl group (+I) intensifies negative charge density on the ethoxide oxygen, making it attract H+ more strongly than water.',
          zh: '酸性强弱取决于共轭碱阴离子的稳定性与 $\\text{O}-\\text{H}$ 键解离难易。{{term:chloroethanoic-acid|Chloroethanoic acid}}中电负性极强的 $\\text{Cl}$ 原子产生负{{term:inductive-effect|inductive effect}}（$-I$），拉走 $-\\text{COO}^-$ 电荷密度、稳定阴离子并削弱 $\\text{O}-\\text{H}$ 键（$\\text{Cl}$ 越多酸性越强）；benzoic acid（$\\text{p}K_a\\,4.20$）强于 ethanoic acid（$\\text{p}K_a\\,4.76$），因 $sp^2$ 苯环呈弱 $-I$ 效应（对比甲基的 $+I$ 效应），更利于稳定 $\\text{C}_6\\text{H}_5\\text{COO}^-$；羧酸根负电荷在两个高电负性氧原子间均等离域，酸性远强于{{term:phenol}}（负电荷部分离域至碳环）；乙醇中乙基产生正诱导效应（$+I$），增大 ethoxide 氧上负电荷密度，酸性弱于水。',
          keywords: [
            'negative inductive effect',
            'withdrawing electron density',
            'stabilising the anion',
            'weakening the O-H bond',
            'weak -I effect',
            'two electronegative oxygen atoms',
            'electron-donating alkyl group',
            'intensifies negative charge density',
          ],
          equationTex: '\\text{CCl}_3\\text{COOH}\\;(0.65) > \\text{CHCl}_2\\text{COOH}\\;(1.29) > \\text{CH}_2\\text{ClCOOH}\\;(2.86) > \\text{C}_6\\text{H}_5\\text{COOH}\\;(4.20) > \\text{CH}_3\\text{COOH}\\;(4.76) > \\text{C}_6\\text{H}_5\\text{OH}\\;(10.0) > \\text{H}_2\\text{O} > \\text{C}_2\\text{H}_5\\text{OH}',
          examNote: {
            zh: '区分三类酸性官能团的标准化学鉴别：羧酸与 $\\text{Na}_2\\text{CO}_3$ 放 $\\text{CO}_2$；phenol 与 $\\text{NaOH}$ 溶而不与 $\\text{Na}_2\\text{CO}_3$ 反应；ethanol 仅与金属 $\\text{Na}$ 放 $\\text{H}_2$。',
            en: 'Standard diagnostic test: carboxylic acids effervesce with $\\text{Na}_2\\text{CO}_3(\\text{aq})$; phenol dissolves in $\\text{NaOH(aq)}$ but not $\\text{Na}_2\\text{CO}_3(\\text{aq})$; ethanol reacts only with $\\text{Na(s)}$.',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '三阶酸性对比与化学鉴别速查',
            en: 'Three Acidity Tiers & Diagnostic Tests',
          },
          columns: [
            {
              title: { zh: 'Carboxylic Acids', en: 'Carboxylic Acids' },
              subtitle: { zh: '$\\text{p}K_a\\,0.65\\text{--}4.76$', en: '$\\text{p}K_a\\,0.65\\text{--}4.76$' },
              tone: 'accent',
              points: [
                {
                  zh: '负电荷在两个高电负性 O 原子间均等离域',
                  en: 'Negative charge delocalised equally over two O atoms',
                },
                {
                  zh: '$-I$ 增酸：$\\text{Cl}$ 越多越强；$sp^2$ 苯环（弱 $-I$）使 $\\text{C}_6\\text{H}_5\\text{COOH}$ ($4.20$) $>$ $\\text{CH}_3\\text{COOH}$ ($4.76$, $+I$)',
                  en: '$-I$ lowers $\\text{p}K_a$: more $\\text{Cl}$ = stronger; $sp^2$ phenyl (weak $-I$) gives $\\text{C}_6\\text{H}_5\\text{COOH}$ ($4.20$) $>$ $\\text{CH}_3\\text{COOH}$ ($4.76$, $+I$)',
                },
                {
                  zh: '鉴别：与 $\\text{Na}_2\\text{CO}_3(\\text{aq})$ 放出 $\\text{CO}_2$ 气体',
                  en: 'Test: effervesces with $\\text{Na}_2\\text{CO}_3(\\text{aq})$ ($\\text{CO}_2$)',
                },
              ],
            },
            {
              title: { zh: 'Phenol', en: 'Phenol' },
              subtitle: { zh: '$\\text{C}_6\\text{H}_5\\text{OH}$ · $\\text{p}K_a\\,10.0$', en: '$\\text{C}_6\\text{H}_5\\text{OH}$ · $\\text{p}K_a\\,10.0$' },
              tone: 'ok',
              points: [
                {
                  zh: '氧负电荷部分离域至苯环碳上，稳定化弱于羧酸根',
                  en: 'Partial charge delocalisation into carbon ring; weaker than $\\text{RCOO}^-$',
                },
                {
                  zh: '酸性强于水，但弱于碳酸',
                  en: 'Stronger acid than water, weaker than carbonic acid',
                },
                {
                  zh: '鉴别：溶于 $\\text{NaOH(aq)}$，不与 $\\text{Na}_2\\text{CO}_3(\\text{aq})$ 反应',
                  en: 'Test: dissolves in $\\text{NaOH(aq)}$, no reaction with $\\text{Na}_2\\text{CO}_3$',
                },
              ],
            },
            {
              title: { zh: 'Water & Ethanol', en: 'Water & Ethanol' },
              subtitle: { zh: '$\\text{H}_2\\text{O} > \\text{C}_2\\text{H}_5\\text{OH}$', en: '$\\text{H}_2\\text{O} > \\text{C}_2\\text{H}_5\\text{OH}$' },
              tone: 'cool',
              points: [
                {
                  zh: '乙基 $+I$ 推电子加剧 $\\text{C}_2\\text{H}_5\\text{O}^-$ 氧上负电荷密度',
                  en: '$+I$ ethyl group intensifies negative charge on $\\text{C}_2\\text{H}_5\\text{O}^-$',
                },
                {
                  zh: '$\\text{C}_2\\text{H}_5\\text{O}^-$ 更易重新结合 $\\text{H}^+$，酸性弱于水',
                  en: '$\\text{C}_2\\text{H}_5\\text{O}^-$ attracts $\\text{H}^+$ more strongly than $\\text{OH}^-$',
                },
                {
                  zh: '鉴别：乙醇仅与金属 $\\text{Na(s)}$ 反应放 $\\text{H}_2$',
                  en: 'Test: ethanol reacts only with $\\text{Na(s)}$ ($\\text{H}_2$)',
                },
              ],
            },
          ],
        },
        {
          type: 'callout',
          variant: 'key-rule',
          title: {
            zh: '两种特殊羧酸的氧化：Methanoic Acid 与 Ethanedioic Acid',
            en: 'Unique Oxidations: Methanoic Acid & Ethanedioic Acid',
          },
          body: {
            zh: '普通羧酸（如 $\\text{CH}_3\\text{COOH}$）不能被常规氧化剂氧化，但 **methanoic acid（$\\text{HCOOH}$）** 结构中含类醛基 $-\\text{CHO}$，可被温热 Fehling’s solution（砖红沉淀）、Tollens’ reagent（银镜）、酸化 $\\text{K}_2\\text{Cr}_2\\text{O}_7$ 或 $\\text{KMnO}_4$ 氧化为 $\\text{CO}_2 + \\text{H}_2\\text{O}$。**Ethanedioic acid（$\\text{HOOCCOOH}$）** 虽不与 Fehling’s / Tollens’ 反应，但在温热下被**酸化 $\\text{KMnO}_4(\\text{aq})$** 迅速氧化（紫红褪为无色）生成 $2\\text{CO}_2 + \\text{H}_2\\text{O}$。',
            en: 'Ordinary carboxylic acids resist oxidation, but **methanoic acid ($\\text{HCOOH}$)** contains an aldehyde-like $\\text{H}-\\text{C}=\\text{O}$ unit and is oxidised to $\\text{CO}_2 + \\text{H}_2\\text{O}$ by warm Fehling’s, Tollens’, acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ or $\\text{KMnO}_4$. **Ethanedioic acid ($\\text{HOOCCOOH}$)** is oxidised to $2\\text{CO}_2 + \\text{H}_2\\text{O}$ by warm **acidified $\\text{KMnO}_4$** (purple to colourless).',
          },
          equationTex: '5\\text{HOOCCOOH} + 2\\text{MnO}_4^- + 6\\text{H}^+ \\rightarrow 10\\text{CO}_2 + 2\\text{Mn}^{2+} + 8\\text{H}_2\\text{O}',
        },
        {
          type: 'prose',
          heading: {
            zh: 'Acyl Chlorides 的合成与高反应活性',
            en: 'Preparation & High Reactivity of Acyl Chlorides',
          },
          paragraphs: [
            {
              zh: '{{term:acyl-chloride|Acyl chloride}}（$\\text{RCOCl}$）由羧酸经无水氯化制备，其羰基碳同时连接强电负性的 $=\\text{O}$ 与 $-\\text{Cl}$，带有显著 $\\delta^+$ 电荷：',
              en: '{{term:acyl-chloride|Acyl chlorides}} ($\\text{RCOCl}$) are prepared by anhydrous chlorination of carboxylic acids and carry a large $\\delta^+$ charge on the carbonyl carbon:',
            },
          ],
          bullets: [
            {
              zh: '**三种氯化试剂**：$\\text{SOCl}_2$（副产气体 $\\text{SO}_2 + \\text{HCl}$ 自动逸出，产物最纯净）、$\\text{PCl}_5$（室温，副产 $\\text{POCl}_3 + \\text{HCl}$）或 $\\text{PCl}_3$（加热，副产 $\\text{H}_3\\text{PO}_3$）。',
              en: '**Three chlorinating reagents**: $\\text{SOCl}_2$ (cleanest—gaseous $\\text{SO}_2$ and $\\text{HCl}$ escape), $\\text{PCl}_5$ (r.t., gives $\\text{POCl}_3 + \\text{HCl}$), or $\\text{PCl}_3$ (heat, gives $\\text{H}_3\\text{PO}_3$).',
            },
            {
              zh: '**剧烈亲核加成-消除**：与水、醇、碱性 {{term:phenol}}（$\\text{C}_6\\text{H}_5\\text{O}^-$）、氨及伯/仲胺均在室温剧烈发生{{term:nucleophilic-addition-elimination|nucleophilic addition–elimination}}。',
              en: '**Vigorous reaction scope**: reacts rapidly at r.t. via {{term:nucleophilic-addition-elimination}} with water, alcohols, alkaline {{term:phenol}} ($\\text{C}_6\\text{H}_5\\text{O}^-$), $\\text{NH}_3$, and 1°/2° amines.',
            },
            {
              zh: '**成酯优势**：对比羧酸的可逆酸催化酯化，酰氯成酯在室温下**不可逆、速率快且转化完全**，并生成白雾状 $\\text{HCl}$。',
              en: '**Superior esterification**: unlike reversible carboxylic acid esterification, acyl chlorides esterify rapidly at r.t. to completion with steamy $\\text{HCl}$ fumes.',
            },
          ],
          takeaway: {
            zh: '强 $\\delta^+$ 羰基碳 + 极佳离去基 $\\text{Cl}^-$，使酰氯成为制备酯类（含苯酯）与酰胺的高效活性中间体。',
            en: 'A strongly $\\delta^+$ carbonyl carbon paired with a good $\\text{Cl}^-$ leaving group makes acyl chlorides ideal intermediates for esters (including phenyl esters) and amides.',
          },
        },
        {
          type: 'flow',
          heading: {
            zh: '酰氯亲核加成-消除三步机理链',
            en: 'Acyl Chloride Nucleophilic Addition–Elimination Sequence',
          },
          steps: [
            {
              label: { zh: '亲核进攻 $\\text{C}^{\\delta+}=\\text{O}^{\\delta-}$', en: 'Nucleophilic Attack on $\\text{C}^{\\delta+}$' },
              detail: {
                zh: '亲核试剂（$\\text{H}_2\\text{O}/\\text{ROH}/\\text{NH}_3$）孤对进攻羰基碳，$\\text{C}=\\text{O}$ $\\pi$ 键电子移向 O',
                en: 'Nucleophile lone pair attacks carbonyl C while $\\text{C}=\\text{O}$ $\\pi$ bond breaks onto O',
              },
            },
            {
              label: { zh: '四面体氧负离子中间体', en: 'Tetrahedral Oxyanion Intermediate' },
              detail: {
                zh: '中央碳转为四面体，同时携带 $\\text{O}^-$、$-\\text{Cl}$ 与带正电的亲核基团（如 $-\\text{NH}_3^+$）',
                en: 'Tetrahedral intermediate carries $\\text{O}^-$, $-\\text{Cl}$ and protonated nucleophile (e.g. $-\\text{NH}_3^+$)',
              },
            },
            {
              label: { zh: '重建 $\\text{C}=\\text{O}$ 并消除 $\\text{HCl}$', en: 'Reform $\\text{C}=\\text{O}$ & Eliminate $\\text{HCl}$' },
              detail: {
                zh: '$\\text{O}^-$ 孤对回落重建双键，$\\text{C}-\\text{Cl}$ 键断离 $\\text{Cl}^-$，同时 $\\text{N}-\\text{H}/\\text{O}-\\text{H}$ 断键脱去 $\\text{H}^+$',
                en: '$\\text{O}^-$ lone pair reforms $\\text{C}=\\text{O}$, $\\text{Cl}^-$ leaves, and deprotonation releases $\\text{H}^+$',
              },
            },
          ],
        },
        {
          type: 'definition',
          id: 'def-chlorine-hydrolysis',
          term: 'Relative Ease of Hydrolysis: Acyl Chlorides > (Chloromethyl)benzene > Chloroalkanes > Chlorobenzene',
          symbol: '\\text{RCOCl} > \\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl} > \\text{RCl} > \\text{C}_6\\text{H}_5\\text{Cl}',
          en: 'Acyl chlorides hydrolyse vigorously with cold water because the carbonyl carbon is bonded to two electronegative atoms (O and Cl), making it strongly delta-positive and highly susceptible to nucleophilic attack via addition-elimination. (Chloromethyl)benzene (C6H5CH2Cl) hydrolyses rapidly with aqueous AgNO3 (giving an immediate white AgCl precipitate) because the side-chain C-Cl bond breaks to form a stabilised benzylic carbocation (C6H5CH2+) whose positive charge delocalises into the ring. Simple chloroalkanes require refluxing with NaOH(aq) because the carbon carries a smaller delta-positive charge. Chlorobenzene does not undergo hydrolysis with NaOH(aq) because a lone pair on the Cl atom overlaps and delocalises into the benzene pi-system, giving the C-Cl bond partial double-bond character that makes it much stronger and harder to break.',
          zh: '{{term:acyl-chloride|Acyl chloride}} 与冷水即剧烈水解，因羰基碳连有强电负性 $\\text{O}$ 与 $\\text{Cl}$，带极强 $\\delta^+$，迅速经加成-消除反应；**(chloromethyl)benzene**（$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$）迅速水解（与 $\\text{AgNO}_3(\\text{aq})$ 室温立现白色 $\\text{AgCl}$ 沉淀），因侧链 $\\text{C}-\\text{Cl}$ 断裂生成正电荷离域入苯环的**稳定苄基碳正离子（$\\text{C}_6\\text{H}_5\\text{CH}_2^+$）**；普通 chloroalkane 碳 $\\delta^+$ 较弱，需与 $\\text{NaOH(aq)}$ 加热回流；chlorobenzene 与 $\\text{NaOH(aq)}$ 不水解，因 $\\text{Cl}$ 孤对电子离域入苯环 $\\pi$ 体系，赋予 $\\text{C}-\\text{Cl}$ 键**部分双键性质（partial double-bond character）**而难以断裂。',
          keywords: [
            'two electronegative atoms',
            'strongly delta-positive',
            'stabilised benzylic carbocation',
            'lone pair on the Cl atom',
            'delocalises into the benzene pi-system',
            'partial double-bond character',
            'stronger and harder to break',
          ],
          examNote: {
            zh: '若比较 acyl bromide（$\\text{RCOBr}$）与 acyl chloride（$\\text{RCOCl}$），$\\text{RCOBr}$ 水解更快，因 $\\text{C}-\\text{Br}$ 键能弱于 $\\text{C}-\\text{Cl}$ 键；对比同分异构体 $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$ 与 4-chloromethylbenzene（环上氯），加入 $\\text{AgNO}_3(\\text{aq})$ 仅侧链氯立即沉淀 $\\text{AgCl}$。',
            en: 'Acyl bromides hydrolyse even faster than acyl chlorides owing to the weaker $\\text{C}-\\text{Br}$ bond. Between isomers $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$ and ring-substituted chloromethylbenzene, only the side-chain chloride gives an immediate white $\\text{AgCl}$ precipitate with aqueous $\\text{AgNO}_3$.',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '四类含氯有机物水解活性对照',
            en: 'Hydrolysis Reactivity Across Four Organochlorine Classes',
          },
          columns: [
            {
              title: { zh: 'Acyl Chloride', en: 'Acyl Chloride' },
              subtitle: { zh: '$\\text{RCOCl}$ · 剧烈水解', en: '$\\text{RCOCl}$ · Vigorous' },
              tone: 'accent',
              points: [
                { zh: '冷水即瞬间水解，释放白雾 $\\text{HCl}$', en: 'Instant violent hydrolysis in cold water ($\\text{HCl}$ fumes)' },
                { zh: '羰基碳连 $\\text{O}$ 与 $\\text{Cl}$，带最强 $\\delta^+$', en: 'Carbonyl C bonded to $\\text{O}$ & $\\text{Cl}$ (largest $\\delta^+$)' },
                { zh: '机理：{{term:nucleophilic-addition-elimination|Addition–elimination}}', en: 'Mechanism: {{term:nucleophilic-addition-elimination}}' },
              ],
            },
            {
              title: { zh: '(Chloromethyl)benzene', en: '(Chloromethyl)benzene' },
              subtitle: { zh: '$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$ · 迅速水解', en: '$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$ · Rapid' },
              tone: 'ok',
              points: [
                { zh: '室温遇 $\\text{AgNO}_3(\\text{aq})$ 立即产生白色 $\\text{AgCl}$ 沉淀', en: 'Immediate white $\\text{AgCl}$ ppt with $\\text{AgNO}_3(\\text{aq})$' },
                { zh: '侧链 $\\text{Cl}$ 不与环共轭；断键生成稳定苄基碳正离子 $\\text{C}_6\\text{H}_5\\text{CH}_2^+$', en: 'Side-chain $\\text{C}-\\text{Cl}$ cleaves to ring-stabilised $\\text{C}_6\\text{H}_5\\text{CH}_2^+$' },
                { zh: '活性显著高于普通伯氯代烷与氯苯', en: 'Far faster than primary $\\text{RCl}$ and inert $\\text{C}_6\\text{H}_5\\text{Cl}$' },
              ],
            },
            {
              title: { zh: 'Chloroalkane', en: 'Chloroalkane' },
              subtitle: { zh: '$\\text{RCl}$ · 缓慢水解', en: '$\\text{RCl}$ · Slow' },
              tone: 'cool',
              points: [
                { zh: '需与 $\\text{NaOH(aq)}$ 回流；温热 $\\text{AgNO}_3$ 慢出沉淀', en: 'Requires warm/reflux $\\text{NaOH(aq)}$; slow $\\text{AgCl}$ ppt' },
                { zh: '碳仅连一个 $-\\text{Cl}$，$\\delta^+$ 较弱', en: 'Modest $\\delta^+$ from a single $-\\text{Cl}$ substituent' },
                { zh: '机理：亲核取代（$\\text{S}_\\text{N}2 / \\text{S}_\\text{N}1$）', en: 'Mechanism: nucleophilic substitution' },
              ],
            },
            {
              title: { zh: 'Chlorobenzene', en: 'Chlorobenzene' },
              subtitle: { zh: '$\\text{C}_6\\text{H}_5\\text{Cl}$ · 惰性不水解', en: '$\\text{C}_6\\text{H}_5\\text{Cl}$ · Inert' },
              tone: 'neutral',
              points: [
                { zh: '与 $\\text{NaOH(aq)}$ 回流或 $\\text{AgNO}_3$ 均无反应', en: 'No hydrolysis with refluxing $\\text{NaOH(aq)}$ or $\\text{AgNO}_3$' },
                { zh: '$\\text{Cl}$ 孤对电子离域入苯环 $\\pi$ 体系', en: '$\\text{Cl}$ lone pair delocalises into benzene $\\pi$ ring' },
                { zh: '$\\text{C}-\\text{Cl}$ 具**部分双键性质**，键强难断且环排斥 $\\text{OH}^-$', en: '**Partial double-bond character** strengthens $\\text{C}-\\text{Cl}$' },
              ],
            },
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '表 15.3 · Acyl Chloride（以 $\\text{CH}_3\\text{COCl}$ 为例）的五类亲核加成-消除反应',
            en: 'Table 15.3 · Five Nucleophilic Addition–Elimination Reactions of Ethanoyl Chloride',
          },
          headers: [
            { zh: '亲核试剂', en: 'Nucleophile' },
            { zh: '化学方程式', en: 'Balanced Equation' },
            { zh: '有机产物与条件', en: 'Organic Product & Conditions' },
          ],
          rows: [
            [
              { zh: '水 $\\text{H}_2\\text{O}$', en: 'Water $\\text{H}_2\\text{O}$' },
              {
                zh: '$\\text{CH}_3\\text{COCl} + \\text{H}_2\\text{O} \\rightarrow \\text{CH}_3\\text{COOH} + \\text{HCl}$',
                en: '$\\text{CH}_3\\text{COCl} + \\text{H}_2\\text{O} \\rightarrow \\text{CH}_3\\text{COOH} + \\text{HCl}$',
              },
              { zh: 'Carboxylic acid（室温冷水剧烈反应，白雾 $\\text{HCl}$）', en: 'Carboxylic acid (vigorous with cold water, steamy $\\text{HCl}$ fumes)' },
            ],
            [
              { zh: '醇 $\\text{C}_2\\text{H}_5\\text{OH}$', en: 'Alcohol $\\text{C}_2\\text{H}_5\\text{OH}$' },
              {
                zh: '$\\text{CH}_3\\text{COCl} + \\text{C}_2\\text{H}_5\\text{OH} \\rightarrow \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{HCl}$',
                en: '$\\text{CH}_3\\text{COCl} + \\text{C}_2\\text{H}_5\\text{OH} \\rightarrow \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{HCl}$',
              },
              { zh: 'Ester（室温，快速且完全，不可逆）', en: 'Ester (room temperature, rapid and irreversible)' },
            ],
            [
              { zh: '碱性 {{term:phenol}}（$\\text{C}_6\\text{H}_5\\text{O}^-\\text{Na}^+$）', en: 'Phenol in $\\text{NaOH(aq)}$' },
              {
                zh: '$\\text{CH}_3\\text{COCl} + \\text{C}_6\\text{H}_5\\text{O}^-\\text{Na}^+ \\rightarrow \\text{CH}_3\\text{COOC}_6\\text{H}_5 + \\text{NaCl}$',
                en: '$\\text{CH}_3\\text{COCl} + \\text{C}_6\\text{H}_5\\text{O}^-\\text{Na}^+ \\rightarrow \\text{CH}_3\\text{COOC}_6\\text{H}_5 + \\text{NaCl}$',
              },
              { zh: 'Phenyl ester（羧酸无法直接与 phenol 成酯，必须用酰氯）', en: 'Phenyl ester (phenol does not esterify with carboxylic acids; acyl chloride required)' },
            ],
            [
              { zh: '浓氨水 $\\text{NH}_3$（过量）', en: 'Conc. $\\text{NH}_3$ (excess)' },
              {
                zh: '$\\text{CH}_3\\text{COCl} + 2\\text{NH}_3 \\rightarrow \\text{CH}_3\\text{CONH}_2 + \\text{NH}_4\\text{Cl}$',
                en: '$\\text{CH}_3\\text{COCl} + 2\\text{NH}_3 \\rightarrow \\text{CH}_3\\text{CONH}_2 + \\text{NH}_4\\text{Cl}$',
              },
              { zh: 'Primary {{term:amide}}（室温；若氨不过量则副产 $\\text{HCl}$）', en: 'Unsubstituted {{term:amide}} (r.t.; excess $\\text{NH}_3$ neutralises $\\text{HCl}$ to $\\text{NH}_4\\text{Cl}$)' },
            ],
            [
              { zh: '伯胺 $\\text{CH}_3\\text{NH}_2$', en: 'Primary amine $\\text{CH}_3\\text{NH}_2$' },
              {
                zh: '$\\text{CH}_3\\text{COCl} + 2\\text{CH}_3\\text{NH}_2 \\rightarrow \\text{CH}_3\\text{CONHCH}_3 + \\text{CH}_3\\text{NH}_3^+\\text{Cl}^-$',
                en: '$\\text{CH}_3\\text{COCl} + 2\\text{CH}_3\\text{NH}_2 \\rightarrow \\text{CH}_3\\text{CONHCH}_3 + \\text{CH}_3\\text{NH}_3^+\\text{Cl}^-$',
              },
              { zh: '$N$-substituted {{term:amide}}（室温，同理仲胺生成 $N,N$-二取代酰胺）', en: '$N$-substituted {{term:amide}} (r.t.; secondary amines give $N,N$-disubstituted amides)' },
            ],
          ],
        },
        {
          type: 'lab',
          labId: 'acyl-mechanism',
          caption: {
            zh: '分步播放酰氯（$\\text{RCOCl}$）与 $\\text{H}_2\\text{O}$、$\\text{ROH}$、$\\text{NH}_3$ 及伯胺的亲核加成-消除弯箭头动画，观察四面体中间体与三条消除弯箭头，并对比含氯化合物的水解速率。',
            en: 'Step through curly-arrow nucleophilic addition–elimination of acyl chlorides ($\\text{RCOCl}$) with $\\text{H}_2\\text{O}$, $\\text{ROH}$, $\\text{NH}_3$ and primary amines, inspect the tetrahedral intermediate, and compare organochlorine hydrolysis rates.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-15-2-phenol-ester',
          title: {
            zh: '为什么不能用 Benzoic Acid + Phenol 直接合成 Phenyl Benzoate？',
            en: 'Synthesising Phenyl Benzoate from Benzoic Acid and Phenol',
          },
          prompt: {
            zh: '设计从 benzoic acid（$\\text{C}_6\\text{H}_5\\text{COOH}$）和 {{term:phenol}}（$\\text{C}_6\\text{H}_5\\text{OH}$）出发合成 phenyl benzoate（$\\text{C}_6\\text{H}_5\\text{COOC}_6\\text{H}_5$）的两步路线，并写出化学方程式。',
            en: 'Devise a two-step synthesis of phenyl benzoate ($\\text{C}_6\\text{H}_5\\text{COOC}_6\\text{H}_5$) from benzoic acid and phenol, giving balanced equations.',
          },
          steps: [
            {
              label: { zh: 'Step 1：将羧酸活化为酰氯', en: 'Step 1: Convert benzoic acid to benzoyl chloride' },
              explanation: {
                zh: '{{term:phenol}}中氧原子孤对电子离域入苯环，亲核性太弱，不能直接与羧酸发生酯化。须先用 $\\text{SOCl}_2$（或 $\\text{PCl}_5$）将 benzoic acid 转化为高活性的 benzoyl chloride。',
                en: 'Because the oxygen lone pair in phenol delocalises into the ring, phenol is too weak a nucleophile to esterify carboxylic acids directly. First convert benzoic acid to benzoyl chloride using $\\text{SOCl}_2$.',
              },
              mathTex: '\\text{C}_6\\text{H}_5\\text{COOH} + \\text{SOCl}_2 \\rightarrow \\text{C}_6\\text{H}_5\\text{COCl} + \\text{SO}_2 + \\text{HCl}',
            },
            {
              label: { zh: 'Step 2：将 phenol 转化为 phenoxide 后与酰氯反应', en: 'Step 2: React benzoyl chloride with alkaline phenol' },
              explanation: {
                zh: '用 $\\text{NaOH(aq)}$ 将 {{term:phenol}} 转化为亲核性更强的 {{term:phenoxide-ion}}（$\\text{C}_6\\text{H}_5\\text{O}^-$），再与 benzoyl chloride 发生亲核加成-消除反应。',
                en: 'Deprotonate phenol with $\\text{NaOH(aq)}$ to generate the stronger nucleophile $\\text{C}_6\\text{H}_5\\text{O}^-$, then react with benzoyl chloride.',
              },
              mathTex: '\\text{C}_6\\text{H}_5\\text{COCl} + \\text{C}_6\\text{H}_5\\text{O}^-\\text{Na}^+ \\rightarrow \\text{C}_6\\text{H}_5\\text{COOC}_6\\text{H}_5 + \\text{NaCl}',
            },
          ],
          finalAnswer: {
            zh: 'Step 1: $\\text{SOCl}_2$（生成 $\\text{C}_6\\text{H}_5\\text{COCl}$）；Step 2: $\\text{C}_6\\text{H}_5\\text{OH}$ 溶于 $\\text{NaOH(aq)}$ 中与之反应。',
            en: 'Step 1: $\\text{SOCl}_2$ to form $\\text{C}_6\\text{H}_5\\text{COCl}$; Step 2: react with phenol dissolved in $\\text{NaOH(aq)}$.',
          },
        },
        {
          type: 'checkpoint',
          id: 'cp-15-2-acidity-hydrolysis',
          question: {
            zh: '将等物质的量的 4-hydroxybenzoic acid（$\\text{HO}-\\text{C}_6\\text{H}_4-\\text{COOH}$）分别与过量 $\\text{Na}_2\\text{CO}_3(\\text{aq})$、过量 $\\text{NaOH(aq)}$ 及过量 $\\text{Na(s)}$ 反应，生成的有机钠盐化学式依次为？',
            en: 'Excess $\\text{Na}_2\\text{CO}_3(\\text{aq})$, excess $\\text{NaOH(aq)}$, and excess $\\text{Na(s)}$ are each added to 4-hydroxybenzoic acid ($\\text{HO}-\\text{C}_6\\text{H}_4-\\text{COOH}$). Which organic salts form respectively?',
          },
          options: [
            {
              id: 'a',
              label: {
                zh: '$\\text{Na}_2\\text{CO}_3$: $\\text{HO}-\\text{C}_6\\text{H}_4-\\text{COONa}$；$\\text{NaOH}$ 与 $\\text{Na}$: 均为 $\\text{NaO}-\\text{C}_6\\text{H}_4-\\text{COONa}$',
                en: '$\\text{Na}_2\\text{CO}_3$: $\\text{HO}-\\text{C}_6\\text{H}_4-\\text{COONa}$; both $\\text{NaOH}$ and $\\text{Na}$: $\\text{NaO}-\\text{C}_6\\text{H}_4-\\text{COONa}$',
              },
            },
            {
              id: 'b',
              label: {
                zh: '三者均生成二钠盐 $\\text{NaO}-\\text{C}_6\\text{H}_4-\\text{COONa}$',
                en: 'All three form the disodium salt $\\text{NaO}-\\text{C}_6\\text{H}_4-\\text{COONa}$',
              },
            },
            {
              id: 'c',
              label: {
                zh: '$\\text{Na}_2\\text{CO}_3$ 与 $\\text{NaOH}$ 仅与 $-\\text{COOH}$ 反应；只有 $\\text{Na}$ 与酚羟基反应',
                en: 'Both $\\text{Na}_2\\text{CO}_3$ and $\\text{NaOH}$ react only with $-\\text{COOH}$; only $\\text{Na}$ reacts with phenolic $-\\text{OH}$',
              },
            },
            {
              id: 'd',
              label: {
                zh: '仅 $\\text{NaOH}$ 生成二钠盐，金属 $\\text{Na}$ 不与 $-\\text{COOH}$ 反应',
                en: 'Only $\\text{NaOH}$ forms the disodium salt; $\\text{Na}$ does not react with $-\\text{COOH}$',
              },
            },
          ],
          correctId: 'a',
          explanation: {
            zh: '酚羟基酸性弱于碳酸，因此 $\\text{Na}_2\\text{CO}_3$ 只中和 $-\\text{COOH}$；而强碱 $\\text{NaOH}$ 和金属 $\\text{Na}$ 可同时与 $-\\text{COOH}$ 和酚 $-\\text{OH}$ 反应生成二钠盐。',
            en: 'Phenolic $-\\text{OH}$ is too weakly acidic to react with $\\text{Na}_2\\text{CO}_3$, so only $-\\text{COOH}$ is neutralised; both $\\text{NaOH}$ and $\\text{Na}$ react with both $-\\text{COOH}$ and phenolic $-\\text{OH}$.',
          },
        },
      ],
    },

    /* =====================================================================
       SECTION 15.3 — Amines, Diazonium Salts & Amides
       ===================================================================== */
    {
      id: '15-3-amines-amides',
      code: '15.3',
      title: {
        zh: '胺、重氮盐、偶氮染料与酰胺化学',
        en: 'Amines, Diazonium Salts & Amides',
      },
      syllabusRefs: ['34.1', '34.2', '34.3'],
      summary: {
        zh: '掌握胺的碱性排序与四种合成路线、phenylamine 溴化与低温重氮化（$<10\\,^\\circ\\text{C}$）偶联生成 azo dye，以及 amide 的中性本质与酸碱水解。',
        en: 'Compare amine and amide basicities, master the four amine synthesis routes, phenylamine diazotisation (<10 °C) and azo dye coupling, and acid/alkaline amide hydrolysis.',
      },
      estimatedMinutes: 35,
      blocks: [
        {
          type: 'definition',
          id: 'def-basicity-order',
          term: 'Relative Basicities: Ethylamine > Ammonia > Phenylamine > Ethanamide',
          symbol: '\\text{RNH}_2 > \\text{NH}_3 > \\text{ArNH}_2 > \\text{RCONH}_2',
          en: 'Basicity depends on the availability of the lone pair on the nitrogen atom to accept a proton (form a dative covalent bond with H+). Ethylamine is a stronger base than ammonia because the electron-donating ethyl group exerts a positive inductive effect (+I), increasing electron density on N. Phenylamine is a weaker base than ammonia because the lone pair on N overlaps with and is delocalised into the benzene pi-ring, making it less available to accept H+. Amides (such as ethanamide) are neutral because the N lone pair is strongly delocalised into the electron-withdrawing C=O carbonyl group.',
          zh: '{{term:basicity|Basicity}}取决于氮原子上孤对电子接受质子（与 $\\text{H}^+$ 形成配位共价键）的难易程度。Ethylamine 碱性强于 $\\text{NH}_3$，因乙基具有正{{term:inductive-effect|inductive effect}}（$+I$），增大 N 上电子云密度；{{term:phenylamine}}碱性弱于 $\\text{NH}_3$，因 N 的孤对电子重叠并离域进入苯环 $\\pi$ 体系，较难结合 $\\text{H}^+$；{{term:amide}}（如 ethanamide）呈中性，因 N 的孤对电子强烈离域至吸电子的 $\\text{C}=\\text{O}$ 羰基。',
          keywords: [
            'availability of the lone pair',
            'accept a proton',
            'positive inductive effect',
            'increasing electron density on N',
            'delocalised into the benzene pi-ring',
            'electron-withdrawing C=O',
          ],
          examNote: {
            zh: '对比 benzylamine（$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2$）：N 与苯环之间隔着 $-\\text{CH}_2-$，孤对电子局域在氮原子上且受 $-\\text{CH}_2-$ 的 $+I$ 效应增强，因此碱性排序为 `benzylamine > ammonia > phenylamine`（见 9701/42/M/J/24 Q8）。',
            en: 'Contrast benzylamine ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2$): the $-\\text{CH}_2-$ spacer keeps the N lone pair localised and adds a $+I$ push, giving `benzylamine > ammonia > phenylamine` (9701/42/M/J/24 Q8).',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '含氮化合物碱性阶梯对照',
            en: 'Basicity Ladder Across Nitrogen Functional Groups',
          },
          columns: [
            {
              title: { zh: 'Alkylamines & Benzylamine', en: 'Alkylamines & Benzylamine' },
              subtitle: { zh: '$\\text{RNH}_2$, $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2$ · 最强', en: '$\\text{RNH}_2$, $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2$ · Strongest' },
              tone: 'ok',
              points: [
                { zh: '烷基或 $-\\text{CH}_2-$ 呈 $+I$ 推电子效应', en: 'Alkyl / $-\\text{CH}_2-$ exerts $+I$ electron donation' },
                { zh: 'N 孤对电子云密度提高，最易配位结合 $\\text{H}^+$', en: 'Higher N electron density makes proton acceptance easiest' },
              ],
            },
            {
              title: { zh: 'Ammonia', en: 'Ammonia' },
              subtitle: { zh: '$\\text{NH}_3$ · 基准对比', en: '$\\text{NH}_3$ · Benchmark' },
              tone: 'cool',
              points: [
                { zh: 'N 孤对电子局域存在，无 $+I$ 或共轭离域', en: 'Localised N lone pair with neither $+I$ nor delocalisation' },
                { zh: '碱性居于脂肪胺与苯胺之间', en: 'Intermediate between alkylamines and phenylamine' },
              ],
            },
            {
              title: { zh: 'Phenylamine', en: 'Phenylamine' },
              subtitle: { zh: '$\\text{C}_6\\text{H}_5\\text{NH}_2$ · 较弱', en: '$\\text{C}_6\\text{H}_5\\text{NH}_2$ · Weaker' },
              tone: 'accent',
              points: [
                { zh: 'N 孤对电子重叠离域进入苯环 $\\pi$ 体系', en: 'N lone pair overlaps and delocalises into benzene $\\pi$ ring' },
                { zh: '结合 $\\text{H}^+$ 能力降低，但显著活化苯环', en: 'Less available to accept $\\text{H}^+$, while activating the ring' },
              ],
            },
            {
              title: { zh: 'Amides', en: 'Amides' },
              subtitle: { zh: '$\\text{RCONH}_2$ · 中性', en: '$\\text{RCONH}_2$ · Neutral' },
              tone: 'neutral',
              points: [
                { zh: 'N 孤对电子强烈离域至强吸电子 $\\text{C}=\\text{O}$ 羰基', en: 'N lone pair strongly delocalised into electron-withdrawing $\\text{C}=\\text{O}$' },
                { zh: '几乎不接受质子，水溶液呈中性', en: 'Virtually non-basic; neutral in aqueous solution' },
              ],
            },
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '表 15.4 · 胺（Amines）的四大核心制备方法与 CIE 必写条件',
            en: 'Table 15.4 · Four CIE Synthesis Routes to Primary Amines',
          },
          headers: [
            { zh: '起始原料', en: 'Starting Material' },
            { zh: '试剂与条件', en: 'Reagents & Conditions' },
            { zh: '碳链变化与考试要点', en: 'Carbon Chain & Exam Note' },
          ],
          rows: [
            [
              { zh: 'Halogenoalkane $\\text{R}-\\text{X}$', en: 'Halogenoalkane $\\text{R}-\\text{X}$' },
              {
                zh: '**过量**乙醇氨溶液（excess ethanolic $\\text{NH}_3$），密闭管加压加热',
                en: '**Excess** ethanolic $\\text{NH}_3$, heat under pressure in a sealed tube',
              },
              {
                zh: '碳链不变；须用过量 $\\text{NH}_3$ 以减少伯胺继续亲核取代生成仲/叔胺及季铵盐',
                en: 'Same carbon count; excess $\\text{NH}_3$ minimises further substitution to 2°/3° amines and quaternary salts',
              },
            ],
            [
              { zh: 'Nitrile $\\text{R}-\\text{C}\\equiv\\text{N}$', en: 'Nitrile $\\text{R}-\\text{C}\\equiv\\text{N}$' },
              {
                zh: '$\\text{LiAlH}_4$ / dry ether（后加水游离出中性胺），或 $\\text{H}_2$ + Ni 催化剂加热，或 $\\text{Na}$ / ethanol',
                en: '$\\text{LiAlH}_4$ in dry ether (followed by water to release the free amine), or $\\text{H}_2$/Ni heat, or $\\text{Na}$ in ethanol',
              },
              {
                zh: '由 $\\text{R}-\\text{X} \\xrightarrow{\\text{KCN/EtOH}} \\text{RCN}$ 延伸碳链 $+1$，仅得纯净伯胺 $\\text{RCH}_2\\text{NH}_2$',
                en: 'Extends carbon chain by $+1$ from $\\text{R}-\\text{X}$; yields pure primary amine without over-alkylation',
              },
            ],
            [
              { zh: '{{term:amide|Amide}} $\\text{RCONH}_2$', en: '{{term:amide|Amide}} $\\text{RCONH}_2$' },
              {
                zh: '$\\text{LiAlH}_4$ / dry ether（后水解）',
                en: '$\\text{LiAlH}_4$ in dry ether (followed by water)',
              },
              {
                zh: '将 $\\text{C}=\\text{O}$ 完全还原为 $-\\text{CH}_2-$，生成 $\\text{RCH}_2\\text{NH}_2$（$\\text{NaBH}_4$ 还原力不足！）',
                en: 'Reduces $\\text{C}=\\text{O}$ completely to $-\\text{CH}_2-$ ($\\text{NaBH}_4$ is too weak)',
              },
            ],
            [
              { zh: 'Nitrobenzene $\\text{C}_6\\text{H}_5\\text{NO}_2$', en: 'Nitrobenzene $\\text{C}_6\\text{H}_5\\text{NO}_2$' },
              {
                zh: '(i) **Sn + conc. HCl** 加热回流；(ii) 加过量 $\\text{NaOH(aq)}$ 中和',
                en: '(i) **Sn + conc. HCl**, heat under reflux; (ii) add excess $\\text{NaOH(aq)}$',
              },
              {
                zh: '酸中先得苯铵盐 $\\text{C}_6\\text{H}_5\\text{NH}_3^+\\text{Cl}^-$，加碱方可游离出 {{term:phenylamine}}',
                en: 'Acidic reduction gives $\\text{C}_6\\text{H}_5\\text{NH}_3^+\\text{Cl}^-$; $\\text{NaOH(aq)}$ liberates free {{term:phenylamine}}',
              },
            ],
          ],
        },
        {
          type: 'prose',
          heading: {
            zh: 'Phenylamine 的重氮化、制酚与偶氮染料偶联',
            en: 'Diazotisation, Conversion to Phenol & Azo Dye Coupling',
          },
          paragraphs: [
            {
              zh: '{{term:phenylamine}}（$\\text{C}_6\\text{H}_5\\text{NH}_2$）兼具强环活化与芳香重氮化两条主线，温度直接决定重氮盐去向：',
              en: '{{term:phenylamine|Phenylamine}} ($\\text{C}_6\\text{H}_5\\text{NH}_2$) combines strong ring activation with diazonium chemistry, where temperature governs the product:',
            },
          ],
          bullets: [
            {
              zh: '**溴水三取代**：室温下使 $\\text{Br}_2(\\text{aq})$ 褪色并析出白色沉淀 2,4,6-tribromophenylamine（无需催化剂）。',
              en: '**Bromination**: decolourises $\\text{Br}_2(\\text{aq})$ at r.t. without a catalyst, giving a white precipitate of 2,4,6-tribromophenylamine.',
            },
            {
              zh: '**重氮化与热解制酚**：冰浴 **$<10\\,^\\circ\\text{C}$** 下与 $\\text{NaNO}_2 + \\text{dil. HCl}$ 生成{{term:diazonium-salt|diazonium salt}}（$\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$）；加热水溶液（$>10\\,^\\circ\\text{C}$）脱去 $\\text{N}_2$ 气体得 {{term:phenol}}。',
              en: '**Diazotisation & phenol route**: $\\text{NaNO}_2 + \\text{HCl}$ **below $10\\,^\\circ\\text{C}$** gives $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$; warming in water ($>10\\,^\\circ\\text{C}$) evolves $\\text{N}_2(g)$ to form {{term:phenol}}.',
            },
            {
              zh: '**低温偶氮偶联**：保持 **$<10\\,^\\circ\\text{C}$** 与溶于 $\\text{NaOH(aq)}$ 的 {{term:phenol}}（或 naphthalen-2-ol）在 4-位发生亲电取代，生成含扩展共轭 $-\\text{N}=\\text{N}-$ 发色团的鲜艳{{term:azo-dye|azo dye}}。',
              en: '**Azo coupling ($<10\\,^\\circ\\text{C}$)**: $\\text{C}_6\\text{H}_5\\text{N}_2^+$ attacks alkaline {{term:phenol}} ($\\text{C}_6\\text{H}_5\\text{O}^-$) at the 4-position, yielding a brightly coloured {{term:azo-dye}} with an extended $-\\text{N}=\\text{N}-$ chromophore.',
            },
          ],
          takeaway: {
            zh: '温度分岔口诀：$<10\\,^\\circ\\text{C}$ 保重氮并偶联成染料；$>10\\,^\\circ\\text{C}$ 加热放 $\\text{N}_2$ 制苯酚。',
            en: 'Temperature switch: keep $<10\\,^\\circ\\text{C}$ to form and couple the diazonium ion; warm above $10\\,^\\circ\\text{C}$ to hydrolyse it to phenol + $\\text{N}_2$.',
          },
        },
        {
          type: 'flow',
          heading: {
            zh: '经典芳香合成主链：Benzene → Azo Dye',
            en: 'Signature Aromatic Chain: Benzene → Azo Dye',
          },
          steps: [
            {
              label: { zh: 'Benzene → Nitrobenzene', en: 'Benzene → Nitrobenzene' },
              detail: {
                zh: 'conc. $\\text{HNO}_3$ / conc. $\\text{H}_2\\text{SO}_4$，$50\\text{--}55\\,^\\circ\\text{C}$',
                en: 'conc. $\\text{HNO}_3$ / conc. $\\text{H}_2\\text{SO}_4$, $50\\text{--}55\\,^\\circ\\text{C}$',
              },
            },
            {
              label: { zh: '→ Phenylamine', en: '→ Phenylamine' },
              detail: {
                zh: 'Sn + conc. $\\text{HCl}$ 回流，再加过量 $\\text{NaOH(aq)}$',
                en: 'Sn + conc. $\\text{HCl}$ reflux, then excess $\\text{NaOH(aq)}$',
              },
            },
            {
              label: { zh: '→ Diazonium Salt', en: '→ Diazonium Salt' },
              detail: {
                zh: '$\\text{NaNO}_2 + \\text{dil. HCl}$，冰浴 $<10\\,^\\circ\\text{C}$ 得 $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$',
                en: '$\\text{NaNO}_2 + \\text{dil. HCl}$, $<10\\,^\\circ\\text{C}$ gives $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$',
              },
            },
            {
              label: { zh: '→ Azo Dye', en: '→ Azo Dye' },
              detail: {
                zh: '冷 $\\text{NaOH(aq)}$ 苯酚偶联（$<10\\,^\\circ\\text{C}$）；若加热水解则制 phenol',
                en: 'Couple with cold alkaline phenol ($<10\\,^\\circ\\text{C}$); warm with $\\text{H}_2\\text{O}$ for phenol',
              },
            },
          ],
        },
        {
          type: 'formula-band',
          items: [
            {
              label: { zh: '重氮化反应（< 10 °C）', en: 'Diazotisation (< 10 °C)' },
              tex: '\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{HNO}_2 + \\text{HCl} \\xrightarrow{<10\\,^\\circ\\text{C}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + 2\\text{H}_2\\text{O}',
            },
            {
              label: { zh: '重氮盐热解制苯酚', en: 'Hydrolysis to Phenol' },
              tex: '\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{H}_2\\text{O} \\xrightarrow{\\text{warm}} \\text{C}_6\\text{H}_5\\text{OH} + \\text{N}_2\\uparrow + \\text{HCl}',
            },
            {
              label: { zh: '酰胺酸碱水解对比', en: 'Amide Acid vs Alkaline Hydrolysis' },
              tex: '\\text{RCONH}_2 + \\text{H}_2\\text{O} + \\text{H}^+ \\xrightarrow{\\text{reflux}} \\text{RCOOH} + \\text{NH}_4^+ \\qquad \\text{RCONH}_2 + \\text{OH}^- \\xrightarrow{\\text{reflux}} \\text{RCOO}^- + \\text{NH}_3\\uparrow',
              note: {
                zh: '酰胺与 $\\text{NaOH(aq)}$ 加热放出使湿润红色石蕊试纸变蓝的 $\\text{NH}_3$ 气体（若是 $N$-取代酰胺 $\\text{RCONHR}^\\prime$ 则释放伯胺 $\\text{R}^\\prime\\text{NH}_2$）。',
                en: 'Alkaline hydrolysis of unsubstituted amides liberates $\\text{NH}_3(g)$ (turns damp red litmus blue); $N$-substituted amides $\\text{RCONHR}^\\prime$ liberate $\\text{R}^\\prime\\text{NH}_2$ (or $\\text{R}^\\prime\\text{NH}_3^+$ in acid).',
              },
            },
          ],
        },
        {
          type: 'lab',
          labId: 'diazonium-azo',
          caption: {
            zh: '控制温度（$<10\\,^\\circ\\text{C}$ 冰浴 vs 加热）并切换偶联底物，交互演练苯胺重氮化、重氮盐热解制酚，以及与碱性苯酚偶联形成 $-\\text{N}=\\text{N}-$ 共轭偶氮染料的过程。',
            en: 'Control temperature ($<10\\,^\\circ\\text{C}$ ice bath vs warming) and coupling partners to step through phenylamine diazotisation, thermal hydrolysis to phenol, and electrophilic azo dye coupling.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-15-3-benzene-to-azo',
          title: {
            zh: '经典五步全链条：由 Benzene 合成 4-Hydroxyphenylazobenzene（Azo Dye）',
            en: 'Multi-Step Synthesis: Benzene to an Orange Azo Dye',
          },
          prompt: {
            zh: '以 {{term:benzene}} 为唯一芳香族有机原料，写出合成 {{term:azo-dye}} $\\text{C}_6\\text{H}_5-\\text{N}=\\text{N}-\\text{C}_6\\text{H}_4-\\text{OH}$ 的完整步骤、试剂与温度条件。',
            en: 'Using benzene as the sole aromatic organic starting material, state all reagents and conditions to synthesise the azo dye $\\text{C}_6\\text{H}_5-\\text{N}=\\text{N}-\\text{C}_6\\text{H}_4-\\text{OH}$.',
          },
          steps: [
            {
              label: { zh: 'Step 1：硝化制 Nitrobenzene', en: 'Step 1: Nitration' },
              explanation: {
                zh: 'Conc. $\\text{HNO}_3$ + conc. $\\text{H}_2\\text{SO}_4$，$50\\text{--}55\\,^\\circ\\text{C}$，生成 $\\text{C}_6\\text{H}_5\\text{NO}_2$。',
                en: 'Conc. $\\text{HNO}_3$ and conc. $\\text{H}_2\\text{SO}_4$ at $50\\text{--}55\\,^\\circ\\text{C}$ yields nitrobenzene.',
              },
            },
            {
              label: { zh: 'Step 2：还原制 Phenylamine', en: 'Step 2: Reduction' },
              explanation: {
                zh: 'Sn + conc. $\\text{HCl}$ 回流，随后加过量 $\\text{NaOH(aq)}$ 得 $\\text{C}_6\\text{H}_5\\text{NH}_2$。',
                en: 'Reflux with Sn and conc. $\\text{HCl}$, then add excess $\\text{NaOH(aq)}$ to liberate phenylamine.',
              },
            },
            {
              label: { zh: 'Step 3：冰浴重氮化（分作两份）', en: 'Step 3: Diazotisation (<10 °C)' },
              explanation: {
                zh: '加 $\\text{NaNO}_2(\\text{aq}) + \\text{dil. HCl}$ 并保持温度 **$<10\\,^\\circ\\text{C}$**，生成 $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$。将此溶液分为两半。',
                en: 'Treat phenylamine with $\\text{NaNO}_2 + \\text{HCl}$ below $10\\,^\\circ\\text{C}$ to form $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$. Split into two portions.',
              },
            },
            {
              label: { zh: 'Step 4 & 5：一份热解制酚，再与另一份低温偶联', en: 'Steps 4 & 5: Hydrolyse one portion to phenol, then couple' },
              explanation: {
                zh: '将第一份重氮盐水溶液**加热**水解为 {{term:phenol}}，溶于冷 $\\text{NaOH(aq)}$ 中形成 $\\text{C}_6\\text{H}_5\\text{O}^-$；再在 **$<10\\,^\\circ\\text{C}$** 下缓慢滴入第二份重氮盐溶液发生对位偶联，得到橙黄色偶氮染料 $\\text{C}_6\\text{H}_5-\\text{N}=\\text{N}-\\text{C}_6\\text{H}_4\\text{OH}$。',
                en: 'Warm portion 1 with water to form phenol and dissolve it in cold $\\text{NaOH(aq)}$ to generate $\\text{C}_6\\text{H}_5\\text{O}^-$. Add portion 2 of $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$ below $10\\,^\\circ\\text{C}$ to couple at the 4-position and form $\\text{C}_6\\text{H}_5-\\text{N}=\\text{N}-\\text{C}_6\\text{H}_4\\text{OH}$.',
              },
              mathTex: '\\text{C}_6\\text{H}_5\\text{N}_2^+ + \\text{C}_6\\text{H}_5\\text{O}^- \\xrightarrow{\\text{NaOH(aq)},\\;<10\\,^\\circ\\text{C}} \\text{C}_6\\text{H}_5-\\text{N}=\\text{N}-\\text{C}_6\\text{H}_4\\text{OH}',
            },
          ],
          finalAnswer: {
            zh: '关键控温点：硝化 $50\\text{--}55\\,^\\circ\\text{C}$、重氮化与偶联保持 $<10\\,^\\circ\\text{C}$、重氮盐制苯酚加热（$>10\\,^\\circ\\text{C}$）。',
            en: 'Key temperature controls: nitration $50\\text{--}55\\,^\\circ\\text{C}$, diazotisation and coupling $<10\\,^\\circ\\text{C}$, hydrolysis to phenol by warming.',
          },
        },
        {
          type: 'lab',
          labId: 'organic-synthesis',
          caption: {
            zh: '点击任意芳香族与含氮有机分子节点追踪进出反应路径，并切换到 Paper 4 Synthesis Challenge 模式实战演练 4 条经典多步合成路线。',
            en: 'Explore the 13-node A2 aromatic & nitrogen synthesis web by clicking nodes or arrows, then test yourself on four Paper 4 multi-step routes.',
          },
        },
        {
          type: 'checkpoint',
          id: 'cp-15-3-amide-hydrolysis',
          question: {
            zh: '将 $N$-ethylpropanamide（$\\text{CH}_3\\text{CH}_2\\text{CONHCH}_2\\text{CH}_3$）与过量稀 $\\text{H}_2\\text{SO}_4(\\text{aq})$ 加热回流，得到的有机产物是什么？',
            en: '$N$-ethylpropanamide ($\\text{CH}_3\\text{CH}_2\\text{CONHCH}_2\\text{CH}_3$) is heated under reflux with excess dilute $\\text{H}_2\\text{SO}_4(\\text{aq})$. What are the organic products?',
          },
          options: [
            {
              id: 'a',
              label: {
                zh: '$\\text{CH}_3\\text{CH}_2\\text{COOH}$ 与 $\\text{CH}_3\\text{CH}_2\\text{NH}_2$',
                en: '$\\text{CH}_3\\text{CH}_2\\text{COOH}$ and $\\text{CH}_3\\text{CH}_2\\text{NH}_2$',
              },
            },
            {
              id: 'b',
              label: {
                zh: '$\\text{CH}_3\\text{CH}_2\\text{COOH}$ 与 $\\text{CH}_3\\text{CH}_2\\text{NH}_3^+$（硫酸乙铵）',
                en: '$\\text{CH}_3\\text{CH}_2\\text{COOH}$ and $\\text{CH}_3\\text{CH}_2\\text{NH}_3^+$ (ethylammonium ion)',
              },
            },
            {
              id: 'c',
              label: {
                zh: '$\\text{CH}_3\\text{CH}_2\\text{COO}^-$ 与 $\\text{CH}_3\\text{CH}_2\\text{NH}_2$',
                en: '$\\text{CH}_3\\text{CH}_2\\text{COO}^-$ and $\\text{CH}_3\\text{CH}_2\\text{NH}_2$',
              },
            },
            {
              id: 'd',
              label: {
                zh: '$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NHCH}_2\\text{CH}_3$',
                en: '$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NHCH}_2\\text{CH}_3$',
              },
            },
          ],
          correctId: 'b',
          explanation: {
            zh: '酰胺键 $\\text{C}-\\text{N}$ 断裂生成 propanoic acid 与 ethylamine；在过量强酸介质中，碱性 ethylamine 立即质子化为 $\\text{CH}_3\\text{CH}_2\\text{NH}_3^+$！',
            en: 'Hydrolysis cleaves the $\\text{C}-\\text{N}$ bond to form propanoic acid and ethylamine; in excess acid, basic ethylamine is immediately protonated to $\\text{CH}_3\\text{CH}_2\\text{NH}_3^+$.',
          },
        },
      ],
    },

    /* =====================================================================
       SECTION 15.4 — Amino Acids, Peptides & Electrophoresis
       ===================================================================== */
    {
      id: '15-4-amino-electrophoresis',
      code: '15.4',
      title: {
        zh: '氨基酸、两性离子、肽键与凝胶电泳',
        en: 'Amino Acids, Peptides & Electrophoresis',
      },
      syllabusRefs: ['34.4'],
      summary: {
        zh: '理解 $\\alpha$-amino acid 的两性与缓冲方程，用 isoelectric point 预测不同 pH 下的离子净电荷，并定量推演凝胶电泳的迁移方向与速度。',
        en: 'Explain amphoteric zwitterion buffering, determine net charge from pH vs isoelectric point, form and hydrolyse peptide bonds, and predict electrophoresis migration.',
      },
      estimatedMinutes: 30,
      blocks: [
        {
          type: 'definition',
          id: 'def-zwitterion-pi',
          term: 'Zwitterion & Isoelectric Point',
          symbol: '\\text{p}I',
          en: 'A zwitterion is a dipolar ion that contains both a positive charge (-NH3+) and a negative charge (-COO-) within the same molecule, giving zero overall net charge. The isoelectric point (pI) is the pH at which an amino acid (or peptide) has no overall net charge and exists predominantly as its neutral zwitterion, so it does not migrate towards either electrode during electrophoresis.',
          zh: '{{term:zwitterion|Zwitterion}}是同一分子内同时携带正电荷（$-\\text{NH}_3^+$）与负电荷（$-\\text{COO}^-$）、整体呈电中性的内盐偶极离子（因此氨基酸为高熔点、易溶于水的离子晶体）。{{term:isoelectric-point|Isoelectric point}}（$\\text{p}I$）是指氨基酸或肽分子**总净电荷为零**（主要以两性离子存在、在电泳中不向任一电极移动）时的溶液 pH。',
          keywords: [
            'dipolar ion',
            'positive charge',
            'negative charge',
            'zero overall net charge',
            'pH at which',
            'no overall net charge',
            'does not migrate',
          ],
          equationTex: '\\text{H}_3\\text{N}^+\\text{CH(R)COOH} \\xrightleftharpoons[+\\text{H}^+]{+\\text{OH}^-}\\; \\text{H}_3\\text{N}^+\\text{CH(R)COO}^- \\;\\xrightleftharpoons[+\\text{H}^+]{+\\text{OH}^-} \\text{H}_2\\text{NCH(R)COO}^-',
          examNote: {
            zh: '书写氨基酸水溶液缓冲方程时，必须以 **zwitterion** 为起始物种：加酸质子化 $-\\text{COO}^-$，加碱去质子化 $-\\text{NH}_3^+$。',
            en: 'Always write amino acid buffer equations starting from the zwitterion: added $\\text{H}^+$ protonates $-\\text{COO}^-$ and added $\\text{OH}^-$ deprotonates $-\\text{NH}_3^+$.',
          },
        },
        {
          type: 'formula-band',
          items: [
            {
              label: { zh: '缓冲加酸方程', en: 'Buffering Added Acid' },
              tex: '\\text{H}_3\\text{N}^+\\text{CH(R)COO}^- + \\text{H}^+ \\rightarrow \\text{H}_3\\text{N}^+\\text{CH(R)COOH}',
            },
            {
              label: { zh: '缓冲加碱方程', en: 'Buffering Added Alkali' },
              tex: '\\text{H}_3\\text{N}^+\\text{CH(R)COO}^- + \\text{OH}^- \\rightarrow \\text{H}_2\\text{NCH(R)COO}^- + \\text{H}_2\\text{O}',
            },
            {
              label: { zh: '电泳迁移速判公式', en: 'Electrophoresis Migration Rule' },
              tex: '\\text{pH} < \\text{p}I \\Rightarrow q > 0\\;(\\to -\\text{ cathode}) \\qquad \\text{pH} > \\text{p}I \\Rightarrow q < 0\\;(\\to +\\text{ anode})',
              note: {
                zh: '迁移速率 $\\propto |\\text{net charge}| / M_r$（电荷绝对值越大越快；相对分子质量越大越慢）。',
                en: 'Migration rate increases with higher $|\\text{net charge}|$ and decreases with larger $M_r$ (ion size).',
              },
            },
          ],
        },
        {
          type: 'prose',
          heading: {
            zh: '肽键形成、序列异构与水解',
            en: 'Peptide Bond Formation, Sequence Isomers & Hydrolysis',
          },
          paragraphs: [
            {
              zh: '两个 {{term:amino-acid|amino acid}} 经缩合脱去一分子水形成平面酰胺键即{{term:peptide-bond|peptide bond}}（$-\\text{CONH}-$）：',
              en: 'Two {{term:amino-acid|amino acids}} condense with loss of $\\text{H}_2\\text{O}$ to form an amide linkage called a {{term:peptide-bond}} ($-\\text{CONH}-$):',
            },
          ],
          bullets: [
            {
              zh: '**序列异构体**：两种不同氨基酸（如 Ala 与 Phe）缩合可得两种结构异构二肽：**Ala–Phe** 与 **Phe–Ala**。',
              en: '**Sequence isomers**: two distinct amino acids (e.g. Ala and Phe) form two constitutional isomeric dipeptides: **Ala–Phe** and **Phe–Ala**.',
            },
            {
              zh: '**全展开画法**：题干要求 “peptide functional group displayed” 时，将 $-\\text{C}(=\\text{O})-\\text{N}(\\text{H})-$ 的全部共价键完整展开。',
              en: '**Displayed peptide bond**: when asked to display the peptide group, draw every bond of $-\\text{C}(=\\text{O})-\\text{N}(\\text{H})-$ explicitly.',
            },
            {
              zh: '**彻底水解形态**：$6\\text{ mol dm}^{-3}\\;\\text{HCl}$ 回流 $24\\text{ h}$ 完全水解为质子化阳离子（$-\\text{NH}_3^+ / -\\text{COOH}$）；碱水解得去质子阴离子（$-\\text{NH}_2 / -\\text{COO}^-$）。',
              en: '**Complete hydrolysis**: refluxing with $6\\text{ mol dm}^{-3}\\;\\text{HCl}$ ($24\\text{ h}$) yields protonated $-\\text{NH}_3^+ / -\\text{COOH}$ ions; alkaline hydrolysis yields $-\\text{NH}_2 / -\\text{COO}^-$.',
            },
          ],
          takeaway: {
            zh: '多肽水解后每个氨基酸的带电形态严格匹配反应介质：酸中氨基质子化，碱中羧基去质子化。',
            en: 'Hydrolysis product ionisation matches the medium: acid protonates $-\\text{NH}_2$ to $-\\text{NH}_3^+$, while alkali deprotonates $-\\text{COOH}$ to $-\\text{COO}^-$.',
          },
        },
        {
          type: 'table',
          caption: {
            zh: '表 15.5 · 高频氨基酸与二肽在不同缓冲 pH 下的主导净电荷（CIE Paper 4）',
            en: 'Table 15.5 · Dominant Net Charge of Key Amino Acids & Peptides Across Buffer pH',
          },
          headers: [
            { zh: '物种（$M_r$ / $\\text{p}I$）', en: 'Species ($M_r$ / $\\text{p}I$)' },
            { zh: 'pH 2.0（强酸）', en: 'pH 2.0 (Acidic)' },
            { zh: 'pH 6.0（近中性）', en: 'pH 6.0 (Near-Neutral)' },
            { zh: 'pH 11.0（强碱）', en: 'pH 11.0 (Alkaline)' },
          ],
          rows: [
            [
              { zh: 'Glycine（75 / 6.0）', en: 'Glycine ($M_r\\,75$, $\\text{p}I\\,6.0$)' },
              { zh: '$+1$（移向 $-$ 阴极，快于 Ala）', en: '$+1$ (to $-$ cathode, faster than Ala)' },
              { zh: '$0$（zwitterion，停在原点）', en: '$0$ (zwitterion, stays at origin)' },
              { zh: '$-1$（移向 $+$ 阳极，快于 Ala）', en: '$-1$ (to $+$ anode, faster than Ala)' },
            ],
            [
              { zh: 'Alanine（89 / 6.0）', en: 'Alanine ($M_r\\,89$, $\\text{p}I\\,6.0$)' },
              { zh: '$+1$（移向 $-$ 阴极）', en: '$+1$ (to $-$ cathode)' },
              { zh: '$0$（zwitterion，停在原点）', en: '$0$ (zwitterion, stays at origin)' },
              { zh: '$-1$（移向 $+$ 阳极，慢于 Glu）', en: '$-1$ (to $+$ anode, slower than Glu)' },
            ],
            [
              { zh: 'Glutamic acid（147 / 3.2）', en: 'Glutamic acid ($M_r\\,147$, $\\text{p}I\\,3.2$)' },
              { zh: '$+1$（移向 $-$ 阴极）', en: '$+1$ (to $-$ cathode)' },
              { zh: '$-1$（侧链 $-\\text{COOH}$ 去质子，移向 $+$ 阳极）', en: '$-1$ (side-chain $-\\text{COO}^-$, to $+$ anode)' },
              { zh: '**$-2$**（双羧基全去质子，移向 $+$ 阳极最远）', en: '**$-2$** (both $-\\text{COO}^-$, furthest to $+$ anode)' },
            ],
            [
              { zh: 'Lysine（146 / 9.7）', en: 'Lysine ($M_r\\,146$, $\\text{p}I\\,9.7$)' },
              { zh: '**$+2$**（双氨基全质子化，移向 $-$ 阴极最远）', en: '**$+2$** (both $-\\text{NH}_3^+$, furthest to $-$ cathode)' },
              { zh: '$+1$（侧链 $-\\text{NH}_3^+$ 保留，移向 $-$ 阴极）', en: '$+1$ (side-chain $-\\text{NH}_3^+$, to $-$ cathode)' },
              { zh: '$-1$（移向 $+$ 阳极）', en: '$-1$ (to $+$ anode)' },
            ],
            [
              { zh: 'Dipeptide Ala–Glu（218 / ~3.4）', en: 'Ala–Glu ($M_r\\,218$, $\\text{p}I\\approx 3.4$)' },
              { zh: '$+1$（移向 $-$ 阴极，最慢）', en: '$+1$ (to $-$ cathode, slowest)' },
              { zh: '$-1$（移向 $+$ 阳极，比 Glu 慢因 $M_r$ 更大）', en: '$-1$ (to $+$ anode, slower than Glu due to larger $M_r$)' },
              { zh: '$-2$（移向 $+$ 阳极，比 Glu 慢因 $M_r$ 更大）', en: '$-2$ (to $+$ anode, slower than Glu due to larger $M_r$)' },
            ],
          ],
        },
        {
          type: 'lab',
          labId: 'amino-electrophoresis',
          caption: {
            zh: '拖动缓冲液 pH（或点击 pH 2.0 / 6.0 / 11.0 真题预设），查看五种氨基酸/二肽的实时带电结构，并启动电泳迁移实验。',
            en: 'Sweep buffer pH (or choose CIE presets pH 2.0, 6.0, 11.0) to inspect dominant ionic structures and run the live electrophoresis gel migration.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-15-4-electrophoresis-ph6',
          title: {
            zh: 'pH 6.0 凝胶电泳分离混合物：Alanine、Glutamic Acid、Lysine 与 Ala–Glu',
            en: 'Predicting Electrophoresis Spots at pH 6.0',
          },
          prompt: {
            zh: '将 Alanine（$\\text{p}I=6.0$）、Glutamic acid（$\\text{p}I=3.2,\\,M_r=147$）、Lysine（$\\text{p}I=9.7$）和二肽 Ala–Glu（$M_r=218$）的混合物点在浸有 pH 6.0 缓冲液的凝胶中央，通直流电一段时间后，写出四个斑点从阴极（$-$）到阳极（$+$）的排列顺序并解释。',
            en: 'A mixture of Ala ($\\text{p}I=6.0$), Glu ($\\text{p}I=3.2, M_r=147$), Lys ($\\text{p}I=9.7$) and Ala–Glu ($M_r=218$) is spotted at the centre of a gel buffered at pH 6.0. Order the four spots from cathode ($-$) to anode ($+$) and explain.',
          },
          steps: [
            {
              label: { zh: '判断各组分在 pH 6.0 下的净电荷', en: 'Determine net charge at pH 6.0' },
              explanation: {
                zh: 'Lysine（$\\text{pH} < \\text{p}I$）带 $+1$ 电荷；Alanine（$\\text{pH} = \\text{p}I$）以两性离子存在，净电荷 $0$；Glutamic acid 与 Ala–Glu 均含两个羧基和一个氨基（$\\text{pH} > \\text{p}I$），在 pH 6.0 下均带 $-1$ 电荷。',
                en: 'Lys ($\\text{pH} < \\text{p}I$) has charge $+1$; Ala ($\\text{pH} = \\text{p}I$) is neutral ($0$); both Glu and Ala–Glu have two $-\\text{COO}^-$ and one $-\\text{NH}_3^+$ at pH 6.0, giving charge $-1$.',
              },
            },
            {
              label: { zh: '比较同电荷阴离子的迁移速率', en: 'Rank same-charge anions by Mr' },
              explanation: {
                zh: 'Glu 与 Ala–Glu 电荷均为 $-1$，但 Glu 的 $M_r$（147）显著小于 Ala–Glu（218），受凝胶阻力更小，因此 Glu 向正极（$+$ anode）迁移更远。',
                en: 'Both Glu and Ala–Glu carry $-1$ charge, but Glu has a lower $M_r$ (147 vs 218), so Glu migrates further towards the positive anode.',
              },
            },
          ],
          finalAnswer: {
            zh: '从阴极（$-$）到阳极（$+$）：**Lysine**（移向 $-$） $\\rightarrow$ **Alanine**（停在中央原点） $\\rightarrow$ **Ala–Glu**（较近 $+$） $\\rightarrow$ **Glutamic acid**（最接近 $+$）。',
            en: 'Cathode ($-$) to Anode ($+$): **Lys** $\\rightarrow$ **Ala** (origin) $\\rightarrow$ **Ala–Glu** $\\rightarrow$ **Glu** (furthest toward $+$).',
          },
        },
        {
          type: 'checkpoint',
          id: 'cp-15-4-electrophoresis',
          question: {
            zh: '在 pH 11.0 缓冲液中，对 Glycine（$M_r=75$）与 Glutamic acid（$M_r=147$）进行{{term:electrophoresis}}。下列判断正确的是？',
            en: 'Glycine ($M_r=75$) and glutamic acid ($M_r=147$) undergo electrophoresis at pH 11.0. Which statement is correct?',
          },
          options: [
            {
              id: 'a',
              label: {
                zh: '两者均移向阳极（$+$），且 Glutamic acid 虽 $M_r$ 较大但因带 $-2$ 电荷（Gly 仅 $-1$）而移动更远',
                en: 'Both move towards the $+$ anode, and glutamic acid moves further because its $-2$ charge outweighs its larger $M_r$ compared with glycine ($-1$)',
              },
            },
            {
              id: 'b',
              label: {
                zh: 'Glycine 移向阴极（$-$），Glutamic acid 移向阳极（$+$）',
                en: 'Glycine moves to the $-$ cathode while glutamic acid moves to the $+$ anode',
              },
            },
            {
              id: 'c',
              label: {
                zh: '两者均停在原点，因为 pH 11.0 高于两者的 $\\text{p}I$',
                en: 'Neither moves because pH 11.0 exceeds both isoelectric points',
              },
            },
            {
              id: 'd',
              label: {
                zh: '两者均移向阴极（$-$），且 Glycine 因 $M_r$ 更小而移动更远',
                en: 'Both move towards the $-$ cathode, with glycine moving further due to its lower $M_r$',
              },
            },
          ],
          correctId: 'a',
          explanation: {
            zh: 'pH 11.0 远高于两者的 $\\text{p}I$，因此氨基全部去质子化为 $-\\text{NH}_2$，羧基全部为 $-\\text{COO}^-$：Gly 带 $-1$，Glu 带 $-2$，均向正极（$+$ anode）迁移，且 Glu 电荷数加倍导致其迁移更远（这也是 9701/42/O/N/21 Q8 的实考情景）。',
            en: 'At pH 11.0 (above all $\\text{p}K_a$ values), glycine is $\\text{H}_2\\text{NCH}_2\\text{COO}^-$ ($-1$) and glutamic acid is $\\text{H}_2\\text{NCH}(\\text{CH}_2\\text{CH}_2\\text{COO}^-)\\text{COO}^-$ ($-2$). Both migrate to the positive anode, with Glu moving further owing to its double charge.',
          },
        },
      ],
    },

    /* =====================================================================
       SECTION 15.5 — Stereoisomerism & Chiral Drugs
       ===================================================================== */
    {
      id: '15-5-stereoisomerism',
      code: '15.5',
      title: {
        zh: '立体异构：手性中心、旋光性与手性药物',
        en: 'Stereoisomerism: Enantiomers, Optical Activity & Chiral Drugs',
      },
      syllabusRefs: ['29.4', '36.1'],
      summary: {
        zh: '掌握手性中心判定、三维楔虚线镜像绘制、平面偏振光旋转与外消旋混合物消旋原理，理解生物手性受体识别及单对映体药物合成。',
        en: 'Identify chiral centres, draw 3D wedge/dash mirror images, interpret plane-polarised light rotation and racemic mixtures, and evaluate chiral drug synthesis.',
      },
      estimatedMinutes: 20,
      blocks: [
        {
          type: 'definition',
          id: 'def-optical-racemic',
          term: 'Enantiomers, Optical Activity & Racemic Mixture',
          symbol: '\\alpha',
          en: 'A chiral centre is a tetrahedral carbon atom bonded to four different atoms or groups. Enantiomers (optical isomers) are stereoisomers that are non-superimposable mirror images of each other. They have identical physical and chemical properties except that they rotate the plane of plane-polarised light by equal angles in opposite directions (clockwise vs anticlockwise) and exhibit different biological activity with chiral enzymes/receptors. A racemic mixture (racemate) contains equimolar (50:50) amounts of both enantiomers and is optically inactive because their opposite rotations cancel out exactly.',
          zh: '{{term:chiral-centre|Chiral centre}}是连接四个互不相同原子或基团的四面体碳原子。{{term:enantiomers|Enantiomers}}是互为**不可重叠镜像（non-superimposable mirror images）**的一对立体异构体；它们的常规理化性质完全相同，仅在两方面不同：(1) 将平面偏振光偏振面旋转**相等角度但相反方向**（{{term:optical-activity|optical activity}}）；(2) 与手性生物酶/受体作用时呈现不同的**生物活性（biological activity）**。等物质的量（50:50）混合的一对对映体称为{{term:racemic-mixture|racemic mixture}}，因左右旋相互抵消而不具旋光性。',
          keywords: [
            'four different atoms or groups',
            'non-superimposable mirror images',
            'plane-polarised light',
            'equal angles in opposite directions',
            'biological activity',
            'equimolar',
            'optically inactive',
            'cancel out',
          ],
          examNote: {
            zh: '若分子含有 $n$ 个互不对称的 {{term:chiral-centre|chiral centres}}，最多存在 $2^n$ 种旋光异构体。绘制 3D 结构时，须采用标准四面体表示：两条平面实线、一条实心楔形线（朝向读者）、一条虚线楔（远离读者），且镜像中对应基团严格左右对称。',
            en: 'A molecule with $n$ independent chiral centres has up to $2^n$ optical isomers. Draw 3D pairs with two in-plane lines, one solid wedge (towards you) and one dashed bond (away), reflected cleanly across a mirror plane.',
          },
        },
        {
          type: 'diagram',
          diagramId: 'zwitterion-optical-3d',
          caption: {
            zh: '左侧展示氨基酸随溶液 pH 跨越等电点 $\\text{pI}$ 的质子化三态转变；右侧为手性四面体碳（实楔朝前、虚楔朝后）跨越镜面的不可重叠镜像对映体。',
            en: 'Left: amino acid speciation across $\\text{pI}$ ($+1 \\rightleftharpoons 0 \\rightleftharpoons -1$). Right: non-superimposable 3D wedge–dash enantiomers reflected across a mirror plane.',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '手性药物对比：Single Enantiomer vs Racemic Mixture',
            en: 'Chiral Drugs Compared: Single Enantiomer vs Racemic Mixture',
          },
          columns: [
            {
              title: { zh: 'Single-Enantiomer Drug', en: 'Single-Enantiomer Drug' },
              subtitle: { zh: '单一光学纯对映体 · 定向药效', en: 'Optically pure · Targeted potency' },
              tone: 'ok',
              points: [
                {
                  zh: '**手性受体精准匹配**：酶与受体活性位点具手性，仅单一对映体完美契合',
                  en: '**Chiral receptor fit**: only one enantiomer complements the chiral enzyme/receptor active site',
                },
                {
                  zh: '**药效更高、剂量更小**：降低给药总量并消除另一对映体带来的毒副作用（如 thalidomide）',
                  en: '**Higher potency, smaller dose**: reduces required dosage and eliminates toxic side effects from the other enantiomer',
                },
                {
                  zh: '**定向合成策略**：通过 {{term:chiral-catalyst|chiral catalyst}}、生物酶或天然手性池（chiral pool）不对称合成',
                  en: '**Asymmetric routes**: produced using a {{term:chiral-catalyst}}, enzymes, or the natural chiral pool',
                },
              ],
            },
            {
              title: { zh: 'Racemic Mixture (50:50)', en: 'Racemic Mixture (50:50)' },
              subtitle: { zh: '外消旋体 · 常规合成默认产物', en: 'Equimolar pair · Conventional synthesis' },
              tone: 'cool',
              points: [
                {
                  zh: '**光学无活性**：等量左右旋对映体对平面偏振光旋转完全抵消（$0^\\circ$）',
                  en: '**Optically inactive**: equal and opposite rotations cancel out exactly ($0^\\circ$)',
                },
                {
                  zh: '**拆分成本高且产率减半**：物理/化学拆分（resolution）昂贵，弃去一半无效异构体使有效产率减半',
                  en: '**Expensive resolution**: separating enantiomers is costly and discarding the inactive half halves usable yield',
                },
                {
                  zh: '**潜在副作用风险**：另一对映体可能无治疗活性，或结合其他靶点诱发不良反应',
                  en: '**Side-effect risk**: the unwanted enantiomer may be inactive or bind alternative targets harmfully',
                },
              ],
            },
          ],
        },
        {
          type: 'lab',
          labId: 'chirality-polarimeter',
          caption: {
            zh: '在 3D 四面体模型中旋转右侧镜像分子并点击“Attempt Superimpose”，直观验证任意旋转后仍有两个基团无法重合；滑动对映体比例观察旋光仪偏振面角度归零（racemic mixture）及手性酶锁钥匹配。',
            en: 'Rotate the mirror-image tetrahedron and click “Attempt Superimpose” to verify non-superimposability; slide the enantiomeric ratio from 100% (+) through 50:50 racemic to 100% (−) and inspect polarimeter rotation and chiral receptor binding.',
          },
        },
        {
          type: 'checkpoint',
          id: 'cp-15-5-chirality',
          question: {
            zh: '纯 (+)-2-hydroxypropanoic acid（lactic acid）溶液使平面偏振光顺时针旋转 $+3.8^\\circ$。现将 $75\\%$ 的 (+)-异构体与 $25\\%$ 的 (−)-异构体配成相同总浓度的溶液，测得的旋光角为？',
            en: 'A pure solution of (+)-lactic acid rotates plane-polarised light by $+3.8^\\circ$ clockwise. What rotation is observed for a solution of the same total concentration containing $75\\%$ (+)-isomer and $25\\%$ (−)-isomer?',
          },
          options: [
            {
              id: 'a',
              label: { zh: '$0.0^\\circ$（完全消旋）', en: '$0.0^\\circ$ (optically inactive)' },
            },
            {
              id: 'b',
              label: { zh: '$+1.9^\\circ$（顺时针）', en: '$+1.9^\\circ$ clockwise' },
            },
            {
              id: 'c',
              label: { zh: '$+2.85^\\circ$（顺时针）', en: '$+2.85^\\circ$ clockwise' },
            },
            {
              id: 'd',
              label: { zh: '$-1.9^\\circ$（逆时针）', en: '$-1.9^\\circ$ anticlockwise' },
            },
          ],
          correctId: 'b',
          explanation: {
            zh: '$25\\%$ 的 (−)-异构体会与 $25\\%$ 的 (+)-异构体构成消旋部分相互抵消，剩余对映体过量（enantiomeric excess）为 $75\\% - 25\\% = 50\\%$ 的 (+)-异构体，故净旋光角 $= 0.50 \\times (+3.8^\\circ) = +1.9^\\circ$。',
            en: 'The $25\\%$ (−)-isomer cancels $25\\%$ of the (+)-isomer, leaving a $50\\%$ enantiomeric excess of the (+)-enantiomer: $0.50 \\times (+3.8^\\circ) = +1.9^\\circ$ clockwise.',
          },
        },
      ],
    },
  ],

  /* =====================================================================
     GLOSSARY — 32 Crisp CH.15 Terms
     ===================================================================== */
  glossary: [
    {
      id: 'arene',
      en: 'arene',
      zh: '芳香烃',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '含有一个或多个苯环结构的碳氢化合物（如 benzene、methylbenzene）。',
        en: 'An aromatic hydrocarbon containing one or more benzene rings (e.g. benzene, methylbenzene).',
      },
    },
    {
      id: 'benzene',
      en: 'benzene',
      zh: '苯',
      symbol: '\\text{C}_6\\text{H}_6',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '最简单的平面正六边形芳香烃，六个碳均为 $sp^2$ 杂化，键角 $120^\\circ$，键长均一（$0.139\\text{ nm}$），拥有 6 电子离域 $\\pi$ 环。',
        en: 'A planar regular hexagonal hydrocarbon ($\\text{C}_6\\text{H}_6$) of six $sp^2$-hybridised carbons with equal $0.139\\text{ nm}$ bonds and a 6-electron delocalised $\\pi$ ring.',
      },
      examCue: {
        zh: '务必强调 delocalised $\\pi$ system 赋予苯环额外稳定化能，因此优先发生亲电取代而非加成。',
        en: 'Always link the delocalised $\\pi$ system to aromatic stabilisation when explaining why benzene undergoes substitution rather than addition.',
      },
    },
    {
      id: 'delocalised-pi-system',
      en: 'delocalised π system',
      zh: '离域 π 体系',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '由苯环上六个相邻 $sp^2$ 碳原子未杂化的 $p$ 轨道侧向连续重叠形成的环状共轭电子云，分布于环平面上下两侧。',
        en: 'Continuous rings of electron density above and below the benzene plane formed by sideways overlap of six unhybridised $p$-orbitals.',
      },
    },
    {
      id: 'aromatic-stabilisation',
      en: 'aromatic stabilisation',
      zh: '芳香稳定化能',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '由于 6 个 $\\pi$ 电子在苯环中离域而使苯比假想的 Kekulé 三烯结构额外降低约 $152\\text{ kJ mol}^{-1}$ 能量的热力学稳定性。',
        en: 'Extra thermodynamic stability (~$152\\text{ kJ mol}^{-1}$) of benzene relative to hypothetical cyclohexa-1,3,5-triene arising from $\\pi$-electron delocalisation.',
      },
    },
    {
      id: 'electrophilic-substitution',
      en: 'electrophilic substitution',
      zh: '亲电取代反应',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '苯环富电子 $\\pi$ 体系进攻亲电试剂形成马蹄形碳正离子中间体，随后脱去 $\\text{H}^+$ 恢复芳香性的两步反应机理。',
        en: 'A two-step mechanism in which the benzene $\\pi$ ring attacks an electrophile to form an arenium intermediate, followed by loss of $\\text{H}^+$ to restore aromaticity.',
      },
      examCue: {
        zh: '第一步弯箭头从苯环内圈指向亲电试剂；第二步弯箭头从 $\\text{C}-\\text{H}$ 键指向环内。',
        en: 'First curly arrow starts from the ring to the electrophile; second curly arrow starts from the $\\text{C}-\\text{H}$ bond into the ring.',
      },
    },
    {
      id: 'arenium-ion',
      en: 'arenium ion',
      zh: '芳正离子（马蹄形中间体）',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '芳香亲电取代的带正电环状中间体（Wheland intermediate），含一个四面体 $sp^3$ 碳（同时连接 $\\text{H}$ 与 $\\text{E}$）和跨越其余五个 $sp^2$ 碳的部分离域 $\\pi$ 弧。',
        en: 'The positively charged intermediate of electrophilic substitution containing one $sp^3$ carbon (bonded to $\\text{H}$ and $\\text{E}$) and a partial horseshoe $\\pi$ arc over the remaining five $sp^2$ carbons.',
      },
    },
    {
      id: 'halogen-carrier',
      en: 'halogen carrier',
      zh: '卤素载体（Lewis acid 催化剂）',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '如无水 $\\text{AlCl}_3$、$\\text{FeCl}_3$、$\\text{AlBr}_3$ 或 $\\text{FeBr}_3$ 等缺电子催化剂，极化卤素或酰氯分子以生成强亲电试剂 $\\text{X}^+$ 或 $\\text{RCO}^+$。',
        en: 'An anhydrous Lewis acid catalyst ($\\text{AlCl}_3$, $\\text{AlBr}_3$, $\\text{FeCl}_3$, $\\text{FeBr}_3$) that polarises $\\text{X}_2$, $\\text{RCl}$ or $\\text{RCOCl}$ to generate a strong electrophile.',
      },
    },
    {
      id: 'nitration',
      en: 'nitration',
      zh: '硝化反应',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '在浓 $\\text{HNO}_3$ 与浓 $\\text{H}_2\\text{SO}_4$（$50\\text{--}55\\,^\\circ\\text{C}$）作用下，以硝酰正离子 $\\text{NO}_2^+$ 为亲电试剂将 $-\\text{NO}_2$ 引入苯环的反应。',
        en: 'Electrophilic substitution introducing a $-\\text{NO}_2$ group onto an aromatic ring using conc. $\\text{HNO}_3$/conc. $\\text{H}_2\\text{SO}_4$ via the nitronium ion $\\text{NO}_2^+$.',
      },
    },
    {
      id: 'friedel-crafts-alkylation',
      en: 'Friedel–Crafts alkylation',
      zh: '傅克烷基化',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '在无水 $\\text{AlCl}_3$ 催化加热下，芳烃与卤代烷（$\\text{RCl}$）发生亲电取代在苯环上引入烷基（$-\\text{R}$）的反应。',
        en: 'Electrophilic substitution of an arene with a haloalkane ($\\text{RCl}$) and anhydrous $\\text{AlCl}_3$ under reflux to attach an alkyl group to the ring.',
      },
    },
    {
      id: 'friedel-crafts-acylation',
      en: 'Friedel–Crafts acylation',
      zh: '傅克酰基化',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '在无水 $\\text{AlCl}_3$ 催化加热下，芳烃与酰氯（$\\text{RCOCl}$）通过酰基正离子 $\\text{RCO}^+$ 发生亲电取代生成芳香酮的反应。',
        en: 'Electrophilic substitution of an arene with an acyl chloride ($\\text{RCOCl}$) and anhydrous $\\text{AlCl}_3$ to form an aryl ketone via $\\text{RCO}^+$.',
      },
    },
    {
      id: 'directing-effect',
      en: 'directing effect',
      zh: '定位效应',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '苯环上已有取代基引导新亲电试剂进入 2,4-位（如 $-\\text{NH}_2, -\\text{OH}, -\\text{R}, -\\text{Cl}$）或 3-位（如 $-\\text{NO}_2, -\\text{COOH}, -\\text{COR}$）的区域选择性规律。',
        en: 'Influence of an existing ring substituent on the position of further electrophilic substitution: 2,4-directing ($-\\text{NH}_2, -\\text{OH}, -\\text{R}, -\\text{X}$) vs 3-directing ($-\\text{NO}_2, -\\text{COOH}, -\\text{COR}$).',
      },
    },
    {
      id: 'inductive-effect',
      en: 'inductive effect',
      zh: '诱导效应',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '由电负性差异通过 $\\sigma$ 键传递的永久电子偏移：烷基推电子为正诱导（$+I$），卤素与羰基拉电子为负诱导（$-I$）。',
        en: 'Permanent polarisation of electron density transmitted through $\\sigma$ bonds: electron-donating alkyl groups exert $+I$, while electronegative halogens or carbonyls exert $-I$.',
      },
    },
    {
      id: 'phenol',
      en: 'phenol',
      zh: '苯酚',
      symbol: '\\text{C}_6\\text{H}_5\\text{OH}',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '羟基直接连接在苯环上的弱酸性化合物（$\\text{p}K_a \\approx 10$），可与 $\\text{Na}$、$\\text{NaOH}$ 反应但不与 $\\text{Na}_2\\text{CO}_3$ 反应；室温即可与溴水生成 2,4,6-tribromophenol 白色沉淀。',
        en: 'An aromatic compound with $-\\text{OH}$ directly bonded to a benzene ring; weakly acidic (reacts with $\\text{Na}$ and $\\text{NaOH}$ but not $\\text{Na}_2\\text{CO}_3$) and strongly ring-activated.',
      },
    },
    {
      id: 'phenoxide-ion',
      en: 'phenoxide ion',
      zh: '苯氧负离子',
      symbol: '\\text{C}_6\\text{H}_5\\text{O}^-',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: 'Phenol 去质子化形成的共轭碱，其氧上负电荷离域分散到苯环中，因此比 ethoxide 更稳定，同时也是偶氮偶联与制备苯酯的高活性亲核物种。',
        en: 'The conjugate base of phenol ($\\text{C}_6\\text{H}_5\\text{O}^-$), stabilised by delocalisation of negative charge into the benzene ring.',
      },
    },
    {
      id: 'acyl-chloride',
      en: 'acyl chloride',
      zh: '酰氯',
      symbol: '\\text{RCOCl}',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '羧酸羟基被氯取代的高活性衍生物，由羧酸与 $\\text{SOCl}_2$、$\\text{PCl}_5$ 或 $\\text{PCl}_3$ 制得，易发生亲核加成-消除反应。',
        en: 'A highly reactive carboxylic acid derivative ($\\text{RCOCl}$) prepared with $\\text{SOCl}_2$, $\\text{PCl}_5$ or $\\text{PCl}_3$ that undergoes rapid nucleophilic addition–elimination.',
      },
    },
    {
      id: 'nucleophilic-addition-elimination',
      en: 'nucleophilic addition–elimination',
      zh: '亲核加成-消除反应',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: 'Acyl chloride 的特征两步机理：亲核试剂先加成至强 $\\delta^+$ 羰基碳形成四面体氧负离子中间体，随后重建 $\\text{C}=\\text{O}$ 双键并消除 $\\text{Cl}^-$ 与 $\\text{H}^+$（脱 $\\text{HCl}$）。',
        en: 'Two-step mechanism of acyl chlorides: nucleophilic attack on the $\\delta^+$ carbonyl carbon yields a tetrahedral oxyanion intermediate, followed by reformation of $\\text{C}=\\text{O}$ and elimination of $\\text{HCl}$.',
      },
    },
    {
      id: 'chloroethanoic-acid',
      en: 'chloroethanoic acid',
      zh: '氯乙酸',
      symbol: '\\text{CH}_2\\text{ClCOOH}',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '甲基氢被氯取代的羧酸；随氯原子数目增加（一氯 $\\rightarrow$ 二氯 $\\rightarrow$ 三氯），$-I$ 吸电子效应增强，羧酸根更稳定，酸性显著递增。',
        en: 'A chlorine-substituted ethanoic acid whose acidity increases sharply with each additional electronegative Cl atom via the $-I$ effect.',
      },
    },
    {
      id: 'phenylamine',
      en: 'phenylamine',
      zh: '苯胺（Aniline）',
      symbol: '\\text{C}_6\\text{H}_5\\text{NH}_2',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '由 nitrobenzene 经 Sn + conc. HCl 还原加碱制得的芳香伯胺；N 孤对电子离域入苯环使其碱性弱于氨，但令苯环极易发生溴化反应。',
        en: 'An aromatic primary amine prepared by reducing nitrobenzene with Sn and conc. HCl followed by alkali; weaker base than $\\text{NH}_3$ due to lone-pair delocalisation into the ring.',
      },
    },
    {
      id: 'basicity',
      en: 'basicity',
      zh: '碱性',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '含氮化合物中氮原子孤对电子接受质子（$\\text{H}^+$）的能力；供电子基团增强碱性，孤对电子离域至苯环或羰基则大幅削弱碱性。',
        en: 'The ability of a nitrogen lone pair to accept a proton ($\\text{H}^+$) by forming a dative covalent bond.',
      },
    },
    {
      id: 'diazonium-salt',
      en: 'diazonium salt',
      zh: '重氮盐',
      symbol: '\\text{ArN}_2^+\\text{Cl}^-',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '由芳香伯胺与 $\\text{NaNO}_2 + \\text{HCl}$ 在 $<10\\,^\\circ\\text{C}$ 冰浴中制得的活性中间体，加热水解得 phenol，低温与碱性酚偶联得 azo dye。',
        en: 'An aromatic intermediate ($\\text{ArN}_2^+\\text{Cl}^-$) formed from phenylamine and $\\text{HNO}_2$ below $10\\,^\\circ\\text{C}$; warms to form phenol or couples with alkaline phenol to form azo dyes.',
      },
    },
    {
      id: 'azo-dye',
      en: 'azo dye',
      zh: '偶氮染料',
      symbol: '\\text{Ar}-\\text{N}=\\text{N}-\\text{Ar}^\\prime',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '由重氮离子与富电子芳环（如碱性 phenol）在 $<10\\,^\\circ\\text{C}$ 发生亲电偶联生成的鲜艳染料，两苯环通过 $-\\text{N}=\\text{N}-$ 桥形成扩展离域 $\\pi$ 共轭体系吸收可见光。',
        en: 'A vividly coloured compound containing two aromatic rings linked by an azo ($-\\text{N}=\\text{N}-$) bridge, creating an extended delocalised $\\pi$ system that absorbs visible light.',
      },
    },
    {
      id: 'amide',
      en: 'amide',
      zh: '酰胺',
      symbol: '\\text{RCONH}_2',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '含 $-\\text{CONH}_2$（或 $-\\text{CONHR}$）基团的中性有机化合物，由酰氯与氨/胺制得；因 N 孤对电子离域至 $\\text{C}=\\text{O}$ 而不具碱性，可在酸或碱中加热水解。',
        en: 'A neutral compound containing $-\\text{CONH}_2$ (or substituted variants) formed from acyl chlorides and ammonia/amines; non-basic because the N lone pair delocalises into $\\text{C}=\\text{O}$.',
      },
    },
    {
      id: 'amino-acid',
      en: 'amino acid',
      zh: '氨基酸',
      symbol: '\\text{H}_2\\text{NCH(R)COOH}',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '同一分子内同时含有碱性氨基（$-\\text{NH}_2$）与酸性羧基（$-\\text{COOH}$）的两性化合物，是蛋白质与多肽的单体。',
        en: 'An amphoteric building block of proteins containing both a basic $-\\text{NH}_2$ group and an acidic $-\\text{COOH}$ group.',
      },
    },
    {
      id: 'zwitterion',
      en: 'zwitterion',
      zh: '两性离子',
      symbol: '\\text{H}_3\\text{N}^+\\text{CH(R)COO}^-',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '氨基酸通过分子内质子转移形成的正负电荷共存、净电荷为零的偶极离子，能同时缓冲少量酸与碱。',
        en: 'A neutral dipolar ion formed by internal proton transfer in an amino acid, bearing both $-\\text{NH}_3^+$ and $-\\text{COO}^-$.',
      },
    },
    {
      id: 'isoelectric-point',
      en: 'isoelectric point',
      zh: '等电点',
      symbol: '\\text{p}I',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '氨基酸或肽分子在溶液中总净电荷为零（主要以 zwitterion 存在）时的特定 pH 值。',
        en: 'The specific pH at which an amino acid or peptide carries zero net overall charge and exists predominantly as a zwitterion.',
      },
    },
    {
      id: 'peptide-bond',
      en: 'peptide bond',
      zh: '肽键',
      symbol: '-\\text{CONH}-',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '一个氨基酸的 $-\\text{COOH}$ 与另一个氨基酸的 $-\\text{NH}_2$ 缩合脱去一分子水形成的平面酰胺键。',
        en: 'The planar amide linkage ($-\\text{CONH}-$) formed by condensation between the $-\\text{COOH}$ of one amino acid and the $-\\text{NH}_2$ of another.',
      },
    },
    {
      id: 'electrophoresis',
      en: 'electrophoresis',
      zh: '电泳',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '在恒定 pH 缓冲液浸润的凝胶/滤纸两端施加直流电场，依据离子净电荷符号、大小与相对分子质量（$M_r$）分离氨基酸或肽的分析技术。',
        en: 'An analytical separation technique in which charged amino acids or peptides migrate through a buffered gel under a DC electric field according to net charge and $M_r$.',
      },
    },
    {
      id: 'chiral-centre',
      en: 'chiral centre',
      zh: '手性中心',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '连接四个互不相同的原子或原子团的四面体碳原子（通常用星号 $*$ 标示）。',
        en: 'A tetrahedral carbon atom bonded to four different atoms or groups of atoms (denoted by an asterisk).',
      },
    },
    {
      id: 'enantiomers',
      en: 'enantiomers',
      zh: '对映异构体',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '互为不可重叠镜像的一对光学异构体，对平面偏振光产生等角反向旋转，并具有不同的生物活性。',
        en: 'A pair of optical isomers that are non-superimposable mirror images of each other.',
      },
    },
    {
      id: 'optical-activity',
      en: 'optical activity',
      zh: '旋光性',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '手性物质使通过它的平面偏振光偏振面发生顺时针（$+$）或逆时针（$-$）旋转的光学性质。',
        en: 'The ability of a chiral substance to rotate the plane of polarisation of plane-polarised light.',
      },
    },
    {
      id: 'racemic-mixture',
      en: 'racemic mixture',
      zh: '外消旋混合物',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '含等物质的量（50:50）一对对映异构体的混合物；因左右旋作用完全抵消，整体无旋光性。',
        en: 'An equimolar (50:50) mixture of two enantiomers that is optically inactive because equal and opposite rotations cancel out.',
      },
    },
    {
      id: 'chiral-catalyst',
      en: 'chiral catalyst',
      zh: '手性催化剂',
      chapter: '15',
      category: 'organic',
      definition: {
        zh: '自身具单一手性结构的过渡金属配合物或生物酶，可高选择性地仅合成目标单一对映体药物，避免产生浪费性的外消旋体。',
        en: 'An optically pure catalyst (such as a chiral transition-metal complex or enzyme) that selectively synthesises a single enantiomer without forming a racemic mixture.',
      },
    },
  ],

  /* =====================================================================
     AUTHENTIC CIE 9701 PAPER 4 PAST PAPER (4 Complete Multi-Part Questions, 47 Marks)
     ===================================================================== */
  pastPaper: {
    paperTitle: 'CH.15 Organic Chemistry — Authentic CIE 9701 Paper 4 Practice',
    durationMinutes: 48,
    totalMarks: 47,
    questions: [
      /* -------------------------------------------------------------------
         Q1 — 9701/42/O/N/24 Q7 (11 marks)
         ------------------------------------------------------------------- */
      {
        id: 'q1-on24-42-q7',
        number: 1,
        paperCode: '9701/42/O/N/24 Q7',
        year: 2024,
        topicTag: {
          zh: 'Arenes 氯化机理 · 碳原子杂化 · 氯苯水解惰性',
          en: 'Benzene Chlorination Mechanism · Hybridisation · Aryl vs Alkyl Halides',
        },
        totalMarks: 11,
        stemEn:
          'Benzene reacts with chlorine gas to form chlorobenzene. This reaction can be described as the reaction between benzene molecules and $\\text{Cl}^+$ ions. The $\\text{Cl}^+$ ions are formed by adding a suitable catalyst to the chlorine gas.',
        stemZh:
          '{{term:benzene}} 与氯气反应生成 chlorobenzene。该反应可视为苯分子与 $\\text{Cl}^+$ 离子之间的反应，其中 $\\text{Cl}^+$ 离子通过向氯气中加入适当催化剂制得。',
        parts: [
          {
            id: 'a',
            label: '(a)',
            promptEn: 'Give the name or formula of a catalyst that can be used for this reaction.',
            promptZh: '写出可用于该反应的一种催化剂的名称或化学式。',
            marks: 1,
            lines: 2,
            markScheme: [
              {
                code: 'M1',
                en: 'aluminium chloride OR $\\text{AlCl}_3$ (also allow anhydrous $\\text{FeCl}_3$ / Fe)',
                zh: '写出 aluminium chloride 或 $\\text{AlCl}_3$（官方标答主给 $\\text{AlCl}_3$；无水 $\\text{FeCl}_3$ 亦属卤素载体）。',
              },
            ],
          },
          {
            id: 'b-i',
            label: '(b)(i)',
            promptEn:
              'The mechanism for this reaction is shown in the figure below. The movement of a pair of electrons is represented by $x$ in diagram 1.\n• State where this pair of electrons is before step 1 takes place.\n• State where this pair of electrons is after step 1 has taken place.',
            promptZh:
              '下图展示了该反应的机理。diagram 1 中弯箭头 $x$ 表示一对电子的转移：\n• 说明在 step 1 发生前，该电子对位于何处。\n• 说明在 step 1 发生后，该电子对位于何处。',
            marks: 2,
            lines: 3,
            figure: {
              id: 'fig-q1-chlorination',
              label: 'Diagrams 1–3 · Electrophilic Substitution of Benzene with Cl⁺',
              captionEn: 'Movement of electron pairs x (step 1) and y (step 2).',
              captionZh: '电子对 x（step 1）与 y（step 2）的迁移路径。',
              svg: Q1_DIAGRAM_SVG,
            },
            markScheme: [
              {
                code: 'M1',
                en: 'before step 1: delocalised system / delocalised ring / $\\pi$ system / $\\pi$ ring',
                zh: 'step 1 之前：位于苯环的离域 $\\pi$ 体系（delocalised $\\pi$ system / ring）中。',
              },
              {
                code: 'M2',
                en: 'after step 1: $\\text{C}-\\text{Cl}$ bond',
                zh: 'step 1 之后：形成新的 $\\text{C}-\\text{Cl}$ 共价键。',
              },
            ],
          },
          {
            id: 'b-ii',
            label: '(b)(ii)',
            promptEn:
              'The movement of another pair of electrons is represented by $y$ in diagram 2.\n• State where this pair of electrons is before step 2 takes place.\n• State where this pair of electrons is after step 2 has taken place.',
            promptZh:
              'diagram 2 中弯箭头 $y$ 表示另一对电子的转移：\n• 说明在 step 2 发生前，该电子对位于何处。\n• 说明在 step 2 发生后，该电子对位于何处。',
            marks: 2,
            lines: 3,
            markScheme: [
              {
                code: 'M1',
                en: 'before step 2: $\\text{C}-\\text{H}$ bond',
                zh: 'step 2 之前：位于 $\\text{C}-\\text{H}$ 共价键中。',
              },
              {
                code: 'M2',
                en: 'after step 2: delocalised system / delocalised ring / $\\pi$ system / $\\pi$ ring',
                zh: 'step 2 之后：返回苯环的离域 $\\pi$ 体系（恢复芳香性）。',
              },
            ],
          },
          {
            id: 'c',
            label: '(c)',
            promptEn:
              'There are six carbon atoms in diagram 2. State how many of these carbon atoms are $sp$ hybridised, $sp^2$ hybridised, and $sp^3$ hybridised.',
            promptZh:
              'diagram 2 的中间体中共有六个碳原子。分别写出其中 $sp$ 杂化、$sp^2$ 杂化和 $sp^3$ 杂化的碳原子数目。',
            marks: 1,
            lines: 2,
            answerPrefix: 'sp: ____   sp²: ____   sp³: ____',
            markScheme: [
              {
                code: 'M1',
                en: '$sp$: 0, $sp^2$: 5, $sp^3$: 1',
                zh: '$sp$: 0 个；$sp^2$: 5 个（构成马蹄形离域弧）；$sp^3$: 1 个（同时连有 $\\text{H}$ 与 $\\text{Cl}$ 的四面体碳）。',
              },
            ],
          },
          {
            id: 'd',
            label: '(d)',
            promptEn: 'Complete the equation for this reaction between benzene and chlorine.',
            promptZh: '补全苯与氯气反应的化学方程式。',
            marks: 1,
            lines: 2,
            answerPrefix: 'C₆H₆ + ',
            markScheme: [
              {
                code: 'M1',
                en: '$\\text{C}_6\\text{H}_6 + \\text{Cl}_2 \\rightarrow \\text{C}_6\\text{H}_5\\text{Cl} + \\text{HCl}$',
                zh: '$\\text{C}_6\\text{H}_6 + \\text{Cl}_2 \\rightarrow \\text{C}_6\\text{H}_5\\text{Cl} + \\text{HCl}$。',
              },
            ],
          },
          {
            id: 'e',
            label: '(e)',
            promptEn:
              'The mechanism for this reaction is electrophilic substitution. Complete the following sentence. Write formulae in the gaps provided:\nDuring this reaction, the electrophile is ............... and a ............... atom in benzene is substituted by a ............... atom.',
            promptZh:
              '该反应机理为亲电取代。用化学式/元素符号补全下列句子：\nDuring this reaction, the electrophile is ............... and a ............... atom in benzene is substituted by a ............... atom.',
            marks: 1,
            lines: 2,
            markScheme: [
              {
                code: 'M1',
                en: '$\\text{Cl}^+$, $\\text{H}$ (hydrogen), $\\text{Cl}$ (chlorine) — all three correct',
                zh: '依次填入 $\\text{Cl}^+$、$\\text{H}$、$\\text{Cl}$（全对得 1 分）。',
              },
            ],
          },
          {
            id: 'f-i',
            label: '(f)(i)',
            promptEn:
              'Chloroethane reacts with $\\text{NaOH(aq)}$. Chlorobenzene does not.\nName the mechanism of the reaction that chloroethane undergoes with $\\text{NaOH(aq)}$, and identify the major organic product that is formed.',
            promptZh:
              'Chloroethane 能与 $\\text{NaOH(aq)}$ 反应，而 chlorobenzene 不能。写出 chloroethane 与 $\\text{NaOH(aq)}$ 反应的机理名称及主要有机产物。',
            marks: 1,
            lines: 2,
            markScheme: [
              {
                code: 'M1',
                en: 'nucleophilic substitution AND ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$)',
                zh: '机理：nucleophilic substitution；主要有机产物：ethanol（两者全对得 1 分）。',
              },
            ],
          },
          {
            id: 'f-ii',
            label: '(f)(ii)',
            promptEn:
              'Explain the difference in reactivity of chloroethane and chlorobenzene when treated with $\\text{NaOH(aq)}$.',
            promptZh: '解释 chloroethane 与 chlorobenzene 在 $\\text{NaOH(aq)}$ 中反应活性的差异。',
            marks: 2,
            lines: 4,
            markScheme: [
              {
                code: 'M1',
                en: 'delocalisation of a lone pair on $\\text{Cl}$ into / overlapping with the benzene $\\pi$ system',
                zh: 'chlorobenzene 中 $\\text{Cl}$ 原子的一对孤对电子与苯环 $\\pi$ 体系重叠并离域。',
              },
              {
                code: 'M2',
                en: '$\\text{C}-\\text{Cl}$ bond in chlorobenzene is stronger / has partial double-bond character (harder to break)',
                zh: '导致 chlorobenzene 中的 $\\text{C}-\\text{Cl}$ 键具有部分双键性质、键更强而更难断裂。',
              },
            ],
            examinerNote: {
              zh: '满分作答结合两点：**Cl 孤对电子离域进入苯环 $\\pi$ 体系**，以及由此导致的 **$\\text{C}-\\text{Cl}$ 键具有 partial double-bond character**、键能更强。',
              en: 'Full credit links two specific points: overlap of a Cl lone pair with the benzene $\\pi$ ring, and the resulting partial double-bond character that strengthens the $\\text{C}-\\text{Cl}$ bond.',
            },
          },
        ],
      },

      /* -------------------------------------------------------------------
         Q2 — 9701/42/O/N/24 Q6 (12 marks)
         ------------------------------------------------------------------- */
      {
        id: 'q2-on24-42-q6',
        number: 2,
        paperCode: '9701/42/O/N/24 Q6',
        year: 2024,
        topicTag: {
          zh: 'Carboxylic Acid 酸性与氧化 · Acyl Chloride 制备 · 芳香二酸合成',
          en: 'Ethanedioic Acid Acidity & Oxidation · Acyl Chlorides · Aromatic Synthesis',
        },
        totalMarks: 12,
        stemEn: 'Fig. 6.1 shows two reactions of ethanedioic acid, $\\text{HOOCCOOH}$.',
        stemZh: 'Fig. 6.1 展示了 ethanedioic acid（$\\text{HOOCCOOH}$）的两个反应。',
        stemFigure: {
          id: 'fig-q2-61',
          label: 'Fig. 6.1 · Reactions of Ethanedioic Acid',
          svg: Q2_FIG61_SVG,
        },
        parts: [
          {
            id: 'a-i',
            label: '(a)(i)',
            promptEn: 'Identify / draw the organic product $\\mathbf{G}$ formed with an excess of $\\text{SOCl}_2$ in Fig. 6.1.',
            promptZh: '写出 Fig. 6.1 中 ethanedioic acid 与过量 $\\text{SOCl}_2$ 反应生成的有机产物 $\\mathbf{G}$ 的结构简式。',
            marks: 1,
            lines: 2,
            markScheme: [
              {
                code: 'M1',
                en: '$\\text{ClOCCOCl}$ / $(\\text{COCl})_2$ (ethanedioyl chloride)',
                zh: '$\\text{ClOCCOCl}$ 或 $(\\text{COCl})_2$（两处 $-\\text{COOH}$ 均被过量 $\\text{SOCl}_2$ 转化为 $-\\text{COCl}$）。',
              },
            ],
          },
          {
            id: 'a-ii',
            label: '(a)(ii)',
            promptEn:
              'In Fig. 6.1, $\\text{SOCl}_2$ is given as the reagent that reacts with $\\text{HOOCCOOH}$ to produce $\\mathbf{G}$. Identify a different reagent that also reacts with $\\text{HOOCCOOH}$ to produce $\\mathbf{G}$.',
            promptZh: '除 $\\text{SOCl}_2$ 外，写出另一种也能将 $\\text{HOOCCOOH}$ 转化为 $\\mathbf{G}$ 的试剂。',
            marks: 1,
            lines: 2,
            markScheme: [
              {
                code: 'M1',
                en: '$\\text{PCl}_3$ OR $\\text{PCl}_5$',
                zh: '$\\text{PCl}_3$ 或 $\\text{PCl}_5$（phosphorus(III) chloride 或 phosphorus(V) chloride）。',
              },
            ],
          },
          {
            id: 'b',
            label: '(b)',
            promptEn: 'Identify two different reagents that oxidise $\\text{HOOCCOOH}$ to form carbon dioxide and water.',
            promptZh: '写出两种不同的能将 $\\text{HOOCCOOH}$ 氧化为 $\\text{CO}_2$ 和 $\\text{H}_2\\text{O}$ 的试剂。',
            marks: 2,
            lines: 3,
            markScheme: [
              {
                code: 'M1',
                en: 'acidified $\\text{KMnO}_4$ (warm acidified potassium manganate(VII))',
                zh: '酸化 $\\text{KMnO}_4$（温热）。',
              },
              {
                code: 'M2',
                en: 'oxygen / $\\text{O}_2$ (combustion) OR warm acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$',
                zh: '氧气 $\\text{O}_2$（完全燃烧）或温热酸化 $\\text{K}_2\\text{Cr}_2\\text{O}_7$。',
              },
            ],
          },
          {
            id: 'c',
            label: '(c)',
            promptEn:
              '$\\text{HOOCCOOH}$ ionises as shown below. $\\text{HOOCCOOH}$ is a much stronger acid than methanoic acid, $\\text{HCOOH}$. Suggest an explanation for this difference in acidity.',
            promptZh:
              '$\\text{HOOCCOOH}$ 如下式发生电离，且其酸性远强于 methanoic acid（$\\text{HCOOH}$）。解释这一酸性差异。',
            equationTex: '\\text{HOOCCOOH} \\rightleftharpoons \\text{HOOCCOO}^- + \\text{H}^+',
            marks: 2,
            lines: 4,
            markScheme: [
              {
                code: 'M1',
                en: 'the extra $\\text{C}=\\text{O}$ / $-\\text{COOH}$ group is electron-withdrawing / electronegative ($-I$ effect)',
                zh: '相邻的另一 $-\\text{COOH}$（含 $\\text{C}=\\text{O}$ 与 $\\text{O}$）是强吸电子基团（$-I$ 效应）。',
              },
              {
                code: 'M2',
                en: 'weakens the $\\text{O}-\\text{H}$ bond OR stabilises the $\\text{HOOCCOO}^-$ anion (reduces negative charge density)',
                zh: '削弱 $\\text{O}-\\text{H}$ 键使其更易解离 $\\text{H}^+$，或分散负电荷从而稳定 $\\text{HOOCCOO}^-$ 共轭碱阴离子。',
              },
            ],
          },
          {
            id: 'd-i',
            label: '(d)(i)',
            promptEn:
              'Benzene-1,4-dicarboxylic acid, $\\text{HOOCC}_6\\text{H}_4\\text{COOH}$, can be made from benzene, $\\text{C}_6\\text{H}_6$, in two steps as shown in Fig. 6.2. Suggest the identity of $\\mathbf{J}$.',
            promptZh:
              'Fig. 6.2 展示了由苯经两步合成 benzene-1,4-dicarboxylic acid 的路线。推断中间体 $\\mathbf{J}$ 的结构或名称。',
            marks: 1,
            lines: 2,
            figure: {
              id: 'fig-q2-62',
              label: 'Fig. 6.2 · Two-Step Route from Benzene to Benzene-1,4-dicarboxylic Acid',
              svg: Q2_FIG62_SVG,
            },
            markScheme: [
              {
                code: 'M1',
                en: '1,4-dimethylbenzene ($\\text{CH}_3\\text{C}_6\\text{H}_4\\text{CH}_3$, para-xylene)',
                zh: '1,4-dimethylbenzene（对二甲苯，结构中两个 $-\\text{CH}_3$ 位于苯环 1,4-位）。',
              },
            ],
          },
          {
            id: 'd-ii',
            label: '(d)(ii)',
            promptEn: 'Identify the reagents and conditions for step 1 and step 2.',
            promptZh: '写出 Fig. 6.2 中 step 1 和 step 2 的试剂与反应条件。',
            marks: 2,
            lines: 3,
            markScheme: [
              {
                code: 'M1',
                en: 'step 1: $\\text{CH}_3\\text{Cl}$ + anhydrous $\\text{AlCl}_3$ (heat / reflux)',
                zh: 'step 1：$\\text{CH}_3\\text{Cl}$ 与无水 $\\text{AlCl}_3$（加热回流，Friedel–Crafts 烷基化；两个 $-\\text{CH}_3$ 经 2,4-定位得 1,4-产物）。',
              },
              {
                code: 'M2',
                en: 'step 2: hot alkaline $\\text{KMnO}_4$ (reflux) followed by dilute acid',
                zh: 'step 2：热碱性 $\\text{KMnO}_4$ 回流，随后加稀酸酸化。',
              },
            ],
          },
          {
            id: 'd-iii',
            label: '(d)(iii)',
            promptEn:
              'Draw / write the structure of exactly one repeat unit of the polymer formed when benzene-1,4-dicarboxylic acid reacts with ethane-1,2-diol, $\\text{HOCH}_2\\text{CH}_2\\text{OH}$. The linkage formed between the monomers should be shown fully displayed.',
            promptZh:
              '写出 benzene-1,4-dicarboxylic acid 与 ethane-1,2-diol 反应生成高分子的一个完整重复单元（单体间连接键须全展开显示）。',
            marks: 2,
            lines: 3,
            markScheme: [
              {
                code: 'M1',
                en: 'correctly displayed ester linkage $-\\text{C}(=\\text{O})-\\text{O}-$',
                zh: '正确全展开显示酯键 $-\\text{C}(=\\text{O})-\\text{O}-$。',
              },
              {
                code: 'M2',
                en: 'rest of repeat unit correct with open continuation bonds: $-\\text{O}-\\text{C}(=\\text{O})-\\text{C}_6\\text{H}_4-\\text{C}(=\\text{O})-\\text{O}-\\text{CH}_2-\\text{CH}_2-$',
                zh: '其余重复单元完整且两端带延伸键：$-\\text{O}-\\text{C}(=\\text{O})-\\text{C}_6\\text{H}_4-\\text{C}(=\\text{O})-\\text{O}-\\text{CH}_2-\\text{CH}_2-$（即 Terylene / PET）。',
              },
            ],
          },
          {
            id: 'd-iv',
            label: '(d)(iv)',
            promptEn:
              'State the type of polymerisation that occurs when benzene-1,4-dicarboxylic acid reacts with ethane-1,2-diol and name the linkage formed between the monomers.',
            promptZh: '写出该聚合反应的类型及单体间形成键的名称。',
            marks: 1,
            lines: 2,
            markScheme: [
              {
                code: 'M1',
                en: 'condensation (polymerisation) AND ester (linkage)',
                zh: '聚合类型：condensation polymerisation；键名称：ester linkage（全对得 1 分）。',
              },
            ],
          },
        ],
      },

      /* -------------------------------------------------------------------
         Q3 — 9701/42/M/J/24 Q8 (16 marks)
         ------------------------------------------------------------------- */
      {
        id: 'q3-mj24-42-q8',
        number: 3,
        paperCode: '9701/42/M/J/24 Q8',
        year: 2024,
        topicTag: {
          zh: '胺与酰胺碱性 · 苯胺溴化 · 酰氯亲核加成-消除机理 · 等电点与二肽',
          en: 'Amine & Amide Basicity · Phenylamine · Acyl Chloride Mechanism · Peptides',
        },
        totalMarks: 16,
        stemEn:
          'Nitrogen-containing organic compounds exhibit contrasting basicities and reactivities across amines, amides, acyl chlorides and amino acids.',
        stemZh:
          '含氮有机化合物（胺、酰胺、酰氯衍生物与氨基酸）在碱性与反应机理上呈现鲜明对比。',
        parts: [
          {
            id: 'a',
            label: '(a)',
            promptEn:
              'State the relative basicities of phenylamine, $\\text{C}_6\\text{H}_5\\text{NH}_2$, benzylamine, $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2$, and ammonia, $\\text{NH}_3$, in aqueous solution. Explain your answer.',
            promptZh:
              '排列 phenylamine（$\\text{C}_6\\text{H}_5\\text{NH}_2$）、benzylamine（$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2$）与 ammonia（$\\text{NH}_3$）在水溶液中的相对碱性，并解释原因。',
            marks: 3,
            lines: 5,
            answerPrefix: '(most basic) ______ > ______ > ______ (least basic)',
            markScheme: [
              {
                code: 'M1',
                en: 'benzylamine $>$ ammonia $>$ phenylamine',
                zh: '正确排序：benzylamine $>$ ammonia $>$ phenylamine。',
              },
              {
                code: 'M2',
                en: 'Any two of the three explanation points (all three for M2 + M3): (i) basicity depends on availability of N lone pair to accept / coordinate to $\\text{H}^+$',
                zh: '以下三点答出两点得 1 分，全对得 2 分：(i) 碱性取决于 N 孤对电子接受/配位结合 $\\text{H}^+$ 的能力。',
              },
              {
                code: 'M3',
                en: '(ii) benzylamine has an electron-donating alkyl / $-\\text{CH}_2-$ group ($+I$ effect); (iii) in phenylamine the N lone pair overlaps / delocalises into the benzene $\\pi$ ring',
                zh: '(ii) benzylamine 中 $-\\text{CH}_2-$ 烷基呈给电子 $+I$ 效应（且隔断与环的共轭）；(iii) phenylamine 中 N 孤对电子离域进入苯环 $\\pi$ 体系。',
              },
            ],
          },
          {
            id: 'b-i',
            label: '(b)(i)',
            promptEn:
              'An excess of $\\text{Br}_2(\\text{aq})$ is added to separate samples of $\\text{C}_6\\text{H}_5\\text{NH}_2$ and benzene, $\\text{C}_6\\text{H}_6$. $\\text{C}_6\\text{H}_5\\text{NH}_2$ reacts readily with $\\text{Br}_2(\\text{aq})$ to form organic product $\\mathbf{M}$. State the expected observations and identify the structure of $\\mathbf{M}$.',
            promptZh:
              '分别向 $\\text{C}_6\\text{H}_5\\text{NH}_2$ 与 $\\text{C}_6\\text{H}_6$ 中加入过量溴水。$\\text{C}_6\\text{H}_5\\text{NH}_2$ 迅速反应生成有机产物 $\\mathbf{M}$。描述实验现象并给出 $\\mathbf{M}$ 的结构。',
            marks: 2,
            lines: 3,
            markScheme: [
              {
                code: 'M1',
                en: 'white precipitate (and orange/brown bromine water decolourises)',
                zh: '生成白色沉淀（white ppt），橙色溴水褪色。',
              },
              {
                code: 'M2',
                en: 'structure of $\\mathbf{M}$: 2,4,6-tribromophenylamine ($\\text{2,4,6-Br}_3\\text{C}_6\\text{H}_2\\text{NH}_2$)',
                zh: '产物 $\\mathbf{M}$ 为 2,4,6-tribromophenylamine（$-\\text{NH}_2$ 处于 1 位，三个 $\\text{Br}$ 位于 2, 4, 6 位）。',
              },
            ],
          },
          {
            id: 'b-ii',
            label: '(b)(ii)',
            promptEn: '$\\text{C}_6\\text{H}_6$ does not react with $\\text{Br}_2(\\text{aq})$. Suggest why $\\text{Br}_2(\\text{aq})$ reacts with $\\text{C}_6\\text{H}_5\\text{NH}_2$ but not with $\\text{C}_6\\text{H}_6$.',
            promptZh: '$\\text{C}_6\\text{H}_6$ 不与溴水反应。解释为何 $\\text{Br}_2(\\text{aq})$ 能与 $\\text{C}_6\\text{H}_5\\text{NH}_2$ 反应却不与 $\\text{C}_6\\text{H}_6$ 反应。',
            marks: 2,
            lines: 4,
            markScheme: [
              {
                code: 'M1',
                en: 'lone pair / $p$-orbital on N of $-\\text{NH}_2$ overlaps / is delocalised into the benzene $\\pi$ ring',
                zh: '$-\\text{NH}_2$ 氮原子的孤对电子（$p$ 轨道）与苯环 $\\pi$ 体系重叠并离域入环。',
              },
              {
                code: 'M2',
                en: 'increases the electron density of the ring OR polarises the $\\text{Br}_2$ electrophile more strongly',
                zh: '提高苯环电子云密度，能更强地极化 $\\text{Br}_2$ 亲电试剂。',
              },
            ],
          },
          {
            id: 'c',
            label: '(c)',
            promptEn: 'Explain why benzamide, $\\text{C}_6\\text{H}_5\\text{CONH}_2$, is a much weaker base than ammonia, $\\text{NH}_3$.',
            promptZh: '解释为何 benzamide（$\\text{C}_6\\text{H}_5\\text{CONH}_2$）的碱性远弱于氨（$\\text{NH}_3$）。',
            marks: 1,
            lines: 2,
            markScheme: [
              {
                code: 'M1',
                en: 'lone pair / $p$-orbital on N is delocalised into the $\\text{C}=\\text{O}$ group (across the electronegative O and N)',
                zh: '氮原子的孤对电子离域进入强吸电子的 $\\text{C}=\\text{O}$ 羰基（故几乎无法接受 $\\text{H}^+$）。',
              },
            ],
          },
          {
            id: 'd',
            label: '(d)',
            promptEn:
              '$\\text{C}_6\\text{H}_5\\text{CONH}_2$ is formed by reacting benzoyl chloride, $\\text{C}_6\\text{H}_5\\text{COCl}$, with $\\text{NH}_3$. Describe / complete the mechanism in Fig. 8.1 for the reaction of $\\text{C}_6\\text{H}_5\\text{COCl}$ with $\\text{NH}_3$. Include all relevant lone pairs of electrons, curly arrows, charges, dipoles and the structure of the organic intermediate.',
            promptZh:
              '$\\text{C}_6\\text{H}_5\\text{CONH}_2$ 可由 benzoyl chloride（$\\text{C}_6\\text{H}_5\\text{COCl}$）与 $\\text{NH}_3$ 反应制得。完成 Fig. 8.1 中的反应机理，标明所有孤对电子、弯箭头、电荷、偶极及有机中间体结构。',
            marks: 4,
            lines: 5,
            figure: {
              id: 'fig-q3-81',
              label: 'Fig. 8.1 · Nucleophilic Addition–Elimination of Benzoyl Chloride with NH₃',
              svg: Q3_FIG81_SVG,
            },
            markScheme: [
              {
                code: 'M1',
                en: 'Step 1 (any two of 4 features for M1; all 4 for M1 + M2): (1) lone pair on N of $\\text{NH}_3$; (2) curly arrow from N lone pair to carbonyl C',
                zh: '第一步 4 要素（中 2 得 M1，全 4 得 M1+M2）：(1) $\\text{NH}_3$ 氮上孤对电子；(2) 弯箭头从 N 孤对指向羰基 C。',
              },
              {
                code: 'M2',
                en: '(3) dipole $\\text{C}^{\\delta+}=\\text{O}^{\\delta-}$; (4) curly arrow from $\\text{C}=\\text{O}$ bond to O atom',
                zh: '(3) 标出 $\\text{C}^{\\delta+}=\\text{O}^{\\delta-}$ 偶极；(4) 弯箭头从 $\\text{C}=\\text{O}$ 键指向 O 原子。',
              },
              {
                code: 'M3',
                en: 'correct tetrahedral intermediate: $\\text{C}_6\\text{H}_5\\text{C}(\\text{O}^-)(\\text{Cl})(\\text{NH}_3^+)$ (with negative charge on O and positive charge on N)',
                zh: '正确画出四面体中间体 $\\text{C}_6\\text{H}_5\\text{C}(\\text{O}^-)(\\text{Cl})(\\text{NH}_3^+)$（氧带负电、氮带正电）。',
              },
              {
                code: 'M4',
                en: 'three elimination curly arrows from the intermediate: (1) lone pair on $\\text{O}^-$ back to $\\text{C}-\\text{O}$ to reform $\\text{C}=\\text{O}$, (2) $\\text{C}-\\text{Cl}$ bond to $\\text{Cl}$, AND (3) $\\text{N}-\\text{H}$ bond to $\\text{N}^+$ to eliminate $\\text{H}^+$',
                zh: '中间体消除阶段全部三条弯箭头：(1) $\\text{O}^-$ 孤对电子指回 $\\text{C}-\\text{O}$ 重建 $\\text{C}=\\text{O}$ 双键；(2) $\\text{C}-\\text{Cl}$ 键指向 $\\text{Cl}$；(3) $\\text{N}-\\text{H}$ 键指向 $\\text{N}^+$ 脱去 $\\text{H}^+$。',
              },
            ],
          },
          {
            id: 'e-i',
            label: '(e)(i)',
            promptEn:
              'Phenylalanine, $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH(NH}_2)\\text{COOH}$, is an amino acid with an isoelectric point of $5.5$. State what is meant by isoelectric point.',
            promptZh: 'Phenylalanine（$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH(NH}_2)\\text{COOH}$）的等电点为 $5.5$。写出 isoelectric point 的定义。',
            marks: 1,
            lines: 2,
            markScheme: [
              {
                code: 'M1',
                en: 'the pH at which a molecule / amino acid has no overall charge / is neutral / exists as a zwitterion',
                zh: '分子/氨基酸整体净电荷为零（呈电中性 / 主要以 zwitterion 存在）时的溶液 pH。',
              },
            ],
          },
          {
            id: 'e-ii',
            label: '(e)(ii)',
            promptEn: 'Give the structure of $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH(NH}_2)\\text{COOH}$ at pH 10.',
            promptZh: '写出 phenylalanine 在 pH 10 时的主导离子结构简式。',
            marks: 1,
            lines: 2,
            markScheme: [
              {
                code: 'M1',
                en: '$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH(NH}_2)\\text{COO}^-$',
                zh: '$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH(NH}_2)\\text{COO}^-$（pH 10 远高于 $\\text{p}I=5.5$，羧基去质子化，氨基保持中性）。',
              },
            ],
          },
          {
            id: 'f',
            label: '(f)',
            promptEn:
              '$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH(NH}_2)\\text{COOH}$ and alanine, $\\text{CH}_3\\text{CH(NH}_2)\\text{COOH}$, react to form a dipeptide containing both amino acid residues. Draw / write the structure of this dipeptide. The peptide functional group formed should be displayed.',
            promptZh:
              'Phenylalanine 与 alanine（$\\text{CH}_3\\text{CH(NH}_2)\\text{COOH}$）缩合生成含两种残基的二肽。写出该二肽结构，并全展开显示所形成的肽键。',
            marks: 2,
            lines: 3,
            markScheme: [
              {
                code: 'M1',
                en: 'correctly displayed peptide bond $-\\text{C}(=\\text{O})-\\text{N}(\\text{H})-$ attached to saturated $\\alpha$-carbons on both sides',
                zh: '正确全展开显示肽键 $-\\text{C}(=\\text{O})-\\text{N}(\\text{H})-$，且两侧均连接饱和 $\\alpha$-碳原子。',
              },
              {
                code: 'M2',
                en: 'rest of dipeptide correct: either Phe–Ala $\\text{H}_2\\text{NCH}(\\text{CH}_2\\text{C}_6\\text{H}_5)-\\text{C}(=\\text{O})-\\text{NH}-\\text{CH}(\\text{CH}_3)\\text{COOH}$ OR Ala–Phe $\\text{H}_2\\text{NCH}(\\text{CH}_3)-\\text{C}(=\\text{O})-\\text{NH}-\\text{CH}(\\text{CH}_2\\text{C}_6\\text{H}_5)\\text{COOH}$',
                zh: '其余残基结构完整准确（Phe–Ala 或 Ala–Phe 两种顺序均可得分）。',
              },
            ],
          },
        ],
      },

      /* -------------------------------------------------------------------
         Q4 — 9701/42/O/N/21 Q8 (a, d) (8 marks)
         ------------------------------------------------------------------- */
      {
        id: 'q4-on21-42-q8',
        number: 4,
        paperCode: '9701/42/O/N/21 Q8 (a, d)',
        year: 2021,
        topicTag: {
          zh: '三维对映异构体 · 氨基酸 pH 11 凝胶电泳分离',
          en: '3D Optical Isomers · Electrophoresis of Alanine & Glutamic Acid at pH 11',
        },
        totalMarks: 8,
        stemEn:
          'Alanine, $\\text{H}_2\\text{NCH}(\\text{CH}_3)\\text{CO}_2\\text{H}$, and glutamic acid, $\\text{H}_2\\text{NCH}(\\text{CH}_2\\text{CH}_2\\text{CO}_2\\text{H})\\text{CO}_2\\text{H}$, are two naturally occurring amino acids.',
        stemZh:
          'Alanine（$\\text{H}_2\\text{NCH}(\\text{CH}_3)\\text{CO}_2\\text{H}$）与 glutamic acid（$\\text{H}_2\\text{NCH}(\\text{CH}_2\\text{CH}_2\\text{CO}_2\\text{H})\\text{CO}_2\\text{H}$）是两种天然氨基酸。',
        parts: [
          {
            id: 'a',
            label: '(a)',
            promptEn:
              '$\\text{H}_2\\text{NCH}(\\text{CH}_3)\\text{CO}_2\\text{H}$ exists as two optical isomers. Draw / describe the three-dimensional structures of these two optical isomers.',
            promptZh:
              'Alanine 存在一对光学异构体。画出或清晰描述这对光学异构体的三维立体结构（含楔线、虚线与镜像关系）。',
            marks: 2,
            lines: 4,
            markScheme: [
              {
                code: 'M1',
                en: 'one valid 3D tetrahedral diagram around the central chiral C with $-\\text{H}$, $-\\text{CH}_3$, $-\\text{NH}_2$, $-\\text{CO}_2\\text{H}$ (using 2 lines, 1 solid wedge, 1 dashed bond)',
                zh: '正确画出其中一个对映体的标准四面体 3D 结构（中央 C 连 $-\\text{H}$、$-\\text{CH}_3$、$-\\text{NH}_2$、$-\\text{CO}_2\\text{H}$，两实线一实楔一虚楔，键连在正确原子上）。',
              },
              {
                code: 'M2',
                en: 'second 3D diagram is the non-superimposable mirror image of the first',
                zh: '第二个 3D 图为第一个的准确不可重叠镜像结构。',
              },
            ],
          },
          {
            id: 'd-i',
            label: '(d)(i)',
            promptEn:
              'At pH 11 alanine exists as $\\text{H}_2\\text{NCH}(\\text{CH}_3)\\text{CO}_2^-$ ions and glutamic acid exists as $\\text{H}_2\\text{NCH}(\\text{CH}_2\\text{CH}_2\\text{CO}_2^-)\\text{CO}_2^-$ ions. A mixture of alanine and glutamic acid at pH 11 is subjected to electrophoresis. State how the mixture can be maintained at pH 11 during electrophoresis.',
            promptZh:
              '在 pH 11 下，alanine 以 $\\text{H}_2\\text{NCH}(\\text{CH}_3)\\text{CO}_2^-$ 存在，glutamic acid 以 $\\text{H}_2\\text{NCH}(\\text{CH}_2\\text{CH}_2\\text{CO}_2^-)\\text{CO}_2^-$ 存在。说明电泳过程中如何将体系 pH 恒定在 11。',
            marks: 1,
            lines: 2,
            markScheme: [
              {
                code: 'M1',
                en: 'use of a (pH 11) buffer solution',
                zh: '使用 pH 11 缓冲溶液（buffer solution）浸润凝胶/滤纸。',
              },
            ],
          },
          {
            id: 'd-ii',
            label: '(d)(ii)',
            promptEn:
              'Draw / specify a fully labelled diagram for the apparatus that would be used to carry out this electrophoresis. Include the position of the mixture of alanine and glutamic acid at the start of the experiment.',
            promptZh:
              '画出或详细列出该电泳实验装置的完整标注要素，并指明实验开始时混合样品的点样位置。',
            marks: 2,
            lines: 4,
            markScheme: [
              {
                code: 'M1',
                en: 'complete circuit including DC power supply connected to positive ($+$) and negative ($-$) electrodes AND gel / filter paper soaked in buffer labelled',
                zh: '完整电路含直流电源（DC power supply）、正负电极，并标注浸有缓冲液的凝胶/滤纸（gel / paper）。',
              },
              {
                code: 'M2',
                en: 'sample placed near the centre of the gel/paper OR nearer the cathode ($-$) side (since both ions are anions moving towards $+$)',
                zh: '样品点样在凝胶/滤纸中央位置，或略偏向阴极（$-$）一侧（因两者均为阴离子，将向阳极移动）。',
              },
            ],
          },
          {
            id: 'd-iii',
            label: '(d)(iii)',
            promptEn: 'Identify the electrode that each amino acid travels towards during electrophoresis at pH 11.',
            promptZh: '指明 pH 11 电泳过程中 alanine 与 glutamic acid 各自移向的电极。',
            marks: 1,
            lines: 2,
            answerPrefix: 'alanine: ______   glutamic acid: ______',
            markScheme: [
              {
                code: 'M1',
                en: 'alanine: anode / positive ($+$) electrode AND glutamic acid: anode / positive ($+$) electrode',
                zh: 'alanine 与 glutamic acid 均移向正极 / 阳极（anode / $+$ electrode）。',
              },
            ],
          },
          {
            id: 'd-iv',
            label: '(d)(iv)',
            promptEn:
              'In a particular electrophoresis experiment at pH 11, the glutamic acid travels $3.4\\text{ cm}$. Alanine travels a shorter distance. Explain the factors that account for the difference in the distances travelled.',
            promptZh:
              '在 pH 11 的某次电泳实验中，glutamic acid 迁移了 $3.4\\text{ cm}$，而 alanine 迁移距离更短。解释导致迁移距离差异的因素。',
            marks: 2,
            lines: 4,
            markScheme: [
              {
                code: 'M1',
                en: 'glutamic acid has a $-2$ charge whereas alanine has a $-1$ charge (higher charge causes greater attraction / faster migration)',
                zh: 'glutamic acid 带 $-2$ 电荷，而 alanine 仅带 $-1$ 电荷（电荷数更高，受电场引力更强、迁移更快）。',
              },
              {
                code: 'M2',
                en: 'alanine has a lower $M_r$ / is smaller (which favours faster travel, but the larger $-2$ charge of glutamic acid dominates over its greater $M_r$)',
                zh: 'alanine 相对分子质量 $M_r$ 更小/体积更小（有利迁移，但 glutamic acid 的双倍电荷效应占主导地位）。',
              },
            ],
          },
        ],
      },
    ],
  },
};
