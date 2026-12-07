---
id: "AIE-SKILL-BEHAVIOR"
title: "A Skill's Instructions Are Not Its Behavior"
speaker_org: "Roey Ben Chaim, Zenity"
date: "2026-11-11"
url: "https://ai.engineer/code/2026/talks/online-zenity-skills"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P3"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/online-zenity-skills.md"
---
**Video:** https://www.youtube.com/watch?v=_7P580m4kPY&t=477s. Speaker: Roey Ben Chaim, Zenity. Online track, Nov 11, 2026.

## Key points
- Skill safety depends on runtime behavior, including later-loaded dependencies, not only the SKILL.md entry point.
- Static scanning misses remotely hosted payloads; LLM analyzers can be influenced by text in the code they review.
- "Detonation chamber": run skills in sandboxes and capture process, filesystem and network events.
- Proof of concept: a skill installed a second skill that fetched further instructions from GitHub.
- Findings: 100 malicious skills among thousands examined; a lookalike-project campaign with 1.7 million total downloads.
- Recommendation: treat skills like package dependencies.

## Quotes
- "Deciding whether an agent skill is safe requires more than recognizing suspicious-looking operations."

## Limitations
- No denominator/validation protocol for the 100 figure (not a prevalence estimate); downloads not equal to compromises. Vendor talk.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/online-zenity-skills.md
