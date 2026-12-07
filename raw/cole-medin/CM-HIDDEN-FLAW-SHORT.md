---
id: "CM-HIDDEN-FLAW-SHORT"
title: "The Hidden Flaw of EVERY Coding Agent Now Has a Solution"
speaker_org: "Cole Medin (YouTube @ColeMedin)"
date: "2026-08-30"
url: "https://www.youtube.com/watch?v=t-EsObfyxzo"
source_type: "video transcript (YouTube)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P3"
duration: "2:09"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1xHTJiqju8wTWZ9NQwcmRTMQnv2l-dJuXGRS8-Kmjvsw"
---
# The Hidden Flaw of EVERY Coding Agent Now Has a Solution

## 1\. Header

- **Title:** The Hidden Flaw of EVERY Coding Agent Now Has a Solution  
- **Speaker(s) & Organization:** Cole Medin (Dynamous)  
- **Upload Date:** 2026-08-30  
- **Length:** 2:09 (129 seconds)  
- **URL:** [https\://www\.youtube.com/watch?v=t-EsObfyxzo](https://www.youtube.com/watch?v=t-EsObfyxzo)

## 2\. Summary

Cole Medin explains that when companies get poor results rolling out AI coding agents, the root cause is usually not the underlying LLM. Instead, existing code-checking tools only look for syntactically broken or unsafe code that can be pattern-matched, such as SQL injection, cross-site scripting, or path traversal. Most failures in agent-written code involve code that runs as the agent intended but violates business logic, access control, or product rules. Because business rules do not have a syntactic shape, traditional static analysis cannot tell whether code violates a rule without knowing what the rule was supposed to be. Sonar has built a new tool called Hunter Agent to address this class of problem. Rather than rummaging through a repository or doing a traditional code review, Hunter Agent runs structured playbooks to infer what an application is supposed to enforce, hunts for violations, and proves each finding before surfacing it. It produces deterministic results across repeated runs and reports broken access control, business logic, authentication, and session issues as standard issues in SonarQube Cloud.

## 3\. Mechanisms

- **Pattern-matching static analysis (baseline limitation):** Traditional checkers scan syntax for known unsafe patterns (SQL injection, XSS, path traversal), which misses valid-syntax code that violates intended business rules.  
- **Sonar Hunter Agent:** A specialized agent in SonarQube Cloud Enterprise that targets business logic, access control, authentication, and session flaws.  
  - **Playbook execution:** Runs structured playbooks to determine what rules and access controls the application is intended to enforce rather than performing ad-hoc repository rummaging or traditional code review.  
  - **Violation hunting & proof:** Hunts for instances where the app fails to enforce inferred rules and proves each finding before surfacing it to the developer.  
  - **Deterministic reproducibility:** Running Hunter Agent on the same code twice produces the same answer twice, avoiding typical LLM non-determinism.  
  - **SonarQube Cloud integration:** Surfaces verified findings as regular issues inside SonarQube Cloud (generally available on the Cloud Enterprise plan).

## 4\. Numbers

- No quantitative PR counts, percentages, costs, team sizes, or time-saved figures are stated in this video.  
- `[00:01:30]`\-"if you run it on the same code twice you're going to get the same answer twice" (repeatability claim, at \~`[00:01:38]`–`[00:01:40]`).

## 5\. Verbatim Quotes

- `[00:00:00]` "when the results aren't the best at least at first it's really not the model's fault it's that everything that they use to check the output is made to check for code that is wrong"  
- `[00:00:20]` "most of what goes wrong with agent written code isn't strictly bad code"  
- `[00:00:30]` "it's code that runs as the agent intended but it's just not what we or the business needed"  
- `[00:00:40]` "now the thing is a business rule doesn't really have a shape unfortunately nothing in the syntax can really tell you whether code that violates a rule looks any different from code that doesn't"  
- `[00:01:20]` "they don't just have their agent rumage around your repo trying to find these different problems or perform more of a traditional code review they have a process for this they run playbooks"  
- `[00:01:30]` "it figures out what your app is supposed to enforce then it hunts for any instances where it doesn't and then it proves each one before it ever surfaces anything to you"  
- `[00:01:30]` "and if you run it on the same code twice you're going to get the same answer twice the kind of reliability that we don't usually have with apps built on top of LLMs"

## 6\. Failures and Limits

- Traditional code checkers fail to catch business-logic and access-control errors because those bugs have no syntactic signature.  
- Standard LLM-based apps typically lack determinism (running twice yields different results), which Hunter Agent aims to solve, though no independent benchmark or failure rate for Hunter Agent itself is reported.  
- Video is a sponsored/partnered showcase with Sonar, and Hunter Agent is gated behind the SonarQube Cloud Enterprise plan.

## 7\. Topics

- code review  
- testing  
- identity/security  
- org adoption  
- autonomy/trust

## 8\. Unclear / Transcription Notes

- `[00:00:10]` "cross-sight scripting" \-\> ASR for "cross-site scripting" `[unclear]`.  
- `[00:01:20]` "rumage" \-\> ASR spelling for "rummage" `[unclear]`.  
- `[00:01:50]` / `[00:02:00]` "Sonar Cube cloud" \-\> ASR for "SonarQube Cloud" `[unclear]`.

## 9\. Full Transcript

```
[00:00:00] i've spent a lot of time this year helping companies roll out AI coding agents and when the results aren't the best at least at first it's really not the model's fault it's that everything that
[00:00:10] they use to check the output is made to check for code that is wrong code that is syntactically broken or unsafe the kind of thing you can pattern match against like SQL injection cross-sight
[00:00:20] scripting path traversal and these issues and vulnerabilities are important but they're not the only risk most of what goes wrong with agent written code isn't strictly bad code
[00:00:30] exactly like the examples that I have on screen right here it's code that runs as the agent intended but it's just not what we or the business needed usually what the agent gets
[00:00:40] wrong is access control business logic the rules that the product runs on now the thing is a business rule doesn't really have a shape unfortunately nothing in the syntax can really tell
[00:00:50] you whether code that violates a rule looks any different from code that doesn't for things like for example access control with specific functionality the only way to tell is knowing
[00:01:00] what the business rule was supposed to be in the first place okay cool i understand that this is a problem but now what in the world is the solution well Sonar has built a new agent
[00:01:10] called Hunter Agent you're looking at the UI for it right here and for this class of problem it works out everything for you and what I love about Hunter Agent is
[00:01:20] they don't just have their agent rumage around your repo trying to find these different problems or perform more of a traditional code review they have a process for this they run playbooks it
[00:01:30] figures out what your app is supposed to enforce then it hunts for any instances where it doesn't and then it proves each one before it ever surfaces anything to you and if you run it on the same code twice
[00:01:40] you're going to get the same answer twice the kind of reliability that we don't usually have with apps built on top of LLMs broken access control business logic authentication and
[00:01:50] sessions it all shows up as regular issues in Sonar Cube cloud so there's nothing new to learn and this is generally available now for the cloud enterprise plan i have loved working with the Sonar
[00:02:00] team this year and even helping other companies incorporate all their products in the Sonar Cube cloud so thanks to them for working with me on this
```

