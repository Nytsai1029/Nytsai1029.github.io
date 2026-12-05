import gsap from 'gsap';

// Cap single-frame delta so transient heavy route/GC stalls (>120ms) never fast-forward
// a 410ms Liquid Glass glide straight to completion in one frame.
gsap.ticker.lagSmoothing(120, 16);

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
const activeTimelineMap = new WeakMap<HTMLElement, gsap.core.Timeline>();

function isGlideActive(el: HTMLElement): boolean {
  const tl = activeTimelineMap.get(el);
  if (tl && !tl.paused() && tl.progress() < 1) return true;
  return gsap.isTweening(el);
}

function nearlyEqual(a: number, b: number): boolean {
  return Math.abs(a - b) < 0.5;
}

/**
 * 120fps FLIP (First-Last-Invert-Play) iOS 26 Liquid Glass Loupe transition.
 * Sets final width/height ONCE on an isolated `contain: layout style` element,
 * inverts initial offset/scale from the previous geometry (or live in-flight
 * transform on rapid clicks), and runs EVERY frame purely on the GPU compositor
 * (`x`, `y`, `scaleX`, `scaleY`, `opacity` on ::after).
 */
export function animateLiquidSelector(
  el: HTMLElement,
  target: LiquidGlideTarget,
  opts: LiquidGlideOptions
): gsap.core.Timeline | null {
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const prev = lastGeomMap.get(el);
  const nextX = target.x ?? prev?.x ?? 0;
  const nextY = target.y ?? prev?.y ?? 0;
  const nextW = target.width ?? prev?.width ?? (el.offsetWidth || 1);
  const nextH = target.height ?? prev?.height ?? (el.offsetHeight || 1);

  // Never let a redundant layout sync (ResizeObserver / font check) kill an in-flight glide
  // when the target geometry has not actually changed.
  const gliding = isGlideActive(el);
  if (
    opts.immediate &&
    prev &&
    gliding &&
    nearlyEqual(prev.x, nextX) &&
    nearlyEqual(prev.y, nextY) &&
    nearlyEqual(prev.width, nextW) &&
    nearlyEqual(prev.height, nextH)
  ) {
    return null;
  }

  // Capture live visual geometry mid-flight (0 DOM reads) for seamless rapid retargeting
  let startCenterX = prev ? prev.x + prev.width / 2 : nextX + nextW / 2;
  let startCenterY = prev ? prev.y + prev.height / 2 : nextY + nextH / 2;
  let startVisualW = prev ? prev.width : nextW;
  let startVisualH = prev ? prev.height : nextH;

  if (prev && gliding) {
    const liveX = Number(gsap.getProperty(el, 'x'));
    const liveY = Number(gsap.getProperty(el, 'y'));
    const liveSX = Number(gsap.getProperty(el, 'scaleX')) || 1;
    const liveSY = Number(gsap.getProperty(el, 'scaleY')) || 1;
    if (Number.isFinite(liveX)) startCenterX = liveX + prev.width / 2;
    if (Number.isFinite(liveY)) startCenterY = liveY + prev.height / 2;
    startVisualW = Math.max(1, prev.width * liveSX);
    startVisualH = Math.max(1, prev.height * liveSY);
  }

  const prevTl = activeTimelineMap.get(el);
  if (prevTl) {
    activeTimelineMap.delete(el);
    prevTl.kill();
  }
  gsap.killTweensOf(el);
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

  const actualDx = nextX + nextW / 2 - startCenterX;
  const actualDy = nextY + nextH / 2 - startCenterY;
  const travelDistance = Math.max(opts.distance, Math.hypot(actualDx, actualDy));

  if (opts.immediate || reduce || !prev || travelDistance < 2) {
    el.classList.remove('is-gliding');
    gsap.set(el, staticProps);
    return null;
  }

  const distFactor = Math.min(1, Math.max(0.28, travelDistance / 220));
  const dir =
    opts.axis === 'x'
      ? actualDx !== 0
        ? actualDx >= 0
          ? 1
          : -1
        : opts.direction >= 0
          ? 1
          : -1
      : actualDy !== 0
        ? actualDy >= 0
          ? 1
          : -1
        : opts.direction >= 0
          ? 1
          : -1;

  el.style.setProperty('--glide-dir', String(dir));
  el.classList.add('is-gliding');

  // FLIP invert: lock final box dimensions once, then invert visual start via GPU transform
  const startProps: gsap.TweenVars = { opacity: 1, force3D: true };
  if (target.width !== undefined) startProps.width = nextW;
  if (target.height !== undefined) startProps.height = nextH;

  if (opts.axis === 'x') {
    startProps.x = startCenterX - nextW / 2;
    if (target.y !== undefined) {
      startProps.y = startCenterY - nextH / 2;
    }
    startProps.scaleX = Math.max(0.45, Math.min(2.2, startVisualW / Math.max(1, nextW)));
    startProps.scaleY = Math.max(0.65, Math.min(1.6, startVisualH / Math.max(1, nextH)));
  } else {
    startProps.y = startCenterY - nextH / 2;
    if (target.x !== undefined) {
      startProps.x = startCenterX - nextW / 2;
    }
    startProps.scaleX = 1;
    startProps.scaleY = Math.max(0.45, Math.min(2.2, startVisualH / Math.max(1, nextH)));
  }

  gsap.set(el, startProps);

  const moveDur = 0.32 + 0.08 * distFactor;
  const overshoot = opts.axis === 'x' ? 1.18 + 0.24 * distFactor : 1.12 + 0.18 * distFactor;

  const tl = gsap.timeline({
    onComplete: () => {
      if (activeTimelineMap.get(el) === tl) activeTimelineMap.delete(el);
      el.classList.remove('is-gliding');
    },
    onInterrupt: () => {
      if (activeTimelineMap.get(el) === tl) activeTimelineMap.delete(el);
      el.classList.remove('is-gliding');
    },
  });
  activeTimelineMap.set(el, tl);

  // 1. Primary spring translation (GPU-only translate3d)
  const moveVars: gsap.TweenVars = {
    duration: moveDur,
    ease: `back.out(${overshoot.toFixed(2)})`,
    force3D: true,
  };
  if (target.x !== undefined) moveVars.x = nextX;
  if (target.y !== undefined) moveVars.y = nextY;
  tl.to(el, moveVars, 0);

  // 2. Fluid optical loupe swell & crisp surface-tension settle (GPU-only scale)
  if (opts.axis === 'x') {
    const peakSX = 1.07 + 0.11 * distFactor;
    const peakSY = opts.contained ? 1.1 + 0.06 * distFactor : 1.14 + 0.07 * distFactor;
    tl.to(el, { scaleX: peakSX, scaleY: peakSY, duration: 0.11, ease: 'power2.out', force3D: true }, 0)
      .to(el, { scaleX: 0.97, scaleY: 1.02, duration: 0.09, ease: 'power2.inOut', force3D: true }, 0.11)
      .to(el, { scaleX: 1, scaleY: 1, duration: 0.22, ease: 'back.out(1.22)', force3D: true }, 0.19)
      .call(
        () => {
          if (activeTimelineMap.get(el) === tl) el.classList.remove('is-gliding');
        },
        undefined,
        moveDur * 0.86
      );
  } else {
    const peakSY = 1.06 + 0.08 * distFactor;
    tl.to(el, { scaleX: 1.025, scaleY: peakSY, duration: 0.11, ease: 'power2.out', force3D: true }, 0)
      .to(el, { scaleX: 0.985, scaleY: 0.98, duration: 0.09, ease: 'power2.inOut', force3D: true }, 0.11)
      .to(el, { scaleX: 1, scaleY: 1, duration: 0.2, ease: 'back.out(1.18)', force3D: true }, 0.19)
      .call(
        () => {
          if (activeTimelineMap.get(el) === tl) el.classList.remove('is-gliding');
        },
        undefined,
        moveDur * 0.86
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

/**
 * Mount-only layout observer for Liquid Glass selector containers.
 * Ignores ResizeObserver's mandatory initial observation callback and only fires
 * `onRelayout` when the container's box genuinely changes size, when the window
 * resizes, or once when web fonts finish loading — never interrupting active glides.
 */
export function observeLiquidContainer(
  container: HTMLElement,
  onRelayout: () => void
): () => void {
  let cancelled = false;
  let lastW = container.clientWidth;
  let lastH = container.clientHeight;
  let initialized = false;
  let rafId = 0;

  const scheduleRelayout = () => {
    if (cancelled || rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      if (!cancelled) onRelayout();
    });
  };

  const ro =
    typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver((entries) => {
          const rect = entries[0]?.contentRect;
          const nextW = rect ? Math.round(rect.width) : container.clientWidth;
          const nextH = rect ? Math.round(rect.height) : container.clientHeight;
          if (!initialized) {
            initialized = true;
            lastW = nextW;
            lastH = nextH;
            return;
          }
          if (Math.abs(nextW - lastW) > 0.5 || Math.abs(nextH - lastH) > 0.5) {
            lastW = nextW;
            lastH = nextH;
            scheduleRelayout();
          }
        })
      : null;
  ro?.observe(container);

  if (typeof document !== 'undefined' && document.fonts && document.fonts.status !== 'loaded') {
    document.fonts.ready.then(() => {
      if (!cancelled) scheduleRelayout();
    });
  }

  window.addEventListener('resize', scheduleRelayout, { passive: true });

  return () => {
    cancelled = true;
    ro?.disconnect();
    window.removeEventListener('resize', scheduleRelayout);
    if (rafId) cancelAnimationFrame(rafId);
  };
}
