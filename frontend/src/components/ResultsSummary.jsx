import React from "react";
import { bestPerSource } from "../utils";
import { useCountUp, useInView } from "../hooks";

const CARD_COLORS = ["var(--coral)", "var(--teal)", "var(--purple)", "var(--orange)"];

function SummaryCard({ item, color }) {
  const [ref, inView] = useInView();
  const value = useCountUp(item.acc, { start: inView, duration: 1000 });
  const filled = Math.round((value / 100) * 20);

  return (
    <div
      ref={ref}
      className="summary-card"
      style={{ backgroundColor: color }}
    >
      <span className="summary-source">{item.source}</span>
      <span className="summary-number">{value.toFixed(1)}%</span>
      <div className="summary-bar" aria-hidden="true">
        {Array.from({ length: 20 }).map((_, idx) => (
          <i key={idx} className={idx < filled ? "on" : ""} />
        ))}
      </div>
      <span className="summary-sub">
        Best accuracy: {item.model} {item.setting && `(${item.setting})`}
      </span>
    </div>
  );
}

/** Headline numbers: best accuracy for each source, plus the gap to the paper. */
export default function ResultsSummary({ rows }) {
  const best = bestPerSource(rows);
  if (best.length === 0) return null;

  const paper = best.find((b) => /paper/i.test(b.source));
  const others = best.filter((b) => b !== paper);
  const bestOurs = others.length ? Math.max(...others.map((o) => o.acc)) : null;
  const gap = paper && bestOurs !== null ? paper.acc - bestOurs : null;

  return (
    <div className="summary-wrap">
      <div className="summary-grid">
        {best.map((item, idx) => (
          <SummaryCard
            key={item.source}
            item={item}
            color={CARD_COLORS[idx % CARD_COLORS.length]}
          />
        ))}
      </div>
      {gap !== null && gap > 0.5 && (
        <p className="gap-callout">
          Gap between the paper and our best result:{" "}
          <strong>{gap.toFixed(1)} points</strong>
        </p>
      )}
    </div>
  );
}
