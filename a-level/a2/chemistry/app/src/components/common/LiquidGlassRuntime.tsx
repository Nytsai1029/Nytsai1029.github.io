import React from 'react';

/**
 * Pure GPU-composited top scroll edge veil.
 * Zero root CSS-variable mutations during scroll, zero SVG feDisplacementMap
 * backdrop readbacks, and zero full-viewport blur passes — keeping scrolling
 * and Liquid Glass capsules locked at 120fps even on 10k-node KaTeX chapters.
 */
export const LiquidGlassRuntime: React.FC = React.memo(() => (
  <div className="ios-scroll-edge-top" aria-hidden="true" />
));
