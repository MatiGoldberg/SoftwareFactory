---
id: "AIE-EARNING-AUTONOMY"
title: "Earning Autonomy: From Missions to Workstreams"
speaker_org: "Luke Alvoeiro, Factory"
date: "2026-11-11"
url: "https://ai.engineer/code/2026/talks/luke-alvoeiro"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/luke-alvoeiro.md"
---
**Video:** https://www.youtube.com/watch?v=ZZ19zhYnDKY, Day 1, 3:42:45 to 3:58:05 (anchors 3:47:25, 3:52:03, 3:54:30). Speaker: Luke Alvoeiro, Member of Technical Staff, Factory. Main stage, Nov 11, 2026.

## Section account
- **Introduction:** "Missions" promised a team could hand an agent a large goal, approve the plan, return to completed work. Worked best when the goal was clear and verifiable; much software work changes too much to plan in advance. Move from long-running assignments to standing workstreams.
- **Long-running work needs room to change direction:** Missions assumed heavy upfront planning, little room for questions mid-implementation. Adversarial review at every milestone grew one mission from ~60 to 200+ features, raising cost and duration. Context stayed with one person.
- **Make the worker efficient before multiplying it:** agent org as an operating system (scheduling, isolated execution, shared state). Programmatic tool calling ("code mode"): moving 150 Linear tickets took ~30 inference requests and ~1M tokens the normal way vs ~60k tokens as one program. Environments: reusable sandbox definitions (repos, tools, deps). Control plane coordinates sandboxes on the org's compute (VPC, EC2, Kubernetes); models pluggable.
- **A workstream has a standing goal and an owner:** rigid agent graph tried and rejected. Workstream = goal, identity, environment, memory. Orchestrator delegates areas of ownership, routes tasks, receives completion reports/blockers/plan changes. Recurring intake (e.g., two Slack channels for bug reports, every 30 min per transcript, deduplicated against issues and error reports). Triage output is a spec the owner reviews before code; approved spec becomes a PR the same worker steers to merge readiness. Identity starts under a person's access, can move to an org-controlled service account.
- **Remove checkpoints one at a time:** autonomy levels. L1: humans review spec, PR, merge decision. Higher levels remove checkpoints up to L4 (everything automerges by default). Owner sets the level; evidence from observed work justifies raising it. Shared files and versioned skills keep learnings; parallel investigations write to a common folder the orchestrator synthesizes.
- **The change must not write its own approval policy:** validation separate from implementation. Each PR: code review, security review, QA against a live preview. A risk judge gets the diff and a checkout it can build/test, but reads its policy from mainline, not the PR. Metric: regret-free merge rate (share of merges never needing a revert or follow-up fix), agent vs human PRs compared. Weekly droid mines acted-on review comments into review guidelines; daily droids analyze reverts, hotfixes, new Sentry errors and trace them to causing PRs.
- **Start with a signal the team already neglects:** ~800 PRs in one weekend in October (transcript), Droid writing 99% and reviewing all. 52% of current PRs from workstreams. Slack bug-report workstream merges 53 PRs/week; flaky-test workstream ~40. Exercise: list signals (bug reports, failing CI, error spikes, ignored tickets), pick the most wasteful, start at L1, set up validation before expanding authority.

## Numbers
- ~60 to 200+ features; 150 tickets; ~30 requests / ~1M tokens vs ~60k tokens; ~800 weekend PRs, 99% Droid-written; 52% of PRs from workstreams; 53 and ~40 PRs/week. Five foundations (transparent, modular, governable, efficient, frontier). Customers named: Nvidia, T-Mobile, Adobe.

## Quotes
1. "Finding more possible improvements is not the same as finishing the agreed job."
2. "A standing responsibility should not depend forever on one person's session or credentials."
3. "The resulting unit is a proposed change rather than a pile of messages."
4. "Autonomy advances when the evidence warrants the next checkpoint disappearing."

## Limitations
- Factory's own figures; "not a guaranteed result" elsewhere. Missions failed on rigidity, cost, single-person context; rigid agent graph "didn't really work". No explicit L1 to L4 promotion criteria beyond observed quality. Vendor talk.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/luke-alvoeiro.md
- Slide: https://ai.engineer/reading/code-2026/images/luke-alvoeiro-14070.jpg
