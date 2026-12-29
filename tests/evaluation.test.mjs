import test from "node:test";
import assert from "node:assert/strict";
import { evaluate } from "../lib/evaluation.mjs";
test("balanced confusion matrix",()=>assert.deepEqual(evaluate([{expected:true,predicted:true},{expected:false,predicted:true},{expected:true,predicted:false},{expected:false,predicted:false}]),{tp:1,fp:1,tn:1,fn:1,accuracy:.5,precision:.5,recall:.5,f1:.5}));
test("undefined denominators are null",()=>assert.deepEqual(evaluate([]),{tp:0,fp:0,tn:0,fn:0,accuracy:null,precision:null,recall:null,f1:null}));
test("perfect and all missed",()=>{assert.equal(evaluate([{expected:true,predicted:true}]).f1,1);assert.equal(evaluate([{expected:true,predicted:false}]).f1,0);});
test("reject malformed labels",()=>assert.throws(()=>evaluate([{expected:1,predicted:true}]),TypeError));

test("class imbalance: perfect-looking accuracy can hide zero recall", () => {
  const rows = [...Array.from({ length: 99 }, () => ({ expected: false, predicted: false })), { expected: true, predicted: false }];
  assert.deepEqual(evaluate(rows), { tp: 0, fp: 0, tn: 99, fn: 1, accuracy: .99, precision: null, recall: 0, f1: 0 });
});
test("no positive ground truth: recall is undefined, not perfect", () => {
  assert.deepEqual(evaluate([{ expected: false, predicted: true }]), { tp: 0, fp: 1, tn: 0, fn: 0, accuracy: 0, precision: 0, recall: null, f1: 0 });
});
test("metric counts are invariant under input order", () => {
  const rows = [{ expected: true, predicted: false }, { expected: false, predicted: true }, { expected: true, predicted: true }];
  assert.deepEqual(evaluate(rows), evaluate([...rows].reverse()));
});
test("reject non-boolean predicted labels", () => {
  assert.throws(() => evaluate([{ expected: true, predicted: "true" }]), TypeError);
});

test('export evidence reproduces the edited labels and all metrics without extra fields', async () => {
  const { buildEvidence } = await import('../lib/evaluation.mjs');
  const original = [{ name: 'Synthetic 1', expected: true, predicted: false, extra: 'not exported' }, { name: 'Synthetic 2', expected: false, predicted: true }];
  const timestamp = new Date('2026-12-29T00:00:00Z');
  const evidence = buildEvidence(original, timestamp);
  assert.equal(evidence.schemaVersion, 1);
  assert.equal(evidence.dataKind, 'synthetic');
  assert.equal(evidence.modelGenerated, false);
  assert.equal(evidence.exportedAt, timestamp.toISOString());
  assert.deepEqual(evidence.cases, original.map(({name,expected,predicted})=>({name,expected,predicted})));
  assert.deepEqual(evidence.metrics, evaluate(original));
  original[0].predicted = true;
  assert.equal(evidence.cases[0].predicted, false);
  assert.doesNotThrow(() => JSON.stringify(evidence));
});
test('export preserves undefined ratios as null', async () => {
  const { buildEvidence } = await import('../lib/evaluation.mjs');
  assert.equal(buildEvidence([{name:'Synthetic',expected:false,predicted:false}]).metrics.precision, null);
});
