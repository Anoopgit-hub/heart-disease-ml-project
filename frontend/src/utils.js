/** Accepts 0..1 or 0..100 values and returns a 0..100 number (or null). */
export function toPercent(val) {
  if (val === null || val === undefined || Number.isNaN(Number(val))) {
    return null;
  }
  const num = Number(val);
  return num <= 1 ? num * 100 : num;
}

export function formatPercent(val) {
  const pct = toPercent(val);
  return pct === null ? "—" : `${pct.toFixed(2)}%`;
}

/** Best accuracy row for every Source, in the order the sources first appear. */
export function bestPerSource(rows) {
  const best = new Map();
  (rows || []).forEach((row) => {
    const source = row.Source ?? "Unknown";
    const acc = toPercent(row.Accuracy);
    if (acc === null) return;
    const current = best.get(source);
    if (!current || acc > current.acc) {
      best.set(source, {
        source,
        acc,
        model: row.Model ?? "",
        setting: row.Setting ?? "",
      });
    }
  });
  return Array.from(best.values());
}
