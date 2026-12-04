import React, { useEffect, useState } from 'react';
import { LiquidGlassFilter } from '@sohumsuthar/liquid-glass';
import { buildDisplacementLUT, renderDisplacementMap } from '@sohumsuthar/liquid-glass/optics';

interface DisplacementMaps {
  rect: string;
  pill: string;
}

let cachedMaps: DisplacementMaps | null = null;

function renderMapUrl(
  width: number,
  height: number,
  radius: number,
  bezel: number,
  lut: Float32Array
): string {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  const img = ctx.createImageData(width, height);
  renderDisplacementMap(img.data, { width, height, radius, bezel, lut });
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

function createOpticalDisplacementMaps(): DisplacementMaps {
  if (cachedMaps) return cachedMaps;
  if (typeof document === 'undefined') return { rect: '', pill: '' };
  try {
    const { lut } = buildDisplacementLUT(255);
    // Compact smooth Snell displacement maps: 4x-16x fewer pixels to ray-trace,
    // optically lossless because the convex squircle bezel profile is C2-smooth.
    const rect = renderMapUrl(128, 128, 18, 14, lut);
    // Calibrated to the Dynamic Island capsule aspect ratio (~748x48) so end-caps
    // and top/bottom bezels refract cleanly without per-frame ResizeObserver rebuilds.
    const pill = renderMapUrl(256, 36, 18, 12, lut);
    cachedMaps = { rect, pill };
    return cachedMaps;
  } catch {
    return { rect: '', pill: '' };
  }
}

export const LiquidGlassRuntime: React.FC = React.memo(() => {
  const [maps, setMaps] = useState<DisplacementMaps | null>(() => cachedMaps);

  // Defer ray-traced map generation past first paint so startup FCP is unblocked.
  useEffect(() => {
    if (cachedMaps) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    let cancelled = false;
    const run = () => {
      if (cancelled) return;
      const generated = createOpticalDisplacementMaps();
      if (!cancelled) setMaps(generated);
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(run, { timeout: 300 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(id);
      };
    }
    const timer = window.setTimeout(run, 32);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {maps?.rect && (
        <LiquidGlassFilter
          displacementMap={maps.rect}
          scale={0.11}
          smScale={0.08}
          dispersion={0}
          smDispersion={0}
        />
      )}
      {maps?.pill && (
        <svg
          style={{
            position: 'absolute',
            width: 0,
            height: 0,
            overflow: 'hidden',
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        >
          <filter
            id="lg-refract-pill"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            filterUnits="objectBoundingBox"
            primitiveUnits="objectBoundingBox"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={maps.pill}
              xlinkHref={maps.pill}
              x="0"
              y="0"
              width="1"
              height="1"
              preserveAspectRatio="none"
              result="pillMap"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="pillMap"
              scale={0.14}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
      )}
      <div className="ios-scroll-edge-top" aria-hidden="true" />
    </>
  );
});
