---
id: "AIE-CC-BEST-PRACTICES"
title: "Rethinking Claude Code Best Practices"
speaker_org: "Lydia Hallie, Anthropic"
date: "2026-11-11"
url: "https://ai.engineer/code/2026/talks/lydia-hallie"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/lydia-hallie.md"
full_transcript: "AIE-CC-BEST-PRACTICES-TRANSCRIPT.md"
full_transcript_note: "Gemini transcript of the standalone YouTube upload (https://www.youtube.com/watch?v=vlfCjWuv4es); timestamps there differ from the livestream timestamps used here."
---
**Video:** https://www.youtube.com/watch?v=vlfCjWuv4es (official replacement recording after AV problems, 0:00 to 0:17:31). Speaker: Lydia Hallie, Member of Technical Staff, Anthropic. Main stage, Nov 11, 2026.

## Mechanisms
- **Remove instructions that compensate for yesterday's model (00:03:04):** trim CLAUDE.md to what the model cannot discover from code (e.g., hidden legacy dependencies). A prompt-audit command reviews instructions for the selected model.
- **Permission classification and enforcement (00:05:42):** auto mode uses a fallible classifier; explicit deny rules cover actions that must never happen, especially irreversible ones (discarding uncommitted work).
- **Sandboxing (00:08:25):** OS-level controls on file reads, writes and network hosts cover shell commands and child processes, but not hooks or MCP servers.
- **Cloud sessions (00:10:23):** disposable machine with a fresh repo copy per session; pushed commits and connector messages still have external effects.
- **Verification checkpoints (00:12:55):** define "done", split work into tasks with tests, enforce checks with hooks; a blocking hook must use the exit code the harness expects.
- **CI and orchestration:** CI applies the same checks to all sessions; risk determines human review; an orchestrator session delegates to worker sessions.

## Numbers
- Cited study: "only about 14%" of people caught a clearly dangerous command; "Auto mode blocked 89% of them"; "about one in 10" still went through.
- Transcript: changes rose from about 2,500/day in May to more than 30,000/day in September; "dozens of sessions" at once.

## Quotes
1. "A setup built around an older model can become an obstacle for a newer one."
2. "Stepping away from the loop creates a responsibility, not a disappearance of responsibility."
3. "The general distinction is between asking a model to avoid something and arranging for the system to reject it."

## Limitations
- Specific to the Claude Code setup shown; verify hook behavior per version; passing automation is a policy basis, not a universal auto-merge rule. Machine transcript.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/lydia-hallie.md
