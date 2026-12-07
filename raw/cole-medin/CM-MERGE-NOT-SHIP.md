---
id: "CM-MERGE-NOT-SHIP"
title: "I Trust My AI Agents to Merge Code… But NOT Ship It"
speaker_org: "Cole Medin (YouTube @ColeMedin)"
date: "2026-11-13"
url: "https://m.youtube.com/shorts/mAlsfafDW-U"
source_type: "video transcript (YouTube)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P2"
duration: "1:31"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1RwNCWNE5orRDEnzmU6Ki9b5FE3_EdpJFJ84XqFGFaHI"
---
# I Trust My AI Agents to Merge Code… But NOT Ship It

## 1\. Header

- **Title:** I Trust My AI Agents to Merge Code… But NOT Ship It  
- **Speaker(s) & Organization:** Cole Medin (Dynamous / independent AI engineer)  
- **Upload Date:** 2026-11-13  
- **Length:** 1:31

## 2\. Summary

Cole Medin explains that while he trusts his AI coding agents to merge code overnight, he does not trust them to ship directly to production. His AI software factory stops at the staging environment for human review because agent-run tests and code reviews only confirm that code looks right, not how it behaves with real users. Feature flags solve this by letting teams roll out changes to a small group, monitor behavior, and instantly shut them off if problems arise, though manual flag instrumentation does not scale when agents open pull requests at high volume. To address this, he highlights LaunchDarkly's Release Autopilot, where agents automate feature-flagging workflows step by step. The system classifies change risk, sets production success metrics, runs automated canary release plans with guardrails, monitors feature-level observability against live production signals, and cleans up stale flags. Crucially, the process remains human-gated: the flag is proposed directly on the pull request, and nothing ships to production until a human approves it.

## 3\. Mechanisms

- **Staging Stop-Gate in AI Software Factory:** The agent pipeline merges code into a staging environment overnight and halts before production deployment so a human can review changes (`[00:00:00]`–`[00:00:10]`).  
- **Feature Flag Rollout & Kill Switch:** Changes are wrapped behind a feature flag, exposed to a small subset of users, monitored for real-world performance, and toggled off immediately if issues occur (`[00:00:20]`).  
- **LaunchDarkly Release Autopilot (Agentic Flagging Workflow):**  
  - **Risk Classification:** Evaluates how risky a code change is and whether it needs to be wrapped in a feature flag (`[00:00:50]`).  
  - **Success Metrics Configuration:** Automatically defines production performance metrics for the change (`[00:00:50]`).  
  - **Automated Canary Release Plan:** Starts rollout with a canary release to a small user subset and expands only while the change stays within defined guardrails (`[00:01:00]`).  
  - **Feature-Level Observability:** Evaluates each individual change against live production signals (`[00:01:00]`).  
  - **Automated Flag Cleanup:** Assesses and removes obsolete feature flags from the codebase (`[00:01:10]`).  
  - **PR-Level Human Approval Gate:** Proposes the feature flag directly on the pull request; nothing changes in production until a human approves it (`[00:01:10]`–`[00:01:20]`).

## 4\. Numbers

- No specific numeric figures (PR counts, percentages, costs, team sizes, or time saved) are stated in the spoken transcript. Qualitative scale references include:  
  - `[00:00:20]` — "release it to a small group"  
  - `[00:00:30]` — "when agents are opening the pull requests at massive scale"  
  - `[00:01:00]` — "a canary release to a small subset of users"

## 5\. Verbatim Quotes

- `[00:00:00]` "i trust my agents to merge code all night but I don't trust them to ship straight to production"  
- `[00:00:10]` "because the tests and reviews that my agents run really only tells me that my code looks right and I don't know the true effects of my changes until they're in front of real users"  
- `[00:00:20]` "you put the change behind a feature flag and then you release it to a small group watch how it performs and switch it off instantly if something goes wrong"  
- `[00:00:30]` "so many teams never fully did it and no one is keeping up with that when agents are opening the pull requests at massive scale"  
- `[00:01:10]` "plus it's not fully hands-off the flag gets proposed right on the pull request and nothing actually changes until someone approves it"  
- `[00:01:20]` "you don't have to trust the agent more every change gets approved on real users before you ship it to everyone"

## 6\. Failures and Limits

- **Agent tests and reviews are insufficient for production:** Tests and reviews run by agents only verify that code looks right syntactically/logically, not its actual impact on real users in production (`[00:00:10]`).  
- **Manual feature flagging fails to scale:** Because engineers previously had to add feature flags by hand, many teams never fully adopted them, and manual flagging cannot keep pace when AI agents open pull requests at massive scale (`[00:00:30]`).  
- **Lack of full autonomy:** The workflow is intentionally not fully hands-off; a human must still approve the proposed flag on the PR before production state changes (`[00:01:10]`–`[00:01:20]`).  
- **Sponsored content note:** This video is a paid collaboration/ad with LaunchDarkly (`#ad` in description; `[00:01:20]`), and no empirical benchmarks or before/after metrics are reported.

## 7\. Topics

- code review  
- testing  
- merge  
- deployment/rollout  
- monitoring/incident  
- autonomy/trust

## 8\. Unclear / Transcription Notes

- `[00:00:40]` & `[00:01:20]` `[unclear]` — Transcript renders "LaunchDarkly" as "launch Darkly" and "Launch Darkle".

## 9\. Full Transcript

```
[00:00:00] i trust my agents to merge code all night but I don't trust them to ship straight to production my AI software factory stops at the staging environment so I can review things myself
[00:00:10] because the tests and reviews that my agents run really only tells me that my code looks right and I don't know the true effects of my changes until they're in front of real users and we've had the answer
[00:00:20] for years you put the change behind a feature flag and then you release it to a small group watch how it performs and switch it off instantly if something goes wrong but an engineer had to add
[00:00:30] that flag by hand so many teams never fully did it and no one is keeping up with that when agents are opening the pull requests at massive scale launch Darkly helps teams control how
[00:00:40] changes behave once they're live in production and they just launched release autopilot where agents do that flag work launch Darkly takes care of all of it step by step risk
[00:00:50] classification works out how risky a change is and whether it should be wrapped in a feature flag success metrics get set up for how it should perform in production then an automatic release plan starts
[00:01:00] with a canary release to a small subset of users and only goes bigger as long as the change stays within its guard rails and feature level observability checks each change against live production signals and
[00:01:10] flag cleanup assesses and cleans up flags in your codebase plus it's not fully hands-off the flag gets proposed right on the pull request and nothing actually changes until someone approves it so
[00:01:20] you don't have to trust the agent more every change gets approved on real users before you ship it to everyone thanks to Launch Darkle for working with me on this and I'll have a link to them in the description
```

