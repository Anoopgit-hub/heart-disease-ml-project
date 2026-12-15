import React from "react";
import PixelCard from "./PixelCard";

export default function ResultCard({ result }) {
  if (!result) return null;

  const pct = Math.round(result.probability * 1000) / 10;
  const filledSegments = Math.round(result.probability * 20);
  const isHigherRisk = result.label === "higher risk";

  let segmentFillClass = "filled-teal";
  if (result.probability >= 0.5) {
    segmentFillClass = "filled-coral";
  } else if (result.probability >= 0.35) {
    segmentFillClass = "filled-yellow";
  }

  return (
    <PixelCard className="result-card">
      <div className="result-header">
        <h3 style={{ fontSize: "0.9rem" }}>MODEL OUTPUT</h3>
        <span
          className="pixel-font"
          style={{
            padding: "var(--space-2) var(--space-3)",
            fontSize: "0.7rem",
            backgroundColor: isHigherRisk ? "var(--coral)" : "var(--teal)",
            color: "var(--ink)",
            border: "var(--border-main)",
            borderRadius: "999px",
            boxShadow: "3px 3px 0 var(--ink)",
          }}
        >
          {result.label}
        </span>
      </div>

      <div>
        <div className="result-prob-row">
          <span>ESTIMATED PROBABILITY</span>
          <span>{pct.toFixed(1)}%</span>
        </div>

        <div
          className="segment-bar"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          {Array.from({ length: 20 }).map((_, idx) => {
            const active = idx < filledSegments;
            return (
              <div
                key={idx}
                className={`segment-block ${active ? segmentFillClass : ""}`}
              />
            );
          })}
        </div>
      </div>

      <div className="chips-row">
        <span className="metric-chip">
          BMI: {result.bmi} (Bin {result.features.BMI_class})
        </span>
        <span className="metric-chip chip-teal">
          MAP: {result.map} (Bin {result.features.MAP_class})
        </span>
        <span className="metric-chip chip-purple">
          AGE BIN: {result.features.age_bin} / 6
        </span>
      </div>

      <div className="disclaimer-box">
        <strong>Disclaimer:</strong> Educational demo, not medical advice. Model
        accuracy is ~72% on benchmark data.
      </div>
    </PixelCard>
  );
}
