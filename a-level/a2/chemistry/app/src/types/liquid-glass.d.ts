declare module '@sohumsuthar/liquid-glass' {
  import type React from 'react';

  export interface LiquidLensOptions {
    bezel?: number;
    refraction?: number;
    dispersion?: number;
    radius?: number;
    maxTexture?: number;
  }

  export interface LiquidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
    macro?: boolean;
    variant?: 'clear' | 'regular';
    dimmed?: boolean;
    interactive?: boolean;
    lens?: boolean;
    lensOptions?: LiquidLensOptions;
    mobileFlat?: boolean;
    contentClassName?: string;
    contentStyle?: React.CSSProperties;
    children?: React.ReactNode;
  }

  export interface LiquidGlassFilterProps {
    displacementMap: string;
    scale?: number;
    smScale?: number;
    dispersion?: number;
    smDispersion?: number;
  }

  export const LiquidGlass: React.FC<LiquidGlassProps>;
  export const LiquidGlassFilter: React.FC<LiquidGlassFilterProps>;
  export const FPSGuard: React.FC;
  export default LiquidGlass;
}

declare module '@sohumsuthar/liquid-glass/hooks' {
  import type React from 'react';

  export interface LiquidGlassEffectsOptions {
    cursor?: boolean;
    spotlight?: boolean;
    reveal?: boolean;
    scroll?: boolean;
    routeKey?: string;
  }

  export function useLiquidGlassEffects(opts?: LiquidGlassEffectsOptions): void;
  export const Spotlight: React.FC;
}

declare module '@sohumsuthar/liquid-glass/hooks/useLiquidLens' {
  import type React from 'react';
  import type { LiquidLensOptions } from '@sohumsuthar/liquid-glass';

  export function useLiquidLens(
    ref: React.RefObject<HTMLElement | null>,
    options?: LiquidLensOptions
  ): { filter: string; svg: React.ReactNode };
}

declare module '@sohumsuthar/liquid-glass/optics' {
  export function buildDisplacementLUT(samples?: number): { lut: Float32Array; peak: number };
  export function renderDisplacementMap(
    data: Uint8ClampedArray,
    opts: { width: number; height: number; radius: number; bezel: number; lut: Float32Array }
  ): void;
  export function dispersionScales(strength: number): { red: number; green: number; blue: number };
}

declare module '@sohumsuthar/liquid-glass/css/liquid-glass-core.css';
declare module '@sohumsuthar/liquid-glass/css/liquid-glass-effects.css';
declare module '@sohumsuthar/liquid-glass/css/liquid-glass-nav.css';
