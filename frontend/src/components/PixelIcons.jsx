import React from "react";

/* Crisp pixel-art SVGs with black outlines and shape-rendering="crispEdges" */

export function PixelHeart({ size = 48, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Black pixel outline */}
      <rect x="2" y="2" width="4" height="1" fill="#111111" />
      <rect x="10" y="2" width="4" height="1" fill="#111111" />
      <rect x="1" y="3" width="1" height="2" fill="#111111" />
      <rect x="6" y="3" width="1" height="1" fill="#111111" />
      <rect x="9" y="3" width="1" height="1" fill="#111111" />
      <rect x="14" y="3" width="1" height="2" fill="#111111" />
      <rect x="7" y="4" width="2" height="1" fill="#111111" />
      <rect x="0" y="5" width="1" height="3" fill="#111111" />
      <rect x="15" y="5" width="1" height="3" fill="#111111" />
      <rect x="1" y="8" width="1" height="2" fill="#111111" />
      <rect x="14" y="8" width="1" height="2" fill="#111111" />
      <rect x="2" y="10" width="2" height="1" fill="#111111" />
      <rect x="12" y="10" width="2" height="1" fill="#111111" />
      <rect x="4" y="11" width="2" height="1" fill="#111111" />
      <rect x="10" y="11" width="2" height="1" fill="#111111" />
      <rect x="6" y="12" width="1" height="2" fill="#111111" />
      <rect x="9" y="12" width="1" height="2" fill="#111111" />
      <rect x="7" y="14" width="2" height="1" fill="#111111" />

      {/* Coral fill + white specular highlight */}
      <rect x="2" y="3" width="4" height="2" fill="#FF5A5F" />
      <rect x="10" y="3" width="4" height="2" fill="#FF5A5F" />
      <rect x="6" y="4" width="1" height="1" fill="#FF5A5F" />
      <rect x="9" y="4" width="1" height="1" fill="#FF5A5F" />
      <rect x="1" y="5" width="14" height="3" fill="#FF5A5F" />
      <rect x="3" y="5" width="2" height="2" fill="#FFFFFF" />
      <rect x="2" y="8" width="12" height="2" fill="#FF5A5F" />
      <rect x="4" y="10" width="8" height="1" fill="#FF5A5F" />
      <rect x="6" y="11" width="4" height="1" fill="#FF5A5F" />
      <rect x="7" y="12" width="2" height="2" fill="#FF5A5F" />
    </svg>
  );
}

export function PixelECG({ size = 48, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="7" width="3" height="3" fill="#111111" />
      <rect x="4" y="5" width="2" height="3" fill="#111111" />
      <rect x="6" y="2" width="2" height="9" fill="#111111" />
      <rect x="8" y="8" width="2" height="6" fill="#111111" />
      <rect x="10" y="5" width="2" height="5" fill="#111111" />
      <rect x="12" y="7" width="3" height="3" fill="#111111" />

      <rect x="1" y="8" width="3" height="1" fill="#2EC4B6" />
      <rect x="4" y="6" width="2" height="1" fill="#2EC4B6" />
      <rect x="6" y="3" width="2" height="7" fill="#2EC4B6" />
      <rect x="8" y="9" width="2" height="4" fill="#FF5A5F" />
      <rect x="10" y="6" width="2" height="3" fill="#2EC4B6" />
      <rect x="12" y="8" width="3" height="1" fill="#2EC4B6" />
    </svg>
  );
}

export function PixelPill({ size = 48, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="1" width="8" height="14" fill="#111111" />
      <rect x="3" y="2" width="10" height="12" fill="#111111" />
      <rect x="4" y="2" width="8" height="5" fill="#FF9F43" />
      <rect x="5" y="3" width="2" height="3" fill="#FFFFFF" />
      <rect x="4" y="7" width="8" height="2" fill="#111111" />
      <rect x="4" y="9" width="8" height="5" fill="#9B7BEA" />
    </svg>
  );
}

export function PixelChart({ size = 48, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="13" width="14" height="2" fill="#111111" />
      <rect x="2" y="8" width="3" height="5" fill="#111111" />
      <rect x="6" y="5" width="4" height="8" fill="#111111" />
      <rect x="11" y="2" width="3" height="11" fill="#111111" />

      <rect x="3" y="9" width="1" height="4" fill="#1E9BC4" />
      <rect x="7" y="6" width="2" height="7" fill="#FFD23F" />
      <rect x="12" y="3" width="1" height="10" fill="#2EA832" />
    </svg>
  );
}

export function PixelShield({ size = 48, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="1" width="12" height="2" fill="#111111" />
      <rect x="1" y="3" width="14" height="7" fill="#111111" />
      <rect x="3" y="10" width="10" height="3" fill="#111111" />
      <rect x="5" y="13" width="6" height="2" fill="#111111" />

      <rect x="3" y="3" width="10" height="6" fill="#2EA832" />
      <rect x="4" y="9" width="8" height="2" fill="#2EA832" />
      <rect x="6" y="11" width="4" height="2" fill="#2EA832" />
      <rect x="7" y="4" width="2" height="6" fill="#FFFFFF" />
      <rect x="5" y="6" width="6" height="2" fill="#FFFFFF" />
    </svg>
  );
}

export function PixelStar({ size = 24, color = "#FFD23F" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 9 9"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="4" y="0" width="1" height="9" fill="#111111" />
      <rect x="0" y="4" width="9" height="1" fill="#111111" />
      <rect x="2" y="2" width="5" height="5" fill="#111111" />
      <rect x="4" y="1" width="1" height="7" fill={color} />
      <rect x="1" y="4" width="7" height="1" fill={color} />
      <rect x="3" y="3" width="3" height="3" fill={color} />
    </svg>
  );
}

export function PixelDiamond({ size = 22, color = "#2EC4B6" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 9 9"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="4" y="0" width="1" height="9" fill="#111111" />
      <rect x="3" y="1" width="3" height="7" fill="#111111" />
      <rect x="2" y="2" width="5" height="5" fill="#111111" />
      <rect x="1" y="3" width="7" height="3" fill="#111111" />
      <rect x="0" y="4" width="9" height="1" fill="#111111" />

      <rect x="4" y="1" width="1" height="7" fill={color} />
      <rect x="3" y="2" width="3" height="5" fill={color} />
      <rect x="2" y="3" width="5" height="3" fill={color} />
      <rect x="1" y="4" width="7" height="1" fill={color} />
    </svg>
  );
}
