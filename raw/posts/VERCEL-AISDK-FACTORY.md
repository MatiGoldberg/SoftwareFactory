---
id: "VERCEL-AISDK-FACTORY"
title: "Building a software factory for AI SDK"
speaker_org: "Vercel (Lars Grammel, Eric Dodds)"
date: "2026-08-12"
url: "https://vercel.com/blog/building-a-software-factory-for-ai-sdk"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
---
Authors: Lars Grammel, Eric Dodds. Vercel Blog, Aug 12, 2026 (9-min read).

## Mechanisms
- **One agent per task:** bug reproduction, bug fixes, PR reviews, backports, docs updates, feature analysis, feature implementation; each with own prompts, context, evals.
- **Security from the start:** each agent in an isolated Vercel Sandbox with only the secrets its task needs; network shielding layer; human approval required before any merge.
- **Local then cloud:** early agents via local CLI; later Vercel Functions, Queues, Blob, Sandbox, Neon Postgres.
- **Pipeline:** classification, analysis, implementation, automated review, human review. Each stage posts evidence to the issue/PR (classification rationale, failing probe, live end-to-end test); a human reads the evidence chain and merges.
- **Backporting:** backport PRs opened automatically; a v5 conflict fixed by the agent (17 minutes).
- **Improving the factory:** every run ends as success, flawed, blocked or manual; only success ships; others feed improvements.

## Numbers
- 20M npm downloads/week; 26,000+ stars; 100+ new issues/month; peak 1,022 open issues (late June) to 844 (early August); almost 800 open PRs (late June); 25 to 35% of PRs merged weekly (meta says 25 to 40%); over 75% of July closed issues; over 50% of v6 weekly merges; open bugs down ~25%; four weeks in.

## Quotes
1. "Instead of trying to scale ourselves, we built a software factory."
2. "nothing is merged without approval from a human on the AI SDK team."

## Limitations
- Self-reported, ~4 weeks; percentages inconsistent on page.
