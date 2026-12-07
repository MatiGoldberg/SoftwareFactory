---
id: "CF-ASTRO-FACTORY"
title: "How we built a software factory to drive Astro's GitHub issue count to zero"
speaker_org: "Cloudflare (Matthew Phillips)"
date: "2026-08-04"
url: "https://blog.cloudflare.com/astro-issue-triage/"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
---
Author: Matthew Phillips. Cloudflare Blog, Aug 4, 2026 (8-min read).

## Mechanisms
- **Agent skill:** triage skill in four phases: Reproduce, Diagnose, Verify, Fix; "each phase is executed by an isolated subagent"; findings passed forward via report.md. Same skill runs locally and in a GitHub Action.
- **Automation:** "a state machine driven by issue labels"; no state beyond labels and existing issue comments. When a fix is found, a preview release is built with pkg.pr.new and a PR is opened after the reporter confirms the fix.
- **Framework:** engine became Flue, an open, platform-agnostic agent framework; logic moved to a standalone triagebot-action repo. Two models configured: triage-model (kimi-k2.7-code on Workers AI) and verification-model (kimi-k2.6).

## Numbers
- Open issues from over 200 to about 30 (meta: "reduced open issue count by 85%"); 5+ year repo history.

## Quotes
1. "We didn't get there by declaring "issue bankruptcy," auto-closing cold tickets, or ignoring reports."

## Limitations
- Self-reported; zero not yet reached; "It wasn't an instant success" (early regressions where test coverage was thin); failed attempts treated as signals of doc/test/architecture gaps; action "young and still actively evolving".
