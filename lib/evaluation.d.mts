export type Label = { expected: boolean; predicted: boolean };
export function evaluate(rows: Label[]): { tp: number; fp: number; tn: number; fn: number; accuracy: number | null; precision: number | null; recall: number | null; f1: number | null };

export type EvaluationCase = Label & { name: string };
export type EvaluationEvidence = { schemaVersion: 1; dataKind: "synthetic"; modelGenerated: false; exportedAt: string; cases: EvaluationCase[]; metrics: ReturnType<typeof evaluate>; limitations: string };
export function buildEvidence(rows: EvaluationCase[], now?: Date): EvaluationEvidence;
