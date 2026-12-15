import React from "react";

export default function PixelCard({ children, className = "", style = {} }) {
  return (
    <div className={`pixel-card ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}
