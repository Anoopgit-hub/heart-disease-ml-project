import React from "react";
import { formatPercent, toPercent, bestPerSource } from "../utils";

const SOURCE_COLORS = [
  "var(--panel-pink)",
  "var(--teal)",
  "var(--purple)",
  "var(--orange)",
];

export default function ResultsTable({ rows }) {
  if (!rows || rows.length === 0) {
    return <p>No comparison records found in final_comparison.csv.</p>;
  }

  // Highest Accuracy per Source, so we can highlight the best row per source
  const bestAccBySource = {};
  bestPerSource(rows).forEach((b) => {
    bestAccBySource[b.source] = b.acc;
  });

  // Stable colour per source, in order of first appearance
  const sourceOrder = Object.keys(bestAccBySource);
  const colorFor = (src) =>
    SOURCE_COLORS[Math.max(sourceOrder.indexOf(src), 0) % SOURCE_COLORS.length];

  return (
    <div className="table-wrap">
      <table className="pixel-table">
        <thead>
          <tr>
            <th>Source</th>
            <th>Model</th>
            <th>Setting</th>
            <th>Accuracy</th>
            <th>Precision</th>
            <th>Recall</th>
            <th>F1</th>
            <th>ROC-AUC</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => {
            const src = row.Source ?? "Unknown";
            const acc = toPercent(row.Accuracy);
            const isBest = acc !== null && acc === bestAccBySource[src];

            return (
              <tr key={idx} className={isBest ? "best-row" : ""}>
                <td>
                  <span
                    className="src-chip"
                    style={{ "--chip": colorFor(src) }}
                  >
                    {src}
                  </span>
                  {isBest && <span className="best-badge">BEST</span>}
                </td>
                <td>{row.Model ?? "—"}</td>
                <td>{row.Setting ?? "—"}</td>
                <td>
                  <div className="acc-cell">
                    <span className="acc-value">{formatPercent(row.Accuracy)}</span>
                    {acc !== null && (
                      <span className="acc-bar" aria-hidden="true">
                        <i style={{ width: `${Math.min(acc, 100)}%` }} />
                      </span>
                    )}
                  </div>
                </td>
                <td>{formatPercent(row.Precision)}</td>
                <td>{formatPercent(row.Recall)}</td>
                <td>{formatPercent(row.F1)}</td>
                <td>{formatPercent(row["ROC-AUC"])}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
