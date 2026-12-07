---
id: "AIE-WARP-SELF-IMPROVING"
title: "Building Self-Improving Agent Software Factories — Suraj Gupta, Warp"
speaker_org: "Suraj Gupta (Lead of Harness Development, Warp)"
date: "2026-09-27"
url: "https://www.youtube.com/watch?v=TN3mj92oZ8I"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P2"
duration: "12:52"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1eWNAmRZkbRbW2bGhG-Pb7kU5UyvJpNhaI7bHnDf2ZI8"
---
# Building Self-Improving Agent Software Factories — Suraj Gupta, Warp

## 1\. Header

- **Title:** Building Self-Improving Agent Software Factories — Suraj Gupta, Warp  
- **Speaker(s) & Organization:** Suraj Gupta (Lead of Harness Development, Warp)  
- **Upload Date:** 2026-09-27  
- **Length:** 12:52 (`772` seconds)  
- **URL:** [https\://www\.youtube.com/watch?v=TN3mj92oZ8I](https://www.youtube.com/watch?v=TN3mj92oZ8I)

## 2\. Summary

Suraj Gupta, who leads harness development at Warp (and its cloud agent platform, Oz), explains how software factories themselves can self-improve over time across three concrete mechanisms. First, **self-improving skills** pair an inner-loop agent (such as a GitHub issue triage agent) with an outer-loop agent that monitors runs, thumbs-up/down reactions, and user/employee comments, then opens a Git pull request to update the skill so humans maintain observability and review. Second, **persistent memory** attaches versioned, traceable fact stores to agents (e.g., a Sentry root-cause analysis agent) via Oz, allowing future runs across any harness (Warp, Claude Code, Codex) to reuse past findings without re-spending tokens. Third, **model routing** avoids paying frontier Opus prices for simple triage or CI fixes by using Warp's Pareto-optimal "auto models" or custom YAML-like task-class routing rules (such as GLM for UI tasks and Qwen for runbooks/API docs). Warp is now extending this with customer-facing best-at-K eval sidecars so teams can benchmark models on their own workflows rather than generic public benchmarks.

## 3\. Mechanisms

- **Outer-Loop Skill Improvement (Git-backed PRs):**  
  - *Inner-loop agent:* Runs on GitHub issue submission using a procedural skill (e.g., deduping issues or asking for missing reproduction info).  
  - *Outer-loop agent:* Watches inner-loop trajectories and collects feedback signals (thumbs up/down, user comments, Warp employee comments), synthesizes updates to the skill file, and opens a Git pull request for human review before merging.  
- **Persistent Memory Stores (Oz):**  
  - A versioned, traceable fact store scoped to an agent. An outer-loop extractor pulls facts, learnings, and outcomes from past runs (e.g., Sentry root-cause analysis).  
  - Subsequent runs query and cite specific memories (e.g., 5 stored memories) to skip redundant context gathering. Humans can inspect source runs, edit, version, or delete bad memories, and the store works across Warp's harness, Claude Code, and Codex.  
- **Model Routing & Eval Sidecar:**  
  - *Auto Models:* Out-of-the-box router continuously tuned for Pareto efficiency as new models release.  
  - *Custom Routing Rules:* User-defined config mapping task classes to specific models (e.g., database migrations / UI tasks → GLM, runbooks/API docs → Qwen).  
  - *Best-at-K Eval Sidecar:* Runs prompts across multiple candidate models in Oz to empirically determine which model performs best per task class (e.g., discovering GLM handles UI tasks well without Opus cost).

## 4\. Numbers

- `[00:00:20]` **\~1 million active users:** *"we have about a million active users that use that"* (Warp's agentic development environment)  
- `[00:01:50]` **3 concrete ways:** *"I'm going to focus on three concrete ways that agents can improve over time"*  
- `[00:05:00]` **Step 4:** *"so in step four you'll see we we edit the triage skill and then we open a pull request"*  
- `[00:08:00]` **5 memories:** *"in this case it it was able to use those um five memories that I had in that memory store to to speed up the work that I did this time around"*

## 5\. Verbatim Quotes

- `[00:01:30]` *"less has been said about how software factories themselves can self-improve so that the factory can get better more efficient faster"*  
- `[00:02:20]` *"those skills get stale over time um humans give feedback to the agent agents learn things in their own um runs and trajectories"*  
- `[00:05:00]` *"we edit the triage skill and then we open a pull request so that means that um all of the improvements to the interloop skill are going to be tracked through git"*  
- `[00:06:00]` *"you've probably wasted a lot of tokens reathering context on an issue that you've already fixed before"*  
- `[00:08:20]` *"persistent memory works across all harnesses so Warp's own proprietary harness Cloud Code Codeex it doesn't really matter what you're running on Oz"*  
- `[00:08:50]` *"it can become prohibitively expensive to run all of your agents that are doing simple things like triage or fixing simple CI failures with OBS"*  
- `[00:10:40]` *"At this point though that's kind of more of an art than a science"* (on writing custom model routing rules before evals)

## 6\. Failures and Limits

- **Unreviewed skill self-modification:** Allowing an outer-loop agent to mutate skills without a human-reviewed PR risks degrading inner-loop agent performance (`[00:05:10]`–`[00:05:20]`).  
- **Bad/local-maxima memories:** Agents can extract unimportant or misleading facts ("local maxima") into persistent memory, requiring source traceability and human editing/deletion (`[00:07:30]`).  
- **Demo staging IP gate:** Live demo of opening a Sentry memory source run failed because the speaker's IP address changed and staging was IP-gated (`[00:07:15]`–`[00:07:25]`).  
- **Heuristic routing limits:** Manual model routing rules are currently *"more of an art than a science"* (`[00:10:45]`), and customer-facing workflow evals are still upcoming (`[00:10:50]`–`[00:12:20]`).  
- **Cost burn from pinning frontier models:** Organizations get burned by running simple triage or CI fixes on Opus (`[00:08:50]`–`[00:09:10]`).

## 7\. Topics

- `implementation`  
- `code review`  
- `monitoring/incident`  
- `cost`  
- `autonomy/trust`

## 8\. Unclear

- `[00:00:12]` "Raj Gupta" — ASR for "Suraj Gupta".  
- `[00:06:35]` "in Oz" — Warp's cloud agent platform (`Oz`).  
- `[00:08:20]` "Cloud Code Codeex" — ASR for "Claude Code, Codex".  
- `[00:08:50]` "with OBS" — ASR for "with Opus".  
- `[00:10:25]` "GLM fire with GLM" — unclear second model/task term (`[unclear]`).  
- `[00:10:30]` "Quen" — ASR for "Qwen".  
- `[00:11:00]` "than fire than GLM" — unclear model name (`[unclear]`).

## 9\. Full Transcript

```
[00:00:12] um my name is Raj Gupta i lead harness development at Warp um in case you haven't heard of Warp before um we started off by building
[00:00:20] a state-of-the-art agentic development environment um we have about a million active users that use that um it was born out of a modern-day terminal um and nowadays we're
[00:00:30] building a um cloud agent platform to enable teams to build software factories um today I'm going to talk about um self-improving software
[00:00:40] factories which I know might sound kind of buzzy um but I'm going to break it down and hopefully you can walk out of here with something concrete that you can implement yourselves um you've probably heard of both
[00:00:50] of these terms self-improvement and software factories used throughout this conference but I'm sure you've heard of them independently um you've heard about how self-improvement
[00:01:00] is about agents being able to um improve over time agents and models um and you know phasing out humans from that loop so that way
[00:01:10] the the improvement loop can be automatic um and I'm sure you've heard about software factories being um the way that like the software development paradigm is shifting
[00:01:20] from individual coding agents to building out automations that take work from triage up until production but less has been said about how software factories
[00:01:30] themselves can self-improve so that the factory can get better more efficient faster um and I think this is going to become an extremely important part of
[00:01:40] our jobs as software engineers as we transition from building products to building factories and and maintaining them um so let's dive in um self-improvement
[00:01:50] is a pretty broad umbrella but I'm going to focus on three concrete ways that agents can improve over time agent factories can improve over time i'm going to start with um skills then
[00:02:00] we'll talk about persistent memory and then I'll finish off by talking about model routing um so skills are a great way to give your agents procedural memory i don't think I have to
[00:02:10] kind of spell that out for you you describe a a procedure to your agent that you expected to have to do a task over and over um for example let's say you're building a triage agent which is
[00:02:20] a pretty common thing you might build in a software factory um and you give it a skill on how you want it to go about reproducing issues um those skills get stale over time
[00:02:30] um humans give feedback to the agent agents learn things in their own um runs and trajectories um and the like the skill that you previously
[00:02:40] gave it becomes dated so how do we fix this and let the agent improve over time using that skill well one way to do it is to deploy an outer loop agent um and this is what
[00:02:50] we've done in our own internal software factory that's been really productive the idea is that your um your inner loop agent is the thing that's actually applying the skill
[00:03:00] it's like doing the triage and then you have this other outer loop agent that is observing your inner loop agents runs and improving its skill over time by looking for um
[00:03:10] for mistakes it made or looking at feedback that the human has given it um so I'm going to show an example of that um let me swap here cool
[00:03:20] um so this is actually a skill that we've used internally at Warp we've open sourced our client repository and it's fully run as as a factory and so this is an example of an
[00:03:30] of a of a skill that's that's backing a triage agent that we have today the idea is that um you you get an issue that comes in on GitHub
[00:03:40] and you want to automatically run an agent to figure out like what sorts of um like what sort of information did the user not provide that is going to help us figure out if this is something that we should build
[00:03:50] an existing issue that we might actually just want to ddup against or something else um and then we have a sorry let me just switch over here and then we
[00:04:00] have a workflow that actually like runs that that triage um agent um this is a pretty simple workflow it just every time an a an an issue
[00:04:10] gets submitted on the repo this um this workflow runs and then here's the actual outer loop agent which is about looking at the the work that the triage agent has done and improving it
[00:04:20] over time so the idea is that the agent looks at the decisions that the triage the interloop triage agent made and it um collects feedback signals which might be
[00:04:30] uh you know thumbs up or thumbs down on the issues um it might be users commenting on the issue might be someone from warp um an employee of warp commenting on the issue uh giving the agent
[00:04:40] feedback on what it did um and then ultimately that leads to like some synthesis of of the of that um iteration and so we
[00:04:50] we end up basically updating our inner loop skill with this outer loop agent um and that's what leads to this self-improvement loop with skills what's really nice about this is that
[00:05:00] um the so in step four you'll see we we edit the triage skill and then we open a pull request so that means that um all of the improvements to the interloop skill are going to be tracked
[00:05:10] through git so you get like full observability into like how that skill is transformed over time and that it also means that um a human is actually going to review those updates to the skill so
[00:05:20] that way you know this this auto loop agent doesn't make a mistake and ultimately cause your triage agent to to actually perform worse um yeah so that's that's kind of what what I want to talk
[00:05:30] about for skills um let me talk about persistent memory now so I'm going to go back to my deck um cool so
[00:05:40] skills are great for remembering procedures but what about everything else so like what what happens when your sentry agent um looks for an issue and
[00:05:50] um and finds an issue does some work to like gather context about it and fixes it but then now you have you encounter a similar issue in the future um
[00:06:00] your sentry your agent might get lucky and like be able to figure out the same root cause that it did the first time around but that's not guaranteed and and even if it does you're you've
[00:06:10] probably wasted a lot of tokens reathering context on an issue that you've already fixed before so that's where um something like persistent memory comes in you can think of this as a fax
[00:06:20] store scope to an agent um your agent runs and similar to the skill improvement loop you have an outloop agent that's going to extract facts learnings outcomes um from your from your inner
[00:06:30] loop agent so that way future runs of the agent can lean on what's already been done in the past um so I'm going to show an example of this back to the deck here so in warp
[00:06:40] um or in Oz rather uh we like I mentioned we built out a cloud agent platform where you can run agents um in the cloud and uh for all for all these agents you can attach memory
[00:06:50] stores to them again a memory a memory store is just a collection of facts um in this case I have a sentry agent that um has collected some memories uh over time
[00:07:00] about uh root cause analysis that it's done in the past what's cool is like you can actually version this memory you can update it as a human create new memories or delete them yourselves um but
[00:07:10] primarily this this memory creation loop is driven by agents um you can also see where these memories were sourced from so um I can actually like open up the run here um to
[00:07:20] see oh well I think this my IP address here keeps changing and this my our staging platform is gated to an IP address but anyways um you should
[00:07:30] like you can see where those memories were sourced from so that way you can be like "Oh like maybe that wasn't actually an important memory or that was kind of like a local maxima that I don't want to include in my memory store."
[00:07:40] Um and then when your agents continue to run so in this case I have the Sentry agent that's um that's done a bunch of runs after it's created those memories it actually can
[00:07:50] lean on those memories in the future um when it's making um when it's triaging new issues so in this case you'll notice that um this agent ran it did a bunch of work to do some root cause
[00:08:00] analysis and then it ultimately reported back on which memories it used um uh in this case it it was able to use those um five memories that I had in that memory
[00:08:10] store to to speed up the work that I did this time around um cool uh let me go back to my deck
[00:08:20] so what's cool in Oz is that persistent memory works across all harnesses so Warp's own proprietary harness Cloud Code Codeex it doesn't really matter what you're running on Oz u memories
[00:08:30] will automatically be created for you um but you also have the control to to review those memories version them delete them or edit them as you please um
[00:08:40] all while being fully traceable um cool that's what I wanted to say about memory um the last thing I want to talk about here is model routing so um
[00:08:50] you might be wondering how this plays into self-improvement loops for um factories well first I want to touch on why model routing is important in a factory in the first place um it can become prohibitively expensive to run
[00:09:00] all of your agents that are doing simple things like triage or fixing simple CI failures with OBS that's just like going to be really expensive over time and I'm sure some of you have maybe been burnt
[00:09:10] by this or have heard stories of of organizations being burnt by this um so model like choosing which models you use for which tasks that is actually very important um and something that we've
[00:09:20] been working on at warp um so in warp you can actually use uh our out of the box model routers we call them our auto models um over like as new models come out we're always
[00:09:30] evaluating like what are the best models when it comes to paro efficiency and so like if you're a new user and you just want to get started it's much better than like pinning your model to like Opus or or or
[00:09:40] Haiku for example um let me show you all um that experience in warp so let me go here
[00:09:53] give me one sec got to drag this over here so here I have my warp desktop um and you can see
[00:10:00] that um alongside being able to define models um or being able to use warps auto models as one option like these models here but you can also define your own
[00:10:10] model routed um uh models which uh basically boil down to like a set of rules that you can give um to us and we will like make decisions about model
[00:10:20] routing based on those rules so here I have an example of a configuration file that I've defined um where I've defined a few different rules about like I want database migrations done with with GLM
[00:10:30] fire with GLM or I want um you know uh runbooks and API documentation done with Quen um so this really allows you to like to
[00:10:40] define classes of tasks and be able to say "Okay I want this this class of tasks done by this model because that's kind of what you've seen." At this point though that's kind of more of an
[00:10:50] art than a science um and so uh what we're working on next is being able to define evals for um customerf facing evals where you can actually define what
[00:11:00] sorts of things you care about and what knobs you want to turn on these configurations and actually see okay is is haiku better than fire than GLM than Opus in
[00:11:10] a specific class of issues that's like specific to your workflows and not just some like generic benchmark that um that someone posted online um let me
[00:11:20] go back here give me a sec cool
[00:11:30] cool um and yeah so let me uh Oh I my slideshow
[00:11:42] so here is kind of like a a high level overview of how this works in warp today so um internally we have our model routing rules
[00:11:50] um but then we have like an eval sidecard that's determining um what sorts of tasks are actually better with which models and we do this with a simple like best at K um approach where
[00:12:00] when you type a prompt we run a bunch of agents and oz uh across a different set of models um and we found success in like being able to determine oh like UI tasks are really well done with GLM
[00:12:10] um we don't really need to run those with Opus it's much more efficient to run those with GLM um so that's how we've been using it but um soon enough we're going to be building this into our product so that way our our customers can actually use
[00:12:20] it in their own workflows um yeah that's uh that's mostly what I had today um we're around in a booth around that side so if you're interested in this
[00:12:30] kind of stuff come talk to me i'm always down to talk about this kind of stuff yeah thanks for your time today that's all I had
```

