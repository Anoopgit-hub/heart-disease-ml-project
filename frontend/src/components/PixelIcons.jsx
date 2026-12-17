import React from "react";

/* Crisp pixel-art SVGs with black outlines and shape-rendering="crispEdges" */

function Svg({ size, className, viewBox = "0 0 16 16", children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const INK = "#111111";

export function PixelHeart({ size = 48, className = "", fill = "#FF5A5F" }) {
  return (
    <Svg size={size} className={className}>
      {/* Black pixel outline */}
      <rect x="2" y="2" width="4" height="1" fill={INK} />
      <rect x="10" y="2" width="4" height="1" fill={INK} />
      <rect x="1" y="3" width="1" height="2" fill={INK} />
      <rect x="6" y="3" width="1" height="1" fill={INK} />
      <rect x="9" y="3" width="1" height="1" fill={INK} />
      <rect x="14" y="3" width="1" height="2" fill={INK} />
      <rect x="7" y="4" width="2" height="1" fill={INK} />
      <rect x="0" y="5" width="1" height="3" fill={INK} />
      <rect x="15" y="5" width="1" height="3" fill={INK} />
      <rect x="1" y="8" width="1" height="2" fill={INK} />
      <rect x="14" y="8" width="1" height="2" fill={INK} />
      <rect x="2" y="10" width="2" height="1" fill={INK} />
      <rect x="12" y="10" width="2" height="1" fill={INK} />
      <rect x="4" y="11" width="2" height="1" fill={INK} />
      <rect x="10" y="11" width="2" height="1" fill={INK} />
      <rect x="6" y="12" width="1" height="2" fill={INK} />
      <rect x="9" y="12" width="1" height="2" fill={INK} />
      <rect x="7" y="14" width="2" height="1" fill={INK} />

      {/* Fill + white specular highlight */}
      <rect x="2" y="3" width="4" height="2" fill={fill} />
      <rect x="10" y="3" width="4" height="2" fill={fill} />
      <rect x="6" y="4" width="1" height="1" fill={fill} />
      <rect x="9" y="4" width="1" height="1" fill={fill} />
      <rect x="1" y="5" width="14" height="3" fill={fill} />
      <rect x="3" y="5" width="2" height="2" fill="#FFFFFF" />
      <rect x="2" y="8" width="12" height="2" fill={fill} />
      <rect x="4" y="10" width="8" height="1" fill={fill} />
      <rect x="6" y="11" width="4" height="1" fill={fill} />
      <rect x="7" y="12" width="2" height="2" fill={fill} />
    </Svg>
  );
}

export function PixelECG({ size = 48, className = "" }) {
  return (
    <Svg size={size} className={className}>
      <rect x="1" y="7" width="3" height="3" fill={INK} />
      <rect x="4" y="5" width="2" height="3" fill={INK} />
      <rect x="6" y="2" width="2" height="9" fill={INK} />
      <rect x="8" y="8" width="2" height="6" fill={INK} />
      <rect x="10" y="5" width="2" height="5" fill={INK} />
      <rect x="12" y="7" width="3" height="3" fill={INK} />

      <rect x="1" y="8" width="3" height="1" fill="#2EC4B6" />
      <rect x="4" y="6" width="2" height="1" fill="#2EC4B6" />
      <rect x="6" y="3" width="2" height="7" fill="#2EC4B6" />
      <rect x="8" y="9" width="2" height="4" fill="#FF5A5F" />
      <rect x="10" y="6" width="2" height="3" fill="#2EC4B6" />
      <rect x="12" y="8" width="3" height="1" fill="#2EC4B6" />
    </Svg>
  );
}

export function PixelPill({ size = 48, className = "" }) {
  return (
    <Svg size={size} className={className}>
      <rect x="4" y="1" width="8" height="14" fill={INK} />
      <rect x="3" y="2" width="10" height="12" fill={INK} />
      <rect x="4" y="2" width="8" height="5" fill="#FF9F43" />
      <rect x="5" y="3" width="2" height="3" fill="#FFFFFF" />
      <rect x="4" y="7" width="8" height="2" fill={INK} />
      <rect x="4" y="9" width="8" height="5" fill="#9B7BEA" />
    </Svg>
  );
}

export function PixelChart({ size = 48, className = "" }) {
  return (
    <Svg size={size} className={className}>
      <rect x="1" y="13" width="14" height="2" fill={INK} />
      <rect x="2" y="8" width="3" height="5" fill={INK} />
      <rect x="6" y="5" width="4" height="8" fill={INK} />
      <rect x="11" y="2" width="3" height="11" fill={INK} />

      <rect x="3" y="9" width="1" height="4" fill="#1E9BC4" />
      <rect x="7" y="6" width="2" height="7" fill="#FFD23F" />
      <rect x="12" y="3" width="1" height="10" fill="#2EA832" />
    </Svg>
  );
}

export function PixelShield({ size = 48, className = "" }) {
  return (
    <Svg size={size} className={className}>
      <rect x="2" y="1" width="12" height="2" fill={INK} />
      <rect x="1" y="3" width="14" height="7" fill={INK} />
      <rect x="3" y="10" width="10" height="3" fill={INK} />
      <rect x="5" y="13" width="6" height="2" fill={INK} />

      <rect x="3" y="3" width="10" height="6" fill="#2EA832" />
      <rect x="4" y="9" width="8" height="2" fill="#2EA832" />
      <rect x="6" y="11" width="4" height="2" fill="#2EA832" />
      <rect x="7" y="4" width="2" height="6" fill="#FFFFFF" />
      <rect x="5" y="6" width="6" height="2" fill="#FFFFFF" />
    </Svg>
  );
}

export function PixelPerson({ size = 48, className = "" }) {
  return (
    <Svg size={size} className={className}>
      <rect x="5" y="1" width="6" height="6" fill={INK} />
      <rect x="6" y="2" width="4" height="4" fill="#FFD23F" />
      <rect x="3" y="8" width="10" height="7" fill={INK} />
      <rect x="4" y="9" width="8" height="5" fill="#1E9BC4" />
      <rect x="7" y="9" width="2" height="2" fill="#FFFFFF" />
    </Svg>
  );
}

export function PixelDrop({ size = 48, className = "" }) {
  return (
    <Svg size={size} className={className}>
      <rect x="7" y="1" width="2" height="1" fill={INK} />
      <rect x="6" y="2" width="4" height="2" fill={INK} />
      <rect x="5" y="4" width="6" height="2" fill={INK} />
      <rect x="4" y="6" width="8" height="5" fill={INK} />
      <rect x="5" y="11" width="6" height="2" fill={INK} />
      <rect x="6" y="13" width="4" height="1" fill={INK} />

      <rect x="7" y="2" width="2" height="2" fill="#E03A24" />
      <rect x="6" y="4" width="4" height="2" fill="#E03A24" />
      <rect x="5" y="6" width="6" height="5" fill="#E03A24" />
      <rect x="6" y="11" width="4" height="2" fill="#E03A24" />
      <rect x="6" y="7" width="1" height="2" fill="#FFFFFF" />
    </Svg>
  );
}

export function PixelBolt({ size = 48, className = "" }) {
  return (
    <Svg size={size} className={className}>
      <rect x="7" y="1" width="5" height="2" fill={INK} />
      <rect x="6" y="3" width="5" height="2" fill={INK} />
      <rect x="5" y="5" width="5" height="2" fill={INK} />
      <rect x="4" y="7" width="8" height="2" fill={INK} />
      <rect x="7" y="9" width="5" height="2" fill={INK} />
      <rect x="6" y="11" width="4" height="2" fill={INK} />
      <rect x="5" y="13" width="3" height="2" fill={INK} />

      <rect x="8" y="2" width="3" height="1" fill="#FFD23F" />
      <rect x="7" y="4" width="3" height="1" fill="#FFD23F" />
      <rect x="6" y="6" width="3" height="1" fill="#FFD23F" />
      <rect x="5" y="8" width="6" height="1" fill="#FFD23F" />
      <rect x="8" y="10" width="3" height="1" fill="#FFD23F" />
      <rect x="7" y="12" width="2" height="1" fill="#FFD23F" />
    </Svg>
  );
}

export function PixelWarn({ size = 24, className = "" }) {
  return (
    <Svg size={size} className={className}>
      <rect x="7" y="2" width="2" height="2" fill={INK} />
      <rect x="6" y="4" width="4" height="2" fill={INK} />
      <rect x="5" y="6" width="6" height="2" fill={INK} />
      <rect x="4" y="8" width="8" height="2" fill={INK} />
      <rect x="3" y="10" width="10" height="2" fill={INK} />
      <rect x="2" y="12" width="12" height="2" fill={INK} />

      <rect x="7" y="4" width="2" height="2" fill="#FFD23F" />
      <rect x="6" y="6" width="4" height="2" fill="#FFD23F" />
      <rect x="5" y="8" width="6" height="2" fill="#FFD23F" />
      <rect x="4" y="10" width="8" height="2" fill="#FFD23F" />
      <rect x="7" y="6" width="2" height="3" fill={INK} />
      <rect x="7" y="10" width="2" height="1" fill={INK} />
    </Svg>
  );
}

export function PixelStar({ size = 24, color = "#FFD23F", className = "" }) {
  return (
    <Svg size={size} className={className} viewBox="0 0 9 9">
      <rect x="4" y="0" width="1" height="9" fill={INK} />
      <rect x="0" y="4" width="9" height="1" fill={INK} />
      <rect x="2" y="2" width="5" height="5" fill={INK} />
      <rect x="4" y="1" width="1" height="7" fill={color} />
      <rect x="1" y="4" width="7" height="1" fill={color} />
      <rect x="3" y="3" width="3" height="3" fill={color} />
    </Svg>
  );
}

export function PixelDiamond({ size = 22, color = "#2EC4B6", className = "" }) {
  return (
    <Svg size={size} className={className} viewBox="0 0 9 9">
      <rect x="4" y="0" width="1" height="9" fill={INK} />
      <rect x="3" y="1" width="3" height="7" fill={INK} />
      <rect x="2" y="2" width="5" height="5" fill={INK} />
      <rect x="1" y="3" width="7" height="3" fill={INK} />
      <rect x="0" y="4" width="9" height="1" fill={INK} />

      <rect x="4" y="1" width="1" height="7" fill={color} />
      <rect x="3" y="2" width="3" height="5" fill={color} />
      <rect x="2" y="3" width="5" height="3" fill={color} />
      <rect x="1" y="4" width="7" height="1" fill={color} />
    </Svg>
  );
}
