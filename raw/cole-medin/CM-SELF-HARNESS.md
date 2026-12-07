---
id: "CM-SELF-HARNESS"
title: "Let Your AI Agent Do ITS OWN Harness Engineering (Here's How)"
speaker_org: "Cole Medin (YouTube @ColeMedin)"
date: "2026-10-20"
url: "https://www.youtube.com/watch?v=TVhhmhvCovg"
source_type: "video transcript (YouTube)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P2"
duration: "16:19"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1vHhxHqGeV635Ol_SLtSCOh7fv1TbpbTuUtqo0zHJPu4"
---
# Let Your AI Agent Do ITS OWN Harness Engineering (Here's How)

## 1\. Header

- **Title:** Let Your AI Agent Do ITS OWN Harness Engineering (Here's How)  
- **Speaker(s) & Organization:** Cole Medin (Dynamous)  
- **Upload Date:** 2026-10-20  
- **Length:** 16:19 (`979s`)  
- **Video URL:** [https\://www\.youtube.com/watch?v=TVhhmhvCovg](https://www.youtube.com/watch?v=TVhhmhvCovg)

## 2\. Summary

Cole Medin shows how to apply coding-agent "harness engineering"—iteratively improving rules, skills, and memory around a model—to production AI agents using **LangChain's Managed Deep Agents** and **LangSmith Engine**. Modern production agents share a 1:1 mapping with coding agent harnesses: global rules (`instructions.md`, analogous to `CLAUDE.md`/`AGENTS.md`) act as system prompts, skills replace traditional code-heavy tools, subagents handle delegation, MCP provides connections, and hooks enforce guardrails—all wired up in a 30-line `agent.py` file. Cole demonstrates two continuous improvement loops on a **Dynamous Member Help Desk** agent (also deployed to Slack). In **Loop 1 (Memory from Escalations)**, when the agent is uncertain, it surfaces that uncertainty and escalates to a human team inbox while still attempting to help; when the human confirms or corrects the fix, the agent writes a shared lesson to its Context Hub (`agents.md` and `cases/`) plus isolated per-user private memory, enabling it to extrapolate to future users with similar questions. In **Loop 2 (LangSmith Engine)**, LangSmith analyzes production traces and failures, then proposes concise diffs to `instructions.md` or skills, which the human can review and apply—or roll back via built-in commit/version history—keeping a human in the loop. On a 14-question test set, these two loops improved accuracy from 4/14 to 13/14.

## 3\. Mechanisms

- **Coding-Agent-Style Production Harness (`agent.py` \+ Markdown):** A 30-line `agent.py` defines guardrails, subagents, tools, and pointers, while `instructions.md` (root rules) and a `skills/` folder are automatically bundled and deployed by LangChain Managed Deep Agents.  
- **1:1 Harness Mapping:** Rules \= system prompt; Subagents \= multi-agent delegation; MCP tools \= integrations; Skills \= markdown workflows replacing Python/TypeScript tool plumbing; Hooks \= pre/post tool-call and conversation-level guardrails.  
- **Loop 1 — Escalation-Driven Memory & Context Hub:**  
  - When a user asks a question where the agent lacks confidence, the agent states its uncertainty (without blocking the user completely) and escalates the case to a **Team Inbox**.  
  - A human reviews the question and agent response, then submits a confirmed fix (e.g., `"Archon creates the worktrees from origin/main, so run git push and rerun"`).  
  - The agent updates two memory layers: (a) **Shared memory** in the Context Hub (`memory/agents.md` and `memory/cases/`), retrieved efficiently rather than dumped wholesale into context, and (b) **Per-user private memory**, isolated by guardrails so users cannot access other users' memories.  
- **Loop 2 — LangSmith Engine Trace-Based Harness Evolution:**  
  - LangSmith captures production conversation traces; LangSmith Engine inspects failures, attaches trace evidence, and proposes concise edits to `instructions.md` or skills (similar to PRs for coding-agent rules).  
  - Humans review and click **Apply** to update the production agent in real time, with full commit/version history to promote or roll back versions if a change degrades performance.

## 4\. Numbers

- **Over 2 years ago:** `[00:03:20]` — `"this is one of the very first videos I put on my YouTube channel over 2 years ago"`  
- **A year or two ago:** `[00:04:00]` — `"back when we used to build our agents a year or two ago"`  
- **30 lines of code:** `[00:04:20]` — `"take a look at this agent.py file It is 30 lines of code That is all it takes to create the definition for our agent"`  
- **10 seconds (agent response & memory update):** `[00:08:50]` — `"it only took about 10 seconds for it to do everything"` and `[00:10:00]` — `"just 10 seconds later we have the confirmation that we have a new shared memory"`  
- **4 \-\> 5 (escalations in team inbox):** `[00:09:20]` — `"Now it was four right before I had this conversation Now it's moved up to five because there's something that was just escalated to me"`  
- **3 commits:** `[00:10:30]` — `"the diff is missing three commits I made this morning"`  
- **4/14 \-\> 13/14 questions right:** `[00:14:50]`–`[00:15:10]` — `"I had a set of 14 questions where the initial agent that I created with the first version of rules and skills and everything it only got four out of the 14 questions right But after I went through the learning process of applying lessons using the LSmith traces with the engine to apply its suggested improvements I got to 13 out of 14 right"`  
- **100% of the time (limit):** `[00:15:10]` — `"It's not going to be 100% of the time"`  
- **\$50 in credits (LangSmith promo):** `[00:16:00]` — `"You get $50 in credits if you use the code colem"` \[unclear\]

## 5\. Verbatim Quotes

- `[00:00:50]` — `"these days production agents for the most part are built just like coding agents where we manage the entire harness with a lot of markdown"`  
- `[00:02:10]` — `"looking at the traces as we are monitoring the agent in production talking to real users That is the biggest gold-m information that we can't ignore Most people do"`  
- `[00:06:30]` — `"LLMs yes they hallucinate but they do a surprisingly good job at surfacing uncertainty"`  
- `[00:07:10]` — `"as the agent gets better and better there's also just less that is escalated over time So it's not like this continues to become a huge burden for the humans managing the agents"`  
- `[00:13:00]` — `"Here is our proposed fix It's nice and concise because I also don't want to just like bloat my rules by shoving a bunch of new context here"`  
- `[00:13:20]` — `"I don't really want my agent to autonomously improve itself because then I lose control of my agent and I don't really know the direction it's heading"`  
- `[00:13:30]` — `"We always want the agent to be surfacing and applying fixes automatically but we still need to be in a loop approving things"`  
- `[00:15:40]` — `"the biggest lesson here is harness engineering is not a one-time job"`

## 6\. Failures and Limits

- **Initial agent accuracy was low:** Without harness iteration, the first version of rules and skills only answered 4 out of 14 test questions correctly (`[00:14:50]–[00:15:00]`).  
- **Not 100% accurate even after tuning:** Even after both loops, accuracy reached 13/14; Cole notes LLMs will not be right 100% of the time (`[00:15:10]`).  
- **Autonomous self-modification is risky:** Letting an agent modify its own rules/harness without human approval causes loss of control and unpredictable direction (`[00:13:20]–[00:13:30]`).  
- **Rule bloat risk:** Simply dumping all lessons into `instructions.md` bloats context; lessons must be retrieved selectively or synthesized into concise diffs (`[00:06:40]`, `[00:13:00]`).  
- **Local compilation delay:** In the local demo, compiling the agent added a brief startup delay before the \~10s execution (`[00:08:50]`).

## 7\. Topics

- design  
- implementation  
- testing  
- deployment/rollout  
- monitoring/incident  
- identity/security  
- autonomy/trust

## 8\. Unclear Items

- `[00:02:50]`: `lane chains manage deep agents` / `Langmith` — auto-caption for "LangChain's Managed Deep Agents" and "LangSmith".  
- `[00:04:40]`: `instructions.mmd` / `claw.md` / `agents.mmd` — auto-caption for `instructions.md`, `CLAUDE.md`, `AGENTS.md`.  
- `[00:08:20]`: `Nenina` / `Nah's` / `Nenah` — auto-caption for "Nina".  
- `[00:09:00]`: `diagnos` — auto-caption for "Dynamous".  
- `[00:16:00]`: `code colem` — promo code `ColeM` (per video description).

## 9\. Full Transcript

```
[00:00:00] so on my YouTube channel this year I've mostly been focusing on AI agents for coding But what a lot of people don't realize maybe even including yourself is that a lot of these strategies that
[00:00:10] go into making our coding agents more reliable over time also translate over very well to other kinds of AI agents that we deploy to production for automation
[00:00:20] and business use cases And one of those big ideas is harness engineering Making everything around the model like the rules and the workflows better over time
[00:00:30] Now of course you want your agent to get better over time But what I'm referring to specifically here with harness engineering is tracking all the mistakes that your agent is making in production
[00:00:40] and then going back retroactively having that conversation with your agent to figure out what should we make better in your rules and skills so these mistakes don't happen again I teach that all
[00:00:50] the time with hardness engineering for coding agents And really it's the same thing with your production agents And the thing is this translates even better than you would think because these days production agents for the most
[00:01:00] part are built just like coding agents where we manage the entire harness with a lot of markdown And this keeps things very flexible The quote unquote old way of doing things with
[00:01:10] agents was a lot more of the plumbing directly in the code like creating our Python and TypeScript functions for our tools for example But now we have our skills as markdown our global rules like our instructions
[00:01:20] on MD our memories This should look very familiar It's a very similar sort of harness setup to a coding agent And this translation works so well that all the components of agentic
[00:01:30] engineering in our harness they really have a onetoone mapping with our agents in production Like we have our rules which for a traditional agent is the exact same thing as a system prompt
[00:01:40] We have our sub agents It's the same thing as multi- aent workflows where we're doing any kind of delegation We have MCP tools for our connections Skills are our workflows replacing
[00:01:50] a lot of our traditional tools And then we have hooks for our guardrails If we want to monitor or block things for each tool call or the start or end of conversations we have
[00:02:00] our guardrails for that And so today I'm not only going to show you an example of building out this harness but also improving it over time with our two core loops So we have the main memory of the agent
[00:02:10] and then also improving it retroactively by looking at the traces as we are monitoring the agent in production talking to real users That is the biggest gold-m information that
[00:02:20] we can't ignore Most people do And so we'll get into all of this but also I just want to show you at a high level how do we build an agent that takes on the coding agent harness Because the
[00:02:30] thing is as we create our markdown documents for our skills and our rules and everything we need some kind of system that actually bundles it and connects it together when we deploy the agent to production Now for
[00:02:40] this platform you can build it yourself if you want to manage your own deployment and harness engineering pipelines That's totally fine But a lot of the time it's more practical to use a platform that manages
[00:02:50] this for you And so that's why for all these demos I'm going to be using lane chains manage deep agents which sets up all this for us in Langmith I've seen this work time and time again
[00:03:00] in production And as we go through everything you'll see how this is very universal All the strategies apply no matter how you're building these agents And for a quick shout out thanks to Lang Chain for working
[00:03:10] with me on this video It is about time that I've collaborated with them because I'm using their platforms like Manage Deep Agents all of the time And for a super quick throwback here this is one of the very first
[00:03:20] videos I put on my YouTube channel over 2 years ago when I first started my content I was building AI agents coding them by hand with Langchain as my framework
[00:03:30] And so it's always had a special place in my heart I've continued to use them because Langchain has always stayed on the cutting edge especially now with manage deep agents helping you deploy your agents in
[00:03:40] the sort of coding agent fashion And then the other thing that they have is the tracing and metrics to help us really get into the harness engineering figuring out where our agent is going wrong and
[00:03:50] even giving us suggestions that we can automatically apply We'll talk about this once we get into the different improvement loops for our harness as well Okay cool So I want to quickly show you what it looks like to build
[00:04:00] these kinds of agents now with Langchain's managed deep agents and then we'll get into the learning loops and I'll even give you a live demo So kind of like what I was saying earlier back when we used to build our
[00:04:10] agents a year or two ago it was a lot of that plumbing in the code I mean we had to write so much code to build up our guard rails and our tools and hook in our system prompt
[00:04:20] and everything But now take a look at this agent.py file It is 30 lines of code That is all it takes to create the definition for our agent And this includes guard rails
[00:04:30] sub aents all the tools that we have the skills and the instructions because all this is simply defined as markdown documents Now so some of the agent definition here we are
[00:04:40] writing into code There's a little bit of that plumbing still but for the most part it works like coding agents where things are picked up automatically So we have our instructions.mmd As long as it's at the root of the
[00:04:50] agent folder kind of like our claw.md or agents.mmd with the coding agent then it's going to be picked up automatically We have our skills in the skills folder just like we have our you know,clad
[00:05:00] orcodex folder whatever it is And so all of these things when we package it up together to run it in development locally or deploy to production Langchain handles
[00:05:10] stitching everything together behind the scenes So it's very easy for us to build and manage our agents And it's all very flexible because if we're not happy with how the agent is performing then we simply just change these markdown
[00:05:20] documents exactly like we do for the system evolution as I call it for our coding agents There's also a lot more behind the scenes with the evals and learnings making our harness better over time
[00:05:30] So let's get into that now and I'll even give you a live demo here with the first loop which is the memory for the agent So no matter the agent you have deployed to production you're going to
[00:05:40] want a system like this Lang chain does it really well There's a lot of inspiration we can take from this setup And I'll show you with the live demo as well We essentially just need a way for our agent to learn
[00:05:50] lessons as it's running in production And that does mean escalating some things to a human So whenever someone is talking to our agent and our agent is struggling we want it to be able to
[00:06:00] recognize that and escalate the uncertainty And so we have some kind of inbox where we're managing the different things the agent is uncertain with We give it the right answer and we make sure the agent
[00:06:10] writes that down as a lesson So we have some kind of context hub as Langchain calls it We're restoring these memories It can always retrieve that later so it can recognize like oh yeah
[00:06:20] this situation I handled before This is how the human team corrected me So I'm going to give the right answer this time And this is so important because especially when we're first deploying our
[00:06:30] agent out to real users we don't really know the gaps in its knowledge and process And so LLMs yes they hallucinate but they do a surprisingly good job at surfacing
[00:06:40] uncertainty So we can correct these things and have these lessons build up over time And of course we have an efficient retrieval strategy here So it's not like we're just dumping in all these lessons into context
[00:06:50] like our main instructions Now of course we can use these lessons to improve our instructions We'll get into that with the second loop but right here it's all about building up a knowledge
[00:07:00] base of how we're handling the key situations with customers and users because generally there's a lot of commonalities between how people are using our agent And so this knowledge base
[00:07:10] that we start to build up in what Langchain calls the context hub helps significantly And as the agent gets better and better there's also just less that is escalated over time So it's not like this continues to become
[00:07:20] a huge burden for the humans managing the agents So here we have the production bundle for my agent here in manage deep agents And so within the memory folder there's a
[00:07:30] couple of things that we have here First of all we have all of the cases things where the agent was uncertain and it escalated to me in the team inbox that I'll show you in a little bit And so I make that correction
[00:07:40] and then it's going to remember those things both per user and it's going to build up this sort of internal agents.md the core rules that are all learned from the lessons that I've
[00:07:50] taught it with the escalations All right so let me show you this in action now So this is a custom dashboard I built with a demo version of a real agent that I'm working on the Dynamus
[00:08:00] member help desk And so this here is proof I've been running this and testing it before I made this video that we are able to improve the agent pretty autonomously over time I'm just going to give you one
[00:08:10] example of this here So I kept the data set simple I kept everything simple here just for the demo And so I have a help desk here where I've mocked different members of the community asking
[00:08:20] different questions about archon my course content whatever it is And so this is Nina I'm going to act like I am Nenina here with a question to my support agent So hi I'm Nina I committed
[00:08:30] a fix my plan MB command locally and I ran the archon workflow but the run used my old command text I know that seems oddly specific but this is a real question that
[00:08:40] I received about archon a couple of weeks ago And so all the things here that I've tested with is actually based on real questions that I've gotten And so the help desk agent is going to answer in a second here But as you'll see
[00:08:50] it isn't going to be confident in its answer So as you saw it took a little bit to start thinking just cuz I had to compile the agent locally But it only took about 10 seconds for it to do everything
[00:09:00] after including searching the memories for this specific person loading the skill for the diagnos setup and then also updating the memories for this person So we have individual
[00:09:10] user memories that I'll show you more in a little bit as well But here's the most important thing The help desk said "I don't have enough yet to say for sure." So it's still going to
[00:09:20] try to help We don't want the agent to just block and wait for a human entirely but it surfaced the uncertainty And then take a look at my team inbox Now it was four right before
[00:09:30] I had this conversation Now it's moved up to five because there's something that was just escalated to me So here's the question from the person And then here's the answer from the help desk And then
[00:09:40] I have to confirm the fix And so I can either correct the agent here or say that it did it right Either way it's going to update its memories It's going to learn a lesson so it's confident
[00:09:50] the next time So for this case I have the solution already Archon creates the work trees from origin main So the solution is to run get push and rerun So I'm going to send this into the agent host the
[00:10:00] confirm fix and so now it's going to learn a lesson from that So I'll come back once we have it And boom just 10 seconds later we have the confirmation that we have a new shared memory We have
[00:10:10] learned a lesson So it updated that core agents.mmd file in the memory folder like I showed you earlier and then also the private memory for Nenah This is the important one though because now
[00:10:20] going forward if someone else has a similar issue it's going to be a lot more confident in its answer So let me show you that too So back over in my chats here I'm going to act as a different person now
[00:10:30] So I'm Omar My archon run finished green screen and open a PR but the diff is missing three commits I made this morning Is this a bug or what And for this it's not quite the same as Nah's
[00:10:40] problem but it is similar enough where it's going to be able to learn from that lesson So I also want to show you something that's not so cheesy where it's like literally the same exact problem just to show that the agent is able to
[00:10:50] extrapolate based on memories And so there we go This time it didn't say it was uncertain It said likely not a bug Here's exactly how Archon works Right This is the lesson that we just taught it And that
[00:11:00] led it to giving a very solid answer Now if I go into the memory tab that's hooked directly into lang chain I can take a look at that cases folder right here and sure enough we've got our
[00:11:10] new memory archon builds to run work tree So the members fix was get push and then rerun archon workflow run There we go This is the exact same thing that we're looking at here within the cases right within manage
[00:11:20] deep agents And then also if we go into the context we can see the per user memories as well These are the memories for just Nina And so we also have that separation that's guaranteed
[00:11:30] with the guardrails and the agent So we have per user memories that never have any overlap and it's not like users can view other users memories Cool So the last thing I want to show you now is
[00:11:40] the second loop We've talked a lot about the memory and this is an important part to our context hub but it really isn't the main part of our harness the percase lessons
[00:11:50] It's a good resource for the agent to search through when it needs but we have the higher level harness which is our core workflows and instructions and we want to
[00:12:00] update these over time as we are learning from our lessons and the other traces that we have with our production data And so that's what I want to show you now This is the other part of manage deep
[00:12:10] agents This is the engine using Langmith under the hood for all the trace data but then using the engine to collect that and start to make suggestions for how we can
[00:12:20] improve our agent based on the failures that we're seeing with real data So this is a real example of a failure that came from my production runs And so we have the description at
[00:12:30] the top here getting quite detailed If I'm interested we have the evidence with the Langmith trace So I can go into the exact conversation and see what the model was doing when this issue happened
[00:12:40] And then my favorite part is at the bottom we have the proposed fix All of this running behind the scenes with Langmith Engine And so it proposes here's what we should change to the
[00:12:50] instructions.mmd This is just like system evolution with our coding agents where it's surveying the entire harness our rules and guardrails and instructions and everything It's figuring
[00:13:00] out what should we adjust so this kind of issue doesn't happen again So here is our proposed fix It's nice and concise because I also don't want to just like bloat my rules by shoving
[00:13:10] a bunch of new context here And then I can click apply and it will immediately apply this to my production agent So I'm approving things and having it fix itself in real time
[00:13:20] but only based on the fixes that I am overseeing right I don't really want my agent to autonomously improve itself because then I lose control of my agent and I don't really know the direction
[00:13:30] it's heading That's really the big theme with everything here We always want the agent to be surfacing and applying fixes automatically but we still need to be in a loop approving things
[00:13:40] So if we go to the context sub all of the memories that we've been creating for our agent for individuals the main lessons that we're learning we're always a part of every single one of these And going into our
[00:13:50] skills and instructions everything that we change here again we approve before anything is changed Just like when we're working with our coding agents generally we'll create pull requests to update our
[00:14:00] rules or our skills We're doing the same kind of thing here but just directly in Langmith with managed deep agents as our platform to do so And so no matter how you end up doing this sort of
[00:14:10] harness engineering for your production agents you need a platform where you have the trace data and you have the dashboard for you to approve things as your agent is working and surfacing
[00:14:20] things And continuing with that pull requests for coding agent analogy we literally have the commits right here in manage deep agents And so I can go through each one of these and see what exactly the
[00:14:30] different parts of my harness look like here I can promote different versions roll things back if I need So it's also not the end of the world if we make our agent worse by applying the fixes that is proposing
[00:14:40] We have full control of our system here It's also incredibly easy to deploy this anywhere Like I've even deployed it to my Slack environment So I can talk to the manage deep agent right
[00:14:50] here Now of course I have worked with much larger data sets before but for just for this demonstration I had a set of 14 questions where the initial agent that I created with the first version of
[00:15:00] rules and skills and everything it only got four out of the 14 questions right But after I went through the learning process of applying lessons using the LSmith traces with the engine to apply
[00:15:10] its suggested improvements I got to 13 out of 14 right So LLMs aren't always going to be perfect It's not going to be 100% of the time You can get really close though And we're
[00:15:20] using both of these loops to get there So that is how you let your agent do its own harness engineering with you still in the loop approving everything And so I hope this video showed you
[00:15:30] the power of lang chains managed deep agents but just also generally the highlevel ideas here for how we want to engineer our agents that we're deploying to production Just taking all these ideas
[00:15:40] from coding agents So what makes them work so well And the biggest lesson here is harness engineering is not a one-time job And that's what manage deep agents helps with giving your agent a bespoke harness
[00:15:50] where you can use any model and then layering on top the LSmith engine so you can use Langmith to keep improving your harness all the while you maintaining full control And so
[00:16:00] I'll have a link in the description to try out Langmith You get $50 in credits if you use the code colem And thanks to Lane Chain for working with me on this And so if you appreciate this video you're looking forward
[00:16:10] to more things on agentic engineering and hardest engineering I would really appreciate a like and a subscribe And with that I will see you in the next video
```

