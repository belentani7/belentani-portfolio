export type Label = { expected: boolean; predicted: boolean };
export function evaluate(rows: Label[]): { tp: number; fp: number; tn: number; fn: number; accuracy: number | null; precision: number | null; recall: number | null; f1: number | null };
