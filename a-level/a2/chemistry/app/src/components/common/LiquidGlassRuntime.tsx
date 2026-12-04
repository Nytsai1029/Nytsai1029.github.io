import React, { useEffect, useState } from 'react';
import { FPSGuard, LiquidGlassFilter } from '@sohumsuthar/liquid-glass';
import { Spotlight, useLiquidGlassEffects } from '@sohumsuthar/liquid-glass/hooks';
import { buildDisplacementLUT, renderDisplacementMap } from '@sohumsuthar/liquid-glass/optics';

interface LiquidGlassRuntimeProps {
  routeKey: string;
}

let cachedDisplacementDataUrl: string | null = null;

function createRayTracedDisplacementMap(): string {
  if (cachedDisplacementDataUrl) return cachedDisplacementDataUrl;
  if (typeof document === 'undefined') return '';
  try {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';
    const img = ctx.createImageData(size, size);
    const { lut } = buildDisplacementLUT(255);
    renderDisplacementMap(img.data, {
      width: size,
      height: size,
      radius: 24,
      bezel: 24,
      lut,
    });
    ctx.putImageData(img, 0, 0);
    cachedDisplacementDataUrl = canvas.toDataURL('image/png');
    return cachedDisplacementDataUrl;
  } catch {
    return '';
  }
}

export const LiquidGlassRuntime: React.FC<LiquidGlassRuntimeProps> = ({ routeKey }) => {
  const [displacementMap, setDisplacementMap] = useState<string>('');

  useEffect(() => {
    setDisplacementMap(createRayTracedDisplacementMap());
  }, []);

  // Cursor key-light rotation (--lg-light-angle) + sitewide optical spotlight;
  // reveal & scroll-squash stay off so GSAP manages clean entrances and Island morphing.
  useLiquidGlassEffects({
    cursor: true,
    spotlight: true,
    reveal: false,
    scroll: false,
    routeKey,
  });

  return (
    <>
      <LiquidGlassFilter
        displacementMap={displacementMap}
        scale={0.1}
        smScale={0.075}
        dispersion={3.5}
        smDispersion={0}
      />
      <Spotlight />
      <FPSGuard />
    </>
  );
};
