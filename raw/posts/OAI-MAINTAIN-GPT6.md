---
id: "OAI-MAINTAIN-GPT6"
title: "Maintaining software with the GPT-6 family"
speaker_org: "OpenAI (Rodrigo Roim)"
date: "2026-10-14"
url: "https://developers.openai.com/blog/maintaining-software-with-the-gpt-6-family"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
---
Author: Rodrigo Roim, OpenAI Core Experimentation team. OpenAI Developers blog, Oct 14, 2026 (Codex).

## Sections
1. **Removing unused code:** Codex with GPT-6 Astra given a broad request to find and delete dead code, using Slack, Statsig, PR history and profiling tables as evidence. Over ~2 weeks part-time, five engineers merged 1,400+ PRs and deleted 800k+ lines. Reviews sent to affected teams.
2. **Tracking down stale experiments:** prompt to remove dead code tied to stale Statsig gates/configs/experiments. Safeguards: verify live config, check git history, preserve killswitches, one small draft PR per cleanup. Whole-repo audit ranked candidates by CPU cost; Astra flagged a "Permanent" flag for human review before removal.
3. **Improving cost effectiveness with GPT-6.1 Sol:** subdirectory with 6,000+ files and 1M lines; Ultra-model discrepancies mostly from constant flags used as dependencies of other flags, which Sol missed.
4. **Other ideas:** prompt templates for flaky-test fixes, AGENTS.md auditing via session replay, CI-load reduction ranked by minutes saved.
5. **Start small, review, expand:** one small task, compare model/effort settings, then subdirectory, then whole codebase.

## Numbers
- 1,400+ merged PRs; 800k+ lines deleted; five engineers; two weeks part-time.
- Container image 3.31GB to 1.72GB (48%). ~400 visual snapshot variants removed. One flag removal: est. 0.42% CPU saving.
- Stale-experiment comparison (findings / API cost / cost per finding): Astra Ultra 142 / $109.06 / $0.77; Sol Ultra 131 / $15.12 / $0.12; Sol Medium 86 / $5.27 / $0.06. Sol Ultra = 92% of findings at 14% of cost.
- CI: ~30 optimization PRs; median 10 to 4.5 min; p90 12.5 to 6 min. One resolver suite (63 tests) 592.6 s to 29.8 s (95%), all tests retained.

## Quotes
- "some proposals added more complexity than their expected benefit justified"
- "Compare different models and efforts for that small task, since a cheaper configuration may be enough."

## Limitations
- Prioritization and measurement still needed; cheaper model missed dependencies; prompts must be revisited per model; wide audits produce more than a team can review.
