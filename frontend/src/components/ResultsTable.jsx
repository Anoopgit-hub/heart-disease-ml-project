import React from "react";

function formatPercent(val) {
  if (val === null || val === undefined || Number.isNaN(Number(val)))
    return "—";
  const num = Number(val);
  // Handle values stored either as 0..1 (e.g. 0.7245) or already 0..100 (e.g. 72.45)
  const pct = num <= 1 ? num * 100 : num;
  return `${pct.toFixed(2)}%`;
}

export default function ResultsTable({ rows }) {
  if (!rows || rows.length === 0) {
    return <p>No comparison records found in final_comparison.csv.</p>;
  }

  // Find the highest Accuracy per Source so we can highlight the best row per source
  const bestAccBySource = {};
  rows.forEach((row) => {
    const src = row.Source ?? "Unknown";
    const acc = Number(row.Accuracy);
    if (!Number.isNaN(acc)) {
      if (bestAccBySource[src] === undefined || acc > bestAccBySource[src]) {
        bestAccBySource[src] = acc;
      }
    }
  });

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
            const acc = Number(row.Accuracy);
            const isBest = !Number.isNaN(acc) && acc === bestAccBySource[src];

            return (
              <tr key={idx} className={isBest ? "best-row" : ""}>
                <td>
                  {src}
                  {isBest && <span className="best-badge">BEST</span>}
                </td>
                <td>{row.Model ?? "—"}</td>
                <td>{row.Setting ?? "—"}</td>
                <td>{formatPercent(row.Accuracy)}</td>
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
