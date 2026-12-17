import React, { useEffect, useRef } from "react";
import PixelCard from "./PixelCard";
import { PixelHeart } from "./PixelIcons";
import { useCountUp, usePrefersReducedMotion } from "../hooks";

const TIER_COLORS = {
  low: "#2EC4B6",
  medium: "#FFD23F",
  high: "#FF5A5F",
};

function tierFor(probability) {
  if (probability >= 0.5) return "high";
  if (probability >= 0.35) return "medium";
  return "low";
}

export default function ResultCard({ result }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const target = result ? Math.round(result.probability * 1000) / 10 : 0;
  const pct = useCountUp(target, { duration: 900 });

  // Bring the new result into view once it appears.
  useEffect(() => {
    if (result && ref.current) {
      ref.current.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "nearest",
      });
    }
  }, [result, reduced]);

  if (!result) return null;

  const filledSegments = Math.round(result.probability * 20);
  const isHigherRisk = result.label === "higher risk";
  const tier = tierFor(result.probability);
  const segmentFillClass = `filled-${
    tier === "high" ? "coral" : tier === "medium" ? "yellow" : "teal"
  }`;

  return (
    <PixelCard className="result-card">
      <div ref={ref}>
        <div className="result-header">
          <div className="result-title">
            <PixelHeart
              size={44}
              fill={TIER_COLORS[tier]}
              className="icon-beat"
            />
            <h3 style={{ fontSize: "0.9rem" }}>MODEL OUTPUT</h3>
          </div>
          <span
            className="pixel-font result-badge"
            style={{
              backgroundColor: isHigherRisk ? "var(--coral)" : "var(--teal)",
            }}
          >
            {result.label}
          </span>
        </div>

        <div>
          <div className="result-prob-row">
            <span>ESTIMATED PROBABILITY</span>
            <span className="result-pct">{pct.toFixed(1)}%</span>
          </div>

          <div
            className="segment-bar"
            role="progressbar"
            aria-label="Estimated probability"
            aria-valuenow={target}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            {Array.from({ length: 20 }).map((_, idx) => {
              const active = idx < filledSegments;
              return (
                <div
                  key={idx}
                  className={`segment-block ${
                    active ? `${segmentFillClass} is-filling` : ""
                  }`}
                  style={{ "--i": idx }}
                />
              );
            })}
          </div>

          <div className="risk-scale" aria-hidden="true">
            <span className="risk-zone risk-zone-low" style={{ width: "35%" }}>
              LOW
            </span>
            <span className="risk-zone risk-zone-mid" style={{ width: "15%" }}>
              MID
            </span>
            <span className="risk-zone risk-zone-high" style={{ width: "50%" }}>
              HIGH
            </span>
            <span className="risk-marker" style={{ left: `${pct}%` }} />
          </div>
        </div>

        <p className="result-plain">
          About {Math.round(target)} in 100 people with a similar profile in the
          training data had cardiovascular disease. This is a statistical
          estimate, not a diagnosis.
        </p>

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
          <strong>Disclaimer:</strong> Educational demo, not medical advice.
          Model accuracy is ~72% on benchmark data.
        </div>
      </div>
    </PixelCard>
  );
}
