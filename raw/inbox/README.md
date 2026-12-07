# Inbox: transcripts to add

Drop files here; the next processing step will file them into the right folder and update the front matter.

Name each file by its ID, e.g. `CM-SW-FACTORY.md`. Plain text or Markdown is fine.

## 1. Videos that need Gemini (no transcript reachable from here)

Status 2026-12-07: Mati's Gemini run filed CM-SW-FACTORY, CM-FACTORY-BREAKDOWN (actual upload date 2026-08-14), CM-HOOKS and the channel listing (`cole-medin/VIDEO-INDEX.md`). Still open: AN-PRAGMATIC-LESSE and CM-DARK-FACTORY-LIVE.

| ID | Title | URL | Priority |
|---|---|---|---|
| CM-SW-FACTORY | AI Software Factories Are the Next Big Thing (And I'm Building You One), Cole Medin, 2026-09-03 | https://www.youtube.com/watch?v=DcLj_SO8JNk | P1 |
| CM-FACTORY-BREAKDOWN | How to Build the Most Powerful System for AI Coding (Full Breakdown), Cole Medin, 2026-08-18 | URL not found: find it on the channel | P1 |
| AN-PRAGMATIC-LESSE | How Anthropic builds software in 2026 with Katelyn Lesse (Pragmatic Engineer podcast), 2026-11-25 | https://youtu.be/9oNvKMd7xJo | P1 |
| CM-DARK-FACTORY-LIVE | Shipping the AI Dark Factory's First Real Application Live, Cole Medin, 2026-04-27 (stream) | https://www.youtube.com/watch?v=qSs8hC2Cz8k | P2 |
| CM-HOOKS | Watch This If Your Coding Agent Is Ignoring Your Rules (You Need Hooks), Cole Medin, 2026-08-27 | find on channel | P3 |
| (listing) | Cole Medin uploads since 2026-07-15 | https://www.youtube.com/@ColeMedin | needed |

### Gemini prompt (one per video)

```
Watch this YouTube video in full: <URL>

Produce a research note in Markdown. Be strictly faithful to the video; do not add outside knowledge.

1. Header: exact title, speaker(s) and their organization, upload date, length.
2. Summary: 5 to 8 sentences.
3. Mechanisms: bullet list of every concrete process, tool, gate, workflow or architecture described (how it works, not just its name).
4. Numbers: every figure stated (PR counts, percentages, costs, team sizes, time saved), each with the timestamp where it is said and the exact wording.
5. Verbatim quotes: 5 to 10 short quotes that capture key claims, each with a timestamp. Copy the words exactly as spoken.
6. Failures and limits: anything the speaker says did not work, was risky, or is unmeasured.
7. Topics: tag which apply: requirements/spec, design, implementation, code review, testing, merge, deployment/rollout, monitoring/incident, identity/security, multi-repo, cost, org adoption, autonomy/trust.
8. Mark anything you are unsure you heard correctly with [unclear].
```

If Gemini can give a full transcript instead, that is even better: ask "Give me the full transcript of this video with timestamps" and save that too.

### Gemini prompt (Cole Medin listing)

```
List every video uploaded to the YouTube channel @ColeMedin between 2026-07-15 and today, with exact title, upload date and URL. Mark the ones about software factories, dark factories, harnesses, agent validation or agentic coding workflows.
```

## 2. AI Engineer talks: optional verbatim transcripts

ai.engineer publishes a machine transcript for every talk (42 of the files here). This cloud environment cannot download them, but any normal computer can. `aie-transcript-urls.txt` lists ID and URL. From a terminal in a folder holding that file:

```
mkdir -p aie-transcripts
while IFS=$'\t' read -r id url; do
  ext=md; case "$url" in *format=json*) ext=json;; esac
  curl -sL "$url" -o "aie-transcripts/$id.$ext"
done < aie-transcript-urls.txt
```

Then upload the `aie-transcripts` folder here. Alternatively, keep the Claude desktop app open with this thread linked to your computer, and Claude can run it there.

## 3. Not retrievable
- RAMP-BACKGROUND-AGENT (engineering.ramp.com): the page served no article text. Partly covered by AIE-RAMP-CULTURE.
- AIRBNB-CHESKY (Economist podcast): paywalled; low priority.
- World's Fair sessions still abstract-only (no library page found): "Governance Is the Real Bottleneck to AI ROI" (David Hsu), "Dual-Surface Architecture" (Ethan Cha, Carlyle), "Build a Platform, Unleash an Agent on it... and Watch it Burn!".
