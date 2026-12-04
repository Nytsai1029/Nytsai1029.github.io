import gsap from 'gsap';

export interface LiquidGlideTarget {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

export interface LiquidGlideOptions {
  axis: 'x' | 'y';
  distance: number;
  direction: number;
  immediate?: boolean;
  /** Keep height swell slightly gentler inside overflow-hidden containers (e.g. TopNav). */
  contained?: boolean;
}

interface GeomCache {
  x: number;
  y: number;
  width: number;
  height: number;
}

const lastGeomMap = new WeakMap<HTMLElement, GeomCache>();

/**
 * 120fps FLIP (First-Last-Invert-Play) iOS 26 Liquid Glass Loupe transition.
 * Sets final width/height ONCE on an isolated `contain: layout style` element,
 * inverts initial offset/scale from the previous geometry, and runs EVERY frame
 * purely on the GPU compositor (`x`, `y`, `scaleX`, `scaleY`, `opacity` on ::after).
 * Zero layout reflows and zero repaints per animation frame.
 */
export function animateLiquidSelector(
  el: HTMLElement,
  target: LiquidGlideTarget,
  opts: LiquidGlideOptions
): gsap.core.Timeline | null {
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  gsap.killTweensOf(el);

  const prev = lastGeomMap.get(el);
  const nextX = target.x ?? prev?.x ?? 0;
  const nextY = target.y ?? prev?.y ?? 0;
  const nextW = target.width ?? prev?.width ?? (el.offsetWidth || 1);
  const nextH = target.height ?? prev?.height ?? (el.offsetHeight || 1);

  lastGeomMap.set(el, { x: nextX, y: nextY, width: nextW, height: nextH });

  const staticProps: gsap.TweenVars = {
    opacity: 1,
    scaleX: 1,
    scaleY: 1,
    force3D: true,
  };
  if (target.x !== undefined) staticProps.x = target.x;
  if (target.y !== undefined) staticProps.y = target.y;
  if (target.width !== undefined) staticProps.width = target.width;
  if (target.height !== undefined) staticProps.height = target.height;

  if (opts.immediate || reduce || !prev || opts.distance < 2) {
    el.classList.remove('is-gliding');
    gsap.set(el, staticProps);
    return null;
  }

  const distFactor = Math.min(1, Math.max(0.28, opts.distance / 220));
  const dir = opts.direction >= 0 ? 1 : -1;
  el.style.setProperty('--glide-dir', String(dir));
  el.classList.add('is-gliding');

  // FLIP invert: lock final box dimensions once, then invert visual start via GPU transform
  const startProps: gsap.TweenVars = { opacity: 1, force3D: true };
  if (target.width !== undefined) startProps.width = nextW;
  if (target.height !== undefined) startProps.height = nextH;

  if (opts.axis === 'x') {
    const prevCenterX = prev.x + prev.width / 2;
    startProps.x = prevCenterX - nextW / 2;
    if (target.y !== undefined) startProps.y = nextY;
    startProps.scaleX = Math.max(0.45, Math.min(2.2, prev.width / Math.max(1, nextW)));
    startProps.scaleY = 1;
  } else {
    const prevCenterY = prev.y + prev.height / 2;
    startProps.y = prevCenterY - nextH / 2;
    if (target.x !== undefined) startProps.x = nextX;
    startProps.scaleX = 1;
    startProps.scaleY = Math.max(0.45, Math.min(2.2, prev.height / Math.max(1, nextH)));
  }

  gsap.set(el, startProps);

  const moveDur = 0.38 + 0.08 * distFactor;
  const overshoot = opts.axis === 'x' ? 1.24 + 0.32 * distFactor : 1.14 + 0.22 * distFactor;

  const tl = gsap.timeline({
    onComplete: () => {
      el.classList.remove('is-gliding');
    },
    onInterrupt: () => {
      el.classList.remove('is-gliding');
    },
  });

  // 1. Primary spring translation (GPU-only translate3d)
  const moveVars: gsap.TweenVars = {
    duration: moveDur,
    ease: `back.out(${overshoot.toFixed(2)})`,
    force3D: true,
  };
  if (target.x !== undefined) moveVars.x = nextX;
  if (target.y !== undefined) moveVars.y = nextY;
  tl.to(el, moveVars, 0);

  // 2. Fluid optical loupe swell & surface-tension settle (GPU-only scale)
  if (opts.axis === 'x') {
    const peakSX = 1.07 + 0.13 * distFactor;
    const peakSY = opts.contained ? 1.12 + 0.06 * distFactor : 1.16 + 0.09 * distFactor;
    tl.to(el, { scaleX: peakSX, scaleY: peakSY, duration: 0.12, ease: 'power2.out', force3D: true }, 0)
      .to(el, { scaleX: 0.965, scaleY: 1.03, duration: 0.11, ease: 'power2.inOut', force3D: true }, 0.13)
      .to(el, { scaleX: 1, scaleY: 1, duration: 0.34, ease: 'elastic.out(1.05, 0.56)', force3D: true }, 0.23)
      .call(
        () => {
          el.classList.remove('is-gliding');
        },
        undefined,
        moveDur * 0.84
      );
  } else {
    const peakSY = 1.06 + 0.08 * distFactor;
    tl.to(el, { scaleX: 1.03, scaleY: peakSY, duration: 0.12, ease: 'power2.out', force3D: true }, 0)
      .to(el, { scaleX: 0.985, scaleY: 0.975, duration: 0.1, ease: 'power2.inOut', force3D: true }, 0.13)
      .to(el, { scaleX: 1, scaleY: 1, duration: 0.3, ease: 'elastic.out(1.04, 0.58)', force3D: true }, 0.22)
      .call(
        () => {
          el.classList.remove('is-gliding');
        },
        undefined,
        moveDur * 0.84
      );
  }

  return tl;
}

/**
 * Attaches native iOS 26 pointer-down optical loupe swell (.is-pressed) to a
 * selector container so pressing any segment immediately energizes and lifts
 * the glass droplet before release.
 */
export function bindLiquidPress(container: HTMLElement, indicator: HTMLElement): () => void {
  const onDown = (e: PointerEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target?.closest('button, a')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    indicator.classList.add('is-pressed');
  };
  const onUp = () => {
    indicator.classList.remove('is-pressed');
  };

  container.addEventListener('pointerdown', onDown, { passive: true });
  window.addEventListener('pointerup', onUp, { passive: true });
  window.addEventListener('pointercancel', onUp, { passive: true });
  container.addEventListener('pointerleave', onUp, { passive: true });

  return () => {
    indicator.classList.remove('is-pressed');
    container.removeEventListener('pointerdown', onDown);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
    container.removeEventListener('pointerleave', onUp);
  };
}
