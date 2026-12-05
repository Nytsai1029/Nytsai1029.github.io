import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Layers, RotateCcw } from 'lucide-react';
import { useI18n } from '../../../context/I18nContext';
import type { BilingualText } from '../../../types/chemistry';

gsap.registerPlugin(useGSAP);

type ChiralMoleculeId = 'lactic' | 'alanine';

interface SubstituentGroup {
  key: string;
  label: string;
  color: string;
  posA: [number, number, number];
}

interface MoleculeSpec {
  id: ChiralMoleculeId;
  name: BilingualText;
  formula: string;
  maxAlpha: number;
  alphaCondition: BilingualText;
  groups: [SubstituentGroup, SubstituentGroup, SubstituentGroup, SubstituentGroup];
}

// Ideal tetrahedral unit vectors:
// g0: top along Y axis (0, -1, 0)
// g1: in-plane right (0.943, 0.333, 0)
// g2: front-left (+z wedge) (-0.471, 0.333, 0.816)
// g3: back-left (-z dash) (-0.471, 0.333, -0.816)
const MOLECULES: Record<ChiralMoleculeId, MoleculeSpec> = {
  lactic: {
    id: 'lactic',
    name: { zh: '2-Hydroxypropanoic acid (乳酸)', en: '2-Hydroxypropanoic acid (Lactic acid)' },
    formula: 'CH₃CH(OH)COOH',
    maxAlpha: 3.8,
    alphaCondition: {
      zh: '纯 (+)-乳酸 [α]D = +3.8°（H₂O, 20 °C）',
      en: 'Pure (+)-lactic acid [α]D = +3.8° (H₂O, 20 °C)',
    },
    groups: [
      { key: 'cooh', label: 'COOH', color: 'var(--accent)', posA: [0, -1, 0] },
      { key: 'h', label: 'H', color: 'var(--ink-secondary)', posA: [0.943, 0.333, 0] },
      { key: 'oh', label: 'OH', color: 'var(--accent-ok)', posA: [-0.471, 0.333, 0.816] },
      { key: 'ch3', label: 'CH₃', color: 'var(--accent-warn)', posA: [-0.471, 0.333, -0.816] },
    ],
  },
  alanine: {
    id: 'alanine',
    name: { zh: '2-Aminopropanoic acid (Alanine)', en: '2-Aminopropanoic acid (Alanine)' },
    formula: 'CH₃CH(NH₂)COOH',
    maxAlpha: 14.5,
    alphaCondition: {
      zh: '纯 (+)-丙氨酸 [α]D = +14.5°（6 mol dm⁻³ HCl, 20 °C）',
      en: 'Pure (+)-alanine [α]D = +14.5° (6 mol dm⁻³ HCl, 20 °C)',
    },
    groups: [
      { key: 'cooh', label: 'COOH', color: 'var(--accent)', posA: [0, -1, 0] },
      { key: 'h', label: 'H', color: 'var(--ink-secondary)', posA: [0.943, 0.333, 0] },
      { key: 'nh2', label: 'NH₂', color: 'var(--accent-ok)', posA: [-0.471, 0.333, 0.816] },
      { key: 'ch3', label: 'CH₃', color: 'var(--accent-warn)', posA: [-0.471, 0.333, -0.816] },
    ],
  },
};

function rotateY([x, y, z]: [number, number, number], deg: number): [number, number, number] {
  const rad = (deg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return [x * c + z * s, y, -x * s + z * c];
}

const CX_A = 132;
const CX_B = 348;
const CY = 128;
const BOND_LEN = 72;

interface ProjectedAtom {
  key: string;
  label: string;
  color: string;
  x3: number;
  y3: number;
  z3: number;
  sx: number;
  sy: number;
  scale: number;
}

function projectMolecule(
  groups: MoleculeSpec['groups'],
  centerX: number,
  isMirrorB: boolean,
  rotDeg: number
): ProjectedAtom[] {
  return groups
    .map((g) => {
      const base: [number, number, number] = isMirrorB ? [-g.posA[0], g.posA[1], g.posA[2]] : g.posA;
      const [rx, ry, rz] = isMirrorB ? rotateY(base, rotDeg) : base;
      const persp = 1 + rz * 0.16;
      return {
        key: g.key,
        label: g.label,
        color: g.color,
        x3: rx,
        y3: ry,
        z3: rz,
        sx: centerX + rx * BOND_LEN * persp,
        sy: CY + ry * BOND_LEN * persp,
        scale: persp,
      };
    })
    .sort((a, b) => a.z3 - b.z3); // Painter's algorithm: back atoms first
}

export const ChiralityPolarimeterLab: React.FC = () => {
  const { lang, pick } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);

  const [molId, setMolId] = useState<ChiralMoleculeId>('lactic');
  const [rotY, setRotY] = useState<number>(0);
  const [superimposed, setSuperimposed] = useState<boolean>(false);
  const [plusPercent, setPlusPercent] = useState<number>(100);
  const dragStartRef = useRef<{ x: number; startAngle: number } | null>(null);

  const mol = MOLECULES[molId];

  const atomsA = useMemo(() => projectMolecule(mol.groups, CX_A, false, 0), [mol]);
  const atomsB = useMemo(() => projectMolecule(mol.groups, CX_B, true, rotY), [mol, rotY]);

  // Evaluate 3D alignment of each substituent in B against A when overlaid
  const alignment = useMemo(() => {
    let matched = 0;
    const mismatchedKeys: string[] = [];
    mol.groups.forEach((g) => {
      const a = g.posA;
      const b = rotateY([-g.posA[0], g.posA[1], g.posA[2]], rotY);
      const dist = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
      if (dist < 0.28) {
        matched += 1;
      } else {
        mismatchedKeys.push(g.label);
      }
    });
    return { matched, mismatchedKeys };
  }, [mol, rotY]);

  // Polarimeter math
  const minusPercent = 100 - plusPercent;
  const eePercent = Math.abs(plusPercent - minusPercent);
  const observedAlpha = Number((((plusPercent - minusPercent) / 100) * mol.maxAlpha).toFixed(1));
  const isRacemic = plusPercent === 50;

  // Split mount-only GSAP cleanup from independent reactive animations so polarimeter dragging never snaps Enantiomer B back
  const chiralReducedRef = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: reduce)', () => {
        chiralReducedRef.current = true;
      });
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        chiralReducedRef.current = false;
      });
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  useEffect(() => {
    const reduce = chiralReducedRef.current;
    const bGroup = containerRef.current?.querySelector('.gsap-enantiomer-b');
    if (bGroup) {
      gsap.to(bGroup, {
        x: superimposed ? -(CX_B - CX_A) : 0,
        duration: reduce ? 0 : 0.62,
        ease: 'power3.inOut',
        overwrite: 'auto',
      });
    }
    const mirrorLine = containerRef.current?.querySelector('.gsap-mirror-plane');
    if (mirrorLine) {
      gsap.to(mirrorLine, {
        opacity: superimposed ? 0.18 : 1,
        duration: reduce ? 0 : 0.4,
        overwrite: 'auto',
      });
    }
  }, [superimposed]);

  useEffect(() => {
    const reduce = chiralReducedRef.current;
    const needle = containerRef.current?.querySelector('.gsap-polar-needle');
    if (needle) {
      gsap.to(needle, {
        rotation: (observedAlpha / mol.maxAlpha) * 44,
        svgOrigin: '110 92',
        duration: reduce ? 0 : 0.28,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  }, [observedAlpha, mol.maxAlpha]);

  const renderTetrahedron = (
    atoms: ProjectedAtom[],
    centerX: number,
    isB: boolean
  ) => {
    const backAtoms = atoms.filter((a) => a.z3 < 0);
    const frontAtoms = atoms.filter((a) => a.z3 >= 0);

    const renderBondAndAtom = (a: ProjectedAtom) => {
      const dx = a.sx - centerX;
      const dy = a.sy - CY;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;
      const nx = -uy;
      const ny = ux;
      const stopX = centerX + ux * (len - 18 * a.scale);
      const stopY = CY + uy * (len - 18 * a.scale);

      const isWedge = a.z3 > 0.25;
      const isDash = a.z3 < -0.25;
      const isClashing = superimposed && isB && alignment.mismatchedKeys.includes(a.label);

      return (
        <g key={`${isB ? 'b' : 'a'}-${a.key}`}>
          {isWedge ? (
            <polygon
              points={`${centerX},${CY} ${stopX + nx * 6.5},${stopY + ny * 6.5} ${stopX - nx * 6.5},${stopY - ny * 6.5}`}
              fill={isClashing ? 'var(--accent-err)' : 'var(--ink)'}
              opacity={superimposed && isB ? 0.85 : 0.92}
            />
          ) : isDash ? (
            <line
              x1={centerX}
              y1={CY}
              x2={stopX}
              y2={stopY}
              stroke={isClashing ? 'var(--accent-err)' : 'var(--ink-secondary)'}
              strokeWidth="3.2"
              strokeDasharray="4 4"
            />
          ) : (
            <line
              x1={centerX}
              y1={CY}
              x2={stopX}
              y2={stopY}
              stroke={isClashing ? 'var(--accent-err)' : 'var(--ink)'}
              strokeWidth="2.3"
              strokeLinecap="round"
            />
          )}

          {/* Substituent pill (100% opaque so back bonds never bleed through) */}
          <circle
            cx={a.sx}
            cy={a.sy}
            r={17 * a.scale}
            fill={isClashing ? 'color-mix(in srgb, var(--accent-err) 14%, var(--bg-solid))' : 'var(--bg-solid)'}
            stroke={isClashing ? 'var(--accent-err)' : a.color}
            strokeWidth={isClashing ? 2.4 : 2}
          />
          <text
            x={a.sx}
            y={a.sy + 4}
            textAnchor="middle"
            fill={isClashing ? 'var(--accent-err)' : a.color}
            fontFamily="var(--font-mono)"
            fontSize={10.8 * a.scale}
            fontWeight="700"
          >
            {a.label}
          </text>
        </g>
      );
    };

    return (
      <>
        {backAtoms.map(renderBondAndAtom)}
        {/* Chiral Centre C* */}
        <circle
          cx={centerX}
          cy={CY}
          r="13"
          fill="var(--bg-solid)"
          stroke="var(--ink)"
          strokeWidth="2"
        />
        <text
          x={centerX}
          y={CY + 4.5}
          textAnchor="middle"
          fill="var(--ink)"
          fontFamily="var(--font-mono)"
          fontSize="12"
          fontWeight="700"
        >
          C*
        </text>
        {frontAtoms.map(renderBondAndAtom)}
      </>
    );
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (superimposed) setSuperimposed(false);
    dragStartRef.current = { x: e.clientX, startAngle: rotY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const next = (((dragStartRef.current.startAngle + Math.round(dx * 1.1)) % 360) + 360) % 360;
    setRotY(next);
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
  };

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* PART 1: 3D Tetrahedral Chiral Mirror & Superimpose Test */}
      <div className="lab-split">
        <div className="lab-stage" style={{ padding: 12 }}>
          <svg
            viewBox="0 0 480 250"
            role="img"
            aria-label={lang === 'zh' ? '三维四面体对映体与镜面对称演示' : '3D Tetrahedral Enantiomers Mirror Plane'}
            style={{ cursor: 'ew-resize', touchAction: 'none', userSelect: 'none' }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {/* Labels */}
            <text x={CX_A} y="22" textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="700">
              (+)-Enantiomer A
            </text>
            <text x={CX_B} y="22" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="700">
              (−)-Enantiomer B ({rotY}°)
            </text>

            {/* Mirror Plane */}
            <g className="gsap-mirror-plane">
              <line
                x1="240"
                y1="26"
                x2="240"
                y2="226"
                stroke="var(--accent)"
                strokeWidth="1.6"
                strokeDasharray="6 4"
              />
              <rect x="214" y="218" width="52" height="19" rx="9.5" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1" />
              <text x="240" y="230.5" textAnchor="middle" fill="var(--ink-secondary)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
                {lang === 'zh' ? '镜面' : 'MIRROR'}
              </text>
            </g>

            {/* Enantiomer A (Fixed reference on left) */}
            <g opacity={superimposed ? 0.62 : 1}>{renderTetrahedron(atomsA, CX_A, false)}</g>

            {/* Enantiomer B (Rotates around Y-axis and slides onto A via GSAP) */}
            <g className="gsap-enantiomer-b">{renderTetrahedron(atomsB, CX_B, true)}</g>

            {/* Legend at bottom */}
            <text x="16" y="242" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
              {lang === 'zh'
                ? '▲ 楔形 = 朝前 (+z)   ┄ 虚线 = 朝后 (−z)   拖动画面旋转 B'
                : '▲ wedge = front (+z)   ┄ dash = back (−z)   drag to rotate B'}
            </text>
          </svg>
        </div>

        {/* 3D Controls */}
        <div className="lab-controls">
          <div className="lab-control-group">
            <div className="lab-control-row">
              <span className="lab-control-label">
                {lang === 'zh' ? '切换手性分子' : 'Chiral Molecule'}
              </span>
            </div>
            <div className="lab-preset-row">
              {(['lactic', 'alanine'] as ChiralMoleculeId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`lab-pill${molId === id ? ' is-active' : ''}`}
                  onClick={() => {
                    setMolId(id);
                    setSuperimposed(false);
                  }}
                >
                  {MOLECULES[id].formula}
                </button>
              ))}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>{pick(mol.name)}</div>
          </div>

          <div className="lab-control-group">
            <div className="lab-control-row">
              <span className="lab-control-label">
                {lang === 'zh' ? '绕 Y 轴旋转镜像 (−)-B' : 'Rotate (−)-B Around Y-Axis'}
              </span>
              <span className="lab-control-val">{rotY}°</span>
            </div>
            <input
              type="range"
              className="chem-slider"
              min={0}
              max={360}
              step={1}
              value={rotY}
              onChange={(e) => {
                setRotY(Number(e.target.value));
              }}
              aria-label={lang === 'zh' ? 'Y 轴旋转角度' : 'Y-axis rotation angle'}
            />
            <div className="lab-preset-row">
              <button type="button" className="lab-pill" onClick={() => setRotY(0)}>
                0° ({lang === 'zh' ? '镜像位' : 'Mirror'})
              </button>
              <button type="button" className="lab-pill" onClick={() => setRotY(180)}>
                180° ({lang === 'zh' ? '对齐 COOH & H' : 'Align COOH & H'})
              </button>
            </div>
          </div>

          <div className="lab-control-group">
            <div className="lab-preset-row">
              <button
                type="button"
                className={`lab-pill${superimposed ? ' is-active' : ''}`}
                style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '8px 12px' }}
                onClick={() => {
                  if (!superimposed && rotY === 0) {
                    setRotY(180); // Snap to best 2-group alignment so the front/back swap is crystal clear
                  }
                  setSuperimposed((prev) => !prev);
                }}
              >
                <Layers size={14} />
                <span>
                  {superimposed
                    ? lang === 'zh'
                      ? '分离镜像 (Separate)'
                      : 'Separate Enantiomers'
                    : lang === 'zh'
                      ? '尝试重叠 (Attempt Superimpose)'
                      : 'Attempt Superimpose'}
                </span>
              </button>
              <button
                type="button"
                className="lab-pill"
                onClick={() => {
                  setSuperimposed(false);
                  setRotY(0);
                }}
                title={lang === 'zh' ? '重置角度' : 'Reset angle'}
                aria-label={lang === 'zh' ? '重置角度' : 'Reset angle'}
              >
                <RotateCcw size={13} />
              </button>
            </div>
          </div>

          <div
            className="lab-caption"
            style={{
              borderLeftColor: superimposed ? 'var(--accent-err)' : 'var(--accent)',
            }}
          >
            {superimposed ? (
              lang === 'zh' ? (
                <>
                  <strong style={{ color: 'var(--accent-err)' }}>
                    无法重叠（{alignment.matched}/4 匹配，{4 - alignment.matched} 组冲突）：
                  </strong>
                  即使旋转至 {rotY}° 对齐 COOH 与 H，前后的{' '}
                  <strong>{alignment.mismatchedKeys.join(' ↔ ')}</strong> 仍然空间互换！任何刚体旋转都无法让手性镜像完全重合。
                </>
              ) : (
                <>
                  <strong style={{ color: 'var(--accent-err)' }}>
                    Non-superimposable ({alignment.matched}/4 matched, {4 - alignment.matched} clashing):
                  </strong>{' '}
                  Even at {rotY}°, groups <strong>{alignment.mismatchedKeys.join(' ↔ ')}</strong> swap front/back positions and cannot coincide.
                </>
              )
            ) : lang === 'zh' ? (
              '点击“尝试重叠”或旋转至 180° 对比两对映体，直观证明四面体 C* 镜像不可重叠。'
            ) : (
              'Rotate (−)-B to 180° and click “Attempt Superimpose” to prove two substituents always clash.'
            )}
          </div>
        </div>
      </div>

      {/* PART 2: Enantiomeric Ratio Polarimeter + Chiral Enzyme Receptor */}
      <div className="lab-split lab-split--even">
        {/* Polarimeter & Enantiomeric Ratio */}
        <div className="lab-control-group" style={{ gap: 12 }}>
          <div className="lab-control-row">
            <span className="lab-control-label">
              {lang === 'zh' ? '对映体组成与旋光仪 (Polarimeter)' : 'Enantiomeric Ratio & Polarimeter'}
            </span>
            <span
              className="lab-control-val"
              style={{
                color: isRacemic ? 'var(--ink-secondary)' : observedAlpha > 0 ? 'var(--accent-ok)' : 'var(--accent)',
              }}
            >
              α = {observedAlpha > 0 ? `+${observedAlpha.toFixed(1)}°` : `${observedAlpha.toFixed(1)}°`}
            </span>
          </div>
          <div style={{ fontSize: '11.5px', color: 'var(--ink-muted)', marginTop: -6, lineHeight: 1.4 }}>
            {pick(mol.alphaCondition)}
          </div>

          {/* Polarimeter Dial SVG */}
          <div className="lab-stage" style={{ padding: 8 }}>
            <svg viewBox="0 0 320 176" role="img" aria-label={lang === 'zh' ? '旋光仪平面偏振光偏转示数' : 'Polarimeter plane-polarised light rotation'}>
              {/* Circular Analyzer Dial */}
              <circle cx="110" cy="92" r="66" fill="var(--bg-solid)" stroke="var(--rule-strong)" strokeWidth="1.5" />
              {/* Degree ticks around top */}
              {[-1, -0.5, 0, 0.5, 1].map((frac) => {
                const rad = ((-90 + frac * 44) * Math.PI) / 180;
                const x1 = 110 + 57 * Math.cos(rad);
                const y1 = 92 + 57 * Math.sin(rad);
                const x2 = 110 + 66 * Math.cos(rad);
                const y2 = 92 + 66 * Math.sin(rad);
                return (
                  <line
                    key={frac}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={frac === 0 ? 'var(--ink)' : 'var(--ink-muted)'}
                    strokeWidth={frac === 0 ? 2 : 1.2}
                  />
                );
              })}
              <text x="110" y="18" textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
                0°
              </text>
              <text x="166" y="42" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
                +{mol.maxAlpha.toFixed(1)}°
              </text>
              <text x="54" y="42" textAnchor="end" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
                −{mol.maxAlpha.toFixed(1)}°
              </text>

              {/* Reference vertical incident polarisation axis */}
              <line x1="110" y1="34" x2="110" y2="150" stroke="var(--rule-strong)" strokeWidth="1.2" strokeDasharray="3 3" />

              {/* Rotated Plane-Polarised Light Needle (GSAP controlled) */}
              <g className="gsap-polar-needle">
                <line
                  x1="110"
                  y1="38"
                  x2="110"
                  y2="146"
                  stroke={isRacemic ? 'var(--ink-secondary)' : observedAlpha > 0 ? 'var(--accent-ok)' : 'var(--accent)'}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <polygon
                  points="110,30 105,42 115,42"
                  fill={isRacemic ? 'var(--ink-secondary)' : observedAlpha > 0 ? 'var(--accent-ok)' : 'var(--accent)'}
                />
              </g>
              <circle cx="110" cy="92" r="5" fill="var(--ink)" />

              {/* Right Side Numerical Readout */}
              <text x="192" y="54" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
                {lang === 'zh' ? '对映体组成' : 'COMPOSITION'}
              </text>
              <text x="192" y="74" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="12.5" fontWeight="700">
                (+)-A: {plusPercent}%
              </text>
              <text x="192" y="92" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="12.5" fontWeight="700">
                (−)-B: {minusPercent}%
              </text>
              <text x="192" y="114" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
                {lang === 'zh' ? '对映体过量 (ee)' : 'ENANTIOMERIC EXCESS'}
              </text>
              <text x="192" y="132" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="13" fontWeight="700">
                ee = {eePercent}%
              </text>
              <text
                x="192"
                y="154"
                fill={isRacemic ? 'var(--accent-warn)' : 'var(--ink-secondary)'}
                fontFamily="var(--font-mono)"
                fontSize="9.5"
                fontWeight="700"
              >
                {isRacemic
                  ? lang === 'zh'
                    ? '外消旋（无旋光性）'
                    : 'RACEMIC (INACTIVE)'
                  : observedAlpha > 0
                    ? lang === 'zh'
                      ? '顺时针右旋 (+)'
                      : 'CLOCKWISE (+)'
                    : lang === 'zh'
                      ? '逆时针左旋 (−)'
                      : 'ANTICLOCKWISE (−)'}
              </text>
            </svg>
          </div>

          <input
            type="range"
            className="chem-slider"
            min={0}
            max={100}
            step={5}
            value={plusPercent}
            onChange={(e) => setPlusPercent(Number(e.target.value))}
            aria-label={lang === 'zh' ? '(+)-对映体占比百分比' : 'Enantiomeric composition percent (+)'}
          />
          <div className="lab-preset-row">
            {[
              { p: 100, label: '100% (+)' },
              { p: 75, label: '75 : 25' },
              { p: 50, label: lang === 'zh' ? '50:50 外消旋 (Racemic)' : '50:50 Racemic' },
              { p: 0, label: '100% (−)' },
            ].map((item) => (
              <button
                key={item.p}
                type="button"
                className={`lab-pill${plusPercent === item.p ? ' is-active' : ''}`}
                onClick={() => setPlusPercent(item.p)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chiral Enzyme Receptor Lock-and-Key Graphic */}
        <div className="lab-control-group" style={{ gap: 10 }}>
          <div className="lab-control-row">
            <span className="lab-control-label">
              {lang === 'zh' ? '手性酶/受体三点识别 (Chiral Receptor)' : 'Chiral Enzyme Receptor Binding'}
            </span>
            <span
              className="lab-control-val"
              style={{ color: plusPercent >= 50 ? 'var(--accent-ok)' : 'var(--accent-err)', fontSize: '11.5px' }}
            >
              {isRacemic
                ? lang === 'zh'
                  ? '50% 活性 / 50% 失活'
                  : '50% Active / 50% Waste'
                : plusPercent > 50
                  ? lang === 'zh'
                    ? '(+)-A 主导：3/3 匹配'
                    : '(+)-A Dominant: 3/3 Fit'
                  : lang === 'zh'
                    ? '(−)-B 主导：空间错配'
                    : '(−)-B Dominant: Mismatch'}
            </span>
          </div>

          <div className="lab-stage" style={{ padding: 8 }}>
            <svg viewBox="0 0 340 198" role="img" aria-label={lang === 'zh' ? '手性受体锁钥特异性识别示意图' : 'Chiral receptor lock and key specificity'}>
              {/* LEFT: (+)-Enantiomer fits chiral enzyme active site */}
              <g opacity={plusPercent >= 50 ? 1 : 0.45}>
                <text x="86" y="18" textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
                  {lang === 'zh' ? '(+)-A · 三点匹配 ✓' : '(+)-A · 3/3 MATCH ✓'}
                </text>
                {/* Drug molecule (+)-A */}
                <line x1="86" y1="62" x2="46" y2="96" stroke="var(--ink)" strokeWidth="2" />
                <line x1="86" y1="62" x2="86" y2="96" stroke="var(--ink)" strokeWidth="2" />
                <line x1="86" y1="62" x2="126" y2="96" stroke="var(--ink)" strokeWidth="2" />
                <circle cx="86" cy="58" r="10" fill="var(--bg-solid)" stroke="var(--ink)" strokeWidth="1.6" />
                <text x="86" y="61.5" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">C*</text>
                {/* 3 Complementary binding tips: Triangle (COOH), Circle (OH/NH2), Square (CH3) */}
                <polygon points="46,110 37,93 55,93" fill="var(--accent)" />
                <circle cx="86" cy="101" r="8.5" fill="var(--accent-ok)" />
                <rect x="118" y="93" width="16" height="16" rx="2" fill="var(--accent-warn)" />

                {/* Chiral Enzyme Pocket Surface */}
                <path
                  d="M 18 118 L 34 118 L 46 135 L 58 118 L 74 118 A 12 12 0 0 0 98 118 L 114 118 L 114 134 L 138 134 L 138 118 L 154 118 L 154 166 L 18 166 Z"
                  fill="color-mix(in srgb, var(--accent-ok) 11%, var(--bg-solid))"
                  stroke="var(--accent-ok)"
                  strokeWidth="1.5"
                />
                <text x="86" y="153" textAnchor="middle" fill="var(--accent-ok)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
                  {lang === 'zh' ? '手性活性位点' : 'ACTIVE SITE'}
                </text>
              </g>

              {/* RIGHT: (−)-Enantiomer mismatches chiral enzyme active site */}
              <g transform="translate(170, 0)" opacity={plusPercent <= 50 ? 1 : 0.45}>
                <text x="86" y="18" textAnchor="middle" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
                  {lang === 'zh' ? '(−)-B · 空间错配 ✗' : '(−)-B · MISMATCH ✗'}
                </text>
                {/* Drug molecule (−)-B: left and right tips swapped! */}
                <line x1="86" y1="62" x2="46" y2="96" stroke="var(--ink)" strokeWidth="2" />
                <line x1="86" y1="62" x2="86" y2="96" stroke="var(--ink)" strokeWidth="2" />
                <line x1="86" y1="62" x2="126" y2="96" stroke="var(--ink)" strokeWidth="2" />
                <circle cx="86" cy="58" r="10" fill="var(--bg-solid)" stroke="var(--ink)" strokeWidth="1.6" />
                <text x="86" y="61.5" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">C*</text>
                {/* Swapped: Square on left, Circle middle, Triangle on right */}
                <rect x="38" y="93" width="16" height="16" rx="2" fill="var(--accent-warn)" />
                <circle cx="86" cy="101" r="8.5" fill="var(--accent-ok)" />
                <polygon points="126,110 117,93 135,93" fill="var(--accent)" />

                {/* Identical Chiral Enzyme Pocket Surface */}
                <path
                  d="M 18 118 L 34 118 L 46 135 L 58 118 L 74 118 A 12 12 0 0 0 98 118 L 114 118 L 114 134 L 138 134 L 138 118 L 154 118 L 154 166 L 18 166 Z"
                  fill="color-mix(in srgb, var(--accent-err) 11%, var(--bg-solid))"
                  stroke="var(--accent-err)"
                  strokeWidth="1.5"
                />
                {/* Clash marks rendered on top of pocket */}
                <text x="46" y="129" textAnchor="middle" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">✕</text>
                <text x="126" y="129" textAnchor="middle" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">✕</text>
                <text x="86" y="153" textAnchor="middle" fill="var(--accent-err)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
                  {lang === 'zh' ? '无法结合 / 副作用' : 'NO BINDING / SIDE EFFECT'}
                </text>
              </g>

              <text x="170" y="188" textAnchor="middle" fill="var(--ink-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
                {lang === 'zh'
                  ? '生物酶与受体自身具手性：使用手性催化剂（chiral catalyst）可避免外消旋浪费与毒副作用'
                  : 'Receptors are chiral: chiral catalysts produce a single active enantiomer with smaller dose & fewer side effects'}
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
