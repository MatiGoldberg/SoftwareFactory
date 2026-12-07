---
id: "SHOPIFY-RIVER"
title: "Under the River"
speaker_org: "Shopify (Burke Libbey, Javier Moreno)"
date: "2026-05-28"
url: "https://shopify.engineering/under-the-river"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
---
Authors: Burke Libbey, Javier Moreno, and River (the agent, credited as co-author). Shopify Engineering, May 28, 2026.

## Mechanisms
- Monorepo ("World") and Nix-built dev, CI and production environments (spring 2024).
- Agent harness separate from the sandbox where code runs (safety, replaceability, observability): "Decouple the brain from the hands."
- Durable session state in Postgres as an append-only event log; ephemeral "session cells" recreatable on other hosts.
- Agent "profiles" (River, PR review, Vanilla): bundles of prompts, skills, sandbox policy, model defaults.
- Three modes: Interactive, Automation, Job.
- Public-only Slack conversations, mined to update skills and prompts ("The corpus is the compounding asset").

## Numbers
- One in eight merged PRs; median session 19 minutes, 50 tool calls; 59,918 sessions; 5,170 channels; 7,000+ people (~1,200 more than early May); 3,536 River-coauthored PRs (30-day period); CI scaled "an order of magnitude".

## Quotes
1. "the session is the thing that must survive"

## Limitations
- Usage from River's own data; no quality, cost or error-rate comparisons; "None of it is finished."
