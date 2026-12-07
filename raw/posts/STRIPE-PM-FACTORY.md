---
id: "STRIPE-PM-FACTORY"
title: "Stripe's Payment Method Factory: Orchestrating agents for repeated, custom integrations"
speaker_org: "Stripe (David Dunne, Xenofon Vourliotis, Sai Samant)"
date: "2026-09-30"
url: "https://stripe.dev/blog/stripes-payment-method-factory-orchestrating-agents-for-repeated-custom-integrations"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
---
Authors: David Dunne, Xenofon Vourliotis (Local Payment Methods), Sai Samant (technical writer), Stripe. stripe.dev, 2026-09-30, 8-min read.

## Sections
- **Introduction:** 125+ payment methods, each needing payment, refund and dispute handling with different APIs; teams started from scratch; a basic integration could take six months.
- **Hardened reusable "one-shot" prompts:** bake-off: vanilla Claude Code ~20 engineering days vs reusable prompts 4. Prompts built from 125+ past implementations via a payment-method-agnostic template, refined by hand. Evaluation loop: implementation agent follows the prompt while an observer agent reads the transcript in parallel, noting slow investigations, confusion, re-learned facts, internal tooling failures (timeouts), and failing CI; engineer refines prompt. Scaffolding step (adapter, feature gates, API specs and SDK wiring without exposure, partner details) >5,000 lines, >100 files, 15 ordered codegen commands: up to a week reduced to about a day.
- **Continuous knowledge loop:** each run collects learning logs, decision logs, transcripts, engineer PR review comments; afterwards an agent proposes prompt improvements; simple ones applied with one click via Stripe's minions. 100+ saved prompts.
- **Orchestrating the prompts:** a single master prompt impractical (context limits, PR size, merge conflicts). Two phases: planning (agent interviews the engineer, e.g., currencies by region; each plan step maps to one prompt and one PR) and execution (orchestrator delegates each step to an isolated implementation subagent). An LLM orchestrator was expensive, slow, sometimes unreliable, and sometimes implemented steps itself; predictable coordination moved into code.
- **Agents test their own work:** code review was a bottleneck. With a provider sandbox, the factory runs end-to-end test payments and checks requests, responses, state changes, events. Snapshots provider API responses into immutable contracts used across the stack instead of hand-written mocks. Gaps: UI testing, manual steps.
- **Beyond payment methods:** tax team (Stripe Tax connectors) and verification team use similar factories.

## Numbers
- 3 new integrations and 10 legacy migrations via the factory; timelines from up to six months to two to six weeks.

## Quotes
1. "predictable coordination is better implemented in code."
2. "The second time, you spot the patterns and build a platform."

## Limitations
- Bake-off is two engineers, one task; costs not quantified; prompts need maintenance; UI testing not automated.
