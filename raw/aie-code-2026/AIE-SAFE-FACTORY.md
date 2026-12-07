---
id: "AIE-SAFE-FACTORY"
title: "Building a Safe Software Factory"
speaker_org: "Andrew Finch, Sonar"
date: "2026-11-11"
url: "https://ai.engineer/code/2026/talks/andrew-finch"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/andrew-finch.md"
---
**Video:** https://www.youtube.com/watch?v=ZZ19zhYnDKY, Day 1 livestream, 3:10:06 to 3:24:30 (four-loop section from ~3:14:17). Speaker: Andrew Finch, Staff Software Engineer, Sonar. Main stage, Nov 11, 2026.

## Section account
- **Introduction:** A coding agent makes PRs easier to produce, but merge readiness, post-deploy behavior and later-found vulnerabilities remain open. Finch organizes these into four verification loops.
- **Automation follows the next bottleneck:** requirements, planning, code, PR, review and CI, merge, deploy, user feedback. As coding is automated, review becomes the bottleneck; attention moves to deploy, monitoring, triage, planning. Each automated stage must check its work.
- **Loop 1, PR checks (merge gate consumes evidence):** checks and review run, author/agent responds, checks re-run. Evidence sources: implementation correctness; ticket satisfaction (functional validation); team coding rules; accumulated knowledge (docs, past reviews, outages); cross-repo impact; conflicts with other open PRs; security (vulns, secrets, dependencies); end-to-end testing of the running app; risk assessment (blast radius low/medium/high). Merge decision checked against team-defined criteria and recorded evidence, not a passing job name. Low-risk changes may be auto-approved/auto-merged, freeing humans for consequential ones.
- **Loop 2, post-deploy verification:** logs, traces, metrics show real behavior. Experiments: agents decide whether to widen or roll back a rollout, toggle flags, help root-cause outages. Failures link back to diagnosis, rollback or fixes. Described as "very much in its early stages".
- **Loop 3, maintenance:** scheduled scan alongside development (code review, static analysis, security); findings open remediation PRs. Catches post-merge vulnerabilities, new rules, duplication and complexity drift.
- **Loop 4, knowledge:** product intent, business decisions, docs, lessons from reviews and incidents; curated, not raw history. Feeds the other loops.
- **People still choose what the factory trusts:** factory "runs dim, not dark". Humans audit risky changes, verify evidence, handle rollbacks/incidents, review architecture, supply product rationale, and design the factory: which signals start work, what counts as sufficient evidence, what authority automation gets, when it stops to ask.

## Numbers
- Four loops; nine PR-check evidence categories; risk low/medium/high. Section markers 3:14:17, 3:17:30, 3:19:05, 3:20:06. No outcome data.

## Quotes
1. "A coding agent makes it easier to produce a pull request." (page)
2. "I like to say the factory runs dim, not dark." (3:23)
3. "Code is abundant, confidence is not." (3:13, quoting Sonar's CEO; name garbled in transcript)
4. "A safe factory is not simply one with more agents checking each other." (page)
5. "Agents are not very good at this yet, I would argue." (3:23, on architecture review)
6. "They answer different questions, so adding one does not make the others redundant." (page)

## Limitations
- Conceptual framework; no implementation details, benchmarks or outcome data.
- Loop 2 early; no claim agents can safely control all rollouts. Agents weak at architecture review.
- Machine transcript has garbled terms (product name rendered as "guitar").

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/andrew-finch.md
- Slide: https://ai.engineer/reading/code-2026/images/andrew-finch-11850.jpg
