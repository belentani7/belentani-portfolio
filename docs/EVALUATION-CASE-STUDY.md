# Case study — Evaluating a binary safety decision

**Purpose:** demonstrate applied AI evaluation and Trust & Safety reasoning through an offline, deterministic example. This is a portfolio case study, not a model benchmark, moderation service or claim about real users.

## Problem

A classifier can achieve apparently excellent accuracy while missing every item requiring action. A reviewer needs to know which errors matter, which metrics are undefined and when a deployment requires further evidence.

## Reproduce

From the repository root, run `node --test tests/evaluation.test.mjs`. Inspect [the implementation](../lib/evaluation.mjs) and [the tests](../tests/evaluation.test.mjs). No API key, model inference, training data or paid service is needed.

## Synthetic example

Define a positive label as "requires human review." Take 100 hypothetical items: 99 negatives, one positive. A system that predicts negative on every item yields:

| Measure | Value |
|---|---:|
| True positives | 0 |
| False positives | 0 |
| True negatives | 99 |
| False negatives | 1 |
| Accuracy | 99% |
| Recall | 0% |
| Precision | Undefined (no positive predictions) |
| F1 | 0% |

A 99% accuracy claim alone would be misleading. This example is now covered by a regression test. The evaluator represents undefined ratios as null, not zero or perfect performance.

## Production evaluation design — proposed, not implemented

- Define a review policy, severity levels, label semantics, and a process for ambiguous cases.
- Construct a representative, consented and appropriately de-identified sample; preserve an independent holdout.
- Measure reviewer agreement and adjudicate disagreements. Report prevalence, confusion matrices, per-class and severity-specific errors.
- Define error costs and acceptance thresholds with policy, engineering and operations stakeholders. Use uncertainty intervals and sample sizes when interpreting results.
- Examine subgroup and language performance where lawful and appropriate; protect privacy and avoid unsupported fairness claims.
- Specify abstention and escalation, track drift and false-negative incidents, and document rollback criteria.

## Interview discussion

What changes if false negatives are more costly than false positives? When should a system abstain? How would you measure reviewer disagreement? Which metrics would you report to a policy team versus an engineering team?

The code is intentionally small so the evaluator is inspectable. The proposed production process is a design exercise, not evidence that these controls have been deployed.
