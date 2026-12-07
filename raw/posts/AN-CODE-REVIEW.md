---
id: "AN-CODE-REVIEW"
title: "How the Claude Code team does code review"
speaker_org: "Anthropic Claude Code team (Addy Osmani, Morgan Westlee Lunt, Qing Wang)"
date: "2026-10-15"
url: "https://claude.dev/blog/solving-code-review-at-anthropic/"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
---
Page title: "How the Claude Code team does code review" (URL slug: solving-code-review-at-anthropic). Authors: Addy Osmani, Morgan Westlee Lunt, Qing Wang. claude.dev blog, Engineering, Oct 15, 2026, 14-min read.

## Sections
- **Rethinking the purpose of code review:** two jobs: find/fix issues before ship, and build shared context. Focus on the first. Review runs continuously, "more like spellcheck while you write"; most changes reviewed by Claude at least once before a human.
- **The scarce resource: human time and attention:** goal: most PRs across CLI, desktop/web, mobile merge with at most one human in the loop (can be the author), with no increase in reverts or incidents. Metrics: human approvals per PR (median, p95), human comments, time a PR waits on a person. Reverts and incidents are the guardrail.
- **The life of a change:** (a) before PR: Claude runs tests, build, linter; a second agent reviews the diff in fresh context; (b) every PR: required CI, Claude code review, security review, risk-based approval; (c) merging: merge queue re-runs checks against latest main; (d) after merge: flags used internally first, gradual release `latest` then `stable`, watch, fix-forward or rollback.
- **Layer by layer:**
  1. Verification: Claude shows output rather than claiming completion. Owners maintain CLAUDE.md (short: stack, conventions, goals, non-goals) and REVIEW.md (written by code owners: what failure looks like, caps nits, paths to skip, requires file and line evidence, summary starts with a count). Recurring findings fixed at source (skill, lint rule, instruction files).
  2. AI review: reads diff against whole repo and PR intent. Admins set each repo to Quick, Standard or Deep. Several agents find bugs in parallel; a separate group votes; findings post only if enough agree. Style/diagnostic/cleanup findings dropped. Inline comments tagged Important, Nit or Pre-existing. Every finding fixed or resolved with a reason.
  3. Security review: can block. Open findings from bug or security review block merge; a later fixing commit clears a finding automatically.
  4. Automated checks: lint, types, tests on every platform, build. PR template asks for testing method and how to undo.
  5. Human approval by risk (table).
  6. Merge queue, flags, gradual release.
  7. Detection and rollback: flags off without deploy; weekly on-call rotation; incident reviews ask which layer should have caught it.
- **Risk tiers:** Low (docs, copy, internal-only features, additive changes behind a flag): no human approvals once automated review and security are green. Medium (ordinary product changes; sensitive areas such as caching, auto-updater, system prompts): one person. High (highest-risk code, plus paths that always need two people): two people. Rules: the change sets the tier, not the author; only trusted authors get lighter paths; an agent's approval never counts as a person's; the prompting person counts as a required reviewer on agent-written PRs; approvals cover one specific commit.
- **How we make the reviewer better:** past incidents and reverts become an expert-verified eval set run daily; every reviewer change scored against it. Noise measured by author responses (fixed, wrong, intentional, doesn't matter) and by running on known-clean PRs. Priority: catch real bugs first, cut review rounds second. Convergence controls: round cap (after three rounds, author asked to reconsider approach), diff-only re-review after first passes, flag the bug class, no repeat findings. Nightly review agents over existing code.
- **Where humans stay in the loop:** whether to build it; risky code (billing, auto-updater, CI workflows); architecture; reading evidence; owning the outcome.
- **Sharing context:** no formal process; people ask Claude for explainers or visualization artifacts; open Slack channels.
- **"You land it, you own it":** small changes, reversibility, blast-radius-scaled bars, fast regression detection, non-blame culture.
- **When we change direction:** close some PRs; raise direction changes early.
- **Where this is going:** Code Review posts findings, not approvals, though Anthropic's own repos let owners auto-merge some low-risk changes. Misses go into CLAUDE.md, a skill or a new check.

## Numbers
- Claude writes "about 90 percent" of Claude Code's code.
- June to September: merged PRs "more than doubled"; revert share "fell by more than 40 percent".
- Monorepo changes/day: about 2,500 in May to more than 30,000 in September.
- Research preview: substantive review comments on internal PRs 16% to 54%.
- Most PRs over 1,000 lines get findings; most small ones come back clean.
- Boris Cherny: verification makes results "two to three times better".
- One CLI PR: more than fifty review/fix rounds overnight. ~59% of repeated flags were code present since the first pass.
- Convergence: pass after one round 65% to 78%; five or more rounds 8.9% to 1.5%; mean reviews to pass 2.08 to 1.32.

## Quotes
1. "We didn't remove review. But we did move most of the reading to machines"
2. "The change sets the tier, not the author."
3. "An agent's approval never counts as a person's, either."
4. "Automated review can clear a low-risk change, but it can't fill a slot that calls for a human."
5. "Blast radius sets the bar. Expensive code gets more people and more checks."

## Limitations
- "We don't yet have circuit breakers that tighten approval when those numbers move."
- Detection still depends on author and on-call plus dashboards. Agent-author/agent-reviewer loops need convergence controls. Noise is costlier with agents. No formal process for shared understanding. Auto-merge line "keeps moving".
