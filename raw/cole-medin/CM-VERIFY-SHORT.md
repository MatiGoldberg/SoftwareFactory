---
id: "CM-VERIFY-SHORT"
title: "My AI Agents Write Code Faster Than I Can Verify It"
speaker_org: "Cole Medin (YouTube @ColeMedin)"
date: "2026-11-16"
url: "https://www.youtube.com/watch?v=83NRvB_Gusk"
source_type: "video transcript (YouTube)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P3"
duration: "01:40"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/15PMPnKZ5r1l9anpk1t_ejOmLQ3PKfAvOaCsjBPFb5Ek"
---
# My AI Agents Write Code Faster Than I Can Verify It

## 1\. Header

- **Title:** My AI Agents Write Code Faster Than I Can Verify It  
- **Speaker(s) & Organization:** Cole Medin (Cole Medin YouTube channel / Dynamous), referencing Sonar's 2027 State of Code report  
- **Upload Date:** 2026-11-16  
- **Length:** 01:40 (100 seconds)  
- **Video URL:** [https\://www\.youtube.com/watch?v=83NRvB\_Gusk](https://www.youtube.com/watch?v=83NRvB_Gusk)

## 2\. Summary

Cole Medin highlights findings from Sonar's 2027 State of Code report, which surveyed over a thousand developers and engineering managers and found that 76% generate AI code faster than they can verify it. As AI-generated code reads more cleanly and plausibly, developers are checking it less before committing, even as concern over hard-to-spot subtle bugs has risen from 31% to 42%. Despite these risks, adoption of autonomous workflows is accelerating, with 5% of teams currently running AI software factories and 34% expecting to within a year. Medin points to Sonar's "code confidence" formula—`intent × guardrails × verification × evidence`—noting that if any single factor is zero, overall confidence collapses to zero. In his own software factories, where agents pick up issues and open pull requests around the clock, he enforces this by allowing agents to write whatever they want while blocking any merge until an independent check that the agent does not control passes.

## 3\. Mechanisms

- **24/7 Autonomous Issue-to-PR Factory:** Agents pick up issues, build implementations, and open pull requests around the clock, shifting the human's primary time investment to deciding whether the shipped code can be trusted.  
- **Code Confidence Multiplicative Formula:** `code confidence = intent × guardrails × verification × evidence`. Because the factors are multiplied, a zero in any dimension (e.g., great context/intent with zero independent verification) results in zero confidence.  
- **Independent Merge Gate:** Agents have full freedom to write code and open PRs, but nothing is allowed to merge until an external verification check—one the coding agent does not control—reports a pass.

## 4\. Numbers

- **\[00:00:00\]** `over a thousand` — "sonar just surveyed over a thousand developers and engineering managers"  
- **\[00:00:00\]** `76%` — "76% of them said they generate AI code faster than they can verify it"  
- **\[00:00:30\]** `31% to 42%` — "concern that AI code is so well written that bugs are hard to spot rose from 31% to 42%"  
- **\[00:00:40\]** `5%` — "5% of teams run AI software factories now"  
- **\[00:00:40\]–\[00:00:50\]** `34%`, `a year` — "and 34% expect to within a year"  
- **\[00:01:10\]** `zero` — "if any one of those is zero so is your confidence"  
- **\[00:01:20\]** `2027` — "the full 2027 State of Code report is out now"

## 5\. Verbatim Quotes

- **\[00:00:00\]** "76% of them said they generate AI code faster than they can verify it"  
- **\[00:00:20\]** "what worries me most in this report is that as AI code gets better people are checking it less"  
- **\[00:00:30\]–\[00:00:40\]** "the bugs that get through are the subtle ones that look completely reasonable"  
- **\[00:01:00\]** "code confidence is intent times guardrails times verification times evidence"  
- **\[00:01:10\]** "providing excellent context with no independent verification still ships unchecked code"  
- **\[00:01:20\]** "the agents can write whatever they want but nothing merges until a check the agent doesn't control says it passes"

## 6\. Failures and Limits

- **Verification bottleneck:** 76% of surveyed developers and managers generate AI code faster than they can verify it.  
- **Complacency as code looks cleaner:** Fewer developers report always checking AI code before committing compared to a year prior, because the code looks reasonable while hiding subtle bugs (concern up from 31% to 42%).  
- **Context without independent checks:** Supplying strong context/intent without an independent verification gate still results in unchecked code reaching production.

## 7\. Topics

- code review  
- testing  
- merge  
- org adoption  
- autonomy/trust

## 8\. Unclear Items

- None; all spoken terms in this short video are clear.

## 9\. Full Transcript

\[00:00:00\] sonar just surveyed over a thousand developers and engineering managers and 76% of them said they generate AI code faster than they can verify it and honestly I \[00:00:10\] am right there with them i run software factories now where my agents pick up issues build them and open up pull requests around the clock and now most of my time goes into deciding whether or not I can actually \[00:00:20\] trust what they're shipping what worries me most in this report is that as AI code gets better people are checking it less fewer developers say they always check AI code before committing than a \[00:00:30\] year ago the code reads as correct way more often now concern that AI code is so well written that bugs are hard to spot rose from 31% to 42% because the \[00:00:40\] bugs that get through are the subtle ones that look completely reasonable and the push towards autonomy is only speeding up 5% of teams run AI software factories now and 34% \[00:00:50\] expect to within a year and Sonar's data says getting there depends less on the models being used and more on two things that you control how you guide your agents before they write and how you \[00:01:00\] verify every change before it ships they put it as a formula which I really appreciate code confidence is intent times guardrails times verification times evidence \[00:01:10\] and because it's multiplication if any one of those is zero so is your confidence providing excellent context with no independent verification still ships unchecked code and \[00:01:20\] that's how I run my factories too the agents can write whatever they want but nothing merges until a check the agent doesn't control says it passes the full 2027 State of Code report \[00:01:30\] is out now and it's really worth reading if you're handing more work to your coding agents thanks to Sonar for working with me on this and I'll have a link to the report in the description