// Synthetic binary classification only; no external model or personal data.
export function evaluate(rows) {
  const counts = { tp: 0, fp: 0, tn: 0, fn: 0 };
  for (const { expected, predicted } of rows) {
    if (typeof expected !== "boolean" || typeof predicted !== "boolean") throw new TypeError("Expected boolean labels");
    counts[expected ? (predicted ? "tp" : "fn") : (predicted ? "fp" : "tn")]++;
  }
  const { tp, fp, tn, fn } = counts;
  const ratio = (a, b) => b === 0 ? null : a / b;
  return { ...counts, accuracy: ratio(tp + tn, rows.length), precision: ratio(tp, tp + fp), recall: ratio(tp, tp + fn), f1: ratio(2 * tp, 2 * tp + fp + fn) };
}

// Export only the synthetic label fields and recompute metrics from the same snapshot.
export function buildEvidence(rows, now = new Date()) {
  const cases = rows.map(({name, expected, predicted}) => ({ name, expected, predicted }));
  return {
    schemaVersion: 1, dataKind: "synthetic", modelGenerated: false,
    exportedAt: now.toISOString(), cases, metrics: evaluate(cases),
    limitations: "Editable synthetic binary labels; not a production benchmark or model evaluation.",
  };
}
