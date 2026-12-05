import type { ChapterData } from '../types/chemistry';
import { CH15_GLOSSARY } from './glossaryChapters';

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
  cieTopic: 'CIE Topics 29–34, 36 (part)',
  accent: 'organic',
  title: {
    zh: '有机化学进阶',
    en: 'Organic Chemistry',
  },
  englishSubtitle: 'Arenes, Phenol, Carboxylic Acids, Acyl Chlorides, Amines, Amino Acids & Chirality',
  overview: {
    zh: '带你系统攻克 A2 有机化学六大核心模块：{{term:benzene}} 的 {{term:delocalised-pi-system}} 与 {{term:electrophilic-substitution}} 机理、{{term:phenol}} 与 {{term:carboxylic-acid}} 酸性排序、{{term:acyl-chloride}} 的 {{term:nucleophilic-addition-elimination}}、胺/{{term:amide}} {{term:basicity}} 与 {{term:diazonium-salt}} {{term:azo-coupling}}、{{term:amino-acid}} {{term:zwitterion}} 与 {{term:electrophoresis}} 分离，以及手性分子 {{term:enantiomers}} 与药物光学纯度。',
    en: 'Master the six pillars of CIE A2 organic chemistry: delocalised arene bonding and electrophilic substitution, phenol and carboxylic acid relative acidities, acyl chloride nucleophilic addition–elimination, amine/amide basicities and diazonium coupling, amino acid zwitterions and electrophoresis, and optical isomerism in chiral drugs.',
  },
  syllabusObjectives: [
    {
      zh: '29.3 / 30.1 用 {{term:sp2-hybridisation}}、$p$ 轨道侧向重叠与 {{term:delocalised-pi-system}} 解释 {{term:benzene}} 键长均一性，以及为何优先发生 {{term:electrophilic-substitution}} 而非 {{term:electrophilic-addition}}。',
      en: '29.3 / 30.1 Explain the planar structure, equal bond lengths and predominance of electrophilic substitution over addition in benzene using sp² hybridisation and π-electron delocalisation.',
    },
    {
      zh: '30.1 熟练书写 {{term:halogenation}}、{{term:nitration}}、{{term:friedel-crafts-alkylation}} 与 {{term:friedel-crafts-acylation}} 的 {{term:electrophile}} 生成方程、{{term:arenium-ion}} 弯箭头机理及取代基 2,4-/3-{{term:directing-effect}}。',
      en: '30.1 Write electrophile generation equations, curly-arrow mechanisms via the arenium intermediate, and predict 2,4- vs 3-directing effects for substituted arenes.',
    },
    {
      zh: '31.1 / 32.1–32.2 / 33.1 / 33.3 阐释 {{term:chloroethanoic-acid}}、benzoic acid、ethanoic acid、{{term:phenol}}、水与乙醇的相对酸性，以及 {{term:acyl-chloride}}、(chloromethyl)benzene、chloroalkane 与 aryl chloride 的 {{term:hydrolysis}} 活性差异。',
      en: '31.1 / 32.1–32.2 / 33.1 / 33.3 Explain relative acidities across chloroethanoic acids, carboxylic acids, phenol, water and ethanol, and contrast hydrolysis rates of acyl chlorides, (chloromethyl)benzene, chloroalkanes and aryl chlorides.',
    },
    {
      zh: '34.1–34.3 比较脂肪胺、氨、{{term:phenylamine}} 与 {{term:amide}} 的 {{term:basicity}}，掌握胺的合成、低温 {{term:diazotisation}}（$<10\\,^\\circ\\text{C}$）制备 {{term:phenol}} 及 {{term:azo-dye}} {{term:azo-coupling}}，以及 {{term:amide}} 的酸碱 {{term:hydrolysis}}。',
      en: '34.1–34.3 Explain the basicity order of alkylamines, ammonia, phenylamine and amides; synthesise amines, diazonium salts (<10 °C), azo dyes and hydrolyse amides.',
    },
    {
      zh: '34.4 预测不同 pH 下 {{term:amino-acid}} 与肽段的 {{term:zwitterion}} 及带电形态，依据 {{term:isoelectric-point}}、净电荷与 $M_r$ 推演 {{term:electrophoresis}} 迁移方向与距离。',
      en: '34.4 Predict dominant ionic structures of amino acids and peptides across pH relative to the isoelectric point and interpret gel electrophoresis separations.',
    },
    {
      zh: '29.4 / 36.1 识别 {{term:chiral-centre}} 并绘制三维不可重叠镜像 {{term:enantiomers}}，解释 {{term:optical-activity}}、{{term:racemic-mixture}} 及单对映体手性药物合成策略。',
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
      syllabusRefs: ['29.1', '29.2', '29.3', '30.1', '31.1'],
      summary: {
        zh: '从 {{term:sp2-hybridisation}}、{{term:delocalised-pi-system}} 与 {{term:aromatic-stabilisation}} 出发，串联 {{term:benzene}} 与 methylbenzene 的 {{term:halogenation}}、{{term:nitration}}、{{term:friedel-crafts-alkylation|Friedel–Crafts}} 反应、{{term:side-chain-oxidation}}、{{term:hydrogenation}} 与 {{term:directing-effect}}。',
        en: 'Connect benzene’s sp² delocalised π ring and aromatic stabilisation to halogenation, nitration, Friedel–Crafts reactions, side-chain oxidation, hydrogenation and directing effects.',
      },
      estimatedMinutes: 30,
      blocks: [
        {
          type: 'callout',
          variant: 'key-rule',
          title: {
            zh: 'CIE Topic 29.1 & p. 47 命名与结构式边界速览',
            en: 'CIE Topic 29.1 & p. 47 Nomenclature & Formula Scope',
          },
          body: {
            zh: 'A Level 有机作答（Topics 29–34）严格遵循 CIE 9701 Topic 29.1 与 p. 47 附录边界，掌握以下四条即可精准对齐考纲：',
            en: 'A Level organic answers (Topics 29–34) follow four exact CIE 9701 Topic 29.1 and p. 47 syllabus boundaries:',
          },
          points: [
            {
              zh: '**碳数上限（29.1.3）**：脂肪族及单环化合物命名限至多 **6 个碳**；酯（esters）与 {{term:amide|amides}} 的酰基链与醇/胺端分别可达 **6 + 6 个碳**。',
              en: '**Carbon limits (29.1.3)**: aliphatic and single-ring cyclic names cover up to **6 carbons**; esters and {{term:amide|amides}} cover up to **6 + 6 carbons**.',
            },
            {
              zh: '**直链限定（29.1.3）**：酯（esters）与腈（nitriles）的系统命名考查仅限**直链（straight chains only）**。',
              en: '**Straight-chain scope (29.1.3)**: naming of esters and nitriles is limited to **straight chains only**.',
            },
            {
              zh: '**苯环式样规则（p. 47 脚注）**：凡分子含 {{term:benzene}} 苯环，**不要求绘制全展开式（displayed formula is not expected）**，推荐使用含内切圆的正六边形或结构简式；仅对题干点名的连接键（如酯键、{{term:peptide-bond}}）作全展开显示。',
              en: '**Benzene ring drawing (p. 47 footnote)**: a **displayed formula is not expected** when a {{term:benzene}} ring is part of the molecule—use a hexagon with an inscribed circle or structural formula, displaying only specifically requested linkages (e.g. ester or {{term:peptide-bond}}).',
            },
            {
              zh: '**胺类命名边界（p. 47 脚注）**：CIE 仅要求命名伯胺与芳香胺（如 ethylamine、{{term:phenylamine}}），**不要求命名仲胺（$2^\\circ$）与叔胺（$3^\\circ$）**（但需识别其结构与反应）。',
              en: '**Amine naming boundary (p. 47 footnote)**: CIE requires naming primary and aryl amines (e.g. ethylamine, {{term:phenylamine}}), whereas **naming of secondary and tertiary amines is not required** (recognising their structures and reactions remains assessed).',
            },
          ],
        },
        {
          type: 'prose',
          heading: {
            zh: '为什么 Kekulé 交替双键模型不成立？',
            en: 'Why the Kekulé Structure Fails',
          },
          paragraphs: [
            {
              zh: '{{term:benzene|Benzene}}（$\\text{C}_6\\text{H}_6$）是键角全为 $120^\\circ$ 的平面正六边形分子。三条独立实验证据直接推翻了交替单双键设想：',
              en: '{{term:benzene|Benzene}} ($\\text{C}_6\\text{H}_6$) is a planar regular hexagon with $120^\\circ$ bond angles. Three independent lines of evidence rule out alternating double bonds:',
            },
          ],
          bullets: [
            {
              zh: '**键长完全均一**：X 射线衍射测得全部六个碳碳键均为 $0.139\\text{ nm}$，刚好介于 $\\text{C}-\\text{C}$ 单键（$0.154\\text{ nm}$）与 $\\text{C}=\\text{C}$ 双键（$0.134\\text{ nm}$）之间。',
              en: '**Equal bond lengths**: X-ray diffraction shows all six carbon–carbon bonds measure $0.139\\text{ nm}$, right between $\\text{C}-\\text{C}$ ($0.154\\text{ nm}$) and $\\text{C}=\\text{C}$ ($0.134\\text{ nm}$).',
            },
            {
              zh: '**$152\\text{ kJ mol}^{-1}$ 额外稳定性**：实测完全 {{term:hydrogenation}} 焓变仅 $-208\\text{ kJ mol}^{-1}$，比假想 cyclohexa-1,3,5-triene（$-360\\text{ kJ mol}^{-1}$）少放热 $152\\text{ kJ mol}^{-1}$，这正是 {{term:aromatic-stabilisation}}。',
              en: '**$152\\text{ kJ mol}^{-1}$ extra stability**: complete {{term:hydrogenation}} releases $-208\\text{ kJ mol}^{-1}$ instead of $-360\\text{ kJ mol}^{-1}$ for theoretical cyclohexa-1,3,5-triene—that gap is {{term:aromatic-stabilisation}}.',
            },
            {
              zh: '**保环取代优于加成**：{{term:benzene|Benzene}} 室温下不使溴水褪色，优先发生保留芳香环的 {{term:electrophilic-substitution}}，而非破坏环结构的 {{term:electrophilic-addition}}。',
              en: '**Substitution beats addition**: {{term:benzene}} does not decolourise $\\text{Br}_2(\\text{aq})$ at room temperature and favours ring-preserving {{term:electrophilic-substitution}} over {{term:electrophilic-addition}}.',
            },
            {
              zh: '**非芳香 $\\text{C}_6\\text{H}_6$ 异构体极不稳定**：像 **Dewar benzene**（$4\\times sp^2,\\;2\\times sp^3$）与 **Ladenburg benzene / prismane**（$6\\times sp^3$）的几何构型会带来剧烈 {{term:bond-strain}}，能量远高于 {{term:benzene}}。',
              en: '**Non-aromatic $\\text{C}_6\\text{H}_6$ isomers are strained**: **Dewar benzene** ($4\\,sp^2, 2\\,sp^3$) and **Ladenburg benzene / prismane** ($6\\,sp^3$) suffer severe {{term:bond-strain}}, making them far less stable than {{term:benzene}}.',
            },
          ],
          takeaway: {
            zh: '6 个未杂化 $p$ 电子构成上下贯通的 {{term:delocalised-pi-system}}，让 {{term:benzene}} 在能量上天然偏爱“保环”的 {{term:electrophilic-substitution}}。',
            en: 'Six continuously delocalised $\\pi$ electrons form a {{term:delocalised-pi-system}}, making aromaticity-preserving {{term:electrophilic-substitution}} strongly favoured over {{term:electrophilic-addition}}.',
          },
        },
        {
          type: 'definition',
          id: 'def-benzene-bonding',
          term: 'Delocalised Bonding & Reactivity of Benzene',
          symbol: '\\text{C}_6\\text{H}_6',
          en: 'Each carbon atom in benzene is sp2 hybridised with trigonal planar geometry (120°); head-on overlap of sp2 orbitals forms three planar sigma bonds (two C-C and one C-H). The remaining unhybridised 2p orbital on each carbon undergoes continuous sideways overlap around the ring to form delocalised pi rings above and below the plane (so C-C has both sigma and pi bonding while C-H has sigma only). Substitution predominates over addition because the substitution product retains this aromatic stabilisation (delocalised pi-ring), whereas addition destroys delocalisation.',
          zh: '{{term:benzene|Benzene}} 中每个碳原子采用 {{term:sp2-hybridisation}} 且呈**平面三角形（trigonal planar，键角 $120^\\circ$）**，由 $sp^2$ 轨道**头碰头重叠（head-on overlap）**形成三个共面 $\\sigma$ 键（两个 $\\text{C}-\\text{C}$ 与一个 $\\text{C}-\\text{H}$）；每个碳剩余的未杂化 $2p$ 轨道持续**侧向重叠（sideways overlap）**，在环平面上下方形成 6 电子 {{term:delocalised-pi-system}}（$\\text{C}-\\text{C}$ 同时含 $\\sigma$ 与 $\\pi$ 键，$\\text{C}-\\text{H}$ 仅含 $\\sigma$ 键）。取代产物保留 {{term:aromatic-stabilisation}}，而 {{term:electrophilic-addition}} 会破坏离域环，故优先发生 {{term:electrophilic-substitution}}。',
          keywords: [
            'sp2 hybridised',
            'trigonal planar',
            'head-on overlap',
            '120°',
            '2p orbital',
            'sideways overlap',
            'delocalised pi rings',
            'aromatic stabilisation',
            'destroys delocalisation',
          ],
          examNote: {
            zh: 'CIE Paper 4 高频问法："Explain why benzene undergoes substitution rather than addition." 答题时记得扣齐三点：{{term:sp2-hybridisation}} 头碰头 $\\sigma$ 键、$2p$ 侧向重叠的 {{term:delocalised-pi-system}}，以及取代保留 {{term:aromatic-stabilisation}} 而加成破坏离域。',
            en: 'For benzene bonding and substitution questions, state head-on overlap of $sp^2$ orbitals ($\\sigma$ bonds), sideways overlap of $2p$ orbitals (delocalised $\\pi$ rings), and retention vs loss of aromatic stabilisation.',
          },
        },
        {
          type: 'diagram',
          diagramId: 'benzene-pi-orbitals',
          caption: {
            zh: '六个未杂化 $2p$ 轨道连续侧向重叠形成上下 {{term:delocalised-pi-system}}，使实测 {{term:hydrogenation}} 焓比假想三烯低 $152\\,\\text{kJ\\,mol}^{-1}$（{{term:aromatic-stabilisation}}）。',
            en: 'Continuous sideways overlap of six $2p$ orbitals produces upper and lower delocalised $\\pi$ rings, lowering the enthalpy of hydrogenation by $152\\,\\text{kJ\\,mol}^{-1}$ relative to Kekulé cyclohexa-1,3,5-triene.',
          },
        },
        {
          type: 'table',
          caption: {
            zh: '速查表 · 芳香化合物系统 IUPAC 命名与 ortho / meta / para 编号',
            en: 'Reference · Systematic Aromatic IUPAC Nomenclature & ortho / meta / para Numbering',
          },
          headers: [
            { zh: '规则模块', en: 'Naming Rule' },
            { zh: '核心规则与优先级', en: 'Priority / Pattern' },
            { zh: 'CIE 典型实例', en: 'CIE Examples' },
          ],
          rows: [
            [
              { zh: '后缀主官能团优先级（定为 C-1）', en: 'Suffix priority (defines C-1)' },
              {
                zh: '$-\\text{oic acid} > -\\text{al} > -\\text{one} > -\\text{ol} > -\\text{amine}$',
                en: '$-\\text{oic acid} > -\\text{al} > -\\text{one} > -\\text{ol} > -\\text{amine}$',
              },
              {
                zh: '$\\text{2-HO}-\\text{C}_6\\text{H}_4-\\text{COOH}$ $\\rightarrow$ **2-hydroxybenzoic acid**；$-\\text{COOH}$ 决定母体',
                en: '$\\text{2-HO}-\\text{C}_6\\text{H}_4-\\text{COOH}$ $\\rightarrow$ **2-hydroxybenzoic acid** ($-\\text{COOH}$ sets stem)',
              },
            ],
            [
              { zh: '仅作前缀的取代基', en: 'Prefix-only substituents' },
              {
                zh: '$-\\text{NO}_2$（nitro-）、$-\\text{Cl}/-\\text{Br}/-\\text{I}$（halo-）、$-\\text{OR}$（alkoxy-）、$-\\text{R}$（alkyl-）；按字母序排列并取最小位号组',
                en: '$-\\text{NO}_2$ (nitro-), $-\\text{Cl}/-\\text{Br}/-\\text{I}$ (halo-), $-\\text{OR}$ (alkoxy-), $-\\text{R}$ (alkyl-); list alphabetically with lowest locants',
              },
              {
                zh: '1-chloro-4-nitrobenzene；环作侧链取代基时称 **phenyl-**；仅含 C、H 称 **{{term:arene}}**，含杂原子称 **aromatic / aryl compound**',
                en: '1-chloro-4-nitrobenzene; ring on a chain is **phenyl-**; C/H-only = **{{term:arene}}**, heteroatom-containing = **aromatic / aryl compound**',
              },
            ],
            [
              { zh: 'CIE 通用法定母体名与异构计数', en: 'Retained stems & isomer counts' },
              {
                zh: '含特定主基的苯环保留简化母体名并固定该基为 C-1；高频 {{term:arene}} 异构数速查',
                en: 'Key monosubstituted rings keep IUPAC parent stems (C-1) plus common arene isomer totals',
              },
              {
                zh: '**benzoic acid**, **benzaldehyde**, **{{term:phenol}}**, **{{term:phenylamine}}**, **methylbenzene**；芳香异构体：$\\text{C}_8\\text{H}_{10}$ 共 **4 种**（ethylbenzene + 3 种 dimethylbenzene），$\\text{C}_9\\text{H}_{12}$ 共 **8 种**（propyl-/isopropylbenzene + 3 种 ethylmethylbenzene + 3 种 trimethylbenzene）',
                en: '**benzoic acid**, **benzaldehyde**, **phenol**, **phenylamine**, **methylbenzene**; aromatic isomers: $\\text{C}_8\\text{H}_{10}$ = **4**, $\\text{C}_9\\text{H}_{12}$ = **8**',
              },
            ],
            [
              { zh: '相对位次前缀（$o / m / p$）', en: 'Relative position prefixes' },
              {
                zh: '**ortho (1,2)** 相邻；**meta (1,3)** 隔一碳；**para (1,4)** 对位',
                en: '**ortho (1,2)** adjacent; **meta (1,3)** 1 carbon apart; **para (1,4)** opposite',
              },
              {
                zh: '4-nitrophenol = $p$-nitrophenol；3-nitrobenzoic acid = $m$-nitrobenzoic acid（CIE 推荐数字位号）',
                en: '4-nitrophenol ($p$-); 3-nitrobenzoic acid ($m$-); CIE prefers numeric locants',
              },
            ],
          ],
        },
        {
          type: 'flow',
          heading: {
            zh: '{{term:electrophilic-substitution|Electrophilic Substitution}} 三步核心机理链',
            en: 'Three-Step Electrophilic Substitution Sequence',
          },
          steps: [
            {
              label: { zh: '生成强 {{term:electrophile}} $\\text{E}^+$', en: 'Generate Electrophile $\\text{E}^+$' },
              detail: {
                zh: '混酸制 $\\text{NO}_2^+$，或无水 {{term:halogen-carrier}} 制 $\\text{X}^+$ / $\\text{R}^+$ / {{term:acylium-ion}} $\\text{RCO}^+$',
                en: 'Mixed acids give $\\text{NO}_2^+$; anhydrous {{term:halogen-carrier}} generates $\\text{X}^+$ / $\\text{R}^+$ / {{term:acylium-ion}} $\\text{RCO}^+$',
              },
            },
            {
              label: { zh: '$\\pi$ 环进攻形成 {{term:arenium-ion}}', en: '$\\pi$-Ring Attack → Arenium Ion' },
              detail: {
                zh: '弯箭头由环内指向 $\\text{E}^+$，生成含 1 个 $sp^3$ 碳与 5 碳马蹄弧的 {{term:arenium-ion}}',
                en: 'Curly arrow from ring to $\\text{E}^+$ forms horseshoe {{term:arenium-ion}} (1 $sp^3$ C, 5 $sp^2$ C)',
              },
            },
            {
              label: { zh: '{{term:deprotonation|Deprotonation}} 恢复芳香性', en: 'Lose $\\text{H}^+$ & Restore Ring' },
              detail: {
                zh: '弯箭头由 $\\text{C}-\\text{H}$ 键指向环内，归还电子对重建 6 电子 {{term:delocalised-pi-system}} 并再生催化剂',
                en: 'Curly arrow from $\\text{C}-\\text{H}$ bond into ring restores the 6$\\pi$ {{term:delocalised-pi-system}} and catalyst',
              },
            },
          ],
        },
        {
          type: 'formula-band',
          items: [
            {
              label: { zh: 'Nitration · Nitronium Ion 生成', en: 'Nitronium Ion Generation' },
              tex: '\\text{HNO}_3 + 2\\text{H}_2\\text{SO}_4 \\rightarrow \\text{NO}_2^+ + 2\\text{HSO}_4^- + \\text{H}_3\\text{O}^+',
              note: {
                zh: '{{term:nitration|Nitration}} 也可写一步简化式：$\\text{HNO}_3 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{NO}_2^+ + \\text{HSO}_4^- + \\text{H}_2\\text{O}$。',
                en: 'CIE also accepts the single-proton stoichiometry $\\text{HNO}_3 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{NO}_2^+ + \\text{HSO}_4^- + \\text{H}_2\\text{O}$.',
              },
            },
            {
              label: { zh: 'Halogenation · Halogen Carrier 活化', en: 'Halogenation Electrophile' },
              tex: '\\text{Br}_2 + \\text{AlBr}_3 \\rightarrow \\text{Br}^+ + \\text{AlBr}_4^-',
              note: {
                zh: '环上氯化用无水 {{term:halogen-carrier}}（$\\text{AlCl}_3$ 或 $\\text{FeCl}_3$）生成 $\\text{Cl}^+$ 与 $\\text{AlCl}_4^-$。',
                en: 'Chlorination uses an anhydrous {{term:halogen-carrier}} ($\\text{AlCl}_3$ or $\\text{FeCl}_3$) to generate $\\text{Cl}^+$ and $\\text{AlCl}_4^-$.',
              },
            },
            {
              label: { zh: 'Friedel–Crafts Acylation · Acylium Ion', en: 'Friedel–Crafts Acylium Ion (Resonance-Stabilised)' },
              tex: '\\text{RCOCl} + \\text{AlCl}_3 \\rightarrow [\\text{R}-\\text{C}^+=\\text{O} \\leftrightarrow \\text{R}-\\text{C}\\equiv\\text{O}^+] + \\text{AlCl}_4^-',
              note: {
                zh: '{{term:acylium-ion|Acylium ion}} 因 {{term:resonance-effect|resonance}} 稳定而不会发生 {{term:carbocation-rearrangement}}；用酸酐则生成 $[\\text{Cl}_3\\text{Al–O–COR}]^-$，随 $\\text{H}^+$ 再生 $\\text{AlCl}_3 + \\text{RCOOH}$。',
                en: 'Resonance prevents {{term:carbocation-rearrangement}}; anhydrides yield $[\\text{Cl}_3\\text{Al–O–COR}]^-$ which regenerates $\\text{AlCl}_3 + \\text{RCOOH}$.',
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
              { zh: '环上 {{term:halogenation}}（{{term:electrophilic-substitution}}）', en: 'Ring {{term:halogenation}} ({{term:electrophilic-substitution|ES}})' },
              {
                zh: '$\\text{Cl}_2$ 或 $\\text{Br}_2$，无水 {{term:halogen-carrier}}（$\\text{AlCl}_3 / \\text{FeCl}_3 / \\text{AlBr}_3$），室温避光',
                en: '$\\text{Cl}_2$ or $\\text{Br}_2$, anhydrous {{term:halogen-carrier}} ($\\text{AlCl}_3 / \\text{FeCl}_3 / \\text{AlBr}_3$), r.t., dark',
              },
              {
                zh: 'Chlorobenzene / bromobenzene + $\\text{HX}$；methylbenzene 与 $\\text{Cl}_2/\\text{AlCl}_3$ 生成 **2-chloromethylbenzene** 与 **4-chloromethylbenzene** 异构体混合物（CIE 31.1.1）',
                en: 'Chlorobenzene / bromobenzene + $\\text{HX}$; methylbenzene with $\\text{Cl}_2/\\text{AlCl}_3$ yields **2-chloromethylbenzene** and **4-chloromethylbenzene** (CIE 31.1.1)',
              },
            ],
            [
              { zh: '侧链 {{term:halogenation}}（{{term:free-radical-substitution}}）', en: 'Side-chain {{term:halogenation}} ({{term:free-radical-substitution|FRS}})' },
              {
                zh: '$\\text{Cl}_2$ 或 $\\text{Br}_2$，**UV 光照**（或加热回流），无催化剂',
                en: '$\\text{Cl}_2$ or $\\text{Br}_2$, **UV light** (or boiling methylbenzene), no catalyst',
              },
              {
                zh: '$\\text{C}_6\\text{H}_5\\text{CH}_3 \\rightarrow \\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$（至 $\\text{C}_6\\text{H}_5\\text{CCl}_3$）+ $\\text{HCl}$；纯 {{term:benzene}} 无烷基侧链，在 $\\text{Cl}_2/\\text{UV}$ 下不发生侧链取代',
                en: '$\\text{C}_6\\text{H}_5\\text{CH}_3 \\rightarrow \\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$ (up to $\\text{C}_6\\text{H}_5\\text{CCl}_3$) + $\\text{HCl}$; benzene has no side-chain reaction with $\\text{Cl}_2/\\text{UV}$',
              },
            ],
            [
              { zh: '{{term:nitration|Nitration}}（{{term:electrophilic-substitution}}）', en: '{{term:nitration|Nitration}} ({{term:electrophilic-substitution|ES}})' },
              {
                zh: 'conc. $\\text{HNO}_3$ + conc. $\\text{H}_2\\text{SO}_4$，**$25\\text{--}60\\,^\\circ\\text{C}$**（benzene 常用 $50\\text{--}55\\,^\\circ\\text{C}$）；methylbenzene **$<30\\,^\\circ\\text{C}$**',
                en: 'conc. $\\text{HNO}_3$ + conc. $\\text{H}_2\\text{SO}_4$, **$25\\text{--}60\\,^\\circ\\text{C}$** (commonly $50\\text{--}55\\,^\\circ\\text{C}$ for benzene); **$<30\\,^\\circ\\text{C}$** for methylbenzene',
              },
              {
                zh: 'Nitrobenzene + $\\text{H}_2\\text{O}$；温度过高会继续 {{term:nitration}} 生成 1,3-dinitrobenzene',
                en: 'Nitrobenzene + $\\text{H}_2\\text{O}$; higher temperature causes dinitration (1,3-dinitrobenzene)',
              },
            ],
            [
              { zh: '{{term:friedel-crafts-alkylation}}', en: '{{term:friedel-crafts-alkylation}}' },
              {
                zh: 'Haloalkane $\\text{RCl}$ + 无水 $\\text{AlCl}_3$，加热回流（dry conditions）',
                en: 'Haloalkane $\\text{RCl}$ + anhydrous $\\text{AlCl}_3$, heat under reflux',
              },
              {
                zh: 'Alkylbenzene + $\\text{HCl}$；两大局限：① 易发生 {{term:polyalkylation}}；② 长链 $1^\\circ$ 卤代烷易发生 {{term:carbocation-rearrangement}}（$1^\\circ \\rightarrow 2^\\circ/3^\\circ$）',
                en: 'Alkylbenzene + $\\text{HCl}$; limitations: {{term:polyalkylation}} AND {{term:carbocation-rearrangement}} ($1^\\circ \\rightarrow 2^\\circ/3^\\circ$)',
              },
            ],
            [
              { zh: '{{term:friedel-crafts-acylation}}', en: '{{term:friedel-crafts-acylation}}' },
              {
                zh: '{{term:acyl-chloride|Acyl chloride}} $\\text{RCOCl}$ **或酸酐 $(\\text{RCO})_2\\text{O}$** + 无水 $\\text{AlCl}_3$，加热回流',
                en: '{{term:acyl-chloride|Acyl chloride}} $\\text{RCOCl}$ **or acid anhydride $(\\text{RCO})_2\\text{O}$** + anhydrous $\\text{AlCl}_3$, reflux',
              },
              {
                zh: 'Aryl ketone（如 $\\text{C}_6\\text{H}_5\\text{COCH}_3$）+ $\\text{HCl}$（酸酐副产 $\\text{RCOOH}$）；$-\\text{COR}$ 钝化环且无 {{term:carbocation-rearrangement}}，稳停在单取代',
                en: 'Aryl ketone + $\\text{HCl}$ (or $\\text{RCOOH}$ from anhydride); $-\\text{COR}$ deactivates ring with no rearrangement, stopping at mono-substitution',
              },
            ],
            [
              { zh: '{{term:side-chain-oxidation|Side-chain oxidation}}（完全 vs 部分成醛）', en: '{{term:side-chain-oxidation|Side-chain oxidation}} (complete vs partial)' },
              {
                zh: '完全氧化：(i) 热碱性 $\\text{KMnO}_4(\\text{aq})$ 回流；(ii) 稀酸酸化',
                en: 'Complete: (i) hot alkaline $\\text{KMnO}_4(\\text{aq})$, reflux; (ii) acidify with dilute acid',
              },
              {
                zh: '要求 {{term:benzylic-position}} 至少连有 1 个 $\\text{C}-\\text{H}$ 才氧化为 $-\\text{COOH}$（多余碳变 $\\text{CO}_2$）；**无苄位 H 的 tert-butylbenzene $\\text{C}_6\\text{H}_5\\text{C(CH}_3)_3$ 不被氧化**；部分氧化成芳香醛耗 $2[\\text{O}]$',
                en: 'Requires at least one $\\text{C}-\\text{H}$ at the {{term:benzylic-position}} (**tert-butylbenzene resists oxidation**); partial oxidation to aromatic aldehyde consumes $2[\\text{O}]$',
              },
            ],
            [
              { zh: '{{term:hydrogenation|Catalytic hydrogenation}}（Addition）', en: '{{term:hydrogenation|Catalytic hydrogenation}}' },
              {
                zh: '$3\\text{H}_2$，Ni 或 Pt 催化剂，高温高压（如 $150\\,^\\circ\\text{C}$）',
                en: '$3\\text{H}_2$, Ni or Pt catalyst, heat and high pressure',
              },
              {
                zh: '生成 cyclohexane（methylbenzene 得 methylcyclohexane），完全破坏 {{term:delocalised-pi-system}}',
                en: 'Forms cyclohexane (or methylcyclohexane), destroying the {{term:delocalised-pi-system}}',
              },
            ],
          ],
        },
        {
          type: 'formula-band',
          items: [
            {
              label: { zh: 'Partial Side-Chain Oxidation → Aldehyde (2[O])', en: 'Partial Oxidation → Aromatic Aldehyde' },
              tex: '\\text{Ar}-\\text{CH}_3 + 2[\\text{O}] \\rightarrow \\text{Ar}-\\text{CHO} + \\text{H}_2\\text{O}',
              note: {
                zh: '2024 真题考例：1-chloro-2-methylbenzene 经部分 {{term:side-chain-oxidation}} 生成 2-chlorobenzaldehyde（耗 $2[\\text{O}]$）。',
                en: '2024 CIE example: 1-chloro-2-methylbenzene $\\to$ 2-chlorobenzaldehyde ($2[\\text{O}]$).',
              },
            },
            {
              label: { zh: 'Methylbenzene Complete Oxidation', en: 'Methylbenzene Complete Oxidation' },
              tex: '\\text{C}_7\\text{H}_8 + 3[\\text{O}] \\rightarrow \\text{C}_7\\text{H}_6\\text{O}_2 + \\text{H}_2\\text{O}',
            },
            {
              label: { zh: 'Ethylbenzene Complete Oxidation', en: 'Ethylbenzene Complete Oxidation' },
              tex: '\\text{C}_8\\text{H}_{10}\\;(\\text{ethylbenzene}) + 6[\\text{O}] \\rightarrow \\text{C}_7\\text{H}_6\\text{O}_2 + \\text{CO}_2 + 2\\text{H}_2\\text{O}',
            },
            {
              label: { zh: 'Dimethylbenzene (Xylene) Complete Oxidation → Diacid', en: 'Dimethylbenzene (Xylene) Complete Oxidation → Dicarboxylic Acid' },
              tex: '\\text{C}_8\\text{H}_{10}\\;(\\text{xylene}) + 6[\\text{O}] \\rightarrow \\text{C}_8\\text{H}_6\\text{O}_4 + 2\\text{H}_2\\text{O}',
              note: {
                zh: '同为 $\\text{C}_8\\text{H}_{10}$，ethylbenzene 截断多出的碳生成 benzoic acid + $\\text{CO}_2$，而 dimethylbenzene（xylene）两个 $-\\text{CH}_3$ 分别氧化为两个 $-\\text{COOH}$ 得芳香二羧酸 $\\text{C}_8\\text{H}_6\\text{O}_4$。',
                en: 'Both share $\\text{C}_8\\text{H}_{10}$: ethylbenzene cleaves its outer carbon to benzoic acid + $\\text{CO}_2$, whereas dimethylbenzene (xylene) oxidises both $-\\text{CH}_3$ groups to a dicarboxylic acid ($\\text{C}_8\\text{H}_6\\text{O}_4$).',
              },
            },
            {
              label: { zh: '1,4-Diethylbenzene → Aromatic Diacid', en: '1,4-Diethylbenzene → Diacid' },
              tex: '\\text{C}_{10}\\text{H}_{14} + 12[\\text{O}] \\rightarrow \\text{C}_8\\text{H}_6\\text{O}_4 + 2\\text{CO}_2 + 4\\text{H}_2\\text{O}',
              note: {
                zh: '配平速算技巧：每个 $-\\text{CH}_3 \\to -\\text{COOH}$ 耗 $3[\\text{O}]$；每多截断一个侧链 $-\\text{CH}_2-\\text{H}$ 变成 $\\text{CO}_2 + \\text{H}_2\\text{O}$，再额外加 $3[\\text{O}]$。',
                en: 'Balancing rule: each $-\\text{CH}_3 \\to -\\text{COOH}$ uses $3[\\text{O}]$; each extra cleaved carbon becoming $\\text{CO}_2 + \\text{H}_2\\text{O}$ adds $3[\\text{O}]$.',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: {
            zh: '{{term:arenium-ion|Arenium Ion}} 与弯箭头的满分画法',
            en: 'Drawing Standard: The Horseshoe Intermediate & Curly Arrows',
          },
          body: {
            zh: '画 {{term:electrophilic-substitution}} 机理时，记住以下三个细节就能稳拿 {{term:arenium-ion}} 满分：',
            en: 'Follow three quick checks to score full marks on the {{term:arenium-ion}} (Wheland intermediate) and curly arrows:',
          },
          points: [
            {
              zh: '**马蹄缺口对准 $sp^3$ 碳**：缺口朝向同时连有 $-\\text{H}$ 与亲电基团 $-\\text{E}$ 的唯一四面体 $sp^3$ 碳原子。',
              en: '**Gap faces the $sp^3$ carbon**: orient the open end of the horseshoe toward the single $sp^3$ carbon bonded to both $-\\text{H}$ and $-\\text{E}$.',
            },
            {
              zh: '**圆弧跨 5 碳共享 4 个 $\\pi$ 电子**：圆弧覆盖其余 **5 个 $sp^2$ 碳**（`6−1=5 C, 6−2=4 π e⁻`），正号 `+` 标在马蹄环内部。',
              en: '**Arc spans 5 carbons, 4 $\\pi$ electrons**: extend the arc across the remaining **five $sp^2$ carbons** (`5 C, 4 π e⁻`) with `+` placed inside.',
            },
            {
              zh: '**第二步 {{term:deprotonation}} 弯箭头**：从 $\\text{C}-\\text{H}$ 键中点出发指向环内，把成键电子对归还给 {{term:delocalised-pi-system}} 恢复芳香性。',
              en: '**Step 2 {{term:deprotonation}} arrow**: draw the curly arrow from the $\\text{C}-\\text{H}$ bond into the ring to rebuild the 6$\\pi$ {{term:delocalised-pi-system}}.',
            },
          ],
        },
        {
          type: 'compare',
          heading: {
            zh: 'Friedel–Crafts 反应的合成局限与破解思路（含 Extension 拓展）',
            en: 'Friedel–Crafts Synthetic Limitations & Workarounds (Includes Extension)',
          },
          columns: [
            {
              title: { zh: '{{term:carbocation-rearrangement|Carbocation Rearrangement}} 与直链绕行 [拓展]', en: 'Carbocation Rearrangement & Straight-Chain Bypass [Extension]' },
              subtitle: { zh: 'Extension / 拓展（CIE 9701 不作必考要求）· $1^\\circ \\rightarrow 2^\\circ/3^\\circ$ · Acylation $\\to$ Reduction', en: 'Extension (Beyond CIE 9701) · $1^\\circ \\rightarrow 2^\\circ/3^\\circ$ · Acylation $\\to$ Reduction' },
              tone: 'accent',
              points: [
                {
                  zh: '**[拓展 · CIE 9701 不作必考要求] {{term:carbocation-rearrangement|Carbocation rearrangement}} 与 {{term:steric-hindrance}}**：1-chloropropane 重排主得 **isopropylbenzene**（$1^\\circ \\to 2^\\circ$）；1-chloro-2-methylpropane 得 **tert-butylbenzene**（$1^\\circ \\to 3^\\circ$），大体积基团因 {{term:steric-hindrance}} 令后续取代高选择性进入 **4-位**。',
                  en: '**[Extension · Beyond CIE 9701] {{term:carbocation-rearrangement|Rearrangement}} & {{term:steric-hindrance}}**: 1-chloropropane rearranges ($1^\\circ \\to 2^\\circ$) to **isopropylbenzene**; 1-chloro-2-methylpropane ($1^\\circ \\to 3^\\circ$) gives **tert-butylbenzene**, whose bulk favours **4- (para)** substitution.',
                },
                {
                  zh: '**{{term:dihaloalkane}} {{term:friedel-crafts-alkylation}} 的两类副产物（2024 真题）**：phenylethanone + 1,4-dibromobutane / $\\text{FeBr}_3$ 经 3-{{term:directing-effect}} 先引入 $\\text{Br(CH}_2)_4-$ 后，另一端可继续发生 ① **分子间桥联**（连接两个苯环）或 ② **分子内关环**（侧链回攻自身苯环邻位缩并六元脂环）。',
                  en: '**{{term:dihaloalkane}} {{term:friedel-crafts-alkylation}} byproducts (2024 CIE)**: phenylethanone + 1,4-dibromobutane / $\\text{FeBr}_3$ first attaches $\\text{Br(CH}_2)_4-$ at C-3, then undergoes (1) **intermolecular bridging** between two rings or (2) **intramolecular cyclisation** onto an adjacent ring carbon.',
                },
                {
                  zh: '**[拓展 · CIE 9701 不作必考要求] 直链与 3-ethylphenol 绕行路线**：因 nitrobenzene 不做 Friedel–Crafts，合成直链烷基苯或 **3-ethylphenol** 时先做 {{term:friedel-crafts-acylation}} 装上 3-定位的 $-\\text{COCH}_3$，完成取代后再用 **$\\text{H}_2 / \\text{Pd–C}$（高温高压）** 或 {{term:clemmensen-reduction}}（$\\text{Zn(Hg)} + \\text{conc. HCl}$）彻底还原为 $-\\text{CH}_2\\text{CH}_3$。',
                  en: '**[Extension · Beyond CIE 9701] Straight-chain & 3-ethylphenol bypass**: since nitrobenzene fails Friedel–Crafts, install a 3-directing $-\\text{COCH}_3$ via {{term:friedel-crafts-acylation}}, substitute at C-3, then reduce fully with **$\\text{H}_2 / \\text{Pd–C}$ (high $T, P$)** or {{term:clemmensen-reduction}} ($\\text{Zn(Hg)} + \\text{conc. HCl}$).',
                },
                {
                  zh: '**还原深度对比**：$\\text{LiAlH}_4$ 或 $\\text{NaBH}_4$ 只会把芳香酮还原到仲醇 $\\text{PhCH(OH)R}$，不会进一步还原为烷基侧链。',
                  en: '**Reduction depth contrast**: $\\text{LiAlH}_4$ and $\\text{NaBH}_4$ stop at the $2^\\circ$ alcohol $\\text{PhCH(OH)R}$ rather than forming an alkyl side chain.',
                },
              ],
            },
            {
              title: { zh: '{{term:phenylamine|Phenylamine}} 与 {{term:phenol|Phenol}} 为何不发生环上 Friedel–Crafts？', en: 'Why Phenylamine & Phenol Fail Friedel–Crafts' },
              subtitle: { zh: '$-\\text{NH}_2$ / $-\\text{OH}$ 与 $\\text{AlCl}_3$ 配位失活', en: 'Lewis Acid–Base Complexation with $\\text{AlCl}_3$' },
              tone: 'cool',
              points: [
                {
                  zh: '**催化剂配位失活**：$-\\text{NH}_2$ 与 $-\\text{OH}$ 孤对电子优先作为 Lewis base 与 $\\text{AlCl}_3$ 配位，变成强吸电子钝化基团 $\\text{C}_6\\text{H}_5\\text{NH}_2^+-\\text{AlCl}_3^-$ / $\\text{C}_6\\text{H}_5\\text{OH}^+-\\text{AlCl}_3^-$。',
                  en: '**Complexation blocks ring reaction**: the N/O lone pair coordinates to Lewis-acid $\\text{AlCl}_3$, forming strongly deactivating $\\text{C}_6\\text{H}_5\\text{NH}_2^+-\\text{AlCl}_3^-$ / $\\text{C}_6\\text{H}_5\\text{OH}^+-\\text{AlCl}_3^-$.',
                },
                {
                  zh: '**转向 $N$-/$O$-酰基化与烷基化**：遇 {{term:acyl-chloride}}（$\\text{RCOCl}$）直接在 N/O 上生成 {{term:amide}} 或苯酯；遇 $\\text{RCl}$ 也优先在杂原子发生 {{term:nucleophilic-substitution}}（$\\text{S}_\\text{N}2$）得 $\\text{PhNHR}$ 或 $\\text{PhOR}$。',
                  en: '**$N$-/$O$-acylation & alkylation dominate**: $\\text{RCOCl}$ forms {{term:amide|amides}}/esters at N/O, and $\\text{RCl}$ undergoes $\\text{S}_\\text{N}2$ {{term:nucleophilic-substitution}} ($\\text{PhNHR}$ / $\\text{PhOR}$).',
                },
                {
                  zh: '**氨基保护策略**：先用 ethanoic anhydride（$\\text{Ac}_2\\text{O}$）把 $-\\text{NH}_2$ 转化为温和活化的 $-\\text{NHCOCH}_3$，做完环取代后再经 {{term:hydrolysis}} 去保护。',
                  en: '**Protection strategy**: convert $-\\text{NH}_2$ to $-\\text{NHCOCH}_3$ with $\\text{Ac}_2\\text{O}$ before controlled ring substitution, then remove by {{term:hydrolysis}}.',
                },
              ],
            },
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '表 15.2 · 取代苯的电子效应、{{term:directing-effect}} 与环活性（CIE 30.1.4 必考 6 种定位基 vs 拓展基团）',
            en: 'Table 15.2 · Substituent Electronic Effects, Directing Positions & Ring Reactivity (CIE 30.1.4 Core 6 vs Extension)',
          },
          headers: [
            { zh: '取代基类别（必考 vs 拓展）', en: 'Substituent Group (Core vs Extension)' },
            { zh: '电子效应（$\\pm I / \\pm M$）', en: 'Electronic Effect ($\\pm I / \\pm M$)' },
            { zh: '定位配对', en: 'Directing Pairing' },
            { zh: '相对 {{term:benzene}} 的反应活性', en: 'Reactivity vs Benzene' },
          ],
          rows: [
            [
              { zh: '**CIE 30.1.4 必考**：$-\\text{NH}_2$，$-\\text{OH}$；*拓展*：$-\\text{O}^-$', en: '**CIE 30.1.4 Core**: $-\\text{NH}_2$, $-\\text{OH}$; *Extension*: $-\\text{O}^-$' },
              {
                zh: 'O/N 孤对电子极强 $+M$ {{term:resonance-effect|resonance}} 入环（$-\\text{O}^-$ 活化最强，压倒 $-I$），显著富集 2,4,6 位',
                en: 'Strong $+M$ {{term:resonance-effect|lone-pair resonance}} into $\\pi$ ring ($-\\text{O}^-$ strongest, outweighs $-I$)',
              },
              { zh: '**2,4,6-配对**；$\\text{Br}_2(\\text{aq})$ 室温直接 2,4,6-三取代', en: '**2,4,6-pairing**; rapid 2,4,6-trisubstitution with $\\text{Br}_2(\\text{aq})$' },
              { zh: '强活化（无需 {{term:halogen-carrier}}；$-\\text{O}^-$ 助推 {{term:azo-coupling}} 与 {{term:kolbe-schmitt-reaction}}）', en: 'Strongly activating (no carrier; $-\\text{O}^-$ enables {{term:azo-coupling}} & {{term:kolbe-schmitt-reaction}})' },
            ],
            [
              { zh: '*拓展（CIE 30.1.4 不作必考要求）*：$-\\text{OR}$，$-\\text{NHCOR}$，$-\\text{OCOR}$', en: '*Extension (beyond CIE 30.1.4)*: $-\\text{OR}$, $-\\text{NHCOR}$, $-\\text{OCOR}$' },
              {
                zh: '直接连环的 O/N 孤对电子提供中等 $+M$ {{term:resonance-effect|resonance}}（$-\\text{OCOR}$ 酯氧连环）',
                en: 'Moderate $+M$ {{term:resonance-effect|resonance}} from O/N attached directly to the ring (O-linked ester $-\\text{OCOR}$)',
              },
              { zh: '**2,4,6-配对**（邻/对位为主）', en: '**2,4,6-pairing** (ortho/para major)' },
              { zh: '中等活化', en: 'Moderately activating' },
            ],
            [
              { zh: '**CIE 30.1.4 必考**：$-\\text{R}$（如 $-\\text{CH}_3$）', en: '**CIE 30.1.4 Core**: $-\\text{R}$ (e.g. $-\\text{CH}_3$)' },
              {
                zh: '烷基正 {{term:inductive-effect}}（$+I$）与 {{term:hyperconjugation}} 向 2,4,6 位供电子',
                en: 'Alkyl $+I$ {{term:inductive-effect}} and {{term:hyperconjugation}} enrich 2,4,6-positions',
              },
              { zh: '**2,4,6-配对**；过量 $\\text{Cl}_2/\\text{AlCl}_3$ 得 2,4-、2,6- 及 2,4,6-trichloromethylbenzene', en: '**2,4,6-pairing**; excess $\\text{Cl}_2/\\text{AlCl}_3$ gives 2,4-, 2,6- & 2,4,6-trichloromethylbenzene' },
              { zh: '弱–中等活化（{{term:nitration}} $<30\\,^\\circ\\text{C}$）', en: 'Weakly–moderately activating ({{term:nitration}} $<30\\,^\\circ\\text{C}$)' },
            ],
            [
              { zh: '*拓展（CIE 30.1.4 不作必考要求）*：$-\\text{Cl}$，$-\\text{Br}$', en: '*Extension (beyond CIE 30.1.4)*: $-\\text{Cl}$, $-\\text{Br}$' },
              {
                zh: '卤素 **$3p\\text{–}2p$ 轨道尺寸失配**削弱 $+M$，故强 $-I$ 使环总体钝化；但孤对 {{term:resonance-effect|resonance}} 仍稳定 2,4-{{term:arenium-ion}}',
                en: 'Poor **$3p\\text{–}2p$ orbital overlap** weakens $+M$ so $-I$ deactivates overall, while lone-pair resonance stabilises 2,4-{{term:arenium-ion|arenium ions}}',
              },
              { zh: '**2,4,6-配对**（钝化却 2,4-定位）', en: '**2,4,6-pairing** (deactivating yet 2,4-directing)' },
              { zh: '弱钝化', en: 'Weakly deactivating' },
            ],
            [
              { zh: '**CIE 30.1.4 必考**：$-\\text{NO}_2$，$-\\text{COOH}$，$-\\text{COR}$；*拓展*：$-\\text{CN}$，$-\\text{NH}_3^+$，$-\\text{COOR}$', en: '**CIE 30.1.4 Core**: $-\\text{NO}_2$, $-\\text{COOH}$, $-\\text{COR}$; *Extension*: $-\\text{CN}$, $-\\text{NH}_3^+$, $-\\text{COOR}$' },
              {
                zh: '强吸电子（$-I$ {{term:inductive-effect}} 与 $-M$ {{term:resonance-effect|resonance}}），从 2,4,6 位抽走电子云留下 $\\delta^+$（$-\\text{COOR}$ 羰基碳连环）',
                en: 'Electron-withdrawing ($-I$ and $-M$ {{term:resonance-effect|resonance}}) builds $\\delta^+$ at 2,4,6 (C=O-linked ester $-\\text{COOR}$)',
              },
              { zh: '**1,3,5-配对**（3,5-间位，连续取代得 1,3- $\\rightarrow$ 1,3,5-产物）', en: '**1,3,5-pairing** (3,5-meta; stepwise to 1,3- then 1,3,5-trisubstituted)' },
              { zh: '强钝化（nitrobenzene 不发生 {{term:friedel-crafts-alkylation|Friedel–Crafts}}）', en: 'Strongly deactivating (fails Friedel–Crafts)' },
            ],
          ],
        },
        {
          type: 'diagram',
          diagramId: 'directing-resonance-pairing',
          caption: {
            zh: '电荷交替 {{term:resonance-effect|resonance}} 配对图：供电子基（$+M/+I$）把 $\\delta^-$ 推至 **2, 4, 6 位**；吸电子基（$-M/-I$）把 $\\delta^+$ 拉至 **2, 4, 6 位**，迫使 {{term:electrophile}} 进攻相对富电子的 **3, 5 位（1,3,5-配对）**；多取代环按各基团箭头叠加或强活化基主导判断 {{term:directing-effect}}。',
            en: 'Resonance charge-alternation pairing: EDGs push $\\delta^-$ onto **C-2, 4, 6**; EWGs place $\\delta^+$ on **C-2, 4, 6**, forcing attack at **C-3, 5 (1,3,5-pairing)**; polysubstituted rings follow arrow reinforcement or dominant-activator priority.',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '2,4,6-配对 vs 1,3,5-配对与酯基双向朝向',
            en: '2,4,6-Pairing vs 1,3,5-Pairing & Ester Orientation',
          },
          columns: [
            {
              title: { zh: '2,4,6-配对（EDG 与卤素）', en: '2,4,6-Pairing (EDGs & Halogens)' },
              subtitle: { zh: 'C-1 连基 $\\Rightarrow$ 活化 C-2, 4, 6', en: 'Group at C-1 $\\Rightarrow$ $\\delta^-$ on C-2, 4, 6' },
              tone: 'ok',
              points: [
                {
                  zh: '$+M$ {{term:resonance-effect|resonance}} 或 $+I$ {{term:inductive-effect}} / {{term:hyperconjugation}} 在 **2, 4, 6 位**聚集 $\\delta^-$ 电荷，引导 {{term:electrophile}} 进攻 2、4 位。',
                  en: '$+M$ {{term:resonance-effect|resonance}} or $+I$/{{term:hyperconjugation}} concentrates $\\delta^-$ at **C-2, 4, 6**, directing $\\text{E}^+$ to 2, 4.',
                },
                {
                  zh: '过量试剂容易三取代：methylbenzene + 过量 $\\text{Cl}_2/\\text{AlCl}_3 \\rightarrow$ 2,4-、2,6-、2,4,6-trichloromethylbenzene；{{term:phenol}} / {{term:phenylamine}} + $\\text{Br}_2(\\text{aq}) \\rightarrow$ 2,4,6-三溴代物。',
                  en: 'Excess reagent fills 2,4,6: methylbenzene + excess $\\text{Cl}_2/\\text{AlCl}_3 \\rightarrow$ 2,4-, 2,6-, 2,4,6-trichloro; phenol/phenylamine + $\\text{Br}_2(\\text{aq}) \\rightarrow$ 2,4,6-tribromo.',
                },
                {
                  zh: '$-\\text{Cl}/-\\text{Br}$ 因 $3p\\text{–}2p$ 重叠较差使 $-I$ 占优（总活性弱于 {{term:benzene}}），但孤对 {{term:resonance-effect|resonance}} 仍稳定 2,4-{{term:arenium-ion}}。',
                  en: 'Halogens ($-\\text{Cl}/-\\text{Br}$): weak $3p\\text{–}2p$ overlap leaves $-I$ deactivating overall, yet lone pairs still stabilise 2,4-intermediates.',
                },
              ],
            },
            {
              title: { zh: '1,3,5-配对（EWG 吸电子基）', en: '1,3,5-Pairing (EWGs)' },
              subtitle: { zh: 'C-1 连基 $\\Rightarrow$ $\\delta^+$ 落于 C-2, 4, 6', en: 'Group at C-1 $\\Rightarrow$ $\\delta^+$ on C-2, 4, 6' },
              tone: 'accent',
              points: [
                {
                  zh: '$-\\text{NO}_2, -\\text{COOH}, -\\text{COR}, -\\text{COOR}$ 通过 $-M/-I$ 从 **2, 4, 6 位**抽走电子云并留下 $\\delta^+$。',
                  en: '$-\\text{NO}_2, -\\text{COOH}, -\\text{COR}, -\\text{COOR}$ pull electron density from **C-2, 4, 6** ($\\delta^+$).',
                },
                {
                  zh: '**3, 5 位**相对电子云更密且 {{term:arenium-ion}} 避开紧邻强吸电子基，取代锁定在 3, 5 位。',
                  en: '**C-3, 5** remain relatively less electron-poor, channelling substitution to positions 3 and 5.',
                },
                {
                  zh: '连续取代走出经典 **1,3,5-对称格局**：nitrobenzene $\\rightarrow$ 1,3-dinitrobenzene $\\rightarrow$ **1,3,5-trinitrobenzene**。',
                  en: 'Sequential substitution locks into **1,3,5-symmetry**: nitrobenzene $\\rightarrow$ 1,3-dinitro- $\\rightarrow$ **1,3,5-trinitrobenzene**.',
                },
              ],
            },
            {
              title: { zh: '酯基双向朝向：$-\\text{OCOR}$ vs $-\\text{COOR}$', en: 'Ester Orientation: $-\\text{OCOR}$ vs $-\\text{COOR}$' },
              subtitle: { zh: '先看直接连在环上的是哪个原子！', en: 'Inspect the Atom Bonded to the Ring' },
              tone: 'cool',
              points: [
                {
                  zh: '**$-\\text{OCOR}$（氧连环）**：氧孤对电子 $+M$ 入环 $\\Rightarrow$ **活化、2,4-定位**。',
                  en: '**$-\\text{OCOR}$ (O on ring)**: oxygen lone-pair $+M$ donation $\\Rightarrow$ **activating, 2,4-directing**.',
                },
                {
                  zh: '**$-\\text{COOR}$（羰基碳连环）**：$\\text{C}=\\text{O}$ 强 $-M/-I$ 抽电子 $\\Rightarrow$ **钝化、3-定位**。',
                  en: '**$-\\text{COOR}$ (C=O on ring)**: carbonyl $-M/-I$ withdrawal $\\Rightarrow$ **deactivating, 3-directing**.',
                },
                {
                  zh: '**Phenyl benzoate**（$\\text{C}_6\\text{H}_5\\text{CO}-\\text{O}-\\text{C}_6\\text{H}_5$）的 {{term:electrophilic-substitution}} 优先发生在 **O 所连苯环的 2,4-位**。',
                  en: 'In **phenyl benzoate** ($\\text{C}_6\\text{H}_5\\text{CO}-\\text{O}-\\text{C}_6\\text{H}_5$), {{term:electrophilic-substitution}} selectively hits the **O-linked ring** (2,4-positions).',
                },
              ],
            },
          ],
        },
        {
          type: 'flow',
          heading: {
            zh: '多取代苯环 {{term:directing-effect|Directing Effect}} 三步判位法（2–3 个取代基）',
            en: 'Multi-Substituent Directing Rule (2–3 Ring Groups)',
          },
          steps: [
            {
              label: { zh: '① 标出每个取代基的指向位点', en: '1. Map Every Group’s Pairing Arrows' },
              detail: {
                zh: '相对各自所连碳原子，EDG/卤素标出 **2,4,6-箭头**，EWG 标出 **3,5-箭头**',
                en: 'Relative to each group’s own ring carbon, mark **2,4,6-arrows** for EDGs/halogens and **3,5-arrows** for EWGs',
              },
            },
            {
              label: { zh: '② 协同叠加优先锁定唯一空位', en: '2. Reinforcement Locks the Major Site' },
              detail: {
                zh: '所有箭头汇于同一空碳即为主位点：如 **2-chloro-3-nitrobenzoic acid** 中 C-1($-\\text{COOH}$)、C-2($-\\text{Cl}$)、C-3($-\\text{NO}_2$) 三方箭头全部叠加指向 **C-5**',
                en: 'When arrows agree on one open carbon, it is the major site: in **2-chloro-3-nitrobenzoic acid**, C-1($-\\text{COOH}$), C-2($-\\text{Cl}$) and C-3($-\\text{NO}_2$) all reinforce at **C-5**',
              },
            },
            {
              label: { zh: '③ 方向竞争时由最强活化基主导', en: '3. Strongest Activator Wins Competition' },
              detail: {
                zh: '活化排序：$-\\text{NH}_2 / -\\text{OH} > -\\text{OR} / -\\text{NHCOR} / -\\text{OCOR} > -\\text{R} > -\\text{H} > -\\text{X} > -\\text{COOR} / -\\text{COR} / -\\text{COOH} > -\\text{NO}_2$（优先 {{term:steric-hindrance}} 较小的空位）',
                en: 'Dominance rank: $-\\text{NH}_2 / -\\text{OH} > -\\text{OR} / -\\text{NHCOR} / -\\text{OCOR} > -\\text{R} > -\\text{H} > -\\text{X} > -\\text{COOR} / -\\text{COR} / -\\text{COOH} > -\\text{NO}_2$ (favouring less hindered sites)',
              },
            },
          ],
        },
        {
          type: 'prose',
          heading: {
            zh: '芳基卤（Aryl Halides）：Chlorobenzene 的制备、定位悖论与取代惰性',
            en: 'Aryl Halides (Chlorobenzene): Preparation, Directing Paradox & Inertness',
          },
          paragraphs: [
            {
              zh: '氯原子直接连在苯环上的芳基卤（如 chlorobenzene，$\\text{C}_6\\text{H}_5\\text{Cl}$）在制备、二次取代与 {{term:nucleophilic-substitution}} 活性上，都与脂肪族卤代烷截然不同：',
              en: 'Aryl halides such as chlorobenzene ($\\text{C}_6\\text{H}_5\\text{Cl}$), where halogen is bonded directly to the ring, behave very differently from aliphatic halogenoalkanes across synthesis, directing effects, and {{term:nucleophilic-substitution}}:',
            },
          ],
          bullets: [
            {
              zh: '**制备路线（环上 {{term:halogenation}}）**：由 {{term:benzene}} 与 $\\text{Cl}_2$ 在无水 {{term:halogen-carrier}}（$\\text{AlCl}_3$，亦可用无水 $\\text{FeCl}_3$）催化下，**室温、避光**经 {{term:electrophilic-substitution}} 制得：$\\text{C}_6\\text{H}_6 + \\text{Cl}_2 \\to \\text{C}_6\\text{H}_5\\text{Cl} + \\text{HCl}$。',
              en: '**Preparation (ring {{term:halogenation}})**: Made from {{term:benzene}} and $\\text{Cl}_2$ with an anhydrous {{term:halogen-carrier}} ($\\text{AlCl}_3$ or $\\text{FeCl}_3$) at **room temperature in the dark** via {{term:electrophilic-substitution}}: $\\text{C}_6\\text{H}_6 + \\text{Cl}_2 \\to \\text{C}_6\\text{H}_5\\text{Cl} + \\text{HCl}$.',
            },
            {
              zh: '**钝化却 2,4-定位的电子效应悖论**：$-\\text{Cl}$ 电负性强，强 $-I$ {{term:inductive-effect}} 从苯环抽电子使环总体**钝化**（二次取代慢于 {{term:benzene}}）；但 $\\text{Cl}$ 孤对电子的 $+M$ {{term:resonance-effect}} 仍能稳定 2,4-进攻生成的 {{term:arenium-ion}}，因此呈 **2,4-（邻/对位）{{term:directing-effect}}**。',
              en: '**Directing & reactivity paradox**: Electronegative $-\\text{Cl}$ exerts a strong $-I$ {{term:inductive-effect}} that **deactivates** the ring overall (slower than {{term:benzene}}), yet $+M$ lone-pair {{term:resonance-effect}} stabilises 2,4-{{term:arenium-ion|arenium intermediates}}, directing incoming electrophiles to **2,4- ($o/p$) positions**.',
            },
            {
              zh: '**抵抗 {{term:nucleophilic-substitution}}（不与 $\\text{NaOH(aq)}$ 水解）**：$\\text{Cl}$ 原子一对孤对电子与苯环 {{term:delocalised-pi-system}} 发生 **$p\\text{–}\\pi$ 重叠离域**，使 $\\text{C}-\\text{Cl}$ 键获得 **partial double-bond character**、键长缩短且键能增强；此外富电子的苯环 $\\pi$ 云静电排斥带负电的 {{term:nucleophile}}（如 $\\text{OH}^-$），故加热回流 $\\text{NaOH(aq)}$ 亦不发生 {{term:hydrolysis}}（详见 15.2 含氯化合物对比）。',
              en: '**Resistance to {{term:nucleophilic-substitution}} ($\\text{NaOH(aq)}$ hydrolysis)**: **$p\\text{–}\\pi$ overlap** of a $\\text{Cl}$ lone pair with the benzene {{term:delocalised-pi-system}} gives the $\\text{C}-\\text{Cl}$ bond **partial double-bond character**, shortening and strengthening it; the electron-rich $\\pi$ ring also repels incoming {{term:nucleophile|nucleophiles}} such as $\\text{OH}^-$ (contrasted with $\\text{RCl}$ and $\\text{RCOCl}$ in Section 15.2).',
            },
            {
              zh: '**{{term:friedel-crafts-alkylation|Friedel–Crafts}} 烷基化限制**：芳基 $\\text{C}-\\text{Cl}$ 键极强且芳基正离子极不稳定，因此芳基卤（如 $\\text{C}_6\\text{H}_5\\text{Cl}$）与无水 $\\text{AlCl}_3$ **不会生成芳基 {{term:carbocation}}**，不能充当 {{term:friedel-crafts-alkylation}} 的烷基化试剂。',
              en: '**{{term:friedel-crafts-alkylation|Friedel–Crafts}} limitation**: Because the aryl $\\text{C}-\\text{Cl}$ bond is strong and aryl cations are too unstable, aryl halides such as $\\text{C}_6\\text{H}_5\\text{Cl}$ **do not form aryl {{term:carbocation|carbocations}}** with $\\text{AlCl}_3$ and cannot act as alkylating agents in {{term:friedel-crafts-alkylation}}.',
            },
          ],
          takeaway: {
            zh: '同一机制（$\\text{Cl}$ 孤对电子与苯环的 $p\\text{–}\\pi$ 离域）同时塑造了芳基卤的两大特征：环上呈 **2,4-定位**，而 $\\text{C}-\\text{Cl}$ 键因部分双键性质对 $\\text{NaOH(aq)}$ 水解与 Friedel–Crafts 烷基化均呈高度惰性。',
            en: '$p\\text{–}\\pi$ delocalisation of a $\\text{Cl}$ lone pair explains both hallmarks of chlorobenzene: **2,4-direction** on the ring, and a strengthened $\\text{C}-\\text{Cl}$ bond inert toward $\\text{NaOH(aq)}$ hydrolysis and Friedel–Crafts alkylation.',
          },
        },
        {
          type: 'lab',
          labId: 'aromatic-mechanism',
          caption: {
            zh: '分步播放 {{term:nitration}}、{{term:halogenation|bromination}}、{{term:friedel-crafts-acylation}} 与 {{term:acyl-chloride}} {{term:nucleophilic-addition-elimination}} 的电子对弯箭头动画，切换不同取代基直观感受 2,4-/3-{{term:directing-effect}}。',
            en: 'Step through curly-arrow mechanisms for nitration, bromination, Friedel–Crafts acylation and acyl chloride addition–elimination, and inspect substituent directing effects.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-15-1-synthesis-order',
          title: {
            zh: '合成顺序决定异构体：3-nitrobenzoic acid vs 4-nitrobenzoic acid',
            en: 'Controlling Isomer Selectivity: 3-Nitrobenzoic Acid vs 4-Nitrobenzoic Acid',
          },
          prompt: {
            zh: '以 methylbenzene（$\\text{C}_6\\text{H}_5\\text{CH}_3$）为原料，分别设计两步合成路线制备 (a) 3-nitrobenzoic acid 与 (b) 4-nitrobenzoic acid。',
            en: 'Starting from methylbenzene ($\\text{C}_6\\text{H}_5\\text{CH}_3$), devise two-step syntheses for (a) 3-nitrobenzoic acid and (b) 4-nitrobenzoic acid.',
          },
          steps: [
            {
              label: { zh: '先看两个取代基的 {{term:directing-effect}}', en: 'Compare directing effects' },
              explanation: {
                zh: '$-\\text{CH}_3$ 是 2,4-定位基，而 $-\\text{COOH}$ 是 3-定位基。因此先做 {{term:side-chain-oxidation}} 还是先做 {{term:nitration}}，直接决定了硝基落到 3 位还是 2/4 位。',
                en: '$-\\text{CH}_3$ is 2,4-directing whereas $-\\text{COOH}$ is 3-directing. Reversing oxidation and nitration switches the regioselectivity.',
              },
            },
            {
              label: { zh: '(a) 合成 3-nitrobenzoic acid', en: '(a) Route to 3-nitrobenzoic acid' },
              explanation: {
                zh: '先通过 {{term:side-chain-oxidation}} 把侧链变为 3-定位基 $-\\text{COOH}$，再进行 {{term:nitration}}。',
                en: 'Oxidise the methyl group first to install the 3-directing $-\\text{COOH}$ group, then nitrate.',
              },
              mathTex: '\\text{C}_6\\text{H}_5\\text{CH}_3 \\xrightarrow{\\text{1. hot alk. KMnO}_4\\;\\text{2. H}^+} \\text{C}_6\\text{H}_5\\text{COOH} \\xrightarrow{\\text{conc. HNO}_3 / \\text{conc. H}_2\\text{SO}_4} \\text{3-O}_2\\text{NC}_6\\text{H}_4\\text{COOH}',
            },
            {
              label: { zh: '(b) 合成 4-nitrobenzoic acid', en: '(b) Route to 4-nitrobenzoic acid' },
              explanation: {
                zh: '先在低温下 {{term:nitration}}，借 $-\\text{CH}_3$ 的 2,4-{{term:directing-effect}} 拿到 1-methyl-4-nitrobenzene（与 2-异构体分离），再做 {{term:side-chain-oxidation}}。',
                en: 'Nitrate methylbenzene first below $30\\,^\\circ\\text{C}$ to leverage 2,4-direction, separate the 4-isomer, then oxidise the methyl side-chain.',
              },
              mathTex: '\\text{C}_6\\text{H}_5\\text{CH}_3 \\xrightarrow{\\text{conc. HNO}_3 / \\text{H}_2\\text{SO}_4,\\,<30\\,^\\circ\\text{C}} \\text{4-O}_2\\text{NC}_6\\text{H}_4\\text{CH}_3 \\xrightarrow{\\text{1. hot alk. KMnO}_4\\;\\text{2. H}^+} \\text{4-O}_2\\text{NC}_6\\text{H}_4\\text{COOH}',
            },
          ],
          finalAnswer: {
            zh: '制 3-异构体：先 {{term:side-chain-oxidation}} 后 {{term:nitration}}；制 4-异构体：先 {{term:nitration}}（$<30\\,^\\circ\\text{C}$）后 {{term:side-chain-oxidation}}。',
            en: '3-isomer: oxidise then nitrate; 4-isomer: nitrate ($<30\\,^\\circ\\text{C}$) then oxidise.',
          },
          trapNote: {
            zh: '热碱性 $\\text{KMnO}_4$ 氧化完先得到苯甲酸钾盐（$\\text{ArCOO}^-\\text{K}^+$），记得补上 “acidify with dilute acid” 酸化才能拿到中性 benzoic acid。',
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
            zh: 'UV 光照引发 $\\text{Cl}\\cdot$ 自由基，在烷基侧链发生 {{term:free-radical-substitution}}；无水 {{term:halogen-carrier}}（$\\text{AlCl}_3$）生成 $\\text{Cl}^+$，供电子乙基通过 $+I$ {{term:inductive-effect}} 引导 {{term:electrophilic-substitution}} 进入环上 2 位和 4 位。',
            en: 'UV light initiates free-radical substitution on the alkyl side-chain, whereas anhydrous $\\text{AlCl}_3$ generates $\\text{Cl}^+$ for electrophilic substitution directed to positions 2 and 4 by the $+I$ ethyl group.',
          },
        },
        {
          type: 'checkpoint',
          id: 'cp-15-1-pairing',
          question: {
            zh: '[含拓展定位基 $-\\text{Cl}$] 对 **1-chloro-4-nitrobenzene** 进一步 {{term:nitration}}（conc. $\\text{HNO}_3$ / conc. $\\text{H}_2\\text{SO}_4$，加热），按多取代 {{term:directing-effect}} 规则，主要有机产物是？',
            en: '[Includes extension director $-\\text{Cl}$] Further nitration of **1-chloro-4-nitrobenzene** with conc. $\\text{HNO}_3$ / conc. $\\text{H}_2\\text{SO}_4$ (heated) follows multi-substituent 2,4,6- and 1,3,5-pairing. What is the major organic product?',
          },
          options: [
            {
              id: 'a',
              label: {
                zh: '1-chloro-2,4-dinitrobenzene（两个基团协同指向 C-2 / C-6）',
                en: '1-chloro-2,4-dinitrobenzene (both groups reinforce at C-2 / C-6)',
              },
            },
            {
              id: 'b',
              label: {
                zh: '1-chloro-3,4-dinitrobenzene（$-\\text{NO}_2$ 主导进入 C-3）',
                en: '1-chloro-3,4-dinitrobenzene ($-\\text{NO}_2$ directs to C-3)',
              },
            },
            {
              id: 'c',
              label: {
                zh: '1-chloro-2,6-dinitrobenzene（C-4 硝基被置换）',
                en: '1-chloro-2,6-dinitrobenzene (C-4 nitro displaced)',
              },
            },
            {
              id: 'd',
              label: {
                zh: '1,3,5-trinitrobenzene（氯原子离去）',
                en: '1,3,5-trinitrobenzene (chlorine leaves)',
              },
            },
          ],
          correctId: 'a',
          explanation: {
            zh: 'C-1 的 $-\\text{Cl}$（拓展 2,4-定位基）走 2,4,6-配对，指向 **C-2 与 C-6**（C-4 已被占）；C-4 的 $-\\text{NO}_2$（CIE 30.1.4 必考 3-定位基）走 1,3,5-配对，它的间位同样落在 **C-2 与 C-6**！两基团的 {{term:directing-effect}} 完美叠加，锁定 **1-chloro-2,4-dinitrobenzene**。（注：CIE 30.1.4 必考 6 种定位基为 $-\\text{NH}_2, -\\text{OH}, -\\text{R}, -\\text{NO}_2, -\\text{COOH}, -\\text{COR}$，$-\\text{Cl}$ 属拓展应用。）',
            en: '$-\\text{Cl}$ at C-1 (extension 2,4-director) follows 2,4,6-pairing (directing to **C-2 / C-6** with C-4 occupied), while $-\\text{NO}_2$ at C-4 (core CIE 30.1.4 3-director) follows 1,3,5-pairing (its meta carbons are also **C-2 / C-6**). Both groups reinforce at C-2/C-6 to form **1-chloro-2,4-dinitrobenzene** (note: CIE 30.1.4 core 6 directors are $-\\text{NH}_2, -\\text{OH}, -\\text{R}, -\\text{NO}_2, -\\text{COOH}, -\\text{COR}$).',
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
      syllabusRefs: ['29.1', '29.2', '31.1', '32.1', '32.2', '33.1', '33.2', '33.3'],
      summary: {
        zh: '梳理 {{term:phenol}} 的环活化与弱酸性、跨官能团酸性排序（含 {{term:chloroethanoic-acid}} 与 benzoic acid）、methanoic / ethanedioic acid 的特殊氧化，以及 {{term:acyl-chloride}} 的 {{term:nucleophilic-addition-elimination}} 与含氯有机物 {{term:hydrolysis}} 对比。',
        en: 'Master phenol ring activation, relative acidity trends (including chloroethanoic and benzoic acids), oxidation of methanoic and ethanedioic acids, acyl chloride addition–elimination, and organochlorine hydrolysis rates.',
      },
      estimatedMinutes: 35,
      blocks: [
        {
          type: 'prose',
          heading: {
            zh: '{{term:phenol|Phenol}} 的双重特性：弱酸性与超活化苯环',
            en: 'Dual Chemistry of Phenol: Weak Acid & Hyperactivated Ring',
          },
          paragraphs: [
            {
              zh: '{{term:phenol|Phenol}}（$\\text{C}_6\\text{H}_5\\text{OH}$）是微溶于水的白色晶体。$-\\text{OH}$ 氧原子的一对孤对电子渗入苯环 {{term:delocalised-pi-system}}，直接塑造了它的全部特性：',
              en: '{{term:phenol|Phenol}} ($\\text{C}_6\\text{H}_5\\text{OH}$) is a crystalline solid slightly soluble in water. Overlap of an oxygen lone pair with the benzene {{term:delocalised-pi-system}} drives all of its signature chemistry:',
            },
          ],
          bullets: [
            {
              zh: '**弱酸性与取代基效应**：{{term:phenoxide-ion|Phenoxide ion}}（$\\text{C}_6\\text{H}_5\\text{O}^-$）负电荷部分离域分散入环，因此熔融 {{term:phenol}} 与 $\\text{Na}$ 放氢（$\\text{C}_6\\text{H}_5\\text{OH} + \\text{Na} \\to \\text{C}_6\\text{H}_5\\text{ONa} + \\tfrac{1}{2}\\text{H}_2$）且溶于 $\\text{NaOH(aq)}$，但**不与 $\\text{Na}_2\\text{CO}_3(\\text{aq})$ 反应**；吸电子 $-\\text{NO}_2$ 进一步增强酸性：**2-nitrophenol $>$ phenol $>$ ethanol**。',
              en: '**Weak acidity & substituent effect**: Partial delocalisation in the {{term:phenoxide-ion}} lets molten phenol react with $\\text{Na(s)}$ ($\\text{C}_6\\text{H}_5\\text{OH} + \\text{Na} \\to \\text{C}_6\\text{H}_5\\text{ONa} + \\tfrac{1}{2}\\text{H}_2$) and dissolve in $\\text{NaOH(aq)}$ (no reaction with $\\text{Na}_2\\text{CO}_3$); electron-withdrawing $-\\text{NO}_2$ strengthens acidity: **2-nitrophenol $>$ phenol $>$ ethanol**.',
            },
            {
              zh: '**分子间 {{term:hydrogen-bonding}} 与免催化 {{term:halogenation|bromination}}**：分子间 {{term:hydrogen-bonding}} 让 {{term:phenol}} 熔点较高（$43\\,^\\circ\\text{C}$）；2,4,6 位电子云极密，室温无需 {{term:halogen-carrier}} 即与 $\\text{Br}_2(\\text{aq})$ 析出白色 2,4,6-tribromophenol。',
              en: '**Intermolecular {{term:hydrogen-bonding}} & rapid bromination**: {{term:hydrogen-bonding|Hydrogen bonding}} raises its melting point ($43\\,^\\circ\\text{C}$), while strong 2,4,6-activation drives instant room-temperature bromination with $\\text{Br}_2(\\text{aq})$ without a {{term:halogen-carrier}}.',
            },
            {
              zh: '**温和 {{term:nitration}} 与异构体分离**：室温与稀 $\\text{HNO}_3$ 得 2- 与 4-nitrophenol 混合物，可用**水蒸气蒸馏（steam distillation）**分离——2-nitrophenol 形成**分子内 {{term:hydrogen-bonding}}** 而随水蒸气馏出，4-nitrophenol 形成**分子间 {{term:hydrogen-bonding}}** 挥发性低而留在残液中；换用浓 $\\text{HNO}_3$ 则直接三取代得 2,4,6-trinitrophenol。',
              en: '**Mild {{term:nitration}} & separation**: Dilute $\\text{HNO}_3$ at room temperature gives 2- and 4-nitrophenol, separated by **steam distillation**—2-nitrophenol forms **intramolecular {{term:hydrogen-bonding}}** and distils over with steam, whereas 4-nitrophenol forms **intermolecular {{term:hydrogen-bonding}}** and remains in the residue; conc. $\\text{HNO}_3$ yields 2,4,6-trinitrophenol.',
            },
            {
              zh: '**{{term:kolbe-schmitt-reaction}} — 条件与 Step 1（2024 CIE 机理）**：先用 $\\text{NaOH(aq)}$ 将 {{term:phenol}} 转为 {{term:phenoxide-ion|sodium phenoxide}}（$\\text{C}_6\\text{H}_5\\text{O}^-\\text{Na}^+$），再通入 $\\text{CO}_2$ 在**加热（约 $125\\,^\\circ\\text{C}$）与高压（high pressure）**下反应。机理先标出 $\\text{O}^{\\delta-}=\\text{C}^{\\delta+}=\\text{O}^{\\delta-}$ 偶极；{{term:phenoxide-ion}} 环 $\\pi$ 电子进攻 $\\text{C}^{\\delta+}$，同时一条 $\\text{C}=\\text{O}$ $\\pi$ 键断向 $\\text{O}^{\\delta-}$，生成 C-1 连 $-\\text{O}^-$、缺口正对 C-2（连 $-\\text{H}$ 与 $-\\text{COO}^-$）、环内标 `+` 的 {{term:arenium-ion}}。',
              en: '**{{term:kolbe-schmitt-reaction}} — Conditions & Step 1 (2024 CIE)**: Treat {{term:phenol}} with $\\text{NaOH(aq)}$ to form sodium phenoxide ($\\text{C}_6\\text{H}_5\\text{O}^-\\text{Na}^+$), then react with $\\text{CO}_2$ under **heat ($\\approx 125\\,^\\circ\\text{C}$) and high pressure**. Label $\\text{O}^{\\delta-}=\\text{C}^{\\delta+}=\\text{O}^{\\delta-}$ dipoles; ring $\\pi$ electrons of {{term:phenoxide-ion}} attack $\\text{C}^{\\delta+}$ as one $\\text{C}=\\text{O}$ $\\pi$ bond breaks onto $\\text{O}^{\\delta-}$, giving a horseshoe {{term:arenium-ion}} (C-1 bearing $-\\text{O}^-$, gap facing C-2 with $-\\text{H}$ and $-\\text{COO}^-$, `+` inside).',
            },
            {
              zh: '**{{term:kolbe-schmitt-reaction}} — Step 2 与酸化**：C-2 上 $\\text{C–H}$ 键电子回流进环完成 {{term:deprotonation}}，恢复芳香环得 $2\\text{-O}^-\\text{C}_6\\text{H}_4\\text{COO}^-$，最后用**稀酸酸化（acidify with dilute acid）**即得 2-hydroxybenzoic acid（salicylic acid）。',
              en: '**{{term:kolbe-schmitt-reaction}} — Step 2 & Acidification**: $\\text{C–H}$ bond electrons at C-2 return into the ring via {{term:deprotonation}} to restore aromaticity, giving salicylate ($2\\text{-O}^-\\text{C}_6\\text{H}_4\\text{COO}^-$); finally **acidify with dilute acid** to obtain 2-hydroxybenzoic acid (salicylic acid).',
            },
            {
              zh: '**{{term:phenol|Phenol}} 制备与碱性偶联（详见 15.3 · CIE 32.2.1 & 32.2.2(c)）**：由 {{term:phenylamine}} 在 $<10\\,^\\circ\\text{C}$ 经 {{term:diazotisation}}（$\\text{NaNO}_2 + \\text{dil. HCl}$）制得 benzenediazonium chloride（$\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$），再与 $\\text{H}_2\\text{O}$ 加热 {{term:hydrolysis}} 即可制得 {{term:phenol}}；在冷 $\\text{NaOH(aq)}$ 中，{{term:phenoxide-ion}} 还能与 {{term:diazonium-salt}} 在 $<10\\,^\\circ\\text{C}$ 发生 {{term:azo-coupling}} 生成 {{term:azo-dye}}（完整流程与机理见 15.3）。',
              en: '**Preparation & alkaline coupling of {{term:phenol}} (see Section 15.3 · CIE 32.2.1 & 32.2.2(c))**: {{term:phenol|Phenol}} is prepared from {{term:phenylamine}} via {{term:diazotisation}} ($\\text{NaNO}_2 + \\text{dil. HCl}$, $<10\\,^\\circ\\text{C}$) to benzenediazonium chloride ($\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$), then warming with $\\text{H}_2\\text{O}$; in cold $\\text{NaOH(aq)}$, {{term:phenoxide-ion}} also undergoes alkaline {{term:azo-coupling}} ($<10\\,^\\circ\\text{C}$) to yield an {{term:azo-dye}} (full steps in 15.3).',
            },
          ],
          takeaway: {
            zh: '同一对氧孤对电子的 {{term:delocalised-pi-system|delocalisation}}，既稳定了 {{term:phenoxide-ion}} 赋予弱酸性，又把苯环的 {{term:electrophilic-substitution}} 活性拉满。',
            en: 'A single effect—oxygen lone-pair {{term:delocalised-pi-system|delocalisation}} into the ring—explains both phenol’s weak acidity and its rapid catalyst-free substitution.',
          },
        },
        {
          type: 'diagram',
          diagramId: 'phenol-vs-benzene-activation',
          caption: {
            zh: '{{term:phenol|Phenol}} 氧原子孤对电子侧向离域入苯环，显著提高 2, 4, 6 位电子云密度，无需 {{term:halogen-carrier}} 即可在室温与溴水发生 {{term:halogenation|bromination}} 生成白色沉淀 2,4,6-tribromophenol。',
            en: 'Sideways overlap of the oxygen lone pair raises electron density at C-2, C-4 and C-6, driving catalyst-free room-temperature bromination to white 2,4,6-tribromophenol.',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '{{term:halogenation|Bromination}} 对比：Benzene vs Phenol',
            en: 'Bromination Side-by-Side: Benzene vs Phenol',
          },
          columns: [
            {
              title: { zh: 'Benzene', en: 'Benzene' },
              subtitle: { zh: '$\\text{C}_6\\text{H}_6$ · 未活化苯环', en: '$\\text{C}_6\\text{H}_6$ · Unactivated ring' },
              tone: 'cool',
              points: [
                {
                  zh: '室温下不与 $\\text{Br}_2(\\text{aq})$ 发生反应',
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
                  zh: '室温与 $\\text{Br}_2(\\text{aq})$ 立即反应，无需 {{term:halogen-carrier}}',
                  en: 'Reacts instantaneously with $\\text{Br}_2(\\text{aq})$ at r.t., no catalyst',
                },
                {
                  zh: '橙色溴水褪色，同时析出白色沉淀',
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
          zh: '{{term:phenol|Phenol}} 中 $-\\text{OH}$ 氧原子 $p$ 轨道上的一对孤对电子与苯环 {{term:delocalised-pi-system}} 重叠并离域入环，显著提高苯环（特别是 2, 4, 6 位）的电子云密度，能更强地极化 $\\text{Br}_2$ 等 {{term:electrophile}}，因此室温无需 {{term:halogen-carrier}} 即可迅速发生 {{term:electrophilic-substitution}}。',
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
            zh: '现象描述满分要素：橙色溴水褪色（orange/brown to colourless）、生成**白色沉淀**（white precipitate of 2,4,6-tribromophenol）、带有消毒水气味。室温与稀 $\\text{HNO}_3$ 发生 {{term:nitration}} 得 2-nitrophenol 与 4-nitrophenol 混合物（浓 $\\text{HNO}_3$ 得 2,4,6-trinitrophenol）。',
            en: 'Required observations with $\\text{Br}_2(\\text{aq})$: bromine water decolourises AND a white precipitate (2,4,6-tribromophenol) forms. With dilute $\\text{HNO}_3$ at room temperature, a mixture of 2-nitrophenol and 4-nitrophenol forms.',
          },
        },
        {
          type: 'table',
          caption: {
            zh: '表 15.2A · {{term:phenol|Phenol}} vs 脂肪醇（7 类试剂全维度对比）',
            en: 'Table 15.2A · 7-Reagent Comparison: Phenol vs Alkyl Alcohol',
          },
          headers: [
            { zh: '试剂与条件', en: 'Reagent & Conditions' },
            { zh: '{{term:phenol|Phenol}} $\\text{C}_6\\text{H}_5\\text{OH}$', en: 'Phenol $\\text{C}_6\\text{H}_5\\text{OH}$' },
            { zh: '脂肪醇 $\\text{RCH}_2\\text{OH}$', en: 'Alkyl Alcohol $\\text{RCH}_2\\text{OH}$' },
          ],
          rows: [
            [
              { zh: '$\\text{Na(s)}$', en: '$\\text{Na(s)}$' },
              { zh: '熔融 {{term:phenol}} 反应得 $\\text{C}_6\\text{H}_5\\text{ONa} + \\tfrac{1}{2}\\text{H}_2\\uparrow$', en: 'Molten phenol reacts $\\to \\text{C}_6\\text{H}_5\\text{ONa} + \\tfrac{1}{2}\\text{H}_2\\uparrow$' },
              { zh: '室温反应得 $\\text{RCH}_2\\text{ONa} + \\tfrac{1}{2}\\text{H}_2\\uparrow$', en: 'Reacts at r.t. $\\to \\text{RCH}_2\\text{ONa} + \\tfrac{1}{2}\\text{H}_2\\uparrow$' },
            ],
            [
              { zh: '$\\text{NaOH(aq)}$', en: '$\\text{NaOH(aq)}$' },
              { zh: '中和溶解得 {{term:phenoxide-ion}} $\\text{C}_6\\text{H}_5\\text{O}^-\\text{Na}^+ + \\text{H}_2\\text{O}$', en: 'Neutralises to $\\text{C}_6\\text{H}_5\\text{O}^-\\text{Na}^+ + \\text{H}_2\\text{O}$' },
              { zh: '无反应（酸性弱于水）', en: 'No reaction (weaker acid than water)' },
            ],
            [
              { zh: '$\\text{Br}_2(\\text{aq})$（室温）', en: '$\\text{Br}_2(\\text{aq})$ (r.t.)' },
              { zh: '橙色褪去，立即析出白色 2,4,6-tribromophenol 沉淀', en: 'Decolourises; immediate white 2,4,6-tribromophenol ppt' },
              { zh: '无反应', en: 'No reaction' },
            ],
            [
              { zh: '$\\text{HBr}$ / 浓 $\\text{H}_2\\text{SO}_4 + \\text{NaBr}$', en: '$\\text{HBr}$ (substitution)' },
              { zh: '无反应（$\\text{C–O}$ 具 partial double-bond character 难断）', en: 'No reaction (partial $\\text{C–O}$ double-bond character)' },
              { zh: '加热发生 {{term:nucleophilic-substitution}} 生成 $\\text{RCH}_2\\text{Br}$', en: 'Heat gives {{term:nucleophilic-substitution}} to $\\text{RCH}_2\\text{Br}$' },
            ],
            [
              { zh: '酸化 $\\text{K}_2\\text{Cr}_2\\text{O}_7$ 加热', en: 'Acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$, heat' },
              { zh: '无常规醇氧化（不形成醛/酮）', en: 'No alcohol-type oxidation to aldehyde/ketone' },
              { zh: '伯醇氧化为醛/{{term:carboxylic-acid}}、仲醇氧化为酮（橙 $\\to$ 绿）', en: '$1^\\circ \\to$ aldehyde/acid, $2^\\circ \\to$ ketone (orange $\\to$ green)' },
            ],
            [
              { zh: '炽热 $\\text{Al}_2\\text{O}_3$（消去脱水）', en: 'Heated $\\text{Al}_2\\text{O}_3$ (dehydration)' },
              { zh: '无消去反应', en: 'No elimination' },
              { zh: '脱水消去生成烯烃 + $\\text{H}_2\\text{O}$', en: 'Dehydrates to alkene + $\\text{H}_2\\text{O}$' },
            ],
            [
              { zh: '$\\text{CH}_3\\text{COOH} + \\text{conc. H}_2\\text{SO}_4$', en: '$\\text{CH}_3\\text{COOH} + \\text{conc. H}_2\\text{SO}_4$' },
              { zh: '不与羧酸直接 {{term:esterification}}，须改用 {{term:acyl-chloride}}（如 $\\text{CH}_3\\text{COCl}$）或酸酐', en: 'No direct {{term:esterification}} with carboxylic acids; requires an {{term:acyl-chloride}} (e.g. $\\text{CH}_3\\text{COCl}$) or acid anhydride' },
              { zh: '回流可逆 {{term:esterification}} 生成酯 + $\\text{H}_2\\text{O}$', en: 'Reflux gives reversible {{term:esterification}} to ester + $\\text{H}_2\\text{O}$' },
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'exam-tip',
          title: {
            zh: 'CIE 32.2.7 迁移应用：1-Naphthol 与 2-Naphthol（萘酚）',
            en: 'CIE 32.2.7 Transfer Application: 1-Naphthol & 2-Naphthol',
          },
          body: {
            zh: 'CIE 32.2.7 要求将 {{term:phenol}} 的性质迁移到其他酚类化合物，最典型考例是 **1-naphthol** 与 **2-naphthol**（双稠苯环直接连有酚羟基 $-\\text{OH}$）：',
            en: 'CIE 32.2.7 requires applying the reactions of {{term:phenol}} to other phenolic compounds—chiefly **1-naphthol** and **2-naphthol** (two fused benzene rings bearing a phenolic $-\\text{OH}$):',
          },
          points: [
            {
              zh: '**酸碱反应（与 {{term:phenol}} 一致）**：与金属 $\\text{Na(s)}$ 放出 $\\text{H}_2$，溶于 $\\text{NaOH(aq)}$ 生成萘氧负离子（naphthoxide ion）；但酸性仍弱于碳酸，**不与 $\\text{Na}_2\\text{CO}_3(\\text{aq})$ 反应**。',
              en: '**Acid–base behaviour (mirrors phenol)**: reacts with $\\text{Na(s)}$ evolving $\\text{H}_2$ and dissolves in $\\text{NaOH(aq)}$ to give the naphthoxide ion, yet still does not react with $\\text{Na}_2\\text{CO}_3(\\text{aq})$.',
            },
            {
              zh: '**亲电取代优先落在含 $-\\text{OH}$ 的苯环（2/4 位）**：氧孤对电子优先活化直接连有 $-\\text{OH}$ 的那个环——室温无需催化剂即可使 $\\text{Br}_2(\\text{aq})$ 褪色并生成白色沉淀，亦可在室温与稀 $\\text{HNO}_3(\\text{aq})$ 发生温和 {{term:nitration}}。',
              en: '**Ring-selective electrophilic substitution (2/4 positions of the $-\\text{OH}$ ring)**: oxygen lone-pair delocalisation preferentially activates the $-\\text{OH}$-bearing ring—decolourising $\\text{Br}_2(\\text{aq})$ at r.t. with a white precipitate and undergoing mild {{term:nitration}} with dilute $\\text{HNO}_3(\\text{aq})$ at r.t.',
            },
            {
              zh: '**制酯与 {{term:azo-coupling}}**：与 {{term:acyl-chloride}}（如 $\\text{CH}_3\\text{COCl}$）迅速反应生成芳酯；在冷 $\\text{NaOH(aq)}$（$<10\\,^\\circ\\text{C}$）中与 {{term:diazonium-salt}} 发生 {{term:azo-coupling}}（1-naphthol 优先偶联于含 $-\\text{OH}$ 环的 4-位），制得鲜艳的 {{term:azo-dye}}。',
              en: '**Ester formation & {{term:azo-coupling}}**: reacts rapidly with {{term:acyl-chloride|acyl chlorides}} (e.g. $\\text{CH}_3\\text{COCl}$) to form an aryl ester, and couples in cold $\\text{NaOH(aq)}$ ($<10\\,^\\circ\\text{C}$) with {{term:diazonium-salt|diazonium ions}} (at C-4 of the $-\\text{OH}$ ring in 1-naphthol) to yield an {{term:azo-dye}}.',
            },
          ],
        },
        {
          type: 'definition',
          id: 'def-relative-acidity',
          term: 'Relative Acidities: Chloroethanoic / Ethanedioic > Methanoic > Benzoic > Ethanoic > Phenol > Water > Ethanol',
          symbol: '\\pKa',
          en: 'Acidity depends on the stability of the conjugate base anion and the ease of O-H bond dissociation. In chloroethanoic acids and ethanedioic acid (HOOCCOOH, pKa1 1.25), electronegative Cl or an adjacent -COOH (-I effect) withdraws electron density, weakening the O-H bond and reducing charge density on -COO- so it is less likely to accept H+ to reform the undissociated acid. Methanoic acid (pKa 3.75, no +I methyl) and benzoic acid (pKa 4.20, weak -I sp2 phenyl ring) are stronger than ethanoic acid (pKa 4.76, +I methyl). In all carboxylic acids, the electron-withdrawing C=O weakens O-H and delocalises negative charge equally over two electronegative oxygen atoms, making them far stronger than phenol (partial delocalisation into carbon ring). In ethanol, the +I alkyl group intensifies negative charge density on ethoxide oxygen, making it attract H+ more strongly than water.',
          zh: '酸性强弱取决于共轭碱稳定性与 $\\text{O}-\\text{H}$ 键解离难易。{{term:chloroethanoic-acid|Chloroethanoic acid}} 与 ethanedioic acid（$\\text{HOOCCOOH},\\ \\text{p}K_{a1}=1.25$）中强 $-I$ {{term:inductive-effect}} 吸电子削弱 $\\text{O}-\\text{H}$ 键，**降低 $-\\text{COO}^-$ 电荷密度使其更难重新结合 $\\text{H}^+$（less likely to accept $\\text{H}^+$ to reform the undissociated acid）**；methanoic acid（$3.75$，无 $+I$ 甲基）与 benzoic acid（$4.20$，$sp^2$ 苯环弱 $-I$）均强于 ethanoic acid（$4.76$，$+I$ 甲基）。{{term:carboxylic-acid|Carboxylic acid}} 因 $\\text{C}=\\text{O}$ 强吸电子削弱 $\\text{O}-\\text{H}$ 且负电荷在两个高电负性氧间均等离域，远强于 {{term:phenol}}；ethanol 中乙基 $+I$ 增强氧上负电荷密度，弱于水。',
          keywords: [
            'negative inductive effect',
            'withdrawing electron density',
            'weakening the O-H bond',
            'less likely to accept H+',
            'two electronegative oxygen atoms',
            'electron-withdrawing C=O',
            'intensifies negative charge density',
          ],
          equationTex: '\\text{CCl}_3\\text{COOH}\\;(0.65) > \\text{HOOCCOOH}\\;(1.25) \\approx \\text{CHCl}_2\\text{COOH}\\;(1.29) > \\text{CH}_2\\text{ClCOOH}\\;(2.86) > \\text{HCOOH}\\;(3.75) > \\text{C}_6\\text{H}_5\\text{COOH}\\;(4.20) > \\text{CH}_3\\text{COOH}\\;(4.76) > \\text{C}_6\\text{H}_5\\text{OH}\\;(10.0) > \\text{H}_2\\text{O} > \\text{C}_2\\text{H}_5\\text{OH}',
          examNote: {
            zh: '区分三类酸性官能团的标准化学鉴别：{{term:carboxylic-acid}} 与 $\\text{Na}_2\\text{CO}_3$ 放 $\\text{CO}_2$；{{term:phenol}} 溶于 $\\text{NaOH}$ 但不与 $\\text{Na}_2\\text{CO}_3$ 反应；ethanol 仅与金属 $\\text{Na}$ 放 $\\text{H}_2$。',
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
                  zh: '负电荷在两个高电负性 O 原子间均等离域，稳定性最高。',
                  en: 'Negative charge delocalised equally over two O atoms.',
                },
                {
                  zh: '$-I$ {{term:inductive-effect}} 增酸：$\\text{Cl}$ 越多越强；$sp^2$ 苯环（弱 $-I$）令 $\\text{C}_6\\text{H}_5\\text{COOH}$ ($4.20$) $>$ $\\text{CH}_3\\text{COOH}$ ($4.76$, $+I$)。',
                  en: '$-I$ {{term:inductive-effect}} lowers $\\text{p}K_a$: more $\\text{Cl}$ = stronger; $sp^2$ phenyl (weak $-I$) gives $\\text{C}_6\\text{H}_5\\text{COOH}$ ($4.20$) $>$ $\\text{CH}_3\\text{COOH}$ ($4.76$, $+I$).',
                },
                {
                  zh: '鉴别：与 $\\text{Na}_2\\text{CO}_3(\\text{aq})$ 迅速放出 $\\text{CO}_2$ 气泡。',
                  en: 'Test: effervesces with $\\text{Na}_2\\text{CO}_3(\\text{aq})$ ($\\text{CO}_2$).',
                },
              ],
            },
            {
              title: { zh: 'Phenol', en: 'Phenol' },
              subtitle: { zh: '$\\text{C}_6\\text{H}_5\\text{OH}$ · $\\text{p}K_a\\,10.0$', en: '$\\text{C}_6\\text{H}_5\\text{OH}$ · $\\text{p}K_a\\,10.0$' },
              tone: 'ok',
              points: [
                {
                  zh: '{{term:phenoxide-ion|Phenoxide ion}} 氧负电荷部分离域进苯环碳上，稳定化弱于羧酸根。',
                  en: 'Partial charge delocalisation into carbon ring; weaker than $\\text{RCOO}^-$.',
                },
                {
                  zh: '酸性强于水，但弱于碳酸。',
                  en: 'Stronger acid than water, weaker than carbonic acid.',
                },
                {
                  zh: '鉴别：溶于 $\\text{NaOH(aq)}$，不与 $\\text{Na}_2\\text{CO}_3(\\text{aq})$ 反应。',
                  en: 'Test: dissolves in $\\text{NaOH(aq)}$, no reaction with $\\text{Na}_2\\text{CO}_3$.',
                },
              ],
            },
            {
              title: { zh: 'Water & Ethanol', en: 'Water & Ethanol' },
              subtitle: { zh: '$\\text{H}_2\\text{O} > \\text{C}_2\\text{H}_5\\text{OH}$', en: '$\\text{H}_2\\text{O} > \\text{C}_2\\text{H}_5\\text{OH}$' },
              tone: 'cool',
              points: [
                {
                  zh: '乙基 $+I$ {{term:inductive-effect}} 推电子，加剧 $\\text{C}_2\\text{H}_5\\text{O}^-$ 氧上负电荷密度。',
                  en: '$+I$ ethyl group intensifies negative charge on $\\text{C}_2\\text{H}_5\\text{O}^-$.',
                },
                {
                  zh: '$\\text{C}_2\\text{H}_5\\text{O}^-$ 更易重新结合 $\\text{H}^+$，故酸性弱于水。',
                  en: '$\\text{C}_2\\text{H}_5\\text{O}^-$ attracts $\\text{H}^+$ more strongly than $\\text{OH}^-$.',
                },
                {
                  zh: '鉴别：ethanol 仅与金属 $\\text{Na(s)}$ 反应放 $\\text{H}_2$。',
                  en: 'Test: ethanol reacts only with $\\text{Na(s)}$ ($\\text{H}_2$).',
                },
              ],
            },
          ],
        },
        {
          type: 'callout',
          variant: 'key-rule',
          title: {
            zh: '两种特殊 {{term:carboxylic-acid|Carboxylic Acids}} 的氧化：Methanoic Acid 与 Ethanedioic Acid',
            en: 'Unique Oxidations: Methanoic Acid & Ethanedioic Acid',
          },
          body: {
            zh: '普通 {{term:carboxylic-acid}}（如 $\\text{CH}_3\\text{COOH}$）很耐氧化，但下面这两种特例在 CIE 33.1.3 里常被单独考查：',
            en: 'Ordinary {{term:carboxylic-acid|carboxylic acids}} resist oxidation, but CIE 33.1.3 frequently tests these two exceptions:',
          },
          points: [
            {
              zh: '**Methanoic acid（$\\text{HCOOH}$）**：分子自带类醛基 $-\\text{CHO}$，可被温热 Fehling’s solution（砖红沉淀）、Tollens’ reagent（银镜）、酸化 $\\text{K}_2\\text{Cr}_2\\text{O}_7$ 或 $\\text{KMnO}_4$ 氧化为 $\\text{CO}_2 + \\text{H}_2\\text{O}$。',
              en: '**Methanoic acid ($\\text{HCOOH}$)**: contains an aldehyde-like $\\text{H}-\\text{C}=\\text{O}$ unit and is oxidised to $\\text{CO}_2 + \\text{H}_2\\text{O}$ by warm Fehling’s, Tollens’, acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ or $\\text{KMnO}_4$.',
            },
            {
              zh: '**Ethanedioic acid（$\\text{HOOCCOOH}$）**：不与 Fehling’s 或 Tollens’ 反应，在 CIE 33.1.3(b) 考纲中也不以酸化 $\\text{K}_2\\text{Cr}_2\\text{O}_7$ 作为氧化试剂；**CIE 33.1.3(b) 规定的专属氧化试剂为温热酸化 $\\text{KMnO}_4(\\text{aq})$**（紫红褪为无色 $\\to \\text{CO}_2 + \\text{H}_2\\text{O}$）。注：部分 Paper 4 评分细则（如 `O/N/24 Q6(b)`）在追问第二种氧化剂时亦接受 **$\\text{O}_2$（完全燃烧）**。',
              en: '**Ethanedioic acid ($\\text{HOOCCOOH}$)**: unreactive toward Fehling’s and Tollens’, and acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ is not used; **CIE 33.1.3(b) specifies warm acidified $\\text{KMnO}_4(\\text{aq})$** (purple decolourises $\\to \\text{CO}_2 + \\text{H}_2\\text{O}$). Note: some Paper 4 mark schemes (e.g. `O/N/24 Q6(b)`) additionally accept **$\\text{O}_2$ (complete combustion)** when asking for a second oxidising agent.',
            },
          ],
          equationTex: '\\text{HCOOH} + [\\text{O}] \\rightarrow \\text{CO}_2 + \\text{H}_2\\text{O} \\qquad 5\\text{HOOCCOOH} + 2\\text{MnO}_4^- + 6\\text{H}^+ \\rightarrow 10\\text{CO}_2 + 2\\text{Mn}^{2+} + 8\\text{H}_2\\text{O}',
        },
        {
          type: 'table',
          caption: {
            zh: '表 15.2B · 有机官能团检验与跨官能团酸碱响应总表（AS + A2 综合推断速查）',
            en: 'Table 15.2B · Integrated Functional Group Tests & Cross-Group Na / NaOH / HCl Summary',
          },
          headers: [
            { zh: '检验试剂 / 介质', en: 'Test Reagent / Medium' },
            { zh: '阳性官能团与现象', en: 'Positive Functional Groups & Observations' },
            { zh: '典型阴性对比与要点', en: 'Key Contrasts & Exam Cue' },
          ],
          rows: [
            [
              { zh: 'Fehling’s / Tollens’（温热）', en: 'Fehling’s / Tollens’ (warm)' },
              { zh: '醛 $\\text{RCHO}$ 与 methanoic acid（$\\text{HCOOH}$）：砖红 $\\text{Cu}_2\\text{O}$ 沉淀 / 银镜 $\\text{Ag}$', en: 'Aldehydes & $\\text{HCOOH}$: brick-red $\\text{Cu}_2\\text{O}$ / silver mirror' },
              { zh: '酮、普通 {{term:carboxylic-acid}} 与 ethanedioic acid 均呈阴性', en: 'Ketones, ordinary acids & ethanedioic acid: negative' },
            ],
            [
              { zh: '2,4-DNPH / 碱性 $\\text{I}_2(\\text{aq})$（{{term:tri-iodomethane-reaction}}）', en: '2,4-DNPH / Alkaline $\\text{I}_2(\\text{aq})$ ({{term:tri-iodomethane-reaction}})' },
              { zh: '2,4-DNPH：醛/酮现橙黄沉淀；$\\text{I}_2/\\text{OH}^-$：$\\text{CH}_3\\text{CO}-$ 或 $\\text{CH}_3\\text{CH(OH)}-$ 现淡黄 $\\text{CHI}_3$ 沉淀，**另一有机产物为少 1 碳的 {{term:deprotonation|deprotonated}} 羧酸根 $\\text{RCOO}^-$**（$\\text{RCOCH}_3 + 3\\text{I}_2 + 4\\text{OH}^- \\to \\text{RCOO}^- + \\text{CHI}_3\\downarrow + 3\\text{I}^- + 3\\text{H}_2\\text{O}$）', en: '2,4-DNPH: orange ppt (aldehydes/ketones); $\\text{I}_2/\\text{OH}^-$: pale yellow $\\text{CHI}_3$ PLUS **1-carbon-shorter deprotonated carboxylate $\\text{RCOO}^-$** ($\\text{RCOCH}_3 + 3\\text{I}_2 + 4\\text{OH}^- \\to \\text{RCOO}^- + \\text{CHI}_3\\downarrow + 3\\text{I}^- + 3\\text{H}_2\\text{O}$)' },
              { zh: '{{term:carboxylic-acid|Carboxylic acid}}、酯、{{term:amide}} 不与 2,4-DNPH 反应；methanol（$\\text{CH}_3\\text{OH}$）的 {{term:tri-iodomethane-reaction}} 呈阴性', en: 'Acids, esters & amides: negative with 2,4-DNPH; methanol gives no $\\text{CHI}_3$' },
            ],
            [
              { zh: '溴水 $\\text{Br}_2(\\text{aq})$（室温）', en: 'Bromine water $\\text{Br}_2(\\text{aq})$ (r.t.)' },
              { zh: '**烯烃 $\\text{C}=\\text{C}$**：橙色褪去、**无沉淀**（{{term:electrophilic-addition}}）；**{{term:phenol}} / {{term:phenylamine}}**：橙色褪去 + **白色三溴代沉淀**（{{term:electrophilic-substitution}}）', en: '**Alkenes**: decolourises, **no precipitate** ({{term:electrophilic-addition}}); **{{term:phenol}} / {{term:phenylamine}}**: decolourises + **white tribromo precipitate** ({{term:electrophilic-substitution}})' },
              { zh: '可一步区分 $\\text{C}=\\text{C}$ 与 {{term:phenol}} / 芳香胺', en: 'Distinguishes alkenes from phenols / arylamines in one test' },
            ],
            [
              { zh: '酸化 $\\text{KMnO}_4$ / $\\text{K}_2\\text{Cr}_2\\text{O}_7$（温热）', en: 'Acidified $\\text{KMnO}_4$ / $\\text{K}_2\\text{Cr}_2\\text{O}_7$' },
              { zh: '$1^\\circ/2^\\circ$ 醇、醛、$\\text{HCOOH}$ 均反应；**ethanedioic acid**（CIE 33.1.3(b) 指定温热酸化 $\\text{KMnO}_4$；部分真题如 `O/N/24 Q6(b)` 另接受 $\\text{O}_2$ 完全燃烧）、**烯烃**（冷稀成二醇 / 热浓断键）与**烷基苯**（热 $\\text{KMnO}_4$ {{term:side-chain-oxidation}} $\\to \\text{ArCOOH}$）', en: '$1^\\circ/2^\\circ$ alcohols, aldehydes, $\\text{HCOOH}$ react with both; **ethanedioic acid** (CIE 33.1.3(b): warm acidified $\\text{KMnO}_4$; `O/N/24 Q6(b)` also accepts $\\text{O}_2$ combustion), **alkenes** & **alkylarenes** oxidise with $\\text{KMnO}_4$' },
              { zh: '$3^\\circ$ 醇、酮与 tert-butylbenzene 不被常规氧化', en: '$3^\\circ$ alcohols, ketones & tert-butylbenzene resist oxidation' },
            ],
            [
              { zh: '金属 $\\text{Na(s)}$ / $\\text{Na}_2\\text{CO}_3(\\text{aq})$', en: '$\\text{Na(s)}$ / $\\text{Na}_2\\text{CO}_3(\\text{aq})$' },
              { zh: '$\\text{Na}$：醇、{{term:phenol}}、{{term:carboxylic-acid}} 放 $\\text{H}_2$；$\\text{Na}_2\\text{CO}_3$：仅 {{term:carboxylic-acid}} 放 $\\text{CO}_2$ 气泡', en: '$\\text{Na}$: alcohols, phenols, acids ($\\text{H}_2$); $\\text{Na}_2\\text{CO}_3$: carboxylic acids only ($\\text{CO}_2$)' },
              { zh: '酯、胺、{{term:amide}} 均不与 $\\text{Na}_2\\text{CO}_3$ 反应', en: 'Esters, amines & amides show no effervescence' },
            ],
            [
              { zh: '热过量 $\\text{NaOH(aq)}$（回流）', en: 'Hot excess $\\text{NaOH(aq)}$ (reflux)' },
              { zh: '中和 $-\\text{COOH}$ ($\\to -\\text{COO}^-$) 与酚 $-\\text{OH}$ ($\\to -\\text{O}^-$)；**{{term:hydrolysis|hydrolyses}} 酯、{{term:amide}} 与 haloalkane**（如 $\\text{ClCH}_2\\text{CH}_2\\text{COOC}_2\\text{H}_5$ 同步酯水解 + {{term:nucleophilic-substitution}} 得 $\\text{HOCH}_2\\text{CH}_2\\text{COONa}$！）', en: 'Neutralises $-\\text{COOH}$ & phenol; **hydrolyses esters, amides AND haloalkanes** (e.g. $\\text{ClCH}_2\\text{CH}_2\\text{COOC}_2\\text{H}_5 \\to \\text{HOCH}_2\\text{CH}_2\\text{COONa}$ + $\\text{C}_2\\text{H}_5\\text{OH}$)' },
              { zh: '真正醚键（$\\text{R–O–R}^\\prime$，如 $\\text{Ar–OCH}_3$）、$\\text{C}=\\text{C}$、脂肪醇与胺均保持惰性/中性', en: 'True ethers ($\\text{R–O–R}^\\prime$, e.g. $\\text{Ar–OCH}_3$), $\\text{C}=\\text{C}$, aliphatic alcohols & amines remain intact/neutral' },
            ],
            [
              { zh: '热过量 $\\text{HCl(aq)}$（回流）', en: 'Hot excess $\\text{HCl(aq)}$ (reflux)' },
              { zh: '质子化胺（$\\to -\\text{NH}_3^+\\text{Cl}^-$）；**{{term:hydrolysis|hydrolyses}} 酯**（得羧酸+醇/酚）、**{{term:amide}}**（得羧酸+铵盐）与**腈**（$-\\text{CN} \\to -\\text{COOH} + \\text{NH}_4^+$）', en: 'Protonates amines ($\\to -\\text{NH}_3^+$); **hydrolyses esters**, **amides** ($\\text{RCOOH} + \\text{R}^\\prime\\text{NH}_3^+$) & **nitriles** ($\\to \\text{RCOOH} + \\text{NH}_4^+$)' },
              { zh: '{{term:carboxylic-acid|Carboxylic acid}} 与 {{term:phenol}} 在强酸中均以中性 $-\\text{COOH}$ / $-\\text{OH}$ 存在', en: 'Carboxylic acids & phenols remain neutral in acid' },
            ],
          ],
        },
        {
          type: 'prose',
          heading: {
            zh: '{{term:acyl-chloride|Acyl Chlorides}} 的制备与高活性秘密',
            en: 'Preparation & High Reactivity of Acyl Chlorides',
          },
          paragraphs: [
            {
              zh: '{{term:acyl-chloride|Acyl chloride}}（$\\text{RCOCl}$）由 {{term:carboxylic-acid}} 无水氯化制得。羰基碳同时连着强电负性的 $=\\text{O}$ 和 $-\\text{Cl}$，带上极强 $\\delta^+$，所以格外活泼：',
              en: '{{term:acyl-chloride|Acyl chlorides}} ($\\text{RCOCl}$) are made by anhydrous chlorination of {{term:carboxylic-acid|carboxylic acids}}. Bonded to both $=\\text{O}$ and $-\\text{Cl}$, the carbonyl carbon carries a large $\\delta^+$ charge:',
            },
          ],
          bullets: [
            {
              zh: '**三种氯化试剂（牢记 CIE 官方英文名）**：① **sulfur dichloride oxide**（$\\text{SOCl}_2$）：$\\text{RCOOH} + \\text{SOCl}_2 \\to \\text{RCOCl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow$（**最纯净**，两副产物均为气体自动逸出、无需分馏）；② **phosphorus(V) chloride**（$\\text{PCl}_5$）：得 $\\text{POCl}_3 + \\text{HCl}$；③ **phosphorus(III) chloride**（$\\text{PCl}_3$，加热）：$3\\text{RCOOH} + \\text{PCl}_3 \\to 3\\text{RCOCl} + \\text{H}_3\\text{PO}_3$。',
              en: '**Three chlorinating reagents (official CIE names)**: (1) **sulfur dichloride oxide** ($\\text{SOCl}_2$): $\\text{RCOOH} + \\text{SOCl}_2 \\to \\text{RCOCl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow$ (**cleanest**—both byproducts escape as gases, avoiding distillation); (2) **phosphorus(V) chloride** ($\\text{PCl}_5$): yields $\\text{POCl}_3 + \\text{HCl}$; (3) **phosphorus(III) chloride** ($\\text{PCl}_3$, heat): $3\\text{RCOOH} + \\text{PCl}_3 \\to 3\\text{RCOCl} + \\text{H}_3\\text{PO}_3$.',
            },
            {
              zh: '**全程无水操作与羟基酸双氯化**：上述试剂与 {{term:acyl-chloride}} 遇水均剧烈 {{term:hydrolysis}}，故全程须 **anhydrous / dry conditions**；羟基酸遇过量 $\\text{SOCl}_2$ 两处同步氯化：$\\text{HOCH}_2\\text{COOH} + 2\\text{SOCl}_2 \\to \\text{ClCH}_2\\text{COCl} + 2\\text{SO}_2 + 2\\text{HCl}$。',
              en: '**Anhydrous requirement & hydroxy-acid chlorination**: Strict **anhydrous / dry conditions** prevent violent {{term:hydrolysis}} of both reagents and products; hydroxy acids chlorinate at both sites with excess $\\text{SOCl}_2$ ($\\text{HOCH}_2\\text{COOH} + 2\\text{SOCl}_2 \\to \\text{ClCH}_2\\text{COCl} + 2\\text{SO}_2 + 2\\text{HCl}$).',
            },
            {
              zh: '**广泛的 {{term:nucleophilic-addition-elimination}} 反应对象**：可与水、醇（含支链仲醇如 propan-2-ol 得 propan-2-yl 酯）、**中性或碱性 {{term:phenol}}**、$\\text{NH}_3$ 及 $1^\\circ/2^\\circ$ 胺迅速反应；**叔胺 $\\text{R}_3\\text{N}$ 没有 $\\text{N–H}$ 键，无法生成 {{term:amide}}**。',
              en: '**Broad {{term:nucleophilic-addition-elimination}} scope**: Reacts rapidly with water, alcohols (incl. propan-2-ol $\\to$ branched esters), **neutral or alkaline {{term:phenol}}**, $\\text{NH}_3$, and $1^\\circ/2^\\circ$ amines (**tertiary amines $\\text{R}_3\\text{N}$ lack an $\\text{N–H}$ bond and cannot form {{term:amide|amides}}**).',
            },
            {
              zh: '**成环与双卤分子 {{term:chemoselectivity}}**：二酰氯 + 二醇可按 1:1 关环成环状二酯（如 $\\text{C}_{10}\\text{H}_8\\text{O}_4$ 八元环）或 2:1 成低聚物；在 **$\\text{ClCH}_2\\text{COCl}$** 中活性满足 **$-\\text{COCl} \\gg -\\text{CH}_2\\text{Cl}$**（如利多卡因合成先让芳胺在 $-\\text{COCl}$ 成 {{term:amide}}，再用仲胺在 $-\\text{CH}_2\\text{Cl}$ 做 {{term:nucleophilic-substitution}}）。',
              en: '**Cyclisation & {{term:chemoselectivity}} in $\\text{ClCH}_2\\text{COCl}$**: Diacyl chlorides + diols can form 1:1 cyclic diesters or 2:1 oligomers. In **$\\text{ClCH}_2\\text{COCl}$**, **$-\\text{COCl} \\gg -\\text{CH}_2\\text{Cl}$** (e.g. lidocaine: arylamine acylates $-\\text{COCl}$ first, then $(\\text{C}_2\\text{H}_5)_2\\text{NH}$ substitutes $-\\text{CH}_2\\text{Cl}$ via $\\text{S}_\\text{N}2$).',
            },
            {
              zh: '**{{term:esterification|Esterification}} 明显占优**：对比 {{term:carboxylic-acid}} 的可逆酸催化 {{term:esterification}}，{{term:acyl-chloride}} 室温即可**不可逆、快速且转化完全**，伴随白雾状 $\\text{HCl}$。',
              en: '**Superior {{term:esterification}}**: Unlike reversible acid-catalysed esterification, {{term:acyl-chloride|acyl chlorides}} react rapidly at room temperature to completion with steamy $\\text{HCl}$ fumes.',
            },
            {
              zh: '**CIE 反应类型精准归类**：$\\text{RCOOH} \\to \\text{RCOCl}$ 写 `substitution`；$\\text{RCOCl} + \\text{NuH}$ 反应类型写 `substitution`、机理名写 {{term:nucleophilic-addition-elimination}}；$\\text{RCN} \\to \\text{RCH}_2\\text{NH}_2$ 可写 `addition` / `reduction`，而 $\\text{RCONHR}^\\prime \\to \\text{RCH}_2\\text{NHR}^\\prime$ 仅写 `reduction`（因脱去 $\\text{H}_2\\text{O}$）。',
              en: '**CIE reaction-type rules**: $\\text{RCOOH} \\to \\text{RCOCl}$ = `substitution`; $\\text{RCOCl} + \\text{NuH}$ = `substitution` (mechanism: {{term:nucleophilic-addition-elimination}}); $\\text{RCN} \\to \\text{RCH}_2\\text{NH}_2$ = `addition` / `reduction`, whereas $\\text{RCONHR}^\\prime \\to \\text{RCH}_2\\text{NHR}^\\prime$ = `reduction` only.',
            },
          ],
          takeaway: {
            zh: '极强 $\\delta^+$ 羰基碳 + 极佳离去基 $\\text{Cl}^-$，让 {{term:acyl-chloride}} 成为制备酯类（含苯酯）与 {{term:amide}} 的高效“万能开关”。',
            en: 'A strongly $\\delta^+$ carbonyl carbon paired with a good $\\text{Cl}^-$ leaving group makes {{term:acyl-chloride|acyl chlorides}} ideal intermediates for esters (including phenyl esters) and {{term:amide|amides}}.',
          },
        },
        {
          type: 'flow',
          heading: {
            zh: '{{term:acyl-chloride|Acyl Chloride}} {{term:nucleophilic-addition-elimination|Nucleophilic Addition–Elimination}} 三步机理链',
            en: 'Acyl Chloride Nucleophilic Addition–Elimination Sequence',
          },
          steps: [
            {
              label: { zh: '{{term:nucleophile|Nucleophile}} 进攻双偶极 $\\text{C}^{\\delta+}$', en: 'Nucleophilic Attack on $\\text{C}^{\\delta+}$ (Both $\\text{C}=\\text{O}$ & $\\text{C}-\\text{Cl}$ Dipoles)' },
              detail: {
                zh: '标全 $\\text{C}^{\\delta+}=\\text{O}^{\\delta-}$ 与 $\\text{C}^{\\delta+}-\\text{Cl}^{\\delta-}$ 双偶极；{{term:nucleophile}} 孤对进攻羰基碳，$\\text{C}=\\text{O}$ $\\pi$ 键断向 O（4 分清单：①双偶极+孤对、②进攻双弯箭头、③四面体 $\\text{O}^-$ 孤对与 $\\text{Nu}^+$、④3 条消除弯箭头）',
                en: 'Show both $\\text{C}^{\\delta+}=\\text{O}^{\\delta-}$ & $\\text{C}^{\\delta+}-\\text{Cl}^{\\delta-}$ dipoles and nucleophile lone pair (4-mark checklist: dipoles + lone pair, 2 addition arrows, tetrahedral $\\text{O}^-$ lone pair & $\\text{Nu}^+$, 3 elimination arrows)',
              },
            },
            {
              label: { zh: '四面体氧负离子中间体', en: 'Tetrahedral Oxyanion Intermediate' },
              detail: {
                zh: '中央碳变为四面体，同时连着 $\\text{O}^-$、$-\\text{Cl}$ 与带正电的亲核基团（如 $-\\text{NH}_3^+$）',
                en: 'Tetrahedral intermediate carries $\\text{O}^-$, $-\\text{Cl}$ and protonated nucleophile (e.g. $-\\text{NH}_3^+$)',
              },
            },
            {
              label: { zh: '重建 $\\text{C}=\\text{O}$ 并消除 $\\text{HCl}$', en: 'Reform $\\text{C}=\\text{O}$ & Eliminate $\\text{HCl}$' },
              detail: {
                zh: '$\\text{O}^-$ 孤对回落重建双键，$\\text{C}-\\text{Cl}$ 断离 $\\text{Cl}^-$，同时 $\\text{N}-\\text{H}/\\text{O}-\\text{H}$ 完成 {{term:deprotonation}} 放出 $\\text{H}^+$',
                en: '$\\text{O}^-$ lone pair reforms $\\text{C}=\\text{O}$, $\\text{Cl}^-$ leaves, and {{term:deprotonation}} releases $\\text{H}^+$',
              },
            },
          ],
        },
        {
          type: 'definition',
          id: 'def-chlorine-hydrolysis',
          term: 'Relative Ease of Hydrolysis: Acyl Chlorides > Chloroalkanes > Chlorobenzene (+ Extension: (Chloromethyl)benzene)',
          symbol: '\\text{RCOCl} > \\text{RCl} > \\text{C}_6\\text{H}_5\\text{Cl}',
          en: 'Acyl chlorides hydrolyse vigorously with cold water because the carbonyl carbon is bonded to two electronegative atoms (O and Cl), making it strongly delta-positive and highly susceptible to nucleophilic attack via addition-elimination. Simple chloroalkanes require refluxing with NaOH(aq) because the carbon carries a smaller delta-positive charge. Chlorobenzene does not undergo hydrolysis with NaOH(aq) because a lone pair on the Cl atom overlaps and delocalises into the benzene pi-system, giving the C-Cl bond partial double-bond character that makes it much stronger and harder to break. [Extension beyond CIE 33.3.4 core three classes: (Chloromethyl)benzene (C6H5CH2Cl) sits between RCOCl and RCl, hydrolysing rapidly with aqueous AgNO3 because the side-chain C-Cl bond breaks to form a stabilised benzylic carbocation (C6H5CH2+) whose positive charge delocalises into the ring.]',
          zh: '**CIE 33.3.4 核心三类**：{{term:acyl-chloride|Acyl chloride}} 遇冷水即剧烈 {{term:hydrolysis}}，因羰基碳连有强电负性 $\\text{O}$ 与 $\\text{Cl}$，带极强 $\\delta^+$，迅速经 {{term:nucleophilic-addition-elimination}} 反应；普通 chloroalkane 碳 $\\delta^+$ 较弱，需与 $\\text{NaOH(aq)}$ 回流；chlorobenzene 不与 $\\text{NaOH(aq)}$ 水解，因 $\\text{Cl}$ 孤对电子离域入苯环 {{term:delocalised-pi-system}}，赋予 $\\text{C}-\\text{Cl}$ 键**部分双键性质（partial double-bond character）**而极难断裂。**[拓展 · CIE 33.3.4 不作必考要求]**：**(chloromethyl)benzene**（$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$）速率介于酰氯与氯代烷之间（遇 $\\text{AgNO}_3(\\text{aq})$ 室温立现白色 $\\text{AgCl}$ 沉淀），因侧链 $\\text{C}-\\text{Cl}$ 断裂生成正电荷离域入环的稳定 {{term:benzylic-position|benzylic}} {{term:carbocation}}（$\\text{C}_6\\text{H}_5\\text{CH}_2^+$）。',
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
            zh: '若比较 acyl bromide（$\\text{RCOBr}$）与 {{term:acyl-chloride}}（$\\text{RCOCl}$），$\\text{RCOBr}$ {{term:hydrolysis}} 更快，因 $\\text{C}-\\text{Br}$ 键能弱于 $\\text{C}-\\text{Cl}$；对比同分异构体 $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$ 与环氯代甲苯，加入 $\\text{AgNO}_3(\\text{aq})$ 只有侧链氯会立即析出白色 $\\text{AgCl}$。',
            en: 'Acyl bromides hydrolyse even faster than acyl chlorides owing to the weaker $\\text{C}-\\text{Br}$ bond. Between isomers $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$ and ring-substituted chloromethylbenzene, only the side-chain chloride gives an immediate white $\\text{AgCl}$ precipitate with aqueous $\\text{AgNO}_3$.',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '含氯有机物 {{term:hydrolysis|Hydrolysis}} 活性对照（CIE 33.3.4 核心三类 + 苄基氯拓展）',
            en: 'Hydrolysis Reactivity: CIE 33.3.4 Core Three Classes (+ Benzylic Extension)',
          },
          columns: [
            {
              title: { zh: 'Acyl Chloride', en: 'Acyl Chloride' },
              subtitle: { zh: '$\\text{RCOCl}$ · 剧烈水解', en: '$\\text{RCOCl}$ · Vigorous' },
              tone: 'accent',
              points: [
                { zh: '冷水即瞬间 {{term:hydrolysis}}，释放白雾 $\\text{HCl}$。', en: 'Instant violent hydrolysis in cold water ($\\text{HCl}$ fumes).' },
                { zh: '羰基碳同时连 $\\text{O}$ 与 $\\text{Cl}$，带最强 $\\delta^+$。', en: 'Carbonyl C bonded to $\\text{O}$ & $\\text{Cl}$ (largest $\\delta^+$).' },
                { zh: '机理：{{term:nucleophilic-addition-elimination}}。', en: 'Mechanism: {{term:nucleophilic-addition-elimination}}.' },
              ],
            },
            {
              title: { zh: '(Chloromethyl)benzene [拓展]', en: '(Chloromethyl)benzene [Extension]' },
              subtitle: { zh: '$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$ · 拓展对比（CIE 33.3.4 不作必考要求）', en: '$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$ · Extension (beyond CIE 33.3.4)' },
              tone: 'ok',
              points: [
                { zh: '室温遇 $\\text{AgNO}_3(\\text{aq})$ 立即析出白色 $\\text{AgCl}$ 沉淀。', en: 'Immediate white $\\text{AgCl}$ ppt with $\\text{AgNO}_3(\\text{aq})$.' },
                { zh: '侧链 $\\text{Cl}$ 不与环共轭；断键形成环稳定的 {{term:benzylic-position|benzylic}} {{term:carbocation}}（$\\text{C}_6\\text{H}_5\\text{CH}_2^+$）。', en: 'Side-chain $\\text{C}-\\text{Cl}$ cleaves to ring-stabilised $\\text{C}_6\\text{H}_5\\text{CH}_2^+$.' },
                { zh: '活性远高于普通伯氯代烷与惰性 chlorobenzene。', en: 'Far faster than primary $\\text{RCl}$ and inert $\\text{C}_6\\text{H}_5\\text{Cl}$.' },
              ],
            },
            {
              title: { zh: 'Chloroalkane', en: 'Chloroalkane' },
              subtitle: { zh: '$\\text{RCl}$ · 缓慢水解', en: '$\\text{RCl}$ · Slow' },
              tone: 'cool',
              points: [
                { zh: '需与 $\\text{NaOH(aq)}$ 回流；温热 $\\text{AgNO}_3$ 慢出沉淀。', en: 'Requires warm/reflux $\\text{NaOH(aq)}$; slow $\\text{AgCl}$ ppt.' },
                { zh: '碳仅连一个 $-\\text{Cl}$，$\\delta^+$ 较弱。', en: 'Modest $\\delta^+$ from a single $-\\text{Cl}$ substituent.' },
                { zh: '机理：{{term:nucleophilic-substitution}}（$\\text{S}_\\text{N}2 / \\text{S}_\\text{N}1$）。', en: 'Mechanism: {{term:nucleophilic-substitution}}.' },
              ],
            },
            {
              title: { zh: 'Chlorobenzene', en: 'Chlorobenzene' },
              subtitle: { zh: '$\\text{C}_6\\text{H}_5\\text{Cl}$ · 惰性不水解', en: '$\\text{C}_6\\text{H}_5\\text{Cl}$ · Inert' },
              tone: 'neutral',
              points: [
                { zh: '与 $\\text{NaOH(aq)}$ 回流或 $\\text{AgNO}_3$ 均无反应。', en: 'No hydrolysis with refluxing $\\text{NaOH(aq)}$ or $\\text{AgNO}_3$.' },
                { zh: '$\\text{Cl}$ 孤对电子离域入苯环 {{term:delocalised-pi-system}}。', en: '$\\text{Cl}$ lone pair delocalises into benzene $\\pi$ ring.' },
                { zh: '$\\text{C}-\\text{Cl}$ 具 **partial double-bond character**，键强难断且环排斥 $\\text{OH}^-$。', en: '**Partial double-bond character** strengthens $\\text{C}-\\text{Cl}$.' },
              ],
            },
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '表 15.3 · {{term:acyl-chloride|Acyl Chloride}}（以 $\\text{CH}_3\\text{COCl}$ 为例）的五类 {{term:nucleophilic-addition-elimination}} 反应',
            en: 'Table 15.3 · Five Nucleophilic Addition–Elimination Reactions of Ethanoyl Chloride',
          },
          headers: [
            { zh: '{{term:nucleophile|Nucleophile}}', en: 'Nucleophile' },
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
              { zh: '{{term:carboxylic-acid|Carboxylic acid}}（室温冷水剧烈 {{term:hydrolysis}}，白雾 $\\text{HCl}$）', en: 'Carboxylic acid (vigorous with cold water, steamy $\\text{HCl}$ fumes)' },
            ],
            [
              { zh: '醇 $\\text{C}_2\\text{H}_5\\text{OH}$', en: 'Alcohol $\\text{C}_2\\text{H}_5\\text{OH}$' },
              {
                zh: '$\\text{CH}_3\\text{COCl} + \\text{C}_2\\text{H}_5\\text{OH} \\rightarrow \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{HCl}$',
                en: '$\\text{CH}_3\\text{COCl} + \\text{C}_2\\text{H}_5\\text{OH} \\rightarrow \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{HCl}$',
              },
              { zh: '**Ethyl ethanoate**（$\\text{CH}_3\\text{COOC}_2\\text{H}_5$，酯；室温，快速且不可逆的 {{term:esterification}}，CIE 32.1.1 / 33.2.1(a)）', en: '**Ethyl ethanoate** ($\\text{CH}_3\\text{COOC}_2\\text{H}_5$, ester; room temperature, rapid and irreversible, CIE 32.1.1 / 33.2.1(a))' },
            ],
            [
              { zh: '中性或碱性 {{term:phenol}}（$\\text{C}_6\\text{H}_5\\text{OH}$ / $\\text{C}_6\\text{H}_5\\text{O}^-$）', en: 'Neutral or alkaline {{term:phenol}}' },
              {
                zh: '$\\text{CH}_3\\text{COCl} + \\text{C}_6\\text{H}_5\\text{OH} \\rightarrow \\text{CH}_3\\text{COOC}_6\\text{H}_5 + \\text{HCl}$（碱中得 $+ \\text{NaCl}$）',
                en: '$\\text{CH}_3\\text{COCl} + \\text{C}_6\\text{H}_5\\text{OH} \\rightarrow \\text{CH}_3\\text{COOC}_6\\text{H}_5 + \\text{HCl}$ (alkaline: $+ \\text{NaCl}$)',
              },
              { zh: 'Phenyl ester（中性 {{term:phenol}} 室温即可缓慢反应放白雾 $\\text{HCl}$；加入 $\\text{NaOH(aq)}$ 转为 {{term:phenoxide-ion}} 后反应更快，是讲义标准加速路线）', en: 'Phenyl ester (neutral {{term:phenol}} reacts slowly at r.t. releasing steamy $\\text{HCl}$; adding $\\text{NaOH(aq)}$ to form the {{term:phenoxide-ion}} reacts much faster and is the standard accelerated route)' },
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
              { zh: '伯胺 $\\text{CH}_3\\text{NH}_2$ / 仲胺 $(\\text{CH}_3)_2\\text{NH}$', en: '$1^\\circ$ amine $\\text{CH}_3\\text{NH}_2$ / $2^\\circ$ amine $(\\text{CH}_3)_2\\text{NH}$' },
              {
                zh: '伯胺：$\\text{CH}_3\\text{COCl} + 2\\text{CH}_3\\text{NH}_2 \\rightarrow \\text{CH}_3\\text{CONHCH}_3 + \\text{CH}_3\\text{NH}_3^+\\text{Cl}^-$；仲胺：$\\text{CH}_3\\text{COCl} + 2(\\text{CH}_3)_2\\text{NH} \\rightarrow \\text{CH}_3\\text{CON}(\\text{CH}_3)_2 + (\\text{CH}_3)_2\\text{NH}_2^+\\text{Cl}^-$',
                en: '$1^\\circ$: $\\text{CH}_3\\text{COCl} + 2\\text{CH}_3\\text{NH}_2 \\rightarrow \\text{CH}_3\\text{CONHCH}_3 + \\text{CH}_3\\text{NH}_3^+\\text{Cl}^-$; $2^\\circ$: $\\text{CH}_3\\text{COCl} + 2(\\text{CH}_3)_2\\text{NH} \\rightarrow \\text{CH}_3\\text{CON}(\\text{CH}_3)_2 + (\\text{CH}_3)_2\\text{NH}_2^+\\text{Cl}^-$',
              },
              { zh: '不过量胺放白雾 $\\text{HCl(g)}$；过量胺生成白色铵盐烟雾（也可用温和弱碱 **$\\text{CH}_3\\text{COONa(aq)}$** 中和 $\\text{HCl}$：$\\text{CH}_3\\text{COO}^- + \\text{H}^+ \\to \\text{CH}_3\\text{COOH}$，避免强碱 $\\text{NaOH}$ 引发 {{term:hydrolysis}}）；叔胺 $\\text{R}_3\\text{N}$ 无 $\\text{N–H}$ 键不能成 {{term:amide}}', en: 'Limited amine releases steamy $\\text{HCl(g)}$; excess amine yields white ammonium salt smoke (or use mild **$\\text{CH}_3\\text{COONa(aq)}$** to scavenge $\\text{HCl}$ without hydrolysis); $3^\\circ$ amines cannot form amides' },
            ],
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '速查表 · 芳香羧酸、取代酚与 {{term:acyl-chloride|Acyl Chlorides}} 系统 IUPAC 命名（CIE 29.1）',
            en: 'Reference · Systematic IUPAC Naming of Aromatic Acids, Substituted Phenols & Acyl Chlorides (CIE 29.1)',
          },
          headers: [
            { zh: '化合物类别', en: 'Compound Class' },
            { zh: 'IUPAC 命名与编号规则', en: 'IUPAC Naming & Numbering Rule' },
            { zh: 'CIE 典型实例', en: 'CIE Examples' },
          ],
          rows: [
            [
              { zh: '芳香 {{term:carboxylic-acid|Carboxylic Acids}}', en: 'Aromatic {{term:carboxylic-acid|Carboxylic Acids}}' },
              {
                zh: '以 `-benzoic acid` 为母体，连 $-\\text{COOH}$ 的环碳固定为 **C-1**；其余取代基（`nitro-`、`hydroxy-`、`chloro-` 等）按字母序作前缀并取最小位号',
                en: 'Use the `-benzoic acid` stem with the $-\\text{COOH}$ ring carbon fixed as **C-1**; list other groups (`nitro-`, `hydroxy-`, `chloro-`) alphabetically with lowest locants',
              },
              {
                zh: '**3-nitrobenzoic acid**（$\\text{3-O}_2\\text{NC}_6\\text{H}_4\\text{COOH}$）、**4-hydroxybenzoic acid**（$\\text{4-HOC}_6\\text{H}_4\\text{COOH}$）、**2-hydroxybenzoic acid**（salicylic acid）',
                en: '**3-nitrobenzoic acid** ($\\text{3-O}_2\\text{NC}_6\\text{H}_4\\text{COOH}$), **4-hydroxybenzoic acid** ($\\text{4-HOC}_6\\text{H}_4\\text{COOH}$), **2-hydroxybenzoic acid** (salicylic acid)',
              },
            ],
            [
              { zh: '取代 {{term:phenol|Phenols}}', en: 'Substituted {{term:phenol|Phenols}}' },
              {
                zh: '当 $-\\text{OH}$ 为最高优先官能团时以 `-phenol` 为母体，连 $-\\text{OH}$ 的环碳定为 **C-1**；多取代标全数字位号（若含 $-\\text{COOH}$ 则改用前缀 `hydroxy-`）',
                en: 'Use `-phenol` as stem when $-\\text{OH}$ is highest priority (C-1 on the $-\\text{OH}$ carbon) with full numeric locants; use prefix `hydroxy-` if $-\\text{COOH}$ is present',
              },
              {
                zh: '**2-nitrophenol**、**4-nitrophenol**、**2,4,6-tribromophenol**（$\\text{2,4,6-Br}_3\\text{C}_6\\text{H}_2\\text{OH}$）',
                en: '**2-nitrophenol**, **4-nitrophenol**, **2,4,6-tribromophenol** ($\\text{2,4,6-Br}_3\\text{C}_6\\text{H}_2\\text{OH}$)',
              },
            ],
            [
              { zh: '{{term:acyl-chloride|Acyl Chlorides}}（$\\text{RCOCl}$）', en: '{{term:acyl-chloride|Acyl Chlorides}} ($\\text{RCOCl}$)' },
              {
                zh: '将对应 {{term:carboxylic-acid}} 词尾 `-ic acid` 替换为 **`-oyl chloride`**，羰基碳固定为 **C-1** 编号',
                en: 'Replace `-ic acid` in the parent {{term:carboxylic-acid}} name with **`-oyl chloride`**, numbering from the carbonyl carbon as **C-1**',
              },
              {
                zh: '**ethanoyl chloride**（$\\text{CH}_3\\text{COCl}$）、**propanoyl chloride**（$\\text{CH}_3\\text{CH}_2\\text{COCl}$）、**benzoyl chloride**（$\\text{C}_6\\text{H}_5\\text{COCl}$）',
                en: '**ethanoyl chloride** ($\\text{CH}_3\\text{COCl}$), **propanoyl chloride** ($\\text{CH}_3\\text{CH}_2\\text{COCl}$), **benzoyl chloride** ($\\text{C}_6\\text{H}_5\\text{COCl}$)',
              },
            ],
          ],
        },
        {
          type: 'lab',
          labId: 'acyl-mechanism',
          caption: {
            zh: '分步播放 {{term:acyl-chloride}}（$\\text{RCOCl}$）与 $\\text{H}_2\\text{O}$、$\\text{ROH}$、$\\text{NH}_3$ 及伯胺的 {{term:nucleophilic-addition-elimination}} 弯箭头动画，观察四面体中间体与三条消除弯箭头，并对比含氯化合物的 {{term:hydrolysis}} 速率。',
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
              label: { zh: 'Step 1：先把 {{term:carboxylic-acid}} 活化成 {{term:acyl-chloride}}', en: 'Step 1: Convert benzoic acid to benzoyl chloride' },
              explanation: {
                zh: '{{term:phenol|Phenol}} 氧孤对电子离域进苯环，作为 {{term:nucleophile}} 太弱，没法和 {{term:carboxylic-acid}} 直接 {{term:esterification}}。先用 $\\text{SOCl}_2$（或 $\\text{PCl}_5$）把 benzoic acid 变成高活性的 benzoyl chloride。',
                en: 'Because the oxygen lone pair in phenol delocalises into the ring, phenol is too weak a nucleophile to esterify carboxylic acids directly. First convert benzoic acid to benzoyl chloride using $\\text{SOCl}_2$.',
              },
              mathTex: '\\text{C}_6\\text{H}_5\\text{COOH} + \\text{SOCl}_2 \\rightarrow \\text{C}_6\\text{H}_5\\text{COCl} + \\text{SO}_2 + \\text{HCl}',
            },
            {
              label: { zh: 'Step 2：把 {{term:phenol}} 转为 {{term:phenoxide-ion}} 后再反应', en: 'Step 2: React benzoyl chloride with alkaline phenol' },
              explanation: {
                zh: '用 $\\text{NaOH(aq)}$ 把 {{term:phenol}} 转为更强 {{term:nucleophile}} —— {{term:phenoxide-ion}}（$\\text{C}_6\\text{H}_5\\text{O}^-$），再与 benzoyl chloride 迅速发生 {{term:nucleophilic-addition-elimination}}。',
                en: 'Deprotonate phenol with $\\text{NaOH(aq)}$ to generate the stronger nucleophile $\\text{C}_6\\text{H}_5\\text{O}^-$, then react with benzoyl chloride.',
              },
              mathTex: '\\text{C}_6\\text{H}_5\\text{COCl} + \\text{C}_6\\text{H}_5\\text{O}^-\\text{Na}^+ \\rightarrow \\text{C}_6\\text{H}_5\\text{COOC}_6\\text{H}_5 + \\text{NaCl}',
            },
          ],
          finalAnswer: {
            zh: 'Step 1：$\\text{SOCl}_2$ 制 $\\text{C}_6\\text{H}_5\\text{COCl}$；Step 2：将 {{term:phenol}} 溶于 $\\text{NaOH(aq)}$ 生成 {{term:phenoxide-ion}} 与之反应。',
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
            zh: '{{term:phenol|Phenol}} 羟基酸性弱于碳酸，所以 $\\text{Na}_2\\text{CO}_3$ 只中和 $-\\text{COOH}$；而强碱 $\\text{NaOH}$ 和金属 $\\text{Na}$ 能同时与 $-\\text{COOH}$ 及酚 $-\\text{OH}$ 反应，两者都生成二钠盐。',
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
        zh: '理清胺与 {{term:amide}} 的 {{term:basicity}} 排序和四大合成路线，串通 {{term:phenylamine}} 的 {{term:halogenation|bromination}}、低温 {{term:diazotisation}}（$<10\\,^\\circ\\text{C}$）与 {{term:azo-coupling}} 制备 {{term:azo-dye}}，以及 {{term:amide}} 的中性本质与酸碱 {{term:hydrolysis}}。',
        en: 'Compare amine and amide basicities, master the four amine synthesis routes, phenylamine diazotisation (<10 °C) and azo dye coupling, and acid/alkaline amide hydrolysis.',
      },
      estimatedMinutes: 35,
      blocks: [
        {
          type: 'definition',
          id: 'def-basicity-order',
          term: 'Relative Basicities: Diethylamine (2°) > Ethylamine (1°) > Ammonia > Phenylamine > Ethanamide',
          symbol: '\\text{R}_2\\text{NH} > \\text{RNH}_2 > \\text{NH}_3 > \\text{ArNH}_2 > \\text{RCONH}_2',
          en: 'Amines are classified as primary (RNH2), secondary (R2NH), or tertiary (R3N) by the number of organic groups bonded to N. Basicity depends on the availability of the N lone pair to accept a proton (quantified by a higher pKa of the conjugate acid). Diethylamine (2°) is more basic than ethylamine (1°) because two electron-donating (+I) ethyl groups push even more electron density onto N. Ethylamine is stronger than ammonia (+I ethyl group). Phenylamine is weaker than ammonia because the N lone pair delocalises into the benzene pi-ring. Amides (ethanamide) are neutral because the N lone pair delocalises strongly into the electron-withdrawing C=O group.',
          zh: '胺按 N 上所连烃基数目分为**伯胺（$1^\\circ, \\text{RNH}_2$）、仲胺（$2^\\circ, \\text{R}_2\\text{NH}$）与叔胺（$3^\\circ, \\text{R}_3\\text{N}$）**。{{term:basicity|Basicity}} 取决于 N 孤对电子结合 $\\text{H}^+$ 的能力（用**共轭酸的 $\\text{p}K_a$** 衡量：共轭酸 $\\text{p}K_a$ 越大、碱性越强）。Diethylamine（$2^\\circ$，双乙基 $+I$ {{term:inductive-effect}}）强于 ethylamine（$1^\\circ$，单乙基 $+I$），均强于 $\\text{NH}_3$；{{term:phenylamine}} 弱于 $\\text{NH}_3$（孤对离域入苯环 {{term:delocalised-pi-system}}）；{{term:amide}} 呈中性（孤对强离域至 $\\text{C}=\\text{O}$）。',
          keywords: [
            'availability of the lone pair',
            'accept a proton',
            'positive inductive effect',
            'two electron-donating',
            'increasing electron density on N',
            'delocalised into the benzene pi-ring',
            'electron-withdrawing C=O',
          ],
          examNote: {
            zh: '① CIE 共轭酸 $\\text{p}K_a$ 参考：$\\text{Et}_2\\text{NH}_2^+\\ (11.0) > \\text{EtNH}_3^+\\ (10.7) > \\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_3^+\\ (9.33) \\approx \\text{NH}_4^+\\ (9.25) > \\text{C}_6\\text{H}_5\\text{NH}_3^+\\ (4.6) > \\text{CH}_3\\text{CONH}_3^+\\ (\\approx -0.5)$。气相（纯 $+I$）呈 $3^\\circ > 2^\\circ > 1^\\circ$；水溶液中 $3^\\circ$ 叔胺因 {{term:steric-hindrance}} 削弱 $\\text{R}_3\\text{NH}^+$ 水合，变为 **$2^\\circ > 1^\\circ > 3^\\circ$（甲基系）**或 **$2^\\circ > 3^\\circ > 1^\\circ$（乙基系）**——CIE 主考 $2^\\circ > 1^\\circ > \\text{NH}_3 > \\text{ArNH}_2 > \\text{amide}$。② **胺为何可作 {{term:nucleophile}}（CIE 1 分标答）**：**`lone pair of electrons on the N atom can be donated`**（向缺电子碳原子提供孤对电子形成共价/配位键）。③ **成盐与碱液游离回收**：$\\text{RNH}_2 + \\text{HCl} \\to \\text{RNH}_3^+\\text{Cl}^-$（水溶性离子盐）；加碱回收游离胺：$\\text{RNH}_3^+\\text{Cl}^- + \\text{NaOH} \\to \\text{RNH}_2 + \\text{NaCl} + \\text{H}_2\\text{O}$。',
            en: '(1) Conjugate-acid $\\text{p}K_a$ scale: $\\text{Et}_2\\text{NH}_2^+\\ (11.0) > \\text{EtNH}_3^+\\ (10.7) > \\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_3^+\\ (9.33) \\approx \\text{NH}_4^+\\ (9.25) > \\text{C}_6\\text{H}_5\\text{NH}_3^+\\ (4.6) > \\text{CH}_3\\text{CONH}_3^+\\ (\\approx -0.5)$. In the gas phase (pure $+I$), $3^\\circ > 2^\\circ > 1^\\circ$; in aqueous solution, {{term:steric-hindrance}} reduces hydration of $\\text{R}_3\\text{NH}^+$, giving **$2^\\circ > 1^\\circ > 3^\\circ$ (methyl series)** or **$2^\\circ > 3^\\circ > 1^\\circ$ (ethyl series)**—CIE focuses on $2^\\circ > 1^\\circ > \\text{NH}_3 > \\text{ArNH}_2 > \\text{amide}$. (2) **Why amines act as nucleophiles (CIE 1-mark phrase)**: **`lone pair of electrons on the N atom can be donated`** to an electron-deficient carbon. (3) **Salt formation & recovery**: $\\text{RNH}_2 + \\text{HCl} \\to \\text{RNH}_3^+\\text{Cl}^-$; regenerate the free amine with alkali: $\\text{RNH}_3^+\\text{Cl}^- + \\text{NaOH} \\to \\text{RNH}_2 + \\text{NaCl} + \\text{H}_2\\text{O}$.',
          },
        },
        {
          type: 'table',
          caption: {
            zh: '速查表 · 胺的系统命名（注：CIE p. 47 不要求命名仲胺/叔胺，下列 $2^\\circ/3^\\circ$ 名称仅作识别参考）与胺盐萃取回收',
            en: 'Reference · Amine Nomenclature (Note: CIE p. 47 does not require naming 2°/3° amines — shown for recognition/reference) & Amine Salt Recovery',
          },
          headers: [
            { zh: '结构简式与类别', en: 'Formula & Class' },
            { zh: 'IUPAC 名称（含 CIE 范围）', en: 'IUPAC Name (with CIE Scope)' },
            { zh: '命名要点与 {{term:amide}} 对照', en: 'Rule & Contrast with Amides' },
          ],
          rows: [
            [
              { zh: '$\\text{CH}_3\\text{NH}_2$（$1^\\circ$ 伯胺）', en: '$\\text{CH}_3\\text{NH}_2$ ($1^\\circ$ amine)' },
              { zh: '**methylamine**（或 methanamine · CIE 必考）', en: '**methylamine** (or methanamine · CIE core)' },
              {
                zh: '简单伯胺可用 `alkyl + amine`；对照无取代 {{term:amide}} 用 `-amide` 后缀（如 **ethanamide** $\\text{CH}_3\\text{CONH}_2$）',
                en: 'Simple $1^\\circ$ amines use `alkyl + amine`; unsubstituted {{term:amide|amides}} end in `-amide` (e.g. **ethanamide**, $\\text{CH}_3\\text{CONH}_2$)',
              },
            ],
            [
              { zh: '$(\\text{CH}_3)_2\\text{NH}$（$2^\\circ$ 仲胺）', en: '$(\\text{CH}_3)_2\\text{NH}$ ($2^\\circ$ amine)' },
              { zh: '**dimethylamine**（或 $N$-methylmethanamine · *参考，CIE p. 47 不考命名*）', en: '**dimethylamine** (or $N$-methylmethanamine · *reference; naming not required by CIE p. 47*)' },
              {
                zh: '两个相同烃基可用 `di-` 前缀；仍为 `-amine`（不含羰基）',
                en: 'Identical alkyl groups take `di-` ahead of `-amine` (no carbonyl group)',
              },
            ],
            [
              { zh: '$(\\text{CH}_3)_3\\text{N}$（$3^\\circ$ 叔胺）', en: '$(\\text{CH}_3)_3\\text{N}$ ($3^\\circ$ amine)' },
              { zh: '**trimethylamine**（或 $N,N$-dimethylmethanamine · *参考，CIE p. 47 不考命名*）', en: '**trimethylamine** (or $N,N$-dimethylmethanamine · *reference; naming not required by CIE p. 47*)' },
              {
                zh: '三个相同烃基用 `tri-` 前缀；N 上无 $\\text{N–H}$ 键，不能与 {{term:acyl-chloride}} 生成 {{term:amide}}',
                en: 'Three identical groups take `tri-`; lacks an $\\text{N–H}$ bond so cannot form an {{term:amide}} with {{term:acyl-chloride|acyl chlorides}}',
              },
            ],
            [
              { zh: '$\\text{CH}_3\\text{NHCH}_2\\text{CH}_3$（$2^\\circ$ 混烃胺）', en: '$\\text{CH}_3\\text{NHCH}_2\\text{CH}_3$ (unsymmetrical $2^\\circ$)' },
              { zh: '**$N$-methylethanamine**（*参考，CIE p. 47 不考命名*）', en: '**$N$-methylethanamine** (*reference; naming not required by CIE p. 47*)' },
              {
                zh: '选**最长碳链**作母体 `-ethanamine`，其余连在 N 上的基团标 `$N$-`；对照 {{term:amide}} 固定以含 $\\text{C}=\\text{O}$ 的酰基链为母体（如 **$N$-methylethanamide** $\\text{CH}_3\\text{CONHCH}_3$）',
                en: 'Longest carbon chain forms the `-ethanamine` stem and other groups on N take `$N$-`; contrast {{term:amide|amides}}, where the $\\text{C}=\\text{O}$ acyl chain always sets the `-amide` stem (e.g. **$N$-methylethanamide**, $\\text{CH}_3\\text{CONHCH}_3$)',
              },
            ],
            [
              { zh: '$(\\text{CH}_3)_2\\text{NC}_2\\text{H}_5$（$3^\\circ$ 混烃胺）', en: '$(\\text{CH}_3)_2\\text{NC}_2\\text{H}_5$ (unsymmetrical $3^\\circ$)' },
              { zh: '**$N,N$-dimethylethanamine**（*参考，CIE p. 47 不考命名*）', en: '**$N,N$-dimethylethanamine** (*reference; naming not required by CIE p. 47*)' },
              {
                zh: '两个较短取代基标为 `$N,N$-dimethyl-`，后缀仍为 `-amine`；对照含羰基的 **$N,N$-dimethylethanamide** $\\text{CH}_3\\text{CON}(\\text{CH}_3)_2$',
                en: 'Shorter substituents on N take `$N,N$-dimethyl-` with `-amine`; contrast carbonyl-containing **$N,N$-dimethylethanamide** ($\\text{CH}_3\\text{CON}(\\text{CH}_3)_2$)',
              },
            ],
            [
              { zh: '胺盐回收与酸碱萃取', en: 'Amine salt recovery & acid–base extraction' },
              {
                zh: '$\\text{RNH}_3^+\\text{Cl}^- + \\text{NaOH} \\rightarrow \\text{RNH}_2 + \\text{NaCl} + \\text{H}_2\\text{O}$',
                en: '$\\text{RNH}_3^+\\text{Cl}^- + \\text{NaOH} \\rightarrow \\text{RNH}_2 + \\text{NaCl} + \\text{H}_2\\text{O}$',
              },
              {
                zh: '先加稀 $\\text{HCl}$ 使胺成水溶性盐 $\\text{RNH}_3^+\\text{Cl}^-$ 进入水层（与不溶中性有机物分离），再向水层加过量 $\\text{NaOH(aq)}$ 中和游离并再生纯胺 $\\text{RNH}_2$',
                en: 'Dilute $\\text{HCl}$ converts the amine into water-soluble $\\text{RNH}_3^+\\text{Cl}^-$ to extract it into the aqueous layer away from neutral organics; excess $\\text{NaOH(aq)}$ then regenerates the free amine $\\text{RNH}_2$',
              },
            ],
          ],
        },
        {
          type: 'compare',
          heading: {
            zh: '含氮化合物 {{term:basicity|Basicity}} 阶梯对照',
            en: 'Basicity Ladder Across Nitrogen Functional Groups',
          },
          columns: [
            {
              title: { zh: 'Aliphatic Alkylamines ($2^\\circ, 1^\\circ, 3^\\circ$)', en: 'Aliphatic Alkylamines ($2^\\circ, 1^\\circ, 3^\\circ$)' },
              subtitle: { zh: '$\\text{Et}_2\\text{NH}\\,(11.0) > \\text{EtNH}_2\\,(10.7)$ · 最强梯队', en: '$\\text{Et}_2\\text{NH}\\,(11.0) > \\text{EtNH}_2\\,(10.7)$ · Strongest' },
              tone: 'ok',
              points: [
                { zh: '烷基发挥 $+I$ {{term:inductive-effect}} 推电子，升高 N 孤对电子密度，最易接受 $\\text{H}^+$（$2^\\circ$ 双烷基推电子强于 $1^\\circ$）。', en: '$+I$ {{term:inductive-effect}} of alkyl groups increases N lone-pair density, making proton acceptance easiest ($2^\\circ > 1^\\circ$).' },
                { zh: '**$3^\\circ$ 叔胺 $\\text{R}_3\\text{N}$ 定位**：气相（纯 $+I$）为 $3^\\circ > 2^\\circ > 1^\\circ$；水溶液中 {{term:steric-hindrance}} 削弱 $\\text{R}_3\\text{NH}^+$ 水合，呈 $2^\\circ > 1^\\circ > 3^\\circ$（甲基系）或 $2^\\circ > 3^\\circ > 1^\\circ$（乙基系）。CIE 主考 $2^\\circ > 1^\\circ > \\text{NH}_3 > \\text{ArNH}_2 > \\text{amide}$。', en: '**$3^\\circ$ amines ($\\text{R}_3\\text{N}$)**: gas phase follows $3^\\circ > 2^\\circ > 1^\\circ$ (pure $+I$), while aqueous {{term:steric-hindrance}} reduces $\\text{R}_3\\text{NH}^+$ hydration, giving $2^\\circ > 1^\\circ > 3^\\circ$ (methyl) or $2^\\circ > 3^\\circ > 1^\\circ$ (ethyl); CIE focuses on $2^\\circ > 1^\\circ > \\text{NH}_3 > \\text{ArNH}_2 > \\text{amide}$.' },
              ],
            },
            {
              title: { zh: 'Benzylamine & Ammonia', en: 'Benzylamine & Ammonia' },
              subtitle: { zh: '$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2\\,(9.33) \\approx \\text{NH}_3\\,(9.25)$ · 基准梯队', en: '$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2\\,(9.33) \\approx \\text{NH}_3\\,(9.25)$ · Benchmark' },
              tone: 'cool',
              points: [
                { zh: '**Benzylamine（共轭酸 $\\text{p}K_a \\approx 9.33$）**：$-\\text{CH}_2-$ 隔断 N 孤对与苯环共轭，但 $sp^2$ 苯环微弱 $-I$ 抵消了部分推电子效应，故**仅略强于 $\\text{NH}_3$（$9.25$），明显弱于脂肪胺 $\\text{EtNH}_2 / \\text{Et}_2\\text{NH}$**。', en: '**Benzylamine (conjugate acid $\\text{p}K_a \\approx 9.33$)**: $-\\text{CH}_2-$ insulates the N lone pair from the ring, yet the ring’s weak $-I$ leaves it **only slightly stronger than $\\text{NH}_3$ ($9.25$)** and well below aliphatic $\\text{EtNH}_2 / \\text{Et}_2\\text{NH}$.' },
                { zh: '**$\\text{NH}_3$（$9.25$）**：N 孤对电子局域存在，既无烷基 $+I$ 也无芳环离域，作为 {{term:basicity}} 基准。', en: '**$\\text{NH}_3$ ($9.25$)**: localised N lone pair with neither alkyl $+I$ nor ring delocalisation—serves as the {{term:basicity}} benchmark.' },
              ],
            },
            {
              title: { zh: 'Phenylamine', en: 'Phenylamine' },
              subtitle: { zh: '$\\text{C}_6\\text{H}_5\\text{NH}_2$ · 较弱', en: '$\\text{C}_6\\text{H}_5\\text{NH}_2$ · Weaker' },
              tone: 'accent',
              points: [
                { zh: 'N 孤对电子重叠离域进入苯环 {{term:delocalised-pi-system}}。', en: 'N lone pair overlaps and delocalises into benzene $\\pi$ ring.' },
                { zh: '结合 $\\text{H}^+$ 能力下降，却显著活化了苯环。', en: 'Less available to accept $\\text{H}^+$, while activating the ring.' },
              ],
            },
            {
              title: { zh: 'Amides', en: 'Amides' },
              subtitle: { zh: '$\\text{RCONH}_2$ · 中性', en: '$\\text{RCONH}_2$ · Neutral' },
              tone: 'neutral',
              points: [
                { zh: 'N 孤对电子强烈离域至强吸电子的 $\\text{C}=\\text{O}$ 羰基。', en: 'N lone pair strongly delocalised into electron-withdrawing $\\text{C}=\\text{O}$.' },
                { zh: '几乎不接受质子，水溶液呈中性。', en: 'Virtually non-basic; neutral in aqueous solution.' },
              ],
            },
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '表 15.4 · 伯/仲/叔胺合成路线、配平 [H] 方程与腈 {{term:hydrolysis}} 制 {{term:carboxylic-acid}}',
            en: 'Table 15.4 · Synthesis of 1°, 2° & 3° Amines, Balanced [H] Equations & Nitrile Hydrolysis',
          },
          headers: [
            { zh: '起始原料与目标', en: 'Starting Material & Target' },
            { zh: '试剂、条件与配平方程', en: 'Reagents, Conditions & Equation' },
            { zh: '机理与 CIE 必考点', en: 'Mechanism & Exam Cue' },
          ],
          rows: [
            [
              { zh: '$\\text{R–X} \\to 1^\\circ$ 伯胺（及 oxirane 开环）', en: '$\\text{R–X} \\to 1^\\circ$ amine (plus oxirane ring opening)' },
              {
                zh: '**过量**乙醇氨溶液（excess ethanolic $\\text{NH}_3$），密闭加压加热；{{term:nucleophilic-substitution}} 经 **$\\text{R–NH}_3^+$ 中间体**再 {{term:deprotonation}}',
                en: '**Excess** ethanolic $\\text{NH}_3$, heat under pressure; $\\text{S}_\\text{N}2$ via **$\\text{R–NH}_3^+$ intermediate** followed by deprotonation',
              },
              {
                zh: '**过量 $\\text{NH}_3$ 双重作用**：① 中和 $\\text{HCl} \\to \\text{NH}_4\\text{Cl}$；② 抑制 {{term:polyalkylation}} 生成 $2^\\circ/3^\\circ$ 胺乃至**季铵盐 $\\text{R}_4\\text{N}^+\\text{X}^-$**。同样适用于 $\\text{NH}_3$ 亲核开环 oxirane（$\\to \\text{H}_3\\text{N}^+\\text{CH}_2\\text{CH}_2\\text{O}^- \\to$ 2-aminoethanol，过量 $\\text{NH}_3$ 抑制副产 diethanolamine）',
                en: '**Two roles of excess $\\text{NH}_3$**: (1) neutralises $\\text{HCl}$; (2) suppresses polyalkylation up to **quaternary ammonium salt $\\text{R}_4\\text{N}^+\\text{X}^-$**. Same $\\text{S}_\\text{N}2$ logic applies to oxirane ring-opening ($\\to$ 2-aminoethanol, using excess $\\text{NH}_3$ to limit diethanolamine)',
              },
            ],
            [
              { zh: '$\\text{R}^1\\text{–X} + 1^\\circ/2^\\circ$ 胺 $\\to 2^\\circ/3^\\circ$ 胺', en: '$\\text{R}^1\\text{–X} + 1^\\circ/2^\\circ$ amine $\\to 2^\\circ/3^\\circ$ amine' },
              {
                zh: '乙醇中加压加热：$\\text{C}_2\\text{H}_5\\text{NH}_2 + \\text{C}_2\\text{H}_5\\text{Br} \\to (\\text{C}_2\\text{H}_5)_2\\text{NH} + \\text{HBr}$（过量伯胺中和 $\\text{HBr}$：$2\\text{C}_2\\text{H}_5\\text{NH}_2 + \\text{C}_2\\text{H}_5\\text{Br} \\to (\\text{C}_2\\text{H}_5)_2\\text{NH} + \\text{C}_2\\text{H}_5\\text{NH}_3^+\\text{Br}^-$）',
                en: 'Ethanol, heat under pressure: $\\text{C}_2\\text{H}_5\\text{NH}_2 + \\text{C}_2\\text{H}_5\\text{Br} \\to (\\text{C}_2\\text{H}_5)_2\\text{NH} + \\text{HBr}$ (excess $1^\\circ$ amine neutralises $\\text{HBr}$: $2\\text{C}_2\\text{H}_5\\text{NH}_2 + \\text{C}_2\\text{H}_5\\text{Br} \\to (\\text{C}_2\\text{H}_5)_2\\text{NH} + \\text{C}_2\\text{H}_5\\text{NH}_3^+\\text{Br}^-$)',
              },
              {
                zh: '**逆合成芳基卤限制**：制 $\\text{C}_6\\text{H}_5\\text{NHC}_2\\text{H}_5$ 须选 **$\\text{C}_2\\text{H}_5\\text{Cl} + \\text{C}_6\\text{H}_5\\text{NH}_2$**（因为 chlorobenzene 惰性不发生 {{term:nucleophilic-substitution}}）',
                en: '**Aryl-halide retrosynthesis rule**: make $\\text{Ph–NH–Et}$ from **$\\text{EtCl} + \\text{PhNH}_2$** (inert $\\text{PhCl}$ fails $\\text{S}_\\text{N}2$)',
              },
            ],
            [
              { zh: 'Nitrile $\\text{R–CN} \\to 1^\\circ$ 胺 或 $-\\text{COOH}$', en: 'Nitrile $\\text{R–CN} \\to 1^\\circ$ amine or $-\\text{COOH}$' },
              {
                zh: '还原：$\\text{RCN} + 4[\\text{H}] \\to \\text{RCH}_2\\text{NH}_2$（**$\\text{LiAlH}_4$/dry ether 后加 $\\text{H}_2\\text{O}$**，或 **$\\text{H}_2 / \\text{Ni}$ 加热加压**）；**酸 {{term:hydrolysis}}**：$\\text{RCN} + 2\\text{H}_2\\text{O} + \\text{H}^+ \\xrightarrow{\\text{dil. HCl, reflux}} \\text{RCOOH} + \\text{NH}_4^+$',
                en: 'Reduction: $\\text{RCN} + 4[\\text{H}] \\to \\text{RCH}_2\\text{NH}_2$ (**$\\text{LiAlH}_4$/dry ether then $\\text{H}_2\\text{O}$**, or **$\\text{H}_2 / \\text{Ni}$, heat & high pressure**); **Acid hydrolysis**: $\\text{RCN} + 2\\text{H}_2\\text{O} + \\text{H}^+ \\to \\text{RCOOH} + \\text{NH}_4^+$',
              },
              {
                zh: '配合 $\\text{R–X} \\xrightarrow{\\text{KCN/EtOH}} \\text{RCN}$ 或氰醇增碳 $+1$；$\\text{LiAlH}_4$ 后处理加 $\\text{H}_2\\text{O}$（避免加酸质子化胺）；对照**保碳链路线**：$\\text{RCOOH} \\xrightarrow{\\text{SOCl}_2} \\text{RCOCl} \\xrightarrow{\\text{NH}_3} \\text{RCONH}_2 \\xrightarrow{\\text{LiAlH}_4} \\text{RCH}_2\\text{NH}_2$',
                en: 'Extends chain by $+1$ C via $\\text{KCN/EtOH}$; quench $\\text{LiAlH}_4$ with $\\text{H}_2\\text{O}$ (acid protonates amine). Contrast **same-carbon route**: $\\text{RCOOH} \\xrightarrow{\\text{SOCl}_2} \\text{RCOCl} \\xrightarrow{\\text{NH}_3} \\text{RCONH}_2 \\xrightarrow{\\text{LiAlH}_4} \\text{RCH}_2\\text{NH}_2$',
              },
            ],
            [
              { zh: '{{term:amide|Amide}} / $N$-、$N,N$-取代酰胺 $\\to 1^\\circ / 2^\\circ / 3^\\circ$ 胺', en: 'Amide / $N$- & $N,N$-amide $\\to 1^\\circ / 2^\\circ / 3^\\circ$ amine' },
              {
                zh: '$\\text{LiAlH}_4$ / dry ether 后加 $\\text{H}_2\\text{O}$：$\\text{RCONR}^\\prime\\text{R}^{\\prime\\prime} + 4[\\text{H}] \\to \\text{RCH}_2\\text{NR}^\\prime\\text{R}^{\\prime\\prime} + \\text{H}_2\\text{O}$',
                en: '$\\text{LiAlH}_4$ in dry ether then $\\text{H}_2\\text{O}$: $\\text{RCONR}^\\prime\\text{R}^{\\prime\\prime} + 4[\\text{H}] \\to \\text{RCH}_2\\text{NR}^\\prime\\text{R}^{\\prime\\prime} + \\text{H}_2\\text{O}$',
              },
              {
                zh: '把 $\\text{C}=\\text{O}$ 还原成 $-\\text{CH}_2-$，可纯净合成 $1^\\circ$、$2^\\circ$（如 $\\text{EtNHCOCH}_3 \\to \\text{Et}_2\\text{NH}$）与 **$3^\\circ$ 叔胺**，完全避开 {{term:polyalkylation}}',
                en: 'Converts $\\text{C}=\\text{O} \\to -\\text{CH}_2-$ to cleanly prepare $1^\\circ$, $2^\\circ$ and **$3^\\circ$ tertiary amines** free from polyalkylation',
              },
            ],
            [
              { zh: 'Nitrobenzene $\\to$ {{term:phenylamine|Phenylamine}}', en: 'Nitrobenzene $\\to$ Phenylamine' },
              {
                zh: '(i) **Sn + conc. HCl** 回流；(ii) 过量 $\\text{NaOH(aq)}$：$\\text{C}_6\\text{H}_5\\text{NO}_2 + 6[\\text{H}] \\to \\text{C}_6\\text{H}_5\\text{NH}_2 + 2\\text{H}_2\\text{O}$',
                en: '(i) **Sn + conc. HCl** reflux; (ii) excess $\\text{NaOH(aq)}$: $\\text{C}_6\\text{H}_5\\text{NO}_2 + 6[\\text{H}] \\to \\text{C}_6\\text{H}_5\\text{NH}_2 + 2\\text{H}_2\\text{O}$',
              },
              {
                zh: '酸中先生成 $\\text{C}_6\\text{H}_5\\text{NH}_3^+\\text{Cl}^-$，加碱后才游离出中性 {{term:phenylamine}}',
                en: 'Acidic step yields $\\text{C}_6\\text{H}_5\\text{NH}_3^+\\text{Cl}^-$; $\\text{NaOH(aq)}$ releases free {{term:phenylamine}}',
              },
            ],
          ],
        },
        {
          type: 'table',
          caption: {
            zh: '表 15.4B · 还原剂 {{term:chemoselectivity}} 对照（$\\text{LiAlH}_4$ vs $\\text{NaBH}_4$ vs $\\text{H}_2/\\text{Ni}$ vs $\\text{Sn/HCl}$）',
            en: 'Table 15.4B · {{term:chemoselectivity|Chemoselectivity}} Matrix of Reducing Agents ($\\text{LiAlH}_4$, $\\text{NaBH}_4$, $\\text{H}_2/\\text{Ni}$ & $\\text{Sn/HCl}$)',
          },
          headers: [
            { zh: '还原剂 / 底物', en: 'Reducing Agent / Target' },
            { zh: '可还原的官能团', en: 'Groups Reduced' },
            { zh: '保留不动的官能团与多官能团实例', en: 'Untouched Groups & Multifunctional Example' },
          ],
          rows: [
            [
              { zh: '$\\text{LiAlH}_4$ / dry ether（最强）', en: '$\\text{LiAlH}_4$ / dry ether (strongest)' },
              { zh: '醛、酮、**{{term:carboxylic-acid}}**、**酯**、**{{term:amide}}**、**腈**', en: 'Aldehydes, ketones, **$-\\text{COOH}$**, **esters**, **amides**, **nitriles**' },
              { zh: '保留 $\\text{C}=\\text{C}$、苯环、真正醚键（$\\text{R–O–R}^\\prime$，如 $\\text{Ar–OCH}_3$）与 {{term:phenol}}；例：Asp $\\to \\text{HOCH}_2\\text{CH(NH}_2)\\text{CH}_2\\text{CH}_2\\text{OH}$，马尿酸 $\\text{PhCONHCH}_2\\text{COOH} \\to \\text{PhCH}_2\\text{NHCH}_2\\text{CH}_2\\text{OH}$，辣椒素仅还原 {{term:amide}} $\\text{C}=\\text{O}$ 保留 $\\text{C}=\\text{C}$/酚/醚', en: 'Leaves $\\text{C}=\\text{C}$, ring, true ethers ($\\text{R–O–R}^\\prime$, e.g. $\\text{Ar–OCH}_3$) & phenol intact; e.g. Asp $\\to$ diol, hippuric acid $\\to \\text{PhCH}_2\\text{NHCH}_2\\text{CH}_2\\text{OH}$, capsaicin reduces amide only' },
            ],
            [
              { zh: '$\\text{NaBH}_4(\\text{aq / EtOH})$（温和）', en: '$\\text{NaBH}_4(\\text{aq / EtOH})$ (mild)' },
              { zh: '仅还原**醛**、**酮**', en: '**Aldehydes** & **ketones** only' },
              { zh: '保留 $-\\text{COOH}$、酯、{{term:amide}}、腈、$-\\text{NO}_2$ 与 $\\text{C}=\\text{C}$（如 $\\text{CH}_3\\text{COCOOH} \\to \\text{CH}_3\\text{CH(OH)COOH}$）', en: 'Leaves $-\\text{COOH}$, esters, amides, nitriles, $-\\text{NO}_2$ & $\\text{C}=\\text{C}$ untouched (e.g. $\\text{CH}_3\\text{COCOOH} \\to$ lactic acid)' },
            ],
            [
              { zh: '$\\text{H}_2 / \\text{Ni}$ 催化剂（加热加压）', en: '$\\text{H}_2 / \\text{Ni}$ catalyst (heat & pressure)' },
              { zh: '$\\text{C}=\\text{C}$、**腈**（$\\text{RCN} \\to \\text{RCH}_2\\text{NH}_2$）、**$-\\text{NO}_2$**、醛/酮', en: '$\\text{C}=\\text{C}$, **nitriles** ($\\to 1^\\circ$ amine), **$-\\text{NO}_2$**, aldehydes/ketones' },
              { zh: '保留**酯基**与 {{term:carboxylic-acid}}（如 $\\text{NC–CH}_2\\text{CH}_2\\text{COOC}_2\\text{H}_5$ 须选 $\\text{H}_2/\\text{Ni}$ 还原 $-\\text{CN}$ 并保住酯基，换 $\\text{LiAlH}_4$ 会把酯一起还原）', en: 'Leaves **esters** and $-\\text{COOH}$ intact (for $\\text{NC–CH}_2\\text{CH}_2\\text{COOC}_2\\text{H}_5$, choose $\\text{H}_2/\\text{Ni}$ because $\\text{LiAlH}_4$ would also reduce the ester)' },
            ],
            [
              { zh: '**Nitro（$-\\text{NO}_2 \\to -\\text{NH}_2$）**专项对比', en: '**Nitro ($-\\text{NO}_2 \\to -\\text{NH}_2$)** selectivity' },
              { zh: '✔ **$\\text{Sn / conc. HCl}$**（回流，后加 $\\text{NaOH}$）为 **CIE 标准试剂**；✔ **$\\text{H}_2 / \\text{Ni}$**（加热）亦可还原 $-\\text{NO}_2$（同时还原 $\\text{C}=\\text{C}$ 与 $-\\text{CN}$）', en: '✔ **$\\text{Sn / conc. HCl}$** (reflux, then $\\text{NaOH}$) is the **CIE standard**; ✔ **$\\text{H}_2 / \\text{Ni}$** (heat) also reduces $-\\text{NO}_2$ (alongside $\\text{C}=\\text{C}$ and $-\\text{CN}$)' },
              { zh: '✗ **$\\text{NaBH}_4$**：无反应；⚠ **$\\text{LiAlH}_4$**：非硝基苯的 CIE 标准试剂（会生成偶氮副产物而非纯净 {{term:phenylamine}} $\\text{PhNH}_2$）', en: '✗ **$\\text{NaBH}_4$**: no reaction; ⚠ **$\\text{LiAlH}_4$**: not CIE standard for nitrobenzene (forms azo side-products rather than clean {{term:phenylamine}}, $\\text{PhNH}_2$)' },
            ],
          ],
        },
        {
          type: 'prose',
          heading: {
            zh: '{{term:phenylamine|Phenylamine}} 的 {{term:diazotisation}}、制酚与 {{term:azo-dye}} 合成',
            en: 'Diazotisation, Conversion to Phenol & Azo Dye Coupling',
          },
          paragraphs: [
            {
              zh: '{{term:phenylamine|Phenylamine}}（$\\text{C}_6\\text{H}_5\\text{NH}_2$）既有超活泼的苯环，又能经 {{term:diazotisation}} 变成百变中间体 {{term:diazonium-salt}}，控温直接决定走向：',
              en: '{{term:phenylamine|Phenylamine}} ($\\text{C}_6\\text{H}_5\\text{NH}_2$) pairs a hyperactivated ring with {{term:diazotisation}}, where temperature decides what the {{term:diazonium-salt}} becomes:',
            },
          ],
          bullets: [
            {
              zh: '**溴水三取代（区分芳香胺 vs 脂肪胺）**：室温下使 $\\text{Br}_2(\\text{aq})$ 褪色并析出白色 2,4,6-tribromophenylamine 沉淀（脂肪胺如 propylamine 无此现象）。',
              en: '**Bromination (aryl vs alkyl amine test)**: decolourises $\\text{Br}_2(\\text{aq})$ at r.t. giving a white 2,4,6-tribromophenylamine precipitate (aliphatic amines show no reaction).',
            },
            {
              zh: '**冰浴两阶段 {{term:diazotisation}}（并记 `nitrous acid / nitric(III) acid`）**：控温 **$<10\\,^\\circ\\text{C}$**，先用 **sodium nitrite / sodium nitrate(III)**（$\\text{NaNO}_2$）与稀 $\\text{HCl}$ 现场制 **nitrous acid / nitric(III) acid（$\\text{HNO}_2$）**（$\\text{NaNO}_2 + \\text{HCl} \\to \\text{HNO}_2 + \\text{NaCl}$），再把 {{term:phenylamine}}（或取代苯胺）转化为 {{term:diazonium-salt}}（$\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$）。',
              en: '**Two-stage {{term:diazotisation}} (`nitrous acid / nitric(III) acid`, $<10\\,^\\circ\\text{C}$)**: generate **nitrous acid / nitric(III) acid ($\\text{HNO}_2$)** in situ from **sodium nitrite / sodium nitrate(III) ($\\text{NaNO}_2$)** and dil. $\\text{HCl}$ ($\\text{NaNO}_2 + \\text{HCl} \\to \\text{HNO}_2 + \\text{NaCl}$), then convert {{term:phenylamine}} into the {{term:diazonium-salt}} $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$.',
            },
            {
              zh: '**热解制 {{term:phenol}}（必考）与 {{term:sandmeyer-reaction}} [拓展 · CIE 9701 不作必考要求]**：水溶液加热（$>10\\,^\\circ\\text{C}$）经 {{term:nucleophilic-substitution}} / {{term:hydrolysis}} 放 $\\text{N}_2$ 得 {{term:phenol}}；*拓展延伸*：与 $\\text{CuCl}$ 微热得 chlorobenzene。',
              en: '**Thermal {{term:hydrolysis}} to {{term:phenol}} (core) & {{term:sandmeyer-reaction}} [Extension · beyond CIE 9701]**: warming in water ($>10\\,^\\circ\\text{C}$) gives {{term:phenol}} + $\\text{N}_2$ via {{term:nucleophilic-substitution}} / {{term:hydrolysis}}; *Extension*: warming with $\\text{CuCl}$ yields $\\text{C}_6\\text{H}_5\\text{Cl}$.',
            },
            {
              zh: '**[拓展 · CIE 9701 不作必考要求，供真题信息迁移] $\\text{I}^-$ 取代制 iodobenzene（2024 CIE 弯箭头机理）**：苯无法直接碘化，改走 $\\text{C}_6\\text{H}_5\\text{N}_2^+ + \\text{I}^- \\to \\text{C}_6\\text{H}_5\\text{I} + \\text{N}_2$——$\\text{I}^-$ 孤对进攻连 $-\\text{N}_2^+$ 的环碳，同时 $\\text{C–N}_2^+$ 键断向 N 释放极佳离去基 $\\text{N}_2$。',
              en: '**[Extension · beyond CIE 9701 core, unfamiliar-context application] $\\text{I}^-$ substitution to iodobenzene (2024 CIE curly arrows)**: since benzene cannot be iodinated directly, $\\text{I}^-$ lone pair attacks the $\\text{C–N}_2^+$ ring carbon while $\\text{C–N}$ breaks onto N, expelling $\\text{N}_2$ ($\\text{C}_6\\text{H}_5\\text{N}_2^+ + \\text{I}^- \\to \\text{C}_6\\text{H}_5\\text{I} + \\text{N}_2$).',
            },
            {
              zh: '**低温 {{term:azo-coupling}} 制备 {{term:azo-dye}}**：保持 **$<10\\,^\\circ\\text{C}$** 与碱性 {{term:phenol}} 或 **1-naphthol**（$-\\text{OH}$ 优先活化所连**环 1 的 C-2/C-4** 而非相邻环 2）在 4-位发生 {{term:electrophilic-substitution}}，生成含扩展共轭 $-\\text{N}=\\text{N}-$ 发色团的鲜艳 {{term:azo-dye}}。',
              en: '**Cold {{term:azo-coupling}} ($<10\\,^\\circ\\text{C}$)**: couples at C-4 of alkaline {{term:phenol}} or **1-naphthol** ($-\\text{OH}$ selectively activates **ring 1 at C-2/C-4** rather than ring 2) to form brightly coloured {{term:azo-dye|azo dyes}}.',
            },
            {
              zh: '**Paracetamol 与 Aspirin 经典药物路线**：{{term:phenol|Phenol}} $\\xrightarrow{\\text{dil. HNO}_3}$ 2-/4-nitrophenol 混合物，经水蒸气蒸馏（steam distillation）分离取出 **4-nitrophenol** $\\xrightarrow{\\text{Sn/conc. HCl, then NaOH}}$ 4-aminophenol $\\xrightarrow{\\text{CH}_3\\text{COCl}}$ paracetamol（选择性 $N$-酰基化）；salicylic acid + $\\text{CH}_3\\text{COCl}$ 得 aspirin。',
              en: '**Classic drug syntheses**: {{term:phenol}} $\\xrightarrow{\\text{dil. HNO}_3}$ 2-/4-nitrophenol mixture, separate **4-nitrophenol** by steam distillation $\\xrightarrow{\\text{Sn/conc. HCl, then NaOH}}$ 4-aminophenol $\\xrightarrow{\\text{CH}_3\\text{COCl}}$ paracetamol (selective $N$-acylation); salicylic acid + $\\text{CH}_3\\text{COCl}$ yields aspirin.',
            },
          ],
          takeaway: {
            zh: '记住 {{term:diazonium-salt}} 的核心走向：$<10\\,^\\circ\\text{C}$ 做 {{term:azo-coupling}} 成 {{term:azo-dye}}；$>10\\,^\\circ\\text{C}$ {{term:hydrolysis}} 制 {{term:phenol}}（拓展：加 $\\text{CuCl}$ / $\\text{KI}$ 放 $\\text{N}_2$ 得氯苯 / 碘苯）。',
            en: 'Core {{term:diazonium-salt}} routes: $<10\\,^\\circ\\text{C}$ for {{term:azo-coupling}} to {{term:azo-dye|azo dyes}}; warming in water gives {{term:phenol}} (Extension: $\\text{CuCl}$ / $\\text{KI}$ replaces $-\\text{N}_2^+$ with $-\\text{Cl}$ / $-\\text{I}$).',
          },
        },
        {
          type: 'callout',
          variant: 'key-rule',
          title: {
            zh: '{{term:amide|Amide}} 键为何呈平面构型？以及 $N$- / $N,N$-取代命名法',
            en: 'Why the Amide Linkage Is Planar & N- / N,N-Substituted Nomenclature',
          },
          body: {
            zh: '{{term:amide|Amide}} 官能团有两个常见得分点，抓住这两条就够了：',
            en: 'Two compact rules cover both structure and naming for {{term:amide|amides}}:',
          },
          points: [
            {
              zh: '**平面构型与旋转受阻**：$-\\text{CONH}-$ 中氮孤对电子与羰基 $\\text{C}=\\text{O}$ $\\pi$ 键发生 {{term:resonance-effect|resonance}} 离域，赋予 $\\text{C–N}$ 键 **partial double-bond character**，限制单键自由旋转并使 $\\text{O}=\\text{C–N–H}$ 处于同一平面。',
              en: '**Planarity & restricted rotation**: {{term:resonance-effect|Resonance}} delocalisation of the N lone pair into the $\\text{C}=\\text{O}$ $\\pi$ bond gives $\\text{C–N}$ **partial double-bond character**, locking $-\\text{CONH}-$ planar.',
            },
            {
              zh: '**$N$- / $N,N$- 命名规范**：连在 N 上的烃基作前缀标为 $N$- 或 $N,N$-，主链按含羰基的 {{term:carboxylic-acid}} 碳链命名（例：$\\text{CH}_3\\text{CONHCH}_2\\text{CH}_3$ 为 $N$-ethylethanamide，$\\text{CH}_3\\text{CON}(\\text{CH}_3)_2$ 为 $N,N$-dimethylethanamide）。',
              en: '**IUPAC naming**: prefix alkyl groups on N with $N$- or $N,N$- ahead of the acyl parent chain (e.g. $N$-ethylethanamide for $\\text{CH}_3\\text{CONHCH}_2\\text{CH}_3$, $N,N$-dimethylethanamide for $\\text{CH}_3\\text{CON}(\\text{CH}_3)_2$).',
            },
          ],
        },
        {
          type: 'flow',
          heading: {
            zh: '经典芳香合成主链：Benzene → {{term:azo-dye|Azo Dye}}',
            en: 'Signature Aromatic Chain: Benzene → Azo Dye',
          },
          steps: [
            {
              label: { zh: 'Benzene → Nitrobenzene', en: 'Benzene → Nitrobenzene' },
              detail: {
                zh: 'conc. $\\text{HNO}_3$ / conc. $\\text{H}_2\\text{SO}_4$，$50\\text{--}55\\,^\\circ\\text{C}$（{{term:nitration}}）',
                en: 'conc. $\\text{HNO}_3$ / conc. $\\text{H}_2\\text{SO}_4$, $50\\text{--}55\\,^\\circ\\text{C}$',
              },
            },
            {
              label: { zh: '→ {{term:phenylamine|Phenylamine}}', en: '→ Phenylamine' },
              detail: {
                zh: 'Sn + conc. $\\text{HCl}$ 回流，再加过量 $\\text{NaOH(aq)}$',
                en: 'Sn + conc. $\\text{HCl}$ reflux, then excess $\\text{NaOH(aq)}$',
              },
            },
            {
              label: { zh: '→ {{term:diazonium-salt|Diazonium Salt}}', en: '→ Diazonium Salt' },
              detail: {
                zh: '$\\text{NaNO}_2 + \\text{dil. HCl}$，冰浴 $<10\\,^\\circ\\text{C}$ 经 {{term:diazotisation}} 得 $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$',
                en: '$\\text{NaNO}_2 + \\text{dil. HCl}$, $<10\\,^\\circ\\text{C}$ gives $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$',
              },
            },
            {
              label: { zh: '→ {{term:azo-dye|Azo Dye}}', en: '→ Azo Dye' },
              detail: {
                zh: '冷 $\\text{NaOH(aq)}$ {{term:phenol}} 低温 {{term:azo-coupling}}（$<10\\,^\\circ\\text{C}$）；若加热 {{term:hydrolysis}} 则制 {{term:phenol}}',
                en: 'Couple with cold alkaline phenol ($<10\\,^\\circ\\text{C}$); warm with $\\text{H}_2\\text{O}$ for phenol',
              },
            },
          ],
        },
        {
          type: 'formula-band',
          items: [
            {
              label: { zh: 'Two-Stage Diazotisation (nitrous acid / nitric(III) acid, HNO₂, < 10 °C)', en: 'Two-Stage Diazotisation (nitrous acid / nitric(III) acid, HNO₂, < 10 °C)' },
              tex: '\\text{NaNO}_2 + \\text{HCl} \\rightarrow \\text{HNO}_2 + \\text{NaCl} \\qquad \\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{HNO}_2 + \\text{H}^+ \\xrightarrow{<10\\,^\\circ\\text{C}} \\text{C}_6\\text{H}_5\\text{N}_2^+ + 2\\text{H}_2\\text{O}',
            },
            {
              label: { zh: 'Diazonium Hydrolysis → Phenol', en: 'Hydrolysis to Phenol' },
              tex: '\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{H}_2\\text{O} \\xrightarrow{\\text{warm}} \\text{C}_6\\text{H}_5\\text{OH} + \\text{N}_2\\uparrow + \\text{HCl}',
            },
            {
              label: { zh: 'Amide Acid vs Alkaline Hydrolysis', en: 'Amide Acid vs Alkaline Hydrolysis' },
              tex: '\\text{RCONH}_2 + \\text{H}_2\\text{O} + \\text{H}^+ \\xrightarrow{\\text{reflux}} \\text{RCOOH} + \\text{NH}_4^+ \\qquad \\text{RCONH}_2 + \\text{OH}^- \\xrightarrow{\\text{reflux}} \\text{RCOO}^- + \\text{NH}_3\\uparrow',
              note: {
                zh: '{{term:amide|Amide}} 与 $\\text{NaOH(aq)}$ 加热 {{term:hydrolysis}} 会放出使湿润红色石蕊试纸变蓝的 $\\text{NH}_3$ 气体（若是 $N$-取代酰胺 $\\text{RCONHR}^\\prime$ 则释放伯胺 $\\text{R}^\\prime\\text{NH}_2$）。',
                en: 'Alkaline hydrolysis of unsubstituted amides liberates $\\text{NH}_3(g)$ (turns damp red litmus blue); $N$-substituted amides $\\text{RCONHR}^\\prime$ liberate $\\text{R}^\\prime\\text{NH}_2$ (or $\\text{R}^\\prime\\text{NH}_3^+$ in acid).',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: {
            zh: '{{term:amide|Amide}} 酸碱 {{term:hydrolysis|Hydrolysis}} 分步机理（呼应 15.2 加成–消除）',
            en: 'Step-by-Step Amide Hydrolysis Mechanism (Echoing 15.2 Addition–Elimination)',
          },
          body: {
            zh: '{{term:amide|Amide}} 因 N 孤对离域使 $\\text{C–N}$ 键稳定而需强酸或强碱回流，但骨架机理与 15.2 {{term:acyl-chloride}} 的 {{term:nucleophilic-addition-elimination}} 一脉相承：',
            en: 'Because N lone-pair delocalisation strengthens the $\\text{C–N}$ bond, {{term:amide|amides}} require reflux in strong acid or alkali, proceeding via a tetrahedral {{term:nucleophilic-addition-elimination}} pathway parallel to Section 15.2 {{term:acyl-chloride|acyl chlorides}}:',
          },
          points: [
            {
              zh: '**① 亲核进攻羰基碳**：酸性中先质子化羰基氧以增强 $\\text{C}^{\\delta+}$，再由弱 {{term:nucleophile}} $\\text{H}_2\\text{O}$ 进攻；碱性中直接由强 {{term:nucleophile}} $\\text{OH}^-$ 进攻 $\\text{C}^{\\delta+}=\\text{O}^{\\delta-}$，$\\text{C}=\\text{O}$ $\\pi$ 键断向氧。',
              en: '**1. Nucleophilic attack on carbonyl C**: in acid, protonation of carbonyl O activates $\\text{C}^{\\delta+}$ for attack by $\\text{H}_2\\text{O}$; in alkali, strong {{term:nucleophile}} $\\text{OH}^-$ attacks $\\text{C}^{\\delta+}=\\text{O}^{\\delta-}$ directly as the $\\pi$ bond breaks onto O.',
            },
            {
              zh: '**② 四面体中间体（Tetrahedral intermediate）**：中心碳由平面 $sp^2$ 转为四面体 $sp^3$，同时连有氧羟基/氧负离子与含氮基团（$-\\text{NH}_2$ 或 $-\\text{NHR}^\\prime$）。',
              en: '**2. Tetrahedral intermediate**: the carbonyl carbon converts from planar $sp^2$ to tetrahedral $sp^3$, bonded to the hydroxyl/oxyanion group and the amino group ($-\\text{NH}_2$ or $-\\text{NHR}^\\prime$).',
            },
            {
              zh: '**③ 重建 $\\text{C}=\\text{O}$ 并断裂 $\\text{C–N}$ 键**：氧孤对回落重建 $\\text{C}=\\text{O}$ 双键，同时 $\\text{C–N}$ 键断裂脱出含氮基团（酸性条件下先质子化为 $-\\text{NH}_3^+ / -\\text{NH}_2^+\\text{R}^\\prime$ 使离去更容易）。',
              en: '**3. Collapse of $\\text{C}=\\text{O}$ & $\\text{C–N}$ cleavage**: an oxygen lone pair reforms $\\text{C}=\\text{O}$, expelling the nitrogen group (protonated to $-\\text{NH}_3^+$ / $-\\text{NH}_2^+\\text{R}^\\prime$ in acid to make a better leaving group).',
            },
            {
              zh: '**④ 不可逆质子转移锁定终产物**：酸回流得中性 {{term:carboxylic-acid}} + 质子化铵盐（$\\text{NH}_4^+$ 或 $\\text{R}^\\prime\\text{NH}_3^+$）；碱回流得去质子化羧酸根 $\\text{RCOO}^-$ + 游离 $\\text{NH}_3$（或 $\\text{R}^\\prime\\text{NH}_2$），拉动反应不可逆趋向完全。',
              en: '**4. Irreversible proton transfer**: acid reflux locks products as neutral {{term:carboxylic-acid}} + $\\text{NH}_4^+$ (or $\\text{R}^\\prime\\text{NH}_3^+$); alkaline reflux locks products as $\\text{RCOO}^-$ + free $\\text{NH}_3$ (or $\\text{R}^\\prime\\text{NH}_2$), driving {{term:hydrolysis}} to completion.',
            },
          ],
        },
        {
          type: 'lab',
          labId: 'diazonium-azo',
          caption: {
            zh: '调节温度（$<10\\,^\\circ\\text{C}$ 冰浴 vs 加热）并切换底物，亲手演练 {{term:phenylamine}} 的 {{term:diazotisation}}、{{term:diazonium-salt}} 热解 {{term:hydrolysis}} 制 {{term:phenol}}，以及与碱性 {{term:phenol}} 经 {{term:azo-coupling}} 生成 $-\\text{N}=\\text{N}-$ 共轭 {{term:azo-dye}}。',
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
              label: { zh: 'Step 1：{{term:nitration|Nitration}} 制 Nitrobenzene', en: 'Step 1: Nitration' },
              explanation: {
                zh: 'Conc. $\\text{HNO}_3$ + conc. $\\text{H}_2\\text{SO}_4$，$50\\text{--}55\\,^\\circ\\text{C}$，得到 $\\text{C}_6\\text{H}_5\\text{NO}_2$。',
                en: 'Conc. $\\text{HNO}_3$ and conc. $\\text{H}_2\\text{SO}_4$ at $50\\text{--}55\\,^\\circ\\text{C}$ yields nitrobenzene.',
              },
            },
            {
              label: { zh: 'Step 2：还原制 {{term:phenylamine|Phenylamine}}', en: 'Step 2: Reduction' },
              explanation: {
                zh: 'Sn + conc. $\\text{HCl}$ 回流，随后加过量 $\\text{NaOH(aq)}$ 游离出 $\\text{C}_6\\text{H}_5\\text{NH}_2$。',
                en: 'Reflux with Sn and conc. $\\text{HCl}$, then add excess $\\text{NaOH(aq)}$ to liberate phenylamine.',
              },
            },
            {
              label: { zh: 'Step 3：冰浴 {{term:diazotisation}}（分作两份）', en: 'Step 3: Diazotisation (<10 °C)' },
              explanation: {
                zh: '加 $\\text{NaNO}_2(\\text{aq}) + \\text{dil. HCl}$ 并全程控温 **$<10\\,^\\circ\\text{C}$**，生成 {{term:diazonium-salt}} $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$。将此溶液分成两半。',
                en: 'Treat phenylamine with $\\text{NaNO}_2 + \\text{HCl}$ below $10\\,^\\circ\\text{C}$ to form $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$. Split into two portions.',
              },
            },
            {
              label: { zh: 'Step 4 & 5：一份热解制 {{term:phenol}}，再与另一份低温 {{term:azo-coupling}}', en: 'Steps 4 & 5: Hydrolyse one portion to phenol, then couple' },
              explanation: {
                zh: '把第一份 {{term:diazonium-salt}} 水溶液**加热**经 {{term:hydrolysis}} 制得 {{term:phenol}}，溶于冷 $\\text{NaOH(aq)}$ 形成 {{term:phenoxide-ion}}（$\\text{C}_6\\text{H}_5\\text{O}^-$）；再在 **$<10\\,^\\circ\\text{C}$** 下缓慢滴入第二份溶液发生对位 {{term:azo-coupling}}。注意在碱性 $\\text{NaOH(aq)}$ 中偶联染料以酚氧负离子 **${}^{-}\\text{O}-\\text{C}_6\\text{H}_4-\\text{N}=\\text{N}-\\text{C}_6\\text{H}_5$** 存在（同时生成 $\\text{H}_2\\text{O}$），随后酸化即得到中性酚形态的橙黄色 {{term:azo-dye}} **$\\text{HO}-\\text{C}_6\\text{H}_4-\\text{N}=\\text{N}-\\text{C}_6\\text{H}_5$**。',
                en: 'Warm portion 1 with water to form phenol and dissolve it in cold $\\text{NaOH(aq)}$ to generate $\\text{C}_6\\text{H}_5\\text{O}^-$. Add portion 2 of $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$ below $10\\,^\\circ\\text{C}$ to couple at C-4. In alkaline $\\text{NaOH(aq)}$ the coupled dye exists as the phenoxide ion **${}^{-}\\text{O}-\\text{C}_6\\text{H}_4-\\text{N}=\\text{N}-\\text{C}_6\\text{H}_5$** (plus $\\text{H}_2\\text{O}$), and acidification yields the neutral phenolic {{term:azo-dye}} **$\\text{HO}-\\text{C}_6\\text{H}_4-\\text{N}=\\text{N}-\\text{C}_6\\text{H}_5$**.',
              },
              mathTex: '\\text{C}_6\\text{H}_5\\text{N}_2^+ + \\text{C}_6\\text{H}_5\\text{O}^- + \\text{OH}^- \\xrightarrow{<10\\,^\\circ\\text{C}} {}^{-}\\text{O}-\\text{C}_6\\text{H}_4-\\text{N}=\\text{N}-\\text{C}_6\\text{H}_5 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{HO}-\\text{C}_6\\text{H}_4-\\text{N}=\\text{N}-\\text{C}_6\\text{H}_5',
            },
          ],
          finalAnswer: {
            zh: '控温口诀：{{term:nitration}} $50\\text{--}55\\,^\\circ\\text{C}$，{{term:diazotisation}} 与 {{term:azo-coupling}} 严守 $<10\\,^\\circ\\text{C}$，{{term:diazonium-salt}} 制 {{term:phenol}} 加热（$>10\\,^\\circ\\text{C}$）。',
            en: 'Key temperature controls: nitration $50\\text{--}55\\,^\\circ\\text{C}$, diazotisation and coupling $<10\\,^\\circ\\text{C}$, hydrolysis to phenol by warming.',
          },
        },
        {
          type: 'lab',
          labId: 'organic-synthesis',
          caption: {
            zh: '点击任意芳香族与含氮有机节点追踪转化路径，并切到 Paper 4 Synthesis Challenge 模式实战演练 4 条经典多步合成路线。',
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
                zh: '$\\text{CH}_3\\text{CH}_2\\text{COOH}$ 与 $\\text{CH}_3\\text{CH}_2\\text{NH}_3^+$（ethylammonium ion）',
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
            zh: '{{term:amide|Amide}} 键 $\\text{C}-\\text{N}$ 经 {{term:hydrolysis}} 断裂，生成 propanoic acid 与 ethylamine；在过量强酸里，具 {{term:basicity}} 的 ethylamine 会立刻质子化成 $\\text{CH}_3\\text{CH}_2\\text{NH}_3^+$！',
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
        zh: '看懂 {{term:amino-acid}} 的 {{term:zwitterion}} 缓冲方程，用 {{term:isoelectric-point}} 速判不同 pH 下的离子净电荷，并掌握 {{term:peptide-bond}} {{term:condensation-reaction|condensation}}、{{term:hydrolysis}} 与 {{term:electrophoresis}} 迁移规律。',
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
          zh: '{{term:zwitterion|Zwitterion}} 是同一分子内同时携带正电荷（$-\\text{NH}_3^+$）与负电荷（$-\\text{COO}^-$）、整体呈电中性的偶极离子（因此 {{term:amino-acid}} 是高熔点、易溶于水的离子晶体）。{{term:isoelectric-point|Isoelectric point}}（$\\text{p}I$）是指 {{term:amino-acid}} 或肽分子**总净电荷为零**（主要以 {{term:zwitterion}} 存在、在 {{term:electrophoresis}} 中停在原点）时的溶液 pH。',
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
            zh: '① 书写 {{term:amino-acid}} 水溶液缓冲方程时，一律从 **{{term:zwitterion}}** 出发：加酸质子化 $-\\text{COO}^-$，加碱令 $-\\text{NH}_3^+$ 发生 {{term:deprotonation}}。② **手性衔接（见 15.5）**：除 **glycine**（侧链 $\\text{R} = \\text{H}$，连有两个相同 $-\\text{H}$）外，其余所有天然蛋白质 $\\alpha$-{{term:amino-acid}} 的 $\\alpha$-碳均为 {{term:chiral-centre}} 并具 {{term:optical-activity}}。',
            en: '(1) Always write amino acid buffer equations starting from the zwitterion: added $\\text{H}^+$ protonates $-\\text{COO}^-$ and added $\\text{OH}^-$ deprotonates $-\\text{NH}_3^+$. (2) **Chirality link (see Section 15.5)**: **every proteinogenic $\\alpha$-amino acid except glycine** ($\\text{R} = \\text{H}$) has a chiral $\\alpha$-carbon ({{term:chiral-centre}}) and exhibits {{term:optical-activity}}.',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '$\\alpha$-{{term:amino-acid|Amino Acid}} 侧链分类、$\\text{p}I$ 区间与手性衔接',
            en: 'Side-Chain Classification of α-Amino Acids, pI Ranges & Chirality Link',
          },
          columns: [
            {
              title: { zh: '中性侧链（Neutral R）', en: 'Neutral Side Chains' },
              subtitle: { zh: 'Gly, Ala, Val, Ser, Asn · $\\text{p}I \\approx 5.4\\text{--}6.0$', en: 'Gly, Ala, Val, Ser, Asn · $\\text{p}I \\approx 5.4\\text{--}6.0$' },
              tone: 'cool',
              points: [
                {
                  zh: '侧链不含可电离酸碱基（如 $-\\text{H}$、$-\\text{CH}_3$、$-\\text{CH(CH}_3)_2$、醇 $-\\text{CH}_2\\text{OH}$、中性 {{term:amide}} $-\\text{CH}_2\\text{CONH}_2$）。',
                  en: 'Side chains carry no ionisable acid/base groups ($-\\text{H}$, $-\\text{CH}_3$, $-\\text{CH(CH}_3)_2$, $-\\text{CH}_2\\text{OH}$, neutral {{term:amide}} $-\\text{CH}_2\\text{CONH}_2$).',
                },
                {
                  zh: '$\\text{p}I = \\tfrac{1}{2}(\\text{p}K_{a1} + \\text{p}K_{a2})$，在 pH 6–7 附近主要呈电中性 {{term:zwitterion}}；除 **Gly** 外其余 $\\alpha$-碳均为 {{term:chiral-centre}}（见 15.5）。',
                  en: '$\\text{p}I = \\tfrac{1}{2}(\\text{p}K_{a1} + \\text{p}K_{a2})$, existing mainly as a neutral {{term:zwitterion}} near pH 6–7; every proteinogenic $\\alpha$-amino acid except **Gly** has a chiral $\\alpha$-carbon (Section 15.5).',
                },
              ],
            },
            {
              title: { zh: '酸性侧链（Acidic R）', en: 'Acidic Side Chains' },
              subtitle: { zh: 'Asp, Glu · $\\text{p}I \\approx 2.8\\text{--}3.2$', en: 'Asp, Glu · $\\text{p}I \\approx 2.8\\text{--}3.2$' },
              tone: 'accent',
              points: [
                {
                  zh: '侧链另含一个 $-\\text{COOH}$（Asp 为 $-\\text{CH}_2\\text{COOH}$，Glu 为 $-\\text{CH}_2\\text{CH}_2\\text{COOH}$）。',
                  en: 'Side chain carries an extra $-\\text{COOH}$ ($-\\text{CH}_2\\text{COOH}$ in Asp; $-\\text{CH}_2\\text{CH}_2\\text{COOH}$ in Glu).',
                },
                {
                  zh: '$\\text{p}I = \\tfrac{1}{2}(\\text{p}K_{a1} + \\text{p}K_{a2})$（两个羧基 $\\text{p}K_a$ 均值：**Asp 2.77、Glu 3.2**），在 pH 6–7 带 $-1$ 移向阳极（$+$）。',
                  en: '$\\text{p}I = \\tfrac{1}{2}(\\text{p}K_{a1} + \\text{p}K_{a2})$ (average of the two carboxyl $\\text{p}K_a$ values: **Asp 2.77, Glu 3.2**), migrating as $-1$ to the $+$ anode at pH 6–7.',
                },
              ],
            },
            {
              title: { zh: '碱性侧链（Basic R）', en: 'Basic Side Chains' },
              subtitle: { zh: 'Lys, Arg, His · $\\text{p}I \\approx 7.6\\text{--}10.8$', en: 'Lys, Arg, His · $\\text{p}I \\approx 7.6\\text{--}10.8$' },
              tone: 'ok',
              points: [
                {
                  zh: '侧链含可质子化的碱性含氮基团（如 Lys 的 $-(\\text{CH}_2)_4\\text{NH}_2$，以及 Arg、His 的含氮侧链）。',
                  en: 'Side chain carries a basic nitrogen group that accepts $\\text{H}^+$ (e.g. $-(\\text{CH}_2)_4\\text{NH}_2$ in Lys, plus Arg and His).',
                },
                {
                  zh: '$\\text{p}I = \\tfrac{1}{2}(\\text{p}K_{a2} + \\text{p}K_{a3})$（两个含氮基 $\\text{p}K_a$ 均值：**Lys 9.7**），在 pH 6–7 带 $+1$ 移向阴极（$-$）。',
                  en: '$\\text{p}I = \\tfrac{1}{2}(\\text{p}K_{a2} + \\text{p}K_{a3})$ (average of the two basic-group $\\text{p}K_a$ values: **Lys 9.7**), migrating as $+1$ to the $-$ cathode at pH 6–7.',
                },
              ],
            },
          ],
        },
        {
          type: 'formula-band',
          items: [
            {
              label: { zh: 'Buffering Added Acid', en: 'Buffering Added Acid' },
              tex: '\\text{H}_3\\text{N}^+\\text{CH(R)COO}^- + \\text{H}^+ \\rightarrow \\text{H}_3\\text{N}^+\\text{CH(R)COOH}',
            },
            {
              label: { zh: 'Buffering Added Alkali', en: 'Buffering Added Alkali' },
              tex: '\\text{H}_3\\text{N}^+\\text{CH(R)COO}^- + \\text{OH}^- \\rightarrow \\text{H}_2\\text{NCH(R)COO}^- + \\text{H}_2\\text{O}',
            },
            {
              label: { zh: 'Electrophoresis Setup & Migration Rule', en: 'Electrophoresis Setup & Migration Rule' },
              tex: '\\text{pH} < \\text{p}I \\Rightarrow q > 0\\;(\\to -\\text{ cathode}) \\qquad \\text{pH} > \\text{p}I \\Rightarrow q < 0\\;(\\to +\\text{ anode})',
              note: {
                zh: '{{term:electrophoresis|Electrophoresis}} 装置四要素（注：CIE 34.4.3 明文不考装置组装作图，仅理解原理）：浸有缓冲液的凝胶/滤纸 + 直流电源 + 正负电极 + 点样原点；迁移速率 $\\propto |q|/M_r$。**先看题图电极正负**：部分真题会把 **`+` 放在左、`-` 放在右**，按题图标注判左右方向！',
                en: '4 setup elements (note: CIE 34.4.3 does not test assembling the apparatus; conceptual understanding only): buffer-soaked gel/paper, DC supply, +/− electrodes, origin spot; speed $\\propto |q|/M_r$. **Always check electrode polarity on the exam diagram** (some papers place `+` on the left and `−` on the right).',
              },
            },
          ],
        },
        {
          type: 'prose',
          heading: {
            zh: '{{term:peptide-bond|Peptide Bond}} 形成、序列异构与逐级 {{term:deprotonation}}',
            en: 'Peptide Bond Formation, Sequence Isomers & Hydrolysis',
          },
          paragraphs: [
            {
              zh: '两个或三个 {{term:amino-acid}} 经 {{term:condensation-reaction}} 脱去 $\\text{H}_2\\text{O}$，相连形成的平面 {{term:amide}} 键就是 {{term:peptide-bond}}（$-\\text{CONH}-$），分别形成二肽（dipeptide）与三肽（tripeptide，CIE 34.4.2）：',
              en: 'Two or three {{term:amino-acid|amino acids}} link via {{term:condensation-reaction|condensation reactions}} (losing $\\text{H}_2\\text{O}$) to form planar {{term:amide}} linkages called {{term:peptide-bond|peptide bonds}} ($-\\text{CONH}-$), giving dipeptides and tripeptides (CIE 34.4.2):',
            },
          ],
          bullets: [
            {
              zh: '**{{term:condensation-reaction|Condensation}} 递进与二肽序列异构**：{{term:amino-acid|Amino acids}} 经 {{term:condensation-reaction}}（addition–elimination）依次长成 `dipeptide → tripeptide → polypeptide → protein`；两种不同残基可拼出两种不同二肽异构体（Ala–Phe vs Phe–Ala）。',
              en: '**{{term:condensation-reaction|Condensation}} & dipeptide sequence isomers**: {{term:amino-acid|amino acids}} join via {{term:condensation-reaction}} (`addition–elimination`) into `dipeptide → tripeptide → polypeptide → protein`, giving two distinct dipeptide isomers for two different residues (Ala–Phe vs Phe–Ala).',
            },
            {
              zh: '**三肽（Tripeptides，CIE 34.4.2 必考）**：3 分子 {{term:amino-acid}} 缩合脱去 **$2\\,\\text{H}_2\\text{O}$** 并形成 **2 个** $-\\text{CONH}-$ {{term:peptide-bond}}——例如 glycine、alanine、serine 按 N 端 $\\to$ C 端缩合得 **Gly–Ala–Ser**（$\\text{H}_2\\text{NCH}_2\\text{CONHCH(CH}_3)\\text{CONHCH(CH}_2\\text{OH)COOH}$）。**三肽序列异构数**：3 种不同氨基酸可构成 **$3! = 6$ 种**不同三肽；若由 2 个相同与 1 个不同氨基酸组成（如 2 Gly + 1 Ala），则构成 **3 种**三肽（Gly–Gly–Ala、Gly–Ala–Gly、Ala–Gly–Gly）。',
              en: '**Tripeptides (CIE 34.4.2)**: condensation of 3 {{term:amino-acid|amino acids}} eliminates **$2\\,\\text{H}_2\\text{O}$** and forms **2** $-\\text{CONH}-$ {{term:peptide-bond|peptide bonds}}—for example, **Gly–Ala–Ser** ($\\text{H}_2\\text{NCH}_2\\text{CONHCH(CH}_3)\\text{CONHCH(CH}_2\\text{OH)COOH}$). **Sequence isomers**: 3 different amino acids form **$3! = 6$** distinct tripeptides; 2 of one amino acid plus 1 of another (e.g. 2 Gly + 1 Ala) form **3** tripeptides (Gly–Gly–Ala, Gly–Ala–Gly, Ala–Gly–Gly).',
            },
            {
              zh: '**指定序列按 N 端 $\\to$ C 端连接（如 Ser–Lys）**：固定**左 N 端为 Ser、右 C 端为 Lys**——由 Ser 的 $-\\text{COOH}$ 与 Lys 的 **$\\alpha\\text{-NH}_2$** 缩合得到 **Ser–Lys（$\\text{C}_9\\text{H}_{19}\\text{N}_3\\text{O}_4$）**，保留 Lys 侧链 $-(\\text{CH}_2)_4\\text{NH}_2$ 游离（可用两单体分子式相加减 $\\text{H}_2\\text{O}$ 快速验算）。',
              en: '**Directed N $\\to$ C dipeptide rule (e.g. Ser–Lys)**: place **Ser at the N-terminus (left)** and **Lys at the C-terminus (right)**—condensing Ser’s $-\\text{COOH}$ with Lys’s **$\\alpha\\text{-NH}_2$** to give **Ser–Lys ($\\text{C}_9\\text{H}_{19}\\text{N}_3\\text{O}_4$)** while leaving Lys’s side-chain $-(\\text{CH}_2)_4\\text{NH}_2$ free.',
            },
            {
              zh: '**全展开画法与酸碱彻底 {{term:hydrolysis}}**：遇到 “peptide functional group displayed” 时，把 $-\\text{C}(=\\text{O})-\\text{N}(\\text{H})-$ 每根共价键都画出来。用 $6\\text{ mol dm}^{-3}\\;\\text{HCl}$ 回流 $24\\text{ h}$ 做酸 {{term:hydrolysis}} 得质子化阳离子（$-\\text{NH}_3^+ / -\\text{COOH}$），碱 {{term:hydrolysis}} 得去质子阴离子（$-\\text{NH}_2 / -\\text{COO}^-$）。',
              en: '**Displayed bond & complete {{term:hydrolysis}}**: when asked to display the {{term:peptide-bond}}, show every bond of $-\\text{C}(=\\text{O})-\\text{N}(\\text{H})-$. Acid {{term:hydrolysis}} ($6\\text{ mol dm}^{-3}\\;\\text{HCl}$, $24\\text{ h}$ reflux) yields $-\\text{NH}_3^+ / -\\text{COOH}$; alkaline hydrolysis yields $-\\text{NH}_2 / -\\text{COO}^-$.',
            },
            {
              zh: '**酸性 {{term:amino-acid}}（Glu / Asp）前两步 {{term:deprotonation}} 与 $\\text{p}I$ 公式**：受邻近 $-\\text{NH}_3^+$ 强 $-I$ {{term:inductive-effect}} 影响，Glu/Asp **先脱 $\\alpha\\text{-COOH}$**（$\\text{p}K_{a1} \\approx 2.2$），**再脱侧链 $-\\text{COOH}$**（$\\text{p}K_{a2} \\approx 3.7\\text{–}4.3$）。在 $\\text{pH} = \\text{p}K_{a1} \\approx 2.2$ 时仅有半数 $\\alpha\\text{-COOH}$ 去质子化（净电荷约 $+0.5$，并非 $0$）；电中性 {{term:zwitterion}} 主导于 $\\text{p}K_{a1}$ 与 $\\text{p}K_{a2}$ 之间，满足 **$\\text{p}I = (\\text{p}K_{a1} + \\text{p}K_{a2})/2$**（因此 **Glu $\\text{p}I \\approx 3.2$**、**Asp $\\text{p}I \\approx 2.77$**；中性 Gly 同样按 $(2.3+9.6)/2 \\approx 6.0$；碱性氨基酸如 Lys 则取两个含氮基均值 **$\\text{p}I = (\\text{p}K_{a2} + \\text{p}K_{a3})/2 \\approx 9.7$**）。',
              en: '**Acidic {{term:amino-acid|amino acids}} (Glu / Asp) — stepwise {{term:deprotonation}} & $\\text{p}I$ formula**: Because adjacent $-\\text{NH}_3^+$ exerts a strong $-I$ {{term:inductive-effect}}, Glu/Asp deprotonate **$\\alpha\\text{-COOH}$ first** ($\\text{p}K_{a1} \\approx 2.2$), then **side-chain $-\\text{COOH}$** ($\\text{p}K_{a2} \\approx 3.7\\text{–}4.3$). At $\\text{pH} = \\text{p}K_{a1} \\approx 2.2$, only half of $\\alpha\\text{-COOH}$ is deprotonated (net charge $\\approx +0.5$, not $0$); the neutral {{term:zwitterion}} dominates between $\\text{p}K_{a1}$ and $\\text{p}K_{a2}$ with **$\\text{p}I = (\\text{p}K_{a1} + \\text{p}K_{a2})/2$** (**Glu $\\text{p}I \\approx 3.2$**, **Asp $\\text{p}I \\approx 2.77$**; neutral Gly gives $(2.3+9.6)/2 \\approx 6.0$; basic amino acids like Lys use **$\\text{p}I = (\\text{p}K_{a2} + \\text{p}K_{a3})/2 \\approx 9.7$**).',
            },
            {
              zh: '**Glu / Asp 在 pH 6–14 与碱性 Lys 的四态阶梯**：Glu/Asp 在 pH 6–9 主导态为 **${}^{-}\\text{OOC}-(\\text{CH}_2)_n-\\text{CH}(\\text{NH}_3^+)-\\text{COO}^-$（$-1$ 价）**；$\\alpha\\text{-NH}_3^+$（$\\text{p}K_a \\approx 9.6$）在 $\\text{pH} > 9.7$ 以上强烈发生 {{term:deprotonation}}，因此 **pH 11 时 Glu 已主要呈 $-2$ 价（约 $96\\%$）**，至 **pH 14 完全为 $-2$ 价**（与表 15.5 一致）。碱性 Lys 随 pH 升高依次经历 $+2$（pH 1–2）$\\to +1$（pH 6–7，仅 $\\alpha\\text{-COOH}$ 脱质子）$\\to 0$（{{term:isoelectric-point}} $9.7$）$\\to -1$（pH 11–14）。',
              en: '**Glu / Asp across pH 6–14 & basic Lys 4-state ladder**: At pH 6–9 Glu/Asp exist predominantly as **${}^{-}\\text{OOC}-(\\text{CH}_2)_n-\\text{CH}(\\text{NH}_3^+)-\\text{COO}^-$ ($-1$)**; because $\\alpha\\text{-NH}_3^+$ ($\\text{p}K_a \\approx 9.6$) deprotonates strongly above pH $9.7$, by **pH 11 Glu is already predominantly $-2$ ($\\approx 96\\%$)** and by **pH 14 completely $-2$** (matching Table 15.5). Basic Lys steps through $+2$ (pH 1–2) $\\to +1$ (pH 6–7, $\\alpha\\text{-COO}^-$) $\\to 0$ ($\\text{p}I\\,9.7$) $\\to -1$ (pH 11–14).',
            },
          ],
          takeaway: {
            zh: '多肽 {{term:hydrolysis}} 后每个 {{term:amino-acid}} 的带电形态始终跟着介质走：酸中氨基全质子化，碱中羧基全 {{term:deprotonation}}。',
            en: 'Hydrolysis product ionisation matches the medium: acid protonates $-\\text{NH}_2$ to $-\\text{NH}_3^+$, while alkali deprotonates $-\\text{COOH}$ to $-\\text{COO}^-$.',
          },
        },
        {
          type: 'table',
          caption: {
            zh: '表 15.5 · 高频 {{term:amino-acid|Amino Acids}} 与二肽在不同缓冲 pH 下的主导净电荷（CIE Paper 4）',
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
              { zh: '$0$（{{term:zwitterion}}，停在原点）', en: '$0$ ({{term:zwitterion}}, stays at origin)' },
              { zh: '$-1$（移向 $+$ 阳极，快于 Ala）', en: '$-1$ (to $+$ anode, faster than Ala)' },
            ],
            [
              { zh: 'Alanine（89 / 6.0）', en: 'Alanine ($M_r\\,89$, $\\text{p}I\\,6.0$)' },
              { zh: '$+1$（移向 $-$ 阴极）', en: '$+1$ (to $-$ cathode)' },
              { zh: '$0$（{{term:zwitterion}}，停在原点）', en: '$0$ ({{term:zwitterion}}, stays at origin)' },
              { zh: '$-1$（移向 $+$ 阳极，慢于 Glu）', en: '$-1$ (to $+$ anode, slower than Glu)' },
            ],
            [
              { zh: 'Aspartic acid（133 / 2.77）', en: 'Aspartic acid ($M_r\\,133$, $\\text{p}I\\,2.77$)' },
              { zh: 'pH 1–2：$+1$（双 $-\\text{COOH}$）；**pH 2.77：$0$**', en: 'pH 1–2: $+1$ (two $-\\text{COOH}$); **pH 2.77: $0$**' },
              { zh: 'pH 6–9：$-1$（双 $-\\text{COO}^- + \\alpha\\text{-NH}_3^+$，移向 $+$ 阳极，比 Glu 轻而略快）', en: 'pH 6–9: $-1$ (two $-\\text{COO}^- + \\alpha\\text{-NH}_3^+$, to $+$ anode, slightly faster than Glu)' },
              { zh: 'pH 11–14：**$-2$**（$\\alpha\\text{-NH}_2$ 去质子化，移向 $+$ 阳极，比 Glu 更轻更快）', en: 'pH 11–14: **$-2$** (fully deprotonated, to $+$ anode, faster than Glu)' },
            ],
            [
              { zh: 'Glutamic acid（147 / 3.2）', en: 'Glutamic acid ($M_r\\,147$, $\\text{p}I\\,3.2$)' },
              { zh: 'pH 1–2：$+1$（双 $-\\text{COOH}$）；**pH 3.2：$0$**', en: 'pH 1–2: $+1$ (two $-\\text{COOH}$); **pH 3.2: $0$**' },
              { zh: 'pH 6–9：$-1$（双 $-\\text{COO}^- + \\alpha\\text{-NH}_3^+$，移向 $+$）', en: 'pH 6–9: $-1$ (two $-\\text{COO}^- + \\alpha\\text{-NH}_3^+$, to $+$)' },
              { zh: 'pH 11–14：**$-2$**（$\\alpha\\text{-NH}_2$ 完成 {{term:deprotonation}}，移向 $+$ 最远）', en: 'pH 11–14: **$-2$** (fully deprotonated, furthest to $+$)' },
            ],
            [
              { zh: 'Serine（105 / 5.7）与 Asparagine（132 / 5.4）', en: 'Serine ($105$ / $5.7$) & Asparagine ($132$ / $5.4$)' },
              { zh: '$+1$（**Asn 侧链 {{term:amide}} $-\\text{CONH}_2$ 呈中性，pH 2 不质子化！**）', en: '$+1$ (**Asn amide side-chain $-\\text{CONH}_2$ stays neutral at pH 2!**)' },
              { zh: '$0$（Ser 醇羟基 $-\\text{CH}_2\\text{OH}$ 与 Asn {{term:amide}} 均不电离）', en: '$0$ (neutral $-\\text{CH}_2\\text{OH}$ & $-\\text{CONH}_2$ stay unionised)' },
              { zh: '$-1$（仅 $\\alpha\\text{-COO}^-$ 带负电，移向 $+$ 阳极）', en: '$-1$ (only $\\alpha\\text{-COO}^-$ carries charge, to $+$ anode)' },
            ],
            [
              { zh: 'Lysine（146 / 9.7）与二肽 Ser–Lys', en: 'Lysine ($M_r\\,146$, $\\text{p}I\\,9.7$) & Ser–Lys' },
              { zh: '**$+2$**（双氨基全质子化，移向 $-$ 阴极最远）', en: '**$+2$** (both $-\\text{NH}_3^+$, furthest to $-$ cathode)' },
              { zh: '$+1$（pH 5.7/6.0 下 Lys 与 Ser–Lys 均带 $+1$，Lys $M_r$ 更小迁移更远）', en: '$+1$ (at pH 5.7/6.0 both carry $+1$; lighter Lys migrates further)' },
              { zh: '$-1$（pH 11–14，移向 $+$ 阳极）', en: '$-1$ (pH 11–14, to $+$ anode)' },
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
          type: 'table',
          caption: {
            zh: '速查表 · Glutamic Acid 四种电离形态随 pH 演变（$\\text{p}K_{a1}\\approx 2.2,\\;\\text{p}K_{a2}\\approx 4.3,\\;\\text{p}K_{a3}\\approx 9.6$）',
            en: 'Reference · Four Ionisation States of Glutamic Acid Across pH ($\\text{p}K_{a1}\\approx 2.2,\\;\\text{p}K_{a2}\\approx 4.3,\\;\\text{p}K_{a3}\\approx 9.6$)',
          },
          headers: [
            { zh: '缓冲液 pH', en: 'Buffer pH' },
            { zh: '主导结构简式', en: 'Dominant Ionic Structure' },
            { zh: '净电荷与 {{term:electrophoresis}} 去向', en: 'Net Charge & Electrophoresis' },
          ],
          rows: [
            [
              { zh: '**pH 1**（强酸）', en: '**pH 1** (strongly acidic)' },
              { zh: '$\\text{HOOC}-(\\text{CH}_2)_2-\\text{CH}(\\text{NH}_3^+)-\\text{COOH}$', en: '$\\text{HOOC}-(\\text{CH}_2)_2-\\text{CH}(\\text{NH}_3^+)-\\text{COOH}$' },
              { zh: '**$+1$**（移向 $-$ 阴极；三个可电离基全质子化）', en: '**$+1$** (to $-$ cathode; all three ionisable groups protonated)' },
            ],
            [
              { zh: '**pH 3.2**（$\\text{p}I$）', en: '**pH 3.2** ($\\text{p}I$)' },
              { zh: '$\\text{HOOC}-(\\text{CH}_2)_2-\\text{CH}(\\text{NH}_3^+)-\\text{COO}^-$', en: '$\\text{HOOC}-(\\text{CH}_2)_2-\\text{CH}(\\text{NH}_3^+)-\\text{COO}^-$' },
              { zh: '**$0$**（{{term:zwitterion}}，停在原点；仅 $\\alpha\\text{-COOH}$ 去质子化）', en: '**$0$** ({{term:zwitterion}}, stays at origin; only $\\alpha\\text{-COOH}$ deprotonated)' },
            ],
            [
              { zh: '**pH 9**（弱碱）', en: '**pH 9** (weakly alkaline)' },
              { zh: '${}^{-}\\text{OOC}-(\\text{CH}_2)_2-\\text{CH}(\\text{NH}_3^+)-\\text{COO}^-$', en: '${}^{-}\\text{OOC}-(\\text{CH}_2)_2-\\text{CH}(\\text{NH}_3^+)-\\text{COO}^-$' },
              { zh: '**$-1$**（移向 $+$ 阳极；双羧基均脱质子，$\\alpha\\text{-NH}_3^+$ 保留）', en: '**$-1$** (to $+$ anode; both carboxyls deprotonated, $\\alpha\\text{-NH}_3^+$ intact)' },
            ],
            [
              { zh: '**pH 11–14**（强碱）', en: '**pH 11–14** (strongly alkaline)' },
              { zh: '${}^{-}\\text{OOC}-(\\text{CH}_2)_2-\\text{CH}(\\text{NH}_2)-\\text{COO}^-$', en: '${}^{-}\\text{OOC}-(\\text{CH}_2)_2-\\text{CH}(\\text{NH}_2)-\\text{COO}^-$' },
              { zh: '**$-2$**（移向 $+$ 阳极；pH 11 约 $96\\%$ 为 $-2$，pH 14 完全 $-2$）', en: '**$-2$** (to $+$ anode; $\\approx 96\\%$ $-2$ by pH 11, completely $-2$ at pH 14)' },
            ],
          ],
        },
        {
          type: 'lab',
          labId: 'amino-electrophoresis',
          caption: {
            zh: '拖动缓冲液 pH（或点击 pH 2.0 / 6.0 / 11.0 真题预设），实时观察八种（7 种常见 {{term:amino-acid|amino acids}} 与二肽 Ala–Glu）的带电结构，并启动 {{term:electrophoresis}} 迁移模拟。',
            en: 'Sweep buffer pH (or choose CIE presets pH 2.0, 6.0, 11.0) to inspect dominant ionic structures of eight species (7 amino acids + dipeptide Ala–Glu) and run the live electrophoresis gel migration.',
          },
        },
        {
          type: 'worked-example',
          id: 'we-15-4-electrophoresis-ph6',
          title: {
            zh: 'pH 6.0 {{term:electrophoresis|Electrophoresis}} 分离：Alanine、Glutamic Acid、Lysine 与 Ala–Glu',
            en: 'Predicting Electrophoresis Spots at pH 6.0',
          },
          prompt: {
            zh: '将 Alanine（$\\text{p}I=6.0$）、Glutamic acid（$\\text{p}I=3.2,\\,M_r=147$）、Lysine（$\\text{p}I=9.7$）和二肽 Ala–Glu（$M_r=218$）的混合物点在浸有 pH 6.0 缓冲液的凝胶中央，通直流电一段时间后，写出四个斑点从阴极（$-$）到阳极（$+$）的排列顺序并解释。',
            en: 'A mixture of Ala ($\\text{p}I=6.0$), Glu ($\\text{p}I=3.2, M_r=147$), Lys ($\\text{p}I=9.7$) and Ala–Glu ($M_r=218$) is spotted at the centre of a gel buffered at pH 6.0. Order the four spots from cathode ($-$) to anode ($+$) and explain.',
          },
          steps: [
            {
              label: { zh: '先按 {{term:isoelectric-point}} 判出各组分净电荷', en: 'Determine net charge at pH 6.0' },
              explanation: {
                zh: 'Lysine（$\\text{pH} < \\text{p}I$）带 $+1$ 电荷；Alanine（$\\text{pH} = \\text{p}I$）以 {{term:zwitterion}} 存在，净电荷 $0$；Glutamic acid 与 Ala–Glu 均含两个羧基和一个氨基（$\\text{pH} > \\text{p}I$），在 pH 6.0 下均带 $-1$ 电荷。',
                en: 'Lys ($\\text{pH} < \\text{p}I$) has charge $+1$; Ala ($\\text{pH} = \\text{p}I$) is neutral ($0$); both Glu and Ala–Glu have two $-\\text{COO}^-$ and one $-\\text{NH}_3^+$ at pH 6.0, giving charge $-1$.',
              },
            },
            {
              label: { zh: '再比同电荷阴离子的迁移快慢', en: 'Rank same-charge anions by Mr' },
              explanation: {
                zh: 'Glu 与 Ala–Glu 电荷同为 $-1$，但 Glu 的 $M_r$（147）明显小于 Ala–Glu（218），在 {{term:electrophoresis}} 凝胶中阻力更小，因此向正极（$+$ anode）走得更远。',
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
          type: 'worked-example',
          id: 'we-15-4b',
          title: {
            zh: '经典三色分离：pH 7.0 缓冲液中 Lysine、Aspartic Acid 与 Valine 的 {{term:electrophoresis|Electrophoresis}}',
            en: 'Classic pH 7.0 Electrophoresis: Lysine, Aspartic Acid & Valine',
          },
          prompt: {
            zh: '将碱性 Lysine（$\\text{p}I=9.7$）、酸性 Aspartic acid（$\\text{p}I=2.77$）与中性 Valine（$\\text{p}I=6.0$）混合液点在浸有 **pH 7.0** 缓冲液的凝胶中央原点并通直流电。预测三者的主导离子形态及各自迁移方向。',
            en: 'A mixture of basic lysine ($\\text{p}I=9.7$), acidic aspartic acid ($\\text{p}I=2.77$), and neutral valine ($\\text{p}I=6.0$) is spotted at the centre of a gel buffered at **pH 7.0**. Predict each dominant ionic form and migration direction.',
          },
          steps: [
            {
              label: { zh: '① Lysine（$\\text{p}I = 9.7 > \\text{pH } 7.0$）', en: '1. Lysine ($\\text{p}I = 9.7 > \\text{pH } 7.0$)' },
              explanation: {
                zh: '缓冲液相对 Lys 偏酸：$\\alpha\\text{-COOH}$ 去质子化为 $-\\text{COO}^-$，但 $\\alpha\\text{-NH}_3^+$ 与侧链 $-(\\text{CH}_2)_4\\text{NH}_3^+$ 均保持质子化，净电荷为 **$+1$**，因此**移向负极（$-$ cathode）**。',
                en: 'Since $\\text{pH} < \\text{p}I$, $\\alpha\\text{-COOH}$ is deprotonated ($-\\text{COO}^-$) while both $\\alpha\\text{-NH}_3^+$ and side-chain $-(\\text{CH}_2)_4\\text{NH}_3^+$ stay protonated, giving net charge **$+1$**—Lys migrates towards the **negative ($-$) cathode**.',
              },
              mathTex: '\\text{H}_3\\text{N}^+-(\\text{CH}_2)_4-\\text{CH}(\\text{NH}_3^+)-\\text{COO}^-\\quad (q = +1 \\;\\rightarrow\\; -\\text{ cathode})',
            },
            {
              label: { zh: '② Aspartic acid（$\\text{p}I = 2.77 < \\text{pH } 7.0$）', en: '2. Aspartic acid ($\\text{p}I = 2.77 < \\text{pH } 7.0$)' },
              explanation: {
                zh: '缓冲液高于 Asp 的两个羧基 $\\text{p}K_a$（$\\approx 2.1, 3.9$）而低于 $\\alpha\\text{-NH}_3^+$（$\\approx 9.8$），故双羧基均为 $-\\text{COO}^-$、氨基仍为 $-\\text{NH}_3^+$，净电荷为 **$-1$**，因此**移向正极（$+$ anode）**。',
                en: 'pH 7.0 lies above both carboxyl $\\text{p}K_a$ values ($\\approx 2.1, 3.9$) and below $\\alpha\\text{-NH}_3^+$ ($\\approx 9.8$), leaving two $-\\text{COO}^-$ groups and one $-\\text{NH}_3^+$ (net charge **$-1$**)—Asp migrates towards the **positive ($+$) anode**.',
              },
              mathTex: '{}^{-}\\text{OOC}-\\text{CH}_2-\\text{CH}(\\text{NH}_3^+)-\\text{COO}^-\\quad (q = -1 \\;\\rightarrow\\; +\\text{ anode})',
            },
            {
              label: { zh: '③ Valine（$\\text{p}I = 6.0$，中性侧链）', en: '3. Valine ($\\text{p}I = 6.0$, neutral side chain)' },
              explanation: {
                zh: 'pH 7.0 远高于 Val 的 $\\text{p}K_{a1}$（$2.3$）且远低于 $\\text{p}K_{a2}$（$9.6$），因此超过 $99.7\\%$ 的分子仍以净电荷 **$0$** 的 {{term:zwitterion}} 存在，**基本停留在原点附近**。',
                en: 'pH 7.0 is well above $\\text{p}K_{a1}$ ($2.3$) and well below $\\text{p}K_{a2}$ ($9.6$), so $>99.7\\%$ of Val remains as its neutral {{term:zwitterion}} (net charge **$0$**) and **stays stationary near the origin**.',
              },
              mathTex: '(\\text{CH}_3)_2\\text{CH}-\\text{CH}(\\text{NH}_3^+)-\\text{COO}^-\\quad (q = 0 \\;\\rightarrow\\; \\text{origin})',
            },
          ],
          finalAnswer: {
            zh: '在 pH 7.0 下呈现经典三分离：**Lys（$+1$）移向（$-$）阴极**、**Val（$0$，{{term:zwitterion}}）停留在原点附近**、**Asp（$-1$）移向（$+$）阳极**。',
            en: 'Clean three-way separation at pH 7.0: **Lys ($+1$) moves towards the ($-$) cathode**, **Val ($0$, zwitterion) remains stationary near the origin**, and **Asp ($-1$) moves towards the ($+$) anode**.',
          },
        },
        {
          type: 'checkpoint',
          id: 'cp-15-4-electrophoresis',
          question: {
            zh: '在 pH 11.0 缓冲液中，对 Glycine（$M_r=75$）与 Glutamic acid（$M_r=147$）进行 {{term:electrophoresis}}。下列判断正确的是？',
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
            zh: 'pH 11.0 远高于两者的 {{term:isoelectric-point}}，所有基团均完成 {{term:deprotonation}}：Gly 带 $-1$，Glu 带 $-2$，均移向正极（$+$ anode）。按简化判据 $|q|/M_r$ 计算，Glu（$2/147 \\approx 0.0136$）略高于 Gly（$1/75 \\approx 0.0133$，约快 $2\\%$）；按水合半径模型 $|q|/M_r^{2/3}$ 计算，Glu 约快 $28\\%$，因此 Glu 仍向阳极迁移得更远（9701/42/O/N/21 Q8 实考情景）。',
            en: 'At pH 11.0 (above all $\\text{p}K_a$ values), glycine is $\\text{H}_2\\text{NCH}_2\\text{COO}^-$ ($-1$) and glutamic acid is $\\text{H}_2\\text{NCH}(\\text{CH}_2\\text{CH}_2\\text{COO}^-)\\text{COO}^-$ ($-2$), so both migrate towards the positive anode. Under the simplified $|q|/M_r$ ratio, Glu ($2/147 \\approx 0.0136$) is slightly above Gly ($1/75 \\approx 0.0133$, $\\approx 2\\%$ faster), and under the hydrated-radius model $|q|/M_r^{2/3}$ Glu is $\\approx 28\\%$ faster—so Glu still migrates further towards the anode.',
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
        zh: '学会快速锁定 {{term:chiral-centre}}、画准三维楔虚线镜像 {{term:enantiomers}}，看懂 {{term:plane-polarised-light}} 旋转与 {{term:racemic-mixture}} 消旋原理，以及 {{term:chiral-catalyst}} 制备单对映体药物的优势。',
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
          zh: '{{term:chiral-centre|Chiral centre}} 是连接四个互不相同原子或基团的四面体碳原子。{{term:enantiomers|Enantiomers}} 是互为**不可重叠镜像（non-superimposable mirror images）**的一对立体异构体；它们的常规理化性质完全相同，仅在两方面不同：(1) 将 {{term:plane-polarised-light}} 的偏振面旋转**相等角度但相反方向**（{{term:optical-activity}}）；(2) 与手性生物酶/受体结合时呈现不同的**生物活性（biological activity）**。等物质的量（50:50）混合的一对对映体称为 {{term:racemic-mixture}}，因左右旋恰好抵消而不具 {{term:optical-activity}}。',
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
            zh: '含 $n$ 个独立 {{term:chiral-centre|chiral centres}} 的分子最多有 $2^n$ 种 {{term:optical-isomerism|optical isomers}}。画 3D 结构时用标准四面体表示：两条平面实线、一条实心楔形线（朝向读者）、一条虚线楔（远离读者），镜像中对应基团严格左右对称。',
            en: 'A molecule with $n$ independent chiral centres has up to $2^n$ optical isomers. Draw 3D pairs with two in-plane lines, one solid wedge (towards you) and one dashed bond (away), reflected cleanly across a mirror plane.',
          },
        },
        {
          type: 'formula-band',
          items: [
            {
              label: { zh: '拓展（CIE 9701 不作必考要求）· Specific Rotation 比旋光度 [α] 与实测旋光角 α', en: 'Extension (Beyond CIE 9701) · Specific Rotation [α] vs Observed Rotation α' },
              tex: '[\\alpha] = \\frac{\\alpha}{c \\times l}',
              note: {
                zh: '**[拓展 · CIE 9701 不作定量计算要求]** $\\alpha$ 为实测旋光角（$^\\circ$），$c$ 为质量浓度（$\\text{g cm}^{-3}$），$l$ 为样品管光程（$\\text{dm}$）；$[\\alpha]$ 取决于**溶剂、温度、入射光波长（常用钠 D 线 $\\text{Na D-line}$）与浓度**。例如纯 (+)-lactic acid 在标准条件下 $[\\alpha]_\\text{D} = +3.8^\\circ$，与下方偏振计实验及检测题数值直接对应。',
                en: '**[Extension · quantitative calculation not required by CIE 9701]** $\\alpha$ is the observed optical rotation ($^\\circ$), $c$ is concentration ($\\text{g cm}^{-3}$), and $l$ is path length ($\\text{dm}$). $[\\alpha]$ depends on **solvent, temperature, wavelength (typically the $\\text{Na D-line}$), and concentration**—for example, pure (+)-lactic acid has $[\\alpha]_\\text{D} = +3.8^\\circ$, matching the polarimeter lab and checkpoint below.',
              },
            },
            {
              label: { zh: '拓展（CIE 9701 不作必考要求）· Enantiomeric Excess (ee%) 与混合溶液净旋光角', en: 'Extension (Beyond CIE 9701) · Enantiomeric Excess (ee%) & Net Rotation' },
              tex: '\\text{ee} = |\\%(+) - \\%(-)| \\qquad \\alpha_{\\text{obs}} = \\frac{\\text{ee}}{100\\%} \\times \\alpha_{\\text{pure}}',
              note: {
                zh: '**[拓展 · CIE 9701 不作定量计算要求]** 等量正负对映体组成 {{term:racemic-mixture}} 相互抵消，只有过量部分的 {{term:enantiomers}} 贡献净 {{term:optical-activity}}（如 $75\\%\\,(+)/25\\%\\,(-) \\Rightarrow \\text{ee}=50\\%$）。',
                en: '**[Extension · quantitative calculation not required by CIE 9701]** Equal amounts of (+) and (−) cancel as a {{term:racemic-mixture}}, leaving only the excess {{term:enantiomers|enantiomer}} to contribute net {{term:optical-activity}} (e.g. $75\\%\\,(+)/25\\%\\,(-) \\Rightarrow \\text{ee}=50\\%$).',
              },
            },
          ],
        },
        {
          type: 'diagram',
          diagramId: 'zwitterion-optical-3d',
          caption: {
            zh: '左图展示 {{term:amino-acid}} 跨越 {{term:isoelectric-point}}（$\\text{pI}$）的质子化三态转变；右图为 {{term:chiral-centre}}（实楔朝前、虚楔朝后）跨越镜面的不可重叠镜像 {{term:enantiomers}}。',
            en: 'Left: amino acid speciation across $\\text{pI}$ ($+1 \\rightleftharpoons 0 \\rightleftharpoons -1$). Right: non-superimposable 3D wedge–dash enantiomers reflected across a mirror plane.',
          },
        },
        {
          type: 'compare',
          heading: {
            zh: '手性药物对比：Single Enantiomer vs {{term:racemic-mixture|Racemic Mixture}}',
            en: 'Chiral Drugs Compared: Single Enantiomer vs Racemic Mixture',
          },
          columns: [
            {
              title: { zh: 'Single-Enantiomer Drug', en: 'Single-Enantiomer Drug' },
              subtitle: { zh: '单一光学纯对映体 · 定向药效', en: 'Optically pure · Targeted potency' },
              tone: 'ok',
              points: [
                {
                  zh: '**手性受体精准匹配**：酶与受体活性位点自带手性，只有目标 {{term:enantiomers|enantiomer}} 能完美契合。',
                  en: '**Chiral receptor fit**: only one enantiomer complements the chiral enzyme/receptor active site.',
                },
                {
                  zh: '**药效更高、剂量更小（但须确保体内手性稳定）**：减少给药总量并降低另一 {{term:enantiomers|enantiomer}} 带来的脱靶副作用。经典警示案例 **thalidomide** 在体内会发生**体内消旋化（in vivo racemisation，$R \\rightleftharpoons S$）**，因此单独服用一种对映体仍无法避免致畸性——药物研发必须同时验证体内立体化学稳定性。',
                  en: '**Higher potency, smaller dose (requires in vivo stability)**: reduces required dosage and off-target side effects from the other enantiomer. Crucially, **thalidomide** undergoes **in vivo racemisation ($R \\rightleftharpoons S$)**, so dosing a single enantiomer alone does not prevent teratogenicity—drugs must also be stereochemically stable in vivo.',
                },
                {
                  zh: '**定向不对称合成**：借助 {{term:chiral-catalyst}}、生物酶或天然手性池（chiral pool）直接合成单一异构体。',
                  en: '**Asymmetric routes**: produced using a {{term:chiral-catalyst}}, enzymes, or the natural chiral pool.',
                },
              ],
            },
            {
              title: { zh: 'Racemic Mixture (50:50)', en: 'Racemic Mixture (50:50)' },
              subtitle: { zh: '{{term:racemic-mixture|Racemic mixture}} · 常规合成默认产物', en: 'Equimolar pair · Conventional synthesis' },
              tone: 'cool',
              points: [
                {
                  zh: '**{{term:racemic-mixture|Racemic mixture}} 的成因**：常规合成中，{{term:nucleophile}} 从**平面 $sp^2$ 羰基（如 $\\text{RCHO}+\\text{HCN}$）或平面 {{term:carbocation}}（$\\text{S}_\\text{N}1$）的上方与下方等概率进攻**，生成 50:50 等量 {{term:enantiomers}}，净旋光归零（$0^\\circ$）。',
                  en: '**Origin of racemates & zero rotation**: nucleophilic attack occurs with **equal probability from above and below a planar $sp^2$ carbonyl (e.g. $\\text{RCHO}+\\text{HCN}$) or planar carbocation ($\\text{S}_\\text{N}1$)**, giving a 50:50 mixture whose rotations cancel ($0^\\circ$).',
                },
                {
                  zh: '**拆分昂贵且产率减半**：分离（resolution）成本高，弃去一半无效异构体会让有效产率直接折半。',
                  en: '**Expensive resolution**: separating enantiomers is costly and discarding the inactive half halves usable yield.',
                },
                {
                  zh: '**潜在副作用风险**：另一 {{term:enantiomers|enantiomer}} 可能毫无药效，甚至误结合其他靶点诱发不良反应。',
                  en: '**Side-effect risk**: the unwanted enantiomer may be inactive or bind alternative targets harmfully.',
                },
              ],
            },
          ],
        },
        {
          type: 'prose',
          heading: {
            zh: '拓展延伸（CIE 29.4 / 13.4.4 不考）· Diastereoisomers、Meso 内消旋体与光学拆分 vs 不对称合成',
            en: 'Extension (Not Required by CIE 29.4 / 13.4.4) · Diastereoisomers, Meso Compounds & Optical Resolution vs Asymmetric Synthesis',
          },
          paragraphs: [
            {
              zh: '**考纲边界说明：CIE 9701 `29.4` / `13.4.4` 明确不要求掌握 `meso` 化合物或 `diastereoisomers` 术语。**作为延伸阅读，理解以下三点可解释“为何 $n$ 个手性中心只是**最多** $2^n$ 种立体异构体”以及工业界如何实际获得单一 {{term:enantiomers|enantiomer}}：',
              en: '**Syllabus boundary: CIE 9701 `29.4` / `13.4.4` does not require `meso` compounds or `diastereoisomers` terminology.** As optional extension reading, three concise concepts explain why $n$ chiral centres yield **at most** $2^n$ stereoisomers and how industry obtains single {{term:enantiomers}}:',
            },
          ],
          bullets: [
            {
              zh: '**Diastereoisomers 与 Meso 内消旋体（为何最多 $2^n$）**：互不为镜像的立体异构体称为 **diastereoisomers**（熔点、溶解度等物理性质不同）。以酒石酸（tartaric acid，$\\text{HOOC}-\\text{CH(OH)}-\\text{CH(OH)}-\\text{COOH}$，$n=2$）为例，分子只存在 **3 种**立体异构体——一对互为镜像的 {{term:enantiomers}}，外加 1 种因分子内存在对称面（internal plane of symmetry）而整体不具 {{term:optical-activity}} 的 **meso compound**。',
              en: '**Diastereoisomers & meso compounds (why at most $2^n$)**: Stereoisomers that are not mirror images are **diastereoisomers** (with distinct melting points and solubilities). Tartaric acid ($\\text{HOOC}-\\text{CH(OH)}-\\text{CH(OH)}-\\text{COOH}$, $n=2$) has only **3** stereoisomers: one pair of {{term:enantiomers}} plus one optically inactive **meso compound** containing an internal plane of symmetry.',
            },
            {
              zh: '**Meso 内消旋体 vs {{term:racemic-mixture|Racemate}}**：**meso compound** 是**单一纯净物分子**，由分子内两个手性中心相反旋光作用内部抵消（internal compensation）而无旋光性，无法拆分；**{{term:racemic-mixture}}** 则是等摩尔 **50:50 混合物**，可通过手性方法分离出两种具 {{term:optical-activity}} 的对映体。',
              en: '**Meso compound vs {{term:racemic-mixture|racemate}}**: A **meso compound** is a **single internally compensated molecule** (cannot be resolved into active isomers), whereas a **{{term:racemic-mixture}}** is an equimolar **50:50 mixture** of two optically active {{term:enantiomers}}.',
            },
            {
              zh: '**光学拆分（Optical resolution）vs 不对称合成（Asymmetric synthesis）**：**光学拆分**从已有 {{term:racemic-mixture}} 出发分离对映体——例如与单一手性酸/碱成非对映体盐后分步结晶（diastereoisomeric salt fractional crystallisation）、手性色谱（chiral chromatography）或酶法动力学拆分（enzymatic kinetic resolution），但需弃去 $50\\%$ 无效异构体；**不对称合成**则直接利用 **{{term:chiral-catalyst}} 或生物酶**高选择性生成单一对映体，从源头避免产率折半。',
              en: '**Optical resolution vs asymmetric synthesis**: **Optical resolution** separates an existing {{term:racemic-mixture}}—e.g. fractional crystallisation of diastereoisomeric salts with a chiral acid/base, chiral chromatography, or enzymatic kinetic resolution—at the cost of discarding $50\\%$ of the yield; **asymmetric synthesis** uses a **{{term:chiral-catalyst}} or enzyme** to form a single enantiomer selectively from the outset.',
            },
          ],
          takeaway: {
            zh: '当多手性中心分子存在内部对称面时，会产生无旋光性的 **meso** 异构体使总数少于 $2^n$；生产单对映体药物时，{{term:chiral-catalyst}} 驱动的不对称合成在原子经济性上远优于外消旋拆分。',
            en: 'An internal plane of symmetry creates an optically inactive **meso** isomer (fewer than $2^n$ total stereoisomers); for single-enantiomer drugs, {{term:chiral-catalyst}}-driven asymmetric synthesis avoids discarding $50\\%$ of the batch.',
          },
        },
        {
          type: 'lab',
          labId: 'chirality-polarimeter',
          caption: {
            zh: '在 3D 四面体模型中旋转右侧镜像分子并点击 “Attempt Superimpose”，亲眼验证 {{term:enantiomers}} 无论怎么转都无法重合；拖动比例滑块观察 {{term:plane-polarised-light}} 旋光角在 {{term:racemic-mixture}} 处归零及手性酶锁钥匹配。',
            en: 'Rotate the mirror-image tetrahedron and click “Attempt Superimpose” to verify non-superimposability; slide the enantiomeric ratio from 100% (+) through 50:50 racemic to 100% (−) and inspect polarimeter rotation and chiral receptor binding.',
          },
        },
        {
          type: 'flow',
          heading: {
            zh: '复杂多环药物 {{term:chiral-centre|Chiral Centre}} 计数三步法（Neotame = 2，Perindopril = 5）',
            en: '3-Step Method for Counting Chiral Centres in Complex Cyclic Drugs',
          },
          steps: [
            {
              label: { zh: '1. 先筛掉非四面体碳', en: '1. Eliminate Non-Tetrahedral Carbons' },
              detail: {
                zh: '所有 $sp^2$（苯环、$\\text{C}=\\text{O}$、$\\text{C}=\\text{C}$）、$-\\text{CH}_3$、$-\\text{CH}_2-$ 碳直接划掉，只盯 $sp^3$ 的 $\\text{CH}$ 与季碳。',
                en: 'Skip all $sp^2$ (aryl, $\\text{C}=\\text{O}$, $\\text{C}=\\text{C}$), $-\\text{CH}_3$ and $-\\text{CH}_2-$ carbons; inspect only $sp^3$ $\\text{CH}$ and quaternary carbons.',
              },
            },
            {
              label: { zh: '2. 沿环双向追踪路径对称性', en: '2. Trace Both Ring Paths Around Junctions' },
              detail: {
                zh: '对环上 $\\text{CH}$ 碳，顺时针与逆时针逐原子比对：只要遇到不同取代基或杂原子（如 N/O），两条环路就算不同基团。',
                en: 'From a ring carbon, trace clockwise vs anticlockwise atom by atom; encountering any differing substituent or heteroatom makes the two ring paths distinct.',
              },
            },
            {
              label: { zh: '3. 逐个标星核对总数', en: '3. Star & Total' },
              detail: {
                zh: '每确认连着 4 个不同基团就标 `*` 为 {{term:chiral-centre}}；CIE 高频药例：甜味剂 **Neotame（2 个）**、降压药 **Perindopril（5 个手性碳：3 个在环上——2 个环交界碳 + 1 个连 $-\\text{COOH}$ 的环碳）**。',
                en: 'Mark `*` on each verified tetrahedral centre—classic Paper 4 drugs include **Neotame (2)** and **Perindopril (5 chiral centres: 3 on the rings — 2 ring-junction carbons + 1 $-\\text{COOH}$-bearing ring carbon)**.',
              },
            },
          ],
        },
        {
          type: 'worked-example',
          id: 'we-15-5-drug-analysis',
          title: {
            zh: '典例 15.5 — 多官能团药物综合大题：官能团识别、{{term:chiral-centre|Chiral Centre}} 计数与酸碱 {{term:hydrolysis|Hydrolysis}}',
            en: 'Worked Example 15.5 — Multifunctional Drug Analysis: Functional Groups, Chirality & Acid/Alkali Hydrolysis',
          },
          prompt: {
            zh: '甜味剂 **Neotame** 分子含 1 个 {{term:arene}} 苯环、1 个甲酯基（$-\\text{COOCH}_3$）、1 个 {{term:amide}} / {{term:peptide-bond}}（$-\\text{CONH}-$）、1 个 {{term:carboxylic-acid}}（$-\\text{COOH}$）和 1 个仲胺基（$-\\text{NH}-$），共含 2 个 {{term:chiral-centre}}。① 写出它与热过量 $\\text{NaOH(aq)}$ 回流时发生的两种反应类型；② 预测在热过量 $\\text{NaOH(aq)}$ 与热过量 $\\text{HCl(aq)}$ 中 {{term:hydrolysis}} 后各官能团的最终带电形态。',
            en: 'The sweetener **Neotame** contains an arene ring, a methyl ester ($-\\text{COOCH}_3$), an amide/peptide bond ($-\\text{CONH}-$), a carboxylic acid ($-\\text{COOH}$), a secondary amine ($-\\text{NH}-$), and 2 chiral $\\alpha$-carbons. (1) State the two reaction types occurring with hot excess $\\text{NaOH(aq)}$. (2) Predict the final ionised forms of all fragments in hot excess $\\text{NaOH(aq)}$ vs hot excess $\\text{HCl(aq)}$.',
          },
          steps: [
            {
              label: { zh: '① 判定两种反应类型（2 分标答）', en: '(1) Identify the two reaction types (2 marks)' },
              explanation: {
                zh: '酯基与 {{term:amide}} 键在热碱中同步发生 {{term:hydrolysis}} 断裂，同时酸性基团被强碱中和。',
                en: 'Both ester and amide linkages cleave while acidic groups neutralise.',
              },
              mathTex: '\\text{Reaction types: (i) hydrolysis (ester \\& amide cleavage),\\quad (ii) acid–base neutralisation}',
            },
            {
              label: { zh: '② 热过量 NaOH(aq) 最终产物形态（3 个碎片）', en: '(2a) Products in hot excess NaOH(aq) (3 fragments)' },
              explanation: {
                zh: '甲酯经 {{term:hydrolysis}} 得甲醇 $\\text{CH}_3\\text{OH}$ 与羧酸钠；{{term:amide}} 水解得羧酸钠与游离氨基；原有 $-\\text{COOH}$ 也发生 {{term:deprotonation}} 变为 $-\\text{COO}^-$（若分子含 {{term:phenol}} 羟基则同步变为 $-\\text{O}^-$）。',
                en: 'Ester yields $\\text{CH}_3\\text{OH}$ + carboxylate; amide yields carboxylate + free amine; all $-\\text{COOH}$ (and any phenolic $-\\text{OH}$) end deprotonated.',
              },
              mathTex: '\\text{In excess } \\text{OH}^-:\\quad \\text{CH}_3\\text{OH} \\;+\\; \\text{R}^1\\text{NH–CH(CH}_2\\text{COO}^-)\\text{COO}^- \\;+\\; \\text{H}_2\\text{N–CH(CH}_2\\text{Ph)COO}^-',
            },
            {
              label: { zh: '③ 对照：热过量 HCl(aq) 最终产物形态', en: '(2b) Contrast: products in hot excess HCl(aq)' },
              explanation: {
                zh: '强酸介质里所有 $-\\text{COOH}$ 与 $\\text{CH}_3\\text{OH}$ 保持电中性，而原有仲胺与 {{term:amide}} 水解新释放出的伯胺**全部质子化为铵阳离子**。',
                en: 'In excess acid, every $-\\text{COOH}$ and $\\text{CH}_3\\text{OH}$ stays neutral while both secondary and newly formed primary amines protonate to ammonium cations.',
              },
              mathTex: '\\text{In excess } \\text{H}^+:\\quad \\text{CH}_3\\text{OH} \\;+\\; \\text{R}^1\\text{NH}_2^+\\text{–CH(CH}_2\\text{COOH)COOH} \\;+\\; \\text{H}_3\\text{N}^+\\text{–CH(CH}_2\\text{Ph)COOH}',
            },
          ],
          finalAnswer: {
            zh: '① {{term:hydrolysis}} + acid–base neutralisation；② 甲酯基（$-\\text{COOCH}_3$）经 {{term:hydrolysis}} 生成 $\\text{CH}_3\\text{OH}$ 与羧酸根（$-\\text{COO}^-$，酸中为 $-\\text{COOH}$）；碱中羧基/酚全 {{term:deprotonation}}（$-\\text{COO}^- / -\\text{O}^-$）、胺呈中性，酸中胺全质子化（$-\\text{NH}_2^+ / -\\text{NH}_3^+$）、羧基中性。延伸提示：含内酯 + 内酰胺的环状酯-酰胺加 $2\\text{H}_2\\text{O}$ 水解同样断成开链碎片，而**真正的醚键（$\\text{R–O–R}^\\prime$）**与 $\\text{C}=\\text{C}$ 双键在酸碱水解中始终保持完整。',
            en: '(1) Hydrolysis + acid–base neutralisation; (2) The methyl ester ($-\\text{COOCH}_3$) hydrolyses to $\\text{CH}_3\\text{OH}$ + carboxylate ($-\\text{COO}^-$ in alkali, $-\\text{COOH}$ in acid); excess $\\text{OH}^-$ gives $-\\text{COO}^-$ / neutral amines, whereas excess $\\text{H}^+$ gives neutral $-\\text{COOH}$ / protonated ammonium ions. Extension: cyclic ester–amides (lactone + lactam rings) likewise ring-open on hydrolysis, whereas **true ether linkages ($\\text{R–O–R}^\\prime$)** and $\\text{C}=\\text{C}$ bonds remain intact.',
          },
        },
        {
          type: 'checkpoint',
          id: 'cp-15-5-chirality',
          question: {
            zh: '[拓展计算 · CIE 9701 不要求定量 $\\text{ee}\\%$ 计算] 纯 (+)-2-hydroxypropanoic acid（lactic acid）溶液使 {{term:plane-polarised-light}} 顺时针旋转 $+3.8^\\circ$。现将 $75\\%$ 的 (+)-异构体与 $25\\%$ 的 (−)-异构体配成相同总浓度的溶液，测得的旋光角为？',
            en: '[Extension calculation · quantitative $\\text{ee}\\%$ is beyond CIE 9701] A pure solution of (+)-lactic acid rotates plane-polarised light by $+3.8^\\circ$ clockwise. What rotation is observed for a solution of the same total concentration containing $75\\%$ (+)-isomer and $25\\%$ (−)-isomer?',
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
            zh: '$25\\%$ 的 (−)-异构体与 $25\\%$ 的 (+)-异构体配对形成 {{term:racemic-mixture}} 相互抵消，剩余过量的 {{term:enantiomers|enantiomer}}（enantiomeric excess）为 $75\\% - 25\\% = 50\\%$ 的 (+)-异构体，因此净 {{term:optical-activity}} 旋光角 $= 0.50 \\times (+3.8^\\circ) = +1.9^\\circ$。',
            en: 'The $25\\%$ (−)-isomer cancels $25\\%$ of the (+)-isomer, leaving a $50\\%$ enantiomeric excess of the (+)-enantiomer: $0.50 \\times (+3.8^\\circ) = +1.9^\\circ$ clockwise.',
          },
        },
      ],
    },
  ],

  /* =====================================================================
     GLOSSARY — 32 Crisp CH.15 Terms
     ===================================================================== */
  glossary: CH15_GLOSSARY,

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
                en: 'oxygen / $\\text{O}_2$ (complete combustion)',
                zh: '氧气 $\\text{O}_2$（完全燃烧；CIE 33.1.3 考纲不以酸化 $\\text{K}_2\\text{Cr}_2\\text{O}_7$ 作为草酸的检验试剂）。',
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
            examinerNote: {
              zh: '跨章预习提示（CIE Topic 35.1 Condensation Polymerisation）：本题预演由二羧酸与二醇缩聚生成聚酯 Terylene / PET 的重复单元画法，完整高分子章节规划于 CH.19。',
              en: 'Cross-topic preview (CIE Topic 35.1 Condensation Polymerisation): this subpart previews Terylene / PET polyester formation from a dicarboxylic acid and a diol (full polymerisation coverage is planned in CH.19).',
            },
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
            examinerNote: {
              zh: '跨章预习提示（CIE Topic 35.1 Condensation Polymerisation）：缩聚反应类型与酯键（ester linkage）命名属 Topic 35.1（Terylene / PET）预习内容。',
              en: 'Cross-topic preview (CIE Topic 35.1 Condensation Polymerisation): identifying condensation polymerisation and the ester linkage previews Topic 35.1 (Terylene / PET).',
            },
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
              '[Legacy 2021 syllabus item — CIE 2025–2027 34.4.3 explicitly states assembling the apparatus will not be tested; kept for conceptual understanding] Draw / specify a fully labelled diagram for the apparatus that would be used to carry out this electrophoresis. Include the position of the mixture of alanine and glutamic acid at the start of the experiment.',
            promptZh:
              '[2021 旧考纲真题 · CIE 2025–2027 考纲 34.4.3 已明文不考电泳装置组装作图，保留仅作电泳原理理解] 画出或详细列出该电泳实验装置的完整标注要素，并指明实验开始时混合样品的点样位置。',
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
            examinerNote: {
              zh: '2021 旧考纲真题 · CIE 2025–2027 考纲 34.4.3 已明文规定“不考查电泳装置的组装（the assembling of the apparatus will not be tested）”，本小问保留仅作缓冲液、电极极性与点样原点的原理理解；现行 Paper 4 聚焦给定 pH 下离子形态、电极去向与相对迁移距离（见 (d)(iii)–(iv)）。',
              en: 'Legacy 2021 syllabus item — CIE 2025–2027 34.4.3 explicitly states that assembling the electrophoresis apparatus will not be tested; retained solely for conceptual understanding of buffer, electrode polarity and origin placement, while current Paper 4 assessment focuses on ionic forms, electrode direction and relative migration (see (d)(iii)–(iv)).',
            },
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
