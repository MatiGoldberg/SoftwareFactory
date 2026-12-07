---
id: "CM-FABLE-GUIDE"
title: "Your Complete Guide to Fable 5.2 (When to Use It, Effort Levels, Prompting)"
speaker_org: "Cole Medin (YouTube @ColeMedin)"
date: "2026-11-12"
url: "https://www.youtube.com/watch?v=fLjGgbW0Ki8"
source_type: "video transcript (YouTube)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P3"
duration: "17:49"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1NcG6z4B0SmM4QjNrVHBQn9bcYKzQxWz8kslx36LMxCk"
---
# Your Complete Guide to Fable 5.2 (When to Use It, Effort Levels, Prompting)

## 1\. Header

- **Title:** Your Complete Guide to Fable 5.2 (When to Use It, Effort Levels, Prompting)  
- **Speaker(s) & Organization:** Cole Medin (Dynamous / independent AI engineer)  
- **Upload Date:** 2026-11-12  
- **Length:** 17:49

## 2\. Summary

Cole Medin breaks down Anthropic's newly released Claude Fable 5.2 model, explaining where it excels, how to manage its high cost, what effort levels to use, and how to prompt it effectively. While Fable 5.2 shows markedly stronger reasoning and self-awareness on open-ended, architectural, and long-horizon tasks compared to Opus 5.5, it is more than twice as expensive per task and can burn through Claude Code rate limits in under 20 minutes. On well-defined tasks, however, Fable 5.2 offers little advantage over Opus 5.5, making a split workflow essential: use Fable 5.2 for planning, research, and big decisions, codify the output into a handoff document like `plan.md`, and switch to Opus 5.5 in a fresh session to execute and validate. Based on Artificial Analysis benchmarks and his own testing, he recommends running Fable 5.2 at **high** reasoning effort (avoiding max effort due to minimal gains at nearly triple the cost) and Opus 5.5 at **medium** or **high**. He also contrasts manual two-session splits with automated Archon workflows and Claude Code's `/advisor` tool, noting that `/advisor` is relatively inefficient on cost. Finally, he shares four prompting tips for Fable 5.2: give it explicit codebase ownership, override default subagent models so subagents don't inherit Fable, specify high-level outcomes rather than rigid steps, and prune outdated rules from `CLAUDE.md`.

## 3\. Mechanisms

- **Two-Session Plan-and-Build Split in Claude Code:**  
  1. Start Session 1 with Fable 5.2 to load codebase context, search the web, and make architectural/design decisions (`[00:07:40]`–`[00:08:00]`).  
  2. Codify decisions into a handoff Markdown file (e.g., `plan.md`) and end the session (`[00:08:00]`–`[00:08:10]`).  
  3. Start a new session, run `/model` to switch to Opus 5.5, have it read `plan.md`, and execute implementation, validation, and iteration (`[00:08:10]`–`[00:08:30]`).  
- **Archon Multi-Model Workflow:** An open-source harness builder workflow where Node 1 uses Claude Fable 5.2 to generate the handoff plan document and Node 2 launches a fresh session with Claude Opus 5.5 to read the plan and build/iterate (`[00:10:30]`–`[00:10:50]`).  
- **Claude Code `/advisor` Tool:** Enabled via `/advisor` inside a Claude Code session; runs a cheaper workhorse model (e.g., Opus 5.5) that periodically consults a stronger orchestrator model (Fable 5.2) for difficult decisions (`[00:10:50]`–`[00:11:20]`).  
- **Subagent Model Override:** Explicitly configure custom subagents in YAML front matter—or instruct Claude Code dynamically—to use Sonnet or Opus for context-loading subagents instead of inheriting Fable 5.2 (`[00:15:10]`–`[00:15:50]`).  
- **Ownership Prompting:** Adding an explicit ownership instruction (e.g., *"you are the owner and long-term maintainer of this codebase and its design is up to you"*) in the Fable planning session (`[00:14:20]`–`[00:15:00]`).  
- **Rule Ablation (`ablate-ai-layer` skill):** Auditing and pruning obsolete rules from `CLAUDE.md` and context files whenever a new model releases so they do not waste tokens or over-constrain Fable (`[00:16:40]`–`[00:17:10]`).  
- **Firecrawl Scheduled GitHub Monitor (Sponsor Segment):** A Firecrawl plugin connected to Claude Code schedules a daily 8:00 AM search on `github.com` for Claude Code SDK bugs that break headless agents, filtering noise and alerting via Slack/email (`[00:06:30]`–`[00:07:30]`).

## 4\. Numbers

- `[00:01:10]` — "it's twice as expensive as Opus 5.5"  
- `[00:02:40]` — "comes back with what seems like the perfect solution in just like 10 minutes"  
- `[00:03:20]` — "claude Fable 5.2 on Max Reasoning the average cost per task was \$26.54 cents in these benchmarks"  
- `[00:03:20]` — "Claude Opus 5.5 also on Max Reasoning it is less than half the cost"  
- `[00:03:30]` — "Fable on High Reasoning is still \$9 per task and Opus 5.5 also on high is only \$346 \[unclear: likely \$3.46\] on average"  
- `[00:04:00]` — "it's actually more than double the cost per task"  
- `[00:04:30]` — "used 100% of their 5h hour usage in less than 20 minutes on the \$100 a month Claude Code plan"  
- `[00:06:40]` — "searches github.com every morning at 8 a.m for new Cloud Code bugs"  
- `[00:07:00]` — "found 18 issues but determined that only one of them was actually meaningful for me"  
- `[00:07:20]` — "over 100 million index sources and 400 plus data providers" (Firecrawl)  
- `[00:07:30]` — "free to get started with a,000 credits a month" (1,000 credits/month)  
- `[00:09:20]` — "fable is almost double the cost" (comparing Frontier Code 2.0 equivalent performance)  
- `[00:12:10]` — "very big jump between medium and high reasoning we go from a 56 average for these benchmarks to 62"  
- `[00:12:20]` — "it's like triple the cost" (medium to high reasoning on Fable 5.2)  
- `[00:12:30]` — "only a threepoint gain when we go to the absolute highest max reasoning"  
- `[00:12:30]` — "cost difference here \$9 compared to 26 1/2" (\$9 on high vs. \$26.50 on max)  
- `[00:13:10]` — "Opus 5.5 here for simpler tasks for medium it's 92.8% that it scores on these benchmarks"  
- `[00:13:30]` — "already above 90% for all three of these points" (medium, high, x-high for Opus 5.5)  
- `[00:14:50]` — "cleans up duplicate code 70% of the time with this prompt but under 10% of the time without it"  
- `[00:17:30]` — "just 15 minutes of your time to save you hopefully hours and hours"

## 5\. Verbatim Quotes

- `[00:00:10]` "the best way I can put it is Fable 5.2 just seems a lot more self-aware"  
- `[00:01:10]` "the problem is Fable 5.2 is incredibly expensive it's twice as expensive as Opus 5.5 which is already a pretty expensive LLM and so we have to be pretty strategic for how we use Fable"  
- `[00:05:20]` "you want to use Fable 5.2 to plan search and decide and then use Opus 5.5 to execute the well-defined steps"  
- `[00:09:50]` "what we're doing in this first session is we're laying the groundwork in this handoff document so we can put Opus and Fable on the same playing field"  
- `[00:11:20]` "Anthropic did a lot of studying where they showed that this actually doesn't save on costs that much i think the adviser is pretty inefficient"  
- `[00:12:30]` "if we look at the cost difference here \$9 compared to 26 1/2 it is almost never going to be worth running Fable 5.2 on max effort high is what I would generally recommend"  
- `[00:14:50]` "it cleans up duplicate code 70% of the time with this prompt but under 10% of the time without it"  
- `[00:15:10]` "if you talk to Fable and Cloud Code by default the sub aents that it spins up are also going to use Fable and this is not good"  
- `[00:16:00]` "as LLMs get more and more capable sometimes we accidentally constrain them too much by describing these specific steps instead of the higher level outcome"

## 6\. Failures and Limits

- **No token-efficiency savings on Fable:** Unlike some stronger models that use fewer tokens to offset higher per-token pricing, Fable 5.2 is not more token-efficient than Opus 5.5 and ends up costing more than double per task (`[00:03:40]`–`[00:04:00]`).  
- **Rapid rate-limit exhaustion:** Using Fable 5.2 indiscriminately on routine Claude Code tasks caused a user to burn 100% of a 5-hour quota in under 20 minutes on the \$100/month plan (`[00:04:30]`).  
- **Diminishing returns on X-High and Max effort:** Going from High to X-High reasoning on Fable 5.2 yields zero benchmark gain, and Max reasoning yields only a 3-point gain while jumping from \$9 to \$26.54 per task (`[00:12:20]`–`[00:12:40]`).  
- **No advantage on well-defined tasks:** On well-scoped benchmarks like Frontier Code 2.0, Fable 5.2 and Opus 5.5 perform equivalently while Fable costs nearly double (`[00:09:00]`–`[00:09:20]`).  
- **`/advisor` tool inefficiency:** Cole notes Anthropic's own studies show `/advisor` does not save much on cost and considers it "pretty inefficient" (`[00:11:20]`).  
- **Default subagent inheritance:** Claude Code defaults to spawning subagents with Fable 5.2 when Fable is the active model, rapidly burning tokens on simple context-loading tasks (`[00:15:10]`–`[00:15:30]`).  
- **Over-constraining prompts and stale rules:** Prescribing step-by-step instructions or keeping outdated `CLAUDE.md` rules can degrade Fable 5.2's performance (`[00:16:00]`–`[00:17:00]`).

## 7\. Topics

- requirements/spec  
- design  
- implementation  
- testing  
- cost  
- autonomy/trust

## 8\. Unclear / Transcription Notes

- `[00:03:30]` `[unclear]` — Transcript reads "\$346 on average" for Opus 5.5 on high reasoning; given Fable on high is \$9 and Opus is less than half the cost, this is almost certainly `$3.46`.  
- `[00:06:10]`, `[00:06:40]`, `[00:07:40]` `[unclear]` — Transcript renders "Claude Code" as "Cloud Code" / "clawed code", "Firecrawl" as "firecall", "ChatGPT" as "chat GBT", "CLAUDE.md" as "claw.md", "subagents" as "sub aents", and "1,000 credits" as "a,000 credits".

## 9\. Full Transcript

```
[00:00:00] all right this is your quickest guide to Claude Fable 5.2 anthropic just put this model out a couple of days ago and it is incredible now I know you're probably sick of everyone saying every new model
[00:00:10] is incredible but there is something different about Claude Fable 5.2 the best way I can put it is Fable 5.2 just seems a lot more self-aware as LLMs get better and better it seems
[00:00:20] less and less like we're just talking to a machine that has those obvious and frustrating shortcomings and Fable 5.2 is just a really big step up in those regards i have a really silly
[00:00:30] example just to show you that quickly and so if you ask any previous LLM to not reply to a message it's going to do so anyway because LLMs are built to give you tokens no matter what your
[00:00:40] prompt is but somehow Fable 5.2 actually passes this test we have some thinking tokens but the actual response is empty now I know this example is
[00:00:50] pretty random and not very practical but the point that I'm making here that you'll see throughout this video is Fable 5.2 is just built different it's able to break past these barriers that have
[00:01:00] always made it seem like with these LLMs we're just giving our work over to a stupid machine and going to the benchmarks here Fable 5.2 looks incredibly impressive and from my own testing and what I've seen from other people
[00:01:10] testing it definitely does match the hype that we have right here but the problem is Fable 5.2 is incredibly expensive it's twice as expensive as Opus 5.5
[00:01:20] which is already a pretty expensive LLM and so we have to be pretty strategic for how we use Fable can't just use it for everything and so what I want to cover in this guide here is
[00:01:30] first where does Fable 5.2 make sense to actually use versus where should we still use smaller LLMs like Opus 5.5 which is still incredibly capable by the way and then I
[00:01:40] want to get into what effort levels should we use for both Fable and Opus when we combine them in our workflows and then finally I have some general guidance for how we can prompt Fable and
[00:01:50] really take advantage of the new capabilities that we have here so looking at the benchmarks here Fable obviously has a pretty big leg up over Opus 5.5 and all the other best LLMs until now and
[00:02:00] the biggest reason for this this is my favorite part about Fable is it is so incredibly capable making those bigger and more complex decisions in fact what I was able to do recently that
[00:02:10] I'd highly recommend you do yourself is use Fable to help solve the things that we weren't able to fully with Opus 5.5 i have this happen all the time where I'm working on a bigger decision
[00:02:20] like trying to figure out the architecture for an application and I just go back and forth with Opus 5.5 cuz it's giving me decent solutions but there's holes in what it's proposing or it's not fully confident and so it
[00:02:30] asks me questions as well then we go in this back and forth and I'm never fully satisfied with its answer but I literally just take that transcript that conversation I give it to Fable and I say "Here's the problem here's
[00:02:40] how we've been ideating." And then it comes back with what seems like the perfect solution in just like 10 minutes and that's what I mean when I say when you try Fable 5.2 you're going to notice a big difference right away not necessarily
[00:02:50] for everything and we'll talk about that as well but when you have it help you work through those larger decisions or you give it really open-ended tasks it's just going to blow them out of the water compared to other LLMs
[00:03:00] so obviously I'm pretty excited for Fable 5.2 and even third party benchmarks like artificial analysis show this model is incredibly capable but there are two big things that we
[00:03:10] have to be aware of that will change how you use Fable the first and most obvious is the cost claude Fable 5.2 on Max Reasoning the average cost per task
[00:03:20] was $26.54 cents in these benchmarks that is incredibly expensive if we look at Claude Opus 5.5 also on Max Reasoning it is less than half the cost
[00:03:30] and we'll get more into effort levels in just a little bit but one more thing here Fable on High Reasoning is still $9 per task and Opus 5.5 also on high is only $346
[00:03:40] on average and this is important to call out because sometimes when you have a more capable and expensive LLM the actual cost per task is not that much
[00:03:50] different because the better LLM is more efficient the interesting thing here is it doesn't really seem like Fable is more efficient than Opus it's twice the price but for a lot
[00:04:00] of these data points here it's actually more than double the cost per task and then the second big thing to consider here that Enthropic even talks about in their own resources is that for simpler tasks or
[00:04:10] things that are really well defined there's not really even an advantage to using the better LLM so when we have something so capable but also so expensive like Fable for a
[00:04:20] lot of things Opus 5.5 is simply going to be good enough and so we don't want to go for Fable a lot of the time and a lot of what I'm seeing right now is people are sometimes disappointed with Fable
[00:04:30] because they have a task for cloud code that usually Opus just handles fine fable just takes it way too far like in this case for this person in particular they used 100% of their
[00:04:40] 5h hour usage in less than 20 minutes on the $100 a month Claude Code plan i know this is just one example but I'm seeing this a lot right now it just shows that we have to be careful with how we're
[00:04:50] using Fable and let me tell you there is a lot of research and blog posts that I've seen as well as my own experience that all converges on this idea where we need a split we need the right
[00:05:00] task routed to the right model yes Fable is so incredibly capable like we've been talking about but also because of the cost we do have to use cheaper models for a lot of things and we're able to
[00:05:10] do so without sacrificing performance like this article says Fable 5.2 2 is best for long horizon agent runs anything that requires a lot of big decisions or a lot of open-ended
[00:05:20] work and so my main recommendation here this is my biggest takeaway for you in this entire video and I'll help you understand how to implement this as well is you want to use Fable 5.2 to
[00:05:30] plan search and decide and then use Opus 5.5 to execute the well-defined steps and this pattern of having the better LLM as the planner and the cheaper one as the workhorse it's
[00:05:40] been emerging for a while so this isn't brand new but like they say here the roles have sharpened this is even more important with Fable 5.2 because it's that next level of both it's
[00:05:50] so incredibly expensive but also just so good at making those decisions and so let's talk more about what that actually looks like in practice the sponsor of today's video is Firecrawl which gives
[00:06:00] your agents data from the web and beyond now a lot of times when I'm using Firecrawl it's fetching contacts for me when I ask for it but sometimes I want firecrawl to be proactive
[00:06:10] fetching context before I even know to ask for it like one example that actually happened to me recently is my AI second brains long range task started dying because there was an update to clawed code
[00:06:20] that was sending a message type that my version of the SDK didn't support and people were already reporting this on GitHub the fix was actually already there but I just had no idea so now
[00:06:30] I have firecall watching for that their plugin which I have connected here to Cloud Code is able to create monitors which run their search on a schedule so right here I asked Cloud Code using the
[00:06:40] Firecrawl plugin to create a monitor that searches github.com every morning at 8 a.m for new Cloud Code bugs just a plain English goal here only flag issues that are filed in the Cloud
[00:06:50] Code repository that could break agents running in headless so exactly what would affect my AI second brain and so it built the entire monitor for me in just a couple of minutes so now going to the firecall
[00:07:00] app we can see it live as an active monitor the last time it ran it found 18 issues but determined that only one of them was actually meaningful for me an issue with the cloud
[00:07:10] code SDK that very much could have affected my AI second brain so it's working exactly as intended my agent can also read the results from the monitor using the plugin so it can action on the things that
[00:07:20] are surfaced here i can also have the monitor send me alerts to Slack email whatever I need and this connection through the plug-in gets me Firecrawl Alexandria over 100 million
[00:07:30] index sources and 400 plus data providers firecrawl is free to get started with a,000 credits a month which is enough to run a daily monitor like this it installs in one click to
[00:07:40] chat GBT Claude Curser other agents and I'll have a link to them in the description so the easiest way to do this just within the harness of your coding agent like Cloud Code is to start with one session
[00:07:50] where you just do the planning so you have Fable 5.2 to load context around your codebase search the web help you make those bigger decisions around your architecture or whatever you're building
[00:08:00] and then you codify that in some kind of handoff document usually I just keep it simple with a markdown document like my plan.md and then that is the end of this conversation
[00:08:10] you then start a new conversation and you do /model the change to something like opus 5.5 you have it read this file and do the implementation and then any kind of validation
[00:08:20] and iteration that it wants to do so now this workhorse is what takes the plan forward you made all the big decisions you did all the hard things in the first session so now this one
[00:08:30] just has to execute now we've looked at some of the benchmarks already but there's an insane amount of research that I put into this and also my own experience that shows this is the best setup and so right here
[00:08:40] in blue is Opus 5.5 and then purple is Fable 5.2 and it pulls ahead in all of these tests where it's much more open-ended tasks it's dealing with where it has to make
[00:08:50] those bigger decisions but this is when we're giving all of the work to Fable remember we really don't have to there's sort of the other side of the coin here where for certain benchmarks and
[00:09:00] tests where the scope is more well- definfined there's really not a difference between Fable and Opus even for some of Anthropic's own testing like this benchmark here with Frontier Code
[00:09:10] 2.0 Fable and Opus are pretty equivalent now Opus was tested with max effort here with Fable just on high but like we'll see in a little bit with effort levels the difference for
[00:09:20] opus with max and high reasoning is not actually that much so they're pretty equivalent here but then fable is almost double the cost that is why we always want to do the hard stuff first like
[00:09:30] the researching making those bigger decisions put that in the plan document and then send that off to the workhorse which by the way for most agent coding workflows and other kinds of flows you
[00:09:40] don't even need something as good as Opus 5.5 it just makes sense here because it's really nice where at least if we're not using Fable 5.2 2 for everything we can still use the next thing below it which
[00:09:50] is still incredibly capable now the last thing I'll say here really just to put a bow on it is what we're doing in this first session is we're laying the groundwork in this handoff document so we can put Opus
[00:10:00] and Fable on the same playing field we are making it so the task is well defined because we do the planning up front so then it just makes sense to use Opus cuz we're not sacrificing any
[00:10:10] quality or performance finishing the work with it now as you can imagine there are a lot of different strategies and approaches out there for combining different models like Claude has their own cookbook right here
[00:10:20] that I'll link to in the description the orchestration pattern big models for planning small models for execution you can use this cookbook or just get ideas on it for how you're going to use these different models my
[00:10:30] open- source harness builder archon also allows you to build workflows for this exact purpose like right here this is a working archon workflow I could run right now it does the planning in the first step
[00:10:40] with Cloud Fable 5.2 here's the prompt we're having it create that handoff document just like I showed in the diagram and then for our second node here a brand new session using Cloud Opus 5.5
[00:10:50] it reads the document and then it does the building and the iterating within Cloud Code specifically we also have the advisor tool which you can enable within any Cloud Code session if you just do /advisor
[00:11:01] then we are able to set the model for the adviser or turn it off and so what this does is we have our workhorse like Opus 5.5 but is periodically going to advise using
[00:11:10] the more capable LLM and so basically Fable is the orchestrator we call upon when we need to make a bigger decision or just do anything that's more difficult now Anthropic did
[00:11:20] a lot of studying where they showed that this actually doesn't save on costs that much i think the adviser is pretty inefficient but I'm just giving you some different ideas for how you can actually implement this in practice
[00:11:30] however you want to do it the important thing is just find some way to make it so you're not using Fable for everything but you are using it for the planning and of course talking about what model to use would
[00:11:40] not be complete without covering the effort levels as well and so for the first two rows here I have Fable and Opus on more complex coding tasks using the artificial analysis
[00:11:50] benchmarks we looked at earlier and so of course there's going to be a pretty big difference between Fable and Opus here because it's the more open-ended tasks but the important thing to focus on is the difference
[00:12:00] between the effort levels for each model this is what we're looking at here cuz we want to answer the question what effort level is best as a default for each one of these models
[00:12:10] and so for Fable 5.2 interestingly enough there's a very big jump between medium and high reasoning we go from a 56 average for these benchmarks to 62
[00:12:20] it's quite a bit more expensive it's like triple the cost but usually that large of a difference is going to be worth it but when we go from high to X high there's actually no gain at
[00:12:30] all and it's only a threepoint gain when we go to the absolute highest max reasoning and so there's a little bit yes but if we look at the cost difference here $9 compared to 26
[00:12:40] 1/2 it is almost never going to be worth running Fable 5.2 on max effort high is what I would generally recommend and then for Opus 5.5 I actually don't really want
[00:12:50] to focus on this second row here because this is again for more complex tasks we want to make things well- definfined using Fable for the planning so I care more about how Opus
[00:13:00] 5.5 performs on more well-defined tasks and because I love doing Agentic Engineering that's my main use case for AI that's why I'm focusing on coding benchmarks for a lot
[00:13:10] of the data that I'm showing you here but also this does apply to other things besides AI coding as well but anyway Opus 5.5 here for simpler tasks for medium it's 92.8%\n[00:13:20] that it scores on these benchmarks and then jumping up to high and then X high we gain a few percentage points but also the cost goes up quite significantly
[00:13:30] once we get to X high so again for simpler tasks I would generally recommend high or medium in fact because we're already above 90% for all three of these
[00:13:40] points a lot of times you can get away with medium for Opus especially if you're using Fable to really scope out the plans of attack all right so I know that was a bit long-winded
[00:13:50] because I did want to give you the actual statistics to go with my recommendations here but in the end I recommend for Fable 5.2 high reasoning and then for Opus a lot of times you can get away with medium
[00:14:00] sometimes you might want to do high but never do X high or max and really low is not going to ever be worth it either and so with that we've established the effort levels we've talked about how we
[00:14:10] plan with Fable and build with Opus the last thing I want to cover here is just some really simple but effective strategies to prompt Fable well so a couple of these tips are new to Fable 5.2
[00:14:20] and then the other couple are just good advice in general but it applies even more to Fable 5.2 including this one right here because Fable 5.2 just thinks differently it's able to
[00:14:30] take ownership better and so if we explicitly tell it that like you are the owner and long-term maintainer of this codebase and its design is up to you you actually get better results i know it seems kind of silly to
[00:14:40] prompt this or include it in your rules but this single line does make a decent difference with a lot of research that I've seen done around adding this kind of prompt and so it cleans up
[00:14:50] duplicate code 70% of the time with this prompt but under 10% of the time without it and so you don't need this in the Opus build session because the cleanup is going to be defined in the plan it's
[00:15:00] one of those larger decisions that we're making for how we're going to clean up code but you definitely want to give this to Fable 5.2 i know this one is more coding specific but the other tips here are going to apply to
[00:15:10] really anything we're doing with Fable so the second tip here is very important to be aware of if you talk to Fable and Cloud Code by default the sub aents that it spins up are also going to use
[00:15:20] Fable and this is not good we've already talked about how expensive Fable is and generally the tasks that you delegate to sub agents are more around just context loading we don't need a
[00:15:30] lot of reasoning capability so you're wasting your money wasting your tokens if you're using Fable and so the fix here is to set the model like using sonnet or opus for the sub aent so
[00:15:40] for custom sub aents you can set this in the yaml front matter of the sub aent but even if you're just talking to cloud code you can tell it for this sub aent or these sub aents I want you to
[00:15:50] use this model and it can set that dynamically before it invokes them so make sure you take care of that if you hit your rate limits extremely quickly with fable like even faster than you expect
[00:16:00] it's probably because this is happening so for tip number three as LLMs get more and more capable sometimes we accidentally constrain them too much by describing these specific steps
[00:16:10] instead of the higher level outcome that we wanted to get to and this especially applies to Fable 5.2 we've talked so much about how good it is at open-ended tasks sometimes we
[00:16:20] actually don't want to be specific now if you know exactly what you're looking for and you're 100% confident in the steps to get there of course it is helpful to guide the model in that way but
[00:16:30] for anything where even if there's a little bit of uncertainty in your own head instead of trying to come up with the steps you should just write down what the outcome should be and let the agent get there and
[00:16:40] finally ablate your rules prune the things from your claw.md and other context files that the LLM just doesn't need anymore because as LLMs get more and more capable
[00:16:50] a lot of the rules that used to be important to guide previous LLMs are actually just wasted tokens now and kind of like the last tip it might actually constrain the LLM accidentally
[00:17:00] and so every time a new LLM comes out and this is especially true for Fable 5.2 you want to do this kind of audit to figure out what you can prune and of course I have an ablate AI layer skill
[00:17:10] to help you with this that I'll link to in the description i'd highly recommend going through this really every time a new LLM comes out but right now is especially important awesome so with that we have covered everything you need to know
[00:17:20] for Fable when to use it and how the right effort levels and some tips to help you prompt it effectively and of course a lot of data to back up everything that I'm giving you here so I hope that you found this helpful
[00:17:30] just 15 minutes of your time to save you hopefully hours and hours working with these models better in the upcoming weeks if you appreciated this and you're looking forward to more things on getting the most
[00:17:40] out of your coding agents and new LLMs I would really appreciate a like and a subscribe and with that I will see you in the next video
```

