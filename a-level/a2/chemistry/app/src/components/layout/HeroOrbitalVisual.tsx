import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { LiquidGlass } from '@sohumsuthar/liquid-glass';
import { useI18n } from '../../context/I18nContext';
import { animateLiquidSelector, bindLiquidPress, observeLiquidContainer } from '../common/liquidSelector';

gsap.registerPlugin(useGSAP);

type VisualMode = 'orbital' | 'gibbs' | 'titration';

const HEX_VERTICES: [number, number][] = Array.from({ length: 6 }, (_, i) => {
  const angle = (Math.PI / 3) * i - Math.PI / 2;
  return [180 + 68 * Math.cos(angle), 132 + 68 * Math.sin(angle)];
});

const HEX_PATH = HEX_VERTICES.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ') + ' Z';

// Precomputed smooth weak-acid / strong-base titration curve
const TITRATION_PATH =
  'M 56,204 C 86,192 126,184 164,177 C 188,172 199,164 205,132 C 211,96 220,76 248,68 C 276,61 304,58 326,56';

export const HeroOrbitalVisual: React.FC = React.memo(() => {
  const { t, lang } = useI18n();
  const [mode, setMode] = useState<VisualMode>('orbital');
  const frameRef = useRef<HTMLDivElement | null>(null);
  const parallaxRef = useRef<SVGGElement | null>(null);
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const tabIndicatorRef = useRef<HTMLSpanElement | null>(null);
  const tabReadyRef = useRef(false);
  const tabPrevXRef = useRef<number | null>(null);
  const tabPrevLangRef = useRef(lang);
  const quickXRef = useRef<((v: number) => void) | null>(null);
  const quickYRef = useRef<((v: number) => void) | null>(null);
  const rectCacheRef = useRef<DOMRect | null>(null);
  const loopTweensRef = useRef<gsap.core.Tween[]>([]);

  // Mount-only press swell & container-resize observer (never kills active glides)
  useEffect(() => {
    const tabsEl = tabsRef.current;
    const indEl = tabIndicatorRef.current;
    if (!tabsEl || !indEl) return;

    const unbindPress = bindLiquidPress(tabsEl, indEl);
    const unobserve = observeLiquidContainer(tabsEl, () => {
      const activeTab = tabsEl.querySelector<HTMLButtonElement>('.hero-visual-tab.is-active');
      if (!activeTab) return;
      const x = activeTab.offsetLeft;
      const y = activeTab.offsetTop;
      const width = activeTab.offsetWidth;
      const height = activeTab.offsetHeight;
      tabPrevXRef.current = x;
      animateLiquidSelector(
        indEl,
        { x, y, width, height },
        { axis: 'x', distance: 0, direction: 1, immediate: true }
      );
    });

    return () => {
      unbindPress();
      unobserve();
      gsap.killTweensOf(indEl);
    };
  }, []);

  useLayoutEffect(() => {
    const tabsEl = tabsRef.current;
    const indEl = tabIndicatorRef.current;
    if (!tabsEl || !indEl) return;

    const langChanged = tabPrevLangRef.current !== lang;
    tabPrevLangRef.current = lang;

    const activeTab = tabsEl.querySelector<HTMLButtonElement>('.hero-visual-tab.is-active');
    if (!activeTab) {
      gsap.set(indEl, { opacity: 0 });
      tabPrevXRef.current = null;
      return;
    }

    const x = activeTab.offsetLeft;
    const y = activeTab.offsetTop;
    const width = activeTab.offsetWidth;
    const height = activeTab.offsetHeight;
    const prevX = tabPrevXRef.current;
    const delta = prevX !== null ? x - prevX : 0;
    tabPrevXRef.current = x;

    animateLiquidSelector(
      indEl,
      { x, y, width, height },
      {
        axis: 'x',
        distance: Math.abs(delta),
        direction: delta >= 0 ? 1 : -1,
        immediate: !tabReadyRef.current || prevX === null || langChanged,
      }
    );
    tabReadyRef.current = true;
  }, [mode, lang]);

  const tabBtnRefs = useRef<Partial<Record<VisualMode, HTMLButtonElement | null>>>({});

  useEffect(() => {
    const el = parallaxRef.current;
    if (!el) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncParallax = () => {
      if (mq.matches) {
        quickXRef.current = null;
        quickYRef.current = null;
        gsap.set(el, { x: 0, y: 0 });
      } else {
        quickXRef.current = gsap.quickTo(el, 'x', { duration: 0.65, ease: 'power3.out' });
        quickYRef.current = gsap.quickTo(el, 'y', { duration: 0.65, ease: 'power3.out' });
      }
    };
    syncParallax();
    mq.addEventListener('change', syncParallax);
    return () => {
      mq.removeEventListener('change', syncParallax);
    };
  }, []);

  // Pause infinite orbital/beacon tweens when scrolled out of the viewport
  useEffect(() => {
    const el = frameRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const paused = !entry.isIntersecting;
        loopTweensRef.current.forEach((tw) => tw.paused(paused));
      },
      { threshold: 0.02 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      loopTweensRef.current = [];
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (mode === 'orbital') {
          gsap.fromTo(
            '.orbital-fade',
            { opacity: 0, scale: 0.94, svgOrigin: '180 132' },
            { opacity: 1, scale: 1, duration: 0.52, stagger: 0.04, ease: 'power3.out' }
          );
          loopTweensRef.current.push(
            gsap.to('.orbital-spin', {
              rotation: 360,
              svgOrigin: '180 132',
              duration: 28,
              repeat: -1,
              ease: 'none',
            }),
            gsap.to('.orbital-counter-spin', {
              rotation: -360,
              svgOrigin: '180 132',
              duration: 42,
              repeat: -1,
              ease: 'none',
            }),
            gsap.to('.orbital-pulse', {
              scale: 1.07,
              opacity: 0.55,
              svgOrigin: '180 132',
              duration: 2.8,
              delay: 0.54,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            })
          );
        } else if (mode === 'gibbs') {
          gsap.fromTo(
            '.gibbs-line',
            { strokeDashoffset: 340 },
            { strokeDashoffset: 0, duration: 0.7, ease: 'power3.out' }
          );
          gsap.fromTo(
            '.gibbs-reveal',
            { opacity: 0, y: 6 },
            { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power3.out' }
          );
          loopTweensRef.current.push(
            gsap.to('.gibbs-beacon', {
              scale: 1.75,
              opacity: 0,
              svgOrigin: '202 134',
              duration: 2.1,
              repeat: -1,
              ease: 'power2.out',
            })
          );
        } else {
          gsap.fromTo(
            '.titration-stroke',
            { strokeDashoffset: 420 },
            { strokeDashoffset: 0, duration: 0.78, ease: 'power3.out' }
          );
          gsap.fromTo(
            '.titration-reveal',
            { opacity: 0, y: 6 },
            { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power3.out' }
          );
          loopTweensRef.current.push(
            gsap.to('.titration-beacon', {
              scale: 1.75,
              opacity: 0,
              svgOrigin: '205 132',
              duration: 2.2,
              repeat: -1,
              ease: 'power2.out',
            })
          );
        }
      });
      return () => mm.revert();
    },
    { scope: frameRef, dependencies: [mode], revertOnUpdate: true }
  );

  const handlePointerEnter = () => {
    if (frameRef.current) rectCacheRef.current = frameRef.current.getBoundingClientRect();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!quickXRef.current || !quickYRef.current) return;
    const rect = rectCacheRef.current ?? frameRef.current?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    quickXRef.current(nx * 9);
    quickYRef.current(ny * 7);
  };

  const handlePointerLeave = () => {
    rectCacheRef.current = null;
    quickXRef.current?.(0);
    quickYRef.current?.(0);
  };

  const modes: { id: VisualMode; label: string }[] = [
    { id: 'orbital', label: t('hero.visualMode1') },
    { id: 'gibbs', label: t('hero.visualMode2') },
    { id: 'titration', label: t('hero.visualMode3') },
  ];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % modes.length;
    else if (e.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + modes.length) % modes.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = modes.length - 1;
    if (nextIdx >= 0) {
      e.preventDefault();
      const nextMode = modes[nextIdx].id;
      setMode(nextMode);
      tabBtnRefs.current[nextMode]?.focus();
    }
  };

  return (
    <div className="hero-visual-panel">
      <LiquidGlass
        macro
        variant="regular"
        className="hero-visual-frame"
      >
        <div
          ref={frameRef}
          id="hero-visual-tabpanel"
          role="tabpanel"
          aria-labelledby={`hero-tab-${mode}`}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
        <svg
          className="hero-visual-svg"
          viewBox="0 0 360 270"
          role="img"
          aria-label={t('hero.visualAria')}
        >
          <defs>
            <pattern id="heroMicroGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="var(--glass-grid)"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>

          {/* Clean architectural instrument coordinate frame */}
          <rect x="0" y="0" width="360" height="270" rx="14" fill="url(#heroMicroGrid)" />
          <g stroke="var(--rule)" strokeWidth="0.75">
            <line x1="24" y1="24" x2="34" y2="24" />
            <line x1="24" y1="24" x2="24" y2="34" />
            <line x1="336" y1="24" x2="326" y2="24" />
            <line x1="336" y1="24" x2="336" y2="34" />
            <line x1="24" y1="246" x2="34" y2="246" />
            <line x1="24" y1="246" x2="24" y2="236" />
            <line x1="336" y1="246" x2="326" y2="246" />
            <line x1="336" y1="246" x2="336" y2="236" />
          </g>

          <g ref={parallaxRef}>
            {mode === 'orbital' && (
              <g>
                {/* Outer harmonic resonance guide */}
                <circle
                  className="orbital-fade orbital-counter-spin"
                  cx="180"
                  cy="132"
                  r="96"
                  fill="none"
                  stroke="var(--rule-strong)"
                  strokeWidth="0.9"
                  strokeDasharray="3 6"
                />
                {/* Delocalised π-cloud pulse */}
                <circle
                  className="orbital-fade orbital-pulse"
                  cx="180"
                  cy="132"
                  r="52"
                  fill="var(--accent-primary-soft)"
                  stroke="var(--accent-primary)"
                  strokeWidth="1.2"
                  strokeOpacity="0.45"
                />
                {/* Benzene sigma ring */}
                <path
                  className="orbital-fade"
                  d={HEX_PATH}
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  strokeOpacity="0.82"
                />
                {/* Inner delocalised π-electron torus */}
                <circle
                  className="orbital-fade"
                  cx="180"
                  cy="132"
                  r="41"
                  fill="none"
                  stroke="var(--accent-primary)"
                  strokeWidth="1.8"
                  strokeDasharray="6 4"
                />
                {/* 6 carbon p-orbital nodes */}
                {HEX_VERTICES.map(([x, y], i) => (
                  <g key={i} className="orbital-fade">
                    <circle cx={x} cy={y} r="7.5" fill="var(--bg-elevated)" stroke="var(--rule-strong)" strokeWidth="1" />
                    <circle cx={x} cy={y} r="2.6" fill="var(--ink)" />
                  </g>
                ))}
                {/* Orbiting π-electrons */}
                <g className="orbital-spin">
                  {[0, 60, 120, 180, 240, 300].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    const cx = 180 + 41 * Math.cos(rad);
                    const cy = 132 + 41 * Math.sin(rad);
                    return (
                      <circle
                        key={deg}
                        cx={cx}
                        cy={cy}
                        r={deg % 120 === 0 ? 3.2 : 2}
                        fill="var(--accent-primary)"
                        opacity={deg % 120 === 0 ? 0.95 : 0.45}
                      />
                    );
                  })}
                </g>
                <text
                  x="180"
                  y="246"
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontSize="10.5"
                  fill="var(--ink-muted)"
                >
                  C₆H₆ · 6 delocalised π-electrons · CH.15
                </text>
              </g>
            )}

            {mode === 'gibbs' && (
              <g>
                {/* Axes */}
                <g stroke="var(--rule-strong)" strokeWidth="1">
                  <line x1="54" y1="42" x2="54" y2="218" />
                  <line x1="54" y1="134" x2="322" y2="134" strokeDasharray="4 4" />
                  <line x1="54" y1="218" x2="322" y2="218" />
                </g>
                {/* Feasible region tint */}
                <rect
                  className="gibbs-reveal"
                  x="55"
                  y="134"
                  width="267"
                  height="83"
                  fill="var(--accent-primary-soft)"
                  opacity="0.7"
                />
                {/* ΔG(T) = ΔH - TΔS line */}
                <line
                  className="gibbs-line"
                  x1="68"
                  y1="66"
                  x2="310"
                  y2="190"
                  stroke="var(--accent-primary)"
                  strokeWidth="2.2"
                  strokeDasharray="340"
                  strokeLinecap="round"
                />
                {/* Crossover point T_c */}
                <circle className="gibbs-beacon" cx="202" cy="134" r="7" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
                <circle className="gibbs-reveal" cx="202" cy="134" r="4.2" fill="var(--accent-primary)" />
                <line
                  className="gibbs-reveal"
                  x1="202"
                  y1="134"
                  x2="202"
                  y2="218"
                  stroke="var(--accent-primary)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                {/* Labels */}
                <text className="gibbs-reveal" x="62" y="54" fontFamily="var(--font-mono)" fontSize="10.5" fill="var(--ink-muted)">
                  ΔG⊖ / kJ mol⁻¹
                </text>
                <text className="gibbs-reveal" x="296" y="210" fontFamily="var(--font-mono)" fontSize="10.5" fill="var(--ink-muted)">
                  T / K
                </text>
                <text className="gibbs-reveal" x="212" y="126" fontFamily="var(--font-mono)" fontSize="10.5" fill="var(--accent-primary)">
                  T = ΔH⊖ / ΔS⊖
                </text>
                <text className="gibbs-reveal" x="70" y="198" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-primary)">
                  ΔG⊖ &lt; 0 · feasible
                </text>
                <text
                  x="180"
                  y="246"
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontSize="10.5"
                  fill="var(--ink-muted)"
                >
                  ΔG⊖ = ΔH⊖ − TΔS⊖ · CH.13
                </text>
              </g>
            )}

            {mode === 'titration' && (
              <g>
                {/* Buffer zone wash */}
                <rect
                  className="titration-reveal"
                  x="86"
                  y="165"
                  width="92"
                  height="28"
                  rx="4"
                  fill="var(--accent-equilibrium-soft)"
                />
                {/* Axes */}
                <g stroke="var(--rule-strong)" strokeWidth="1">
                  <line x1="56" y1="42" x2="56" y2="218" />
                  <line x1="56" y1="218" x2="326" y2="218" />
                </g>
                {/* pH 7 reference */}
                <line
                  x1="56"
                  y1="138"
                  x2="326"
                  y2="138"
                  stroke="var(--rule)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                {/* Sigmoid curve */}
                <path
                  className="titration-stroke"
                  d={TITRATION_PATH}
                  fill="none"
                  stroke="var(--accent-equilibrium)"
                  strokeWidth="2.2"
                  strokeDasharray="420"
                  strokeLinecap="round"
                />
                {/* Half-equivalence point */}
                <circle className="titration-reveal" cx="131" cy="183" r="3.6" fill="var(--accent-primary)" />
                <text className="titration-reveal" x="90" y="158" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-primary)">
                  pH = pKa (buffer)
                </text>
                {/* Equivalence point */}
                <circle className="titration-beacon" cx="205" cy="132" r="7" fill="none" stroke="var(--accent-equilibrium)" strokeWidth="1.5" />
                <circle className="titration-reveal" cx="205" cy="132" r="4.2" fill="var(--accent-equilibrium)" />
                <text className="titration-reveal" x="216" y="135" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-equilibrium)">
                  equivalence
                </text>
                <text className="titration-reveal" x="64" y="54" fontFamily="var(--font-mono)" fontSize="10.5" fill="var(--ink-muted)">
                  pH
                </text>
                <text className="titration-reveal" x="284" y="210" fontFamily="var(--font-mono)" fontSize="10.5" fill="var(--ink-muted)">
                  V(NaOH)
                </text>
                <text
                  x="180"
                  y="246"
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontSize="10.5"
                  fill="var(--ink-muted)"
                >
                  Weak Acid + Strong Base · CH.14
                </text>
              </g>
            )}
          </g>
        </svg>
        </div>
      </LiquidGlass>

      <div className="hero-visual-bar anim-hero">
        <div
          ref={tabsRef}
          className="hero-visual-tabs has-indicator"
          role="tablist"
          aria-label={t('hero.visualTabsAria')}
        >
          <span ref={tabIndicatorRef} className="segmented-indicator" aria-hidden="true" />
          {modes.map((m, idx) => (
            <button
              key={m.id}
              ref={(el) => {
                tabBtnRefs.current[m.id] = el;
              }}
              id={`hero-tab-${m.id}`}
              type="button"
              role="tab"
              aria-selected={mode === m.id}
              aria-controls="hero-visual-tabpanel"
              tabIndex={mode === m.id ? 0 : -1}
              className={`hero-visual-tab${mode === m.id ? ' is-active' : ''}`}
              onClick={() => setMode(m.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <span className="hero-visual-hint">{t('hero.visualHint')}</span>
      </div>
    </div>
  );
});
