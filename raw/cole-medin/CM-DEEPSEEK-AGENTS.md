---
id: "CM-DEEPSEEK-AGENTS"
title: "DeepSeek Just Built the Next Generation of Coding Agents"
speaker_org: "Cole Medin (YouTube @ColeMedin)"
date: "2026-08-20"
url: "https://www.youtube.com/watch?v=yipfaA-GXPg"
source_type: "video transcript (YouTube)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P3"
duration: "13:33"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/12R5apWASNQT6XgMwmh0PblkN8u9u--64uTB-TikDTGE"
---
# DeepSeek Just Built the Next Generation of Coding Agents

## 1\. Header

- **Title:** DeepSeek Just Built the Next Generation of Coding Agents  
- **Speaker(s) & Organization:** Cole Medin (Dynamous)  
- **Upload Date:** 2026-08-20  
- **Length:** 13:33 (813 seconds)  
- **URL:** [https\://www\.youtube.com/watch?v=yipfaA-GXPg](https://www.youtube.com/watch?v=yipfaA-GXPg)

## 2\. Summary

Cole Medin reviews DeepSeek's new open-source coding agent harness (`deepseek-harness`), which reached over 165,000 GitHub stars in under a week. Unlike closed, model-locked harnesses such as Claude Code or Codex, DeepSeek's harness is built around a radical "everything is plugins" philosophy—every UI element, tool call, context injection, and even the inner agent loop is a toggleable, composable plugin. Cole compares it to Pi, another minimalistic self-extensible coding agent, noting that DeepSeek pushes granularity and auditability even further with a built-in Trajectory View showing the exact plugin source of every loop step. The harness runs locally via npm or source, supports DeepSeek V3.1 or any provider via OpenRouter/API keys, and offers Standard, Creator, and Orchestrator modes. In Creator mode, the harness can interview the user and build and install new plugins for itself (demonstrated with a custom `repo-stats` GitHub stars plugin), while Orchestrator mode can delegate work to Claude Code and Codex as subagents. While Cole praises self-extensible harnesses as the future of AI coding over the next one to two years, he cautions that DeepSeek's harness is currently unrefined and glitchy compared to out-of-the-box tools like Claude Code or Pi.

## 3\. Mechanisms

- **"Everything is plugins" composable architecture:** Every capability—UI buttons, file attachments, system prompts (`DSH system prompt`), context injection, tool calls, and the inner agent loop—is a discrete plugin that can be toggled on/off, modified, or replaced.  
- **Model & provider flexibility:** Runs locally via `npm` or source; users configure DeepSeek or OpenRouter API keys (defaulting to DeepSeek V3.1) or any other provider without vendor lock-in.  
- **Three operating modes:**  
  - **Standard mode:** Normal coding agent session with configurable permissions or YOLO mode.  
  - **Creator mode:** Self-extension mode where the harness asks clarifying questions, writes a new plugin, and automatically installs it into the local plugin list (demonstrated by building `repo-stats`).  
  - **Orchestrator mode:** Delegates tasks to external coding agents (`subagent-claude-code`, `subagent-codex`) implemented as plugins, reasoning over their returned outputs.  
- **Plugin List & Plugin Marketplace:** Built-in open-source plugins live in the Plugin List; third-party and user-built plugins live in the Plugin Marketplace (e.g., `modlens` vision bridge so text-only DeepSeek models can process PNG/JPEG images).  
- **Trajectory View:** Built-in observability view (similar to Langfuse or LangSmith) that traces each step of the agent loop (e.g., `1/3 context injection`, tool calls) and links directly to the exact plugin source that triggered it.  
- **Sponsor mention — QVAC by Tether:** Apache 2.0 open-source local AI platform installed via a single `npm` command, bundling local LLM inference (e.g., Qwen 3 4B, GGUF models), SQLite RAG, LoRA fine-tuning, and image/video/speech generation with zero API keys or data leaving the device.

## 4\. Numbers

- `[00:00:00]`–`[00:00:10]` "it already has 165,000 stars in just a week" (repeated at `[00:13:10]`: "165,000 stars on GitHub already").  
- `[00:05:50]` "Quen 34B as my LLM" (Qwen 3 4B in QVAC demo).  
- `[00:06:00]` "top five clients in Frankfurt with the biggest debt" (example query in QVAC demo).  
- `[00:06:30]` "a dozen AI capabilities behind that single mpm install"  
- `[00:08:10]` "context injection right here for one out of three"  
- `[00:11:10]` "a solid you know once per day where you have that super frustrating conversation"  
- `[00:12:40]` "this is going to be optimal in the next year or two"

## 5\. Verbatim Quotes

- `[00:00:30]` "the future of AI coding goes to harnesses that are as easy as possible for us to build on top of and customize"  
- `[00:01:10]` "literally everything that makes up this interface for the harness and the underlying harness itself is made up of plugins"  
- `[00:02:20]` "i'm not telling you to just jump from Claude or Codeex or Pi right into Deepseek's harness"  
- `[00:03:30]` "they literally have a mode built into this called creator mode that guides you through creating plugins for any functionality you want to describe"  
- `[00:07:50]` "with every conversation in the harness we also have this trajectory view which I absolutely love i've never seen this in a coding agent before"  
- `[00:11:30]` "you can't just fix claw code or codeex you can try to make things work well with rules but it's never really perfect"  
- `[00:12:50]` "Deepseek's harness is definitely unrefined i mean just going through some of the conversations here you'll see a lot of little glitches with their tool calls and different plugins"

## 6\. Failures and Limits

- **Unrefined & glitchy:** Tool calls and built-in plugins exhibit frequent small glitches; Cole explicitly advises against switching to it immediately as a daily driver over Claude Code, Codex, or Pi.  
- **No native vision in DeepSeek:** DeepSeek's text-only models cannot process PNG/JPEG images natively and require a third-party vision-bridge plugin (`modlens`) to call an external vision model.  
- **Upfront time investment:** Starting from a minimalistic plugin foundation requires more time to customize and build components compared to out-of-the-box harnesses.

## 7\. Topics

- design  
- implementation  
- monitoring/incident  
- autonomy/trust

## 8\. Unclear / Transcription Notes

- `[00:00:20]` "Codeex" \-\> ASR for "Codex" `[unclear]`.  
- `[00:00:40]` "DeepS" \-\> ASR cutoff for "DeepSeek" `[unclear]`.  
- `[00:00:50]` "original model" \-\> likely "original motto" ("there are many coding agents out there but this one is mine") `[unclear]`.  
- `[00:05:30]` "QAC" \-\> ASR for "QVAC" `[unclear]`.  
- `[00:05:50]` "Quen 34B" \-\> ASR for "Qwen 3 4B" `[unclear]`.  
- `[00:06:30]` "mpm" \-\> ASR for "npm" `[unclear]`.  
- `[00:06:40]` "Laura fine-tuning" \-\> ASR for "LoRA fine-tuning" `[unclear]`.  
- `[00:10:00]` "mod lens" \-\> `modlens` (or similar plugin name) `[unclear]`.  
- `[00:11:30]` "claw code" \-\> ASR for "Claude Code" `[unclear]`.

## 9\. Full Transcript

```
[00:00:00] it feels like it's been a long time since we've gotten a new coding agent harness but there is a new kit on the block deepseek has built and open sourced their own harness and it already has
[00:00:10] 165,000 stars in just a week now it is a bit rough around the edges we'll talk about that as well but what I appreciate about it is it's the complete opposite of other coding
[00:00:20] agents like Claude Code and Codeex because with those coding agents you're locked into a specific set of models and you have no access to the inner workings of the agent to customize anything at all
[00:00:30] and if there's one thing I know for sure it's that the future of AI coding goes to harnesses that are as easy as possible for us to build on top of and customize and what DeepS
[00:00:40] has created here is the ultimate version of that the most similar thing to this is Pi it's a coding agent I've covered a lot on my channel before still a fantastic tool their
[00:00:50] original model was there are many coding agents out there but this one is mine right the idea being let's create something very minimalistic and make it easy for people to build on
[00:01:00] top of with the idea of extensions it's a self-extensible coding agent and so with DeepSeek's harness they have a very similar philosophy but they've taken it
[00:01:10] even further literally everything that makes up this interface for the harness and the underlying harness itself is made up of plugins that's the idea that drives
[00:01:20] everything is plugins it's the composable units under the hood that stitch together create the entire system that we have here and so we can toggle these on and off we can go to their plug-in
[00:01:30] marketplace to install thirdparty tools build on top we can very easily create our own plugins as well but each individual component here we can toggle on and off right that's
[00:01:40] the whole idea with their harness that makes it so easy to build on top of and I call that the future of AI coding because the thing is like as coding agents get more capable and it's easier
[00:01:50] for us to you know build our own solutions we don't want to just rely on something that works out of the box like codeex and claude i mean sometimes that's nice just to have all the power right there
[00:02:00] but something like this where we can take a foundation and then build on top as we customize to our process that's going to get you the furthest in the end and so in this video I want
[00:02:10] to go through Deep Seek Harness with you very quickly show you how to get started with it why it's so powerful definitely cover some trade-offs as well because it is quite unrefined now here's the thing i'm not telling
[00:02:20] you to just jump from Claude or Codeex or Pi right into Deepseek's harness but this is worth our attention because mark my words this kind of harness is going to be optimal for you
[00:02:30] very soon just hear me out on this for a bit i think it's going to click for you very quickly we're already at the point where self-evolving software is quite realistic in many ways and so if we have
[00:02:40] coding agents building software very autonomously right now in turn it also makes sense that it's realistic for us to have a coding agent evolve itself as well that's the
[00:02:50] whole idea of a self-extensible coding agent that's what made PI so incredibly popular earlier this year but in order to make it as viable as possible for a coding agent to work on
[00:03:00] itself it needs some kind of underlying framework so it has guidance and a standard for how it adds new components of functionality and how it disables things as well just as it's testing
[00:03:10] things out and changing its own process and agent loop to be optimized to your workflow and your code bases and that's exactly what DeepS is building here their plug-in
[00:03:20] system is as granular as it possibly can be for having these different components of functionality that guide the new tools we build on top of the agent but even
[00:03:30] the inner workings of the harness itself that's what I love most about this and the cool part is you don't have to build these plugins yourself they literally have a mode built into this called creator
[00:03:40] mode that guides you through creating plugins for any functionality you want to describe so the harness is already set up as a part of what they offer in the open source to build
[00:03:50] upon itself for you cool so with that I want to show you how to get the harness up and running and we'll go through some of the features together as well and then as we do that I want to talk about is it really worth
[00:04:00] going this minimalistic or should we go a step up to PI or just something totally out of the box like cloud code or codeex definitely some pros and cons there but anyway
[00:04:10] to get the harness up and running you just have to either install from npm or run from source so of course I'll link to this GitHub repo in the description so you can go to this readme here the even
[00:04:20] easier way to get this up and running and this is what I did is I just took the URL gave it to my cloud code and I said go and install this and get the web UI up and running so what we're looking at
[00:04:30] right here this is just running locally on my computer it's not some remote website so I'm working with all my coding agents locally and for getting the models set up going to the models tab right
[00:04:40] here you can add in either your DeepSeek or Open Router API key so you have access to the default model for the platform which is DeepSeek V3.1 and of course
[00:04:50] you can add any provider that you want and so if you want to use different models and providers it's you're totally open to do so you're not locked into any specific model like you are with other coding agents that's
[00:05:00] one of the big benefits that I was talking about earlier so once you have your LLM configured you just start a new session and then working with the harness is very similar to other coding agents the underlying composable
[00:05:10] system is very unique but the way you interact with it is quite similar ilar i mean this just looks like a good old claw or chat GPT there are a couple of different modes though so we have standard mode this
[00:05:20] is really just bringing you into a normal coding agent session with the permissions you can set up and configure or just go in YOLO mode we have the creator mode to build your own plugins so the harness can improve itself
[00:05:30] we even have orchestrator mode so you can call other coding agents like Cloud Code and Codeex as sub aents we'll cover all this in a little bit the sponsor of today's video is QAC
[00:05:40] Tether's free and open- source local AI platform it gives you your entire local AI ecosystem in a single mpm install let me show you the kinds of things you can build with it so
[00:05:50] what I have here is a desktop app I built with QAC for quering a banking database with plain English definitely the kind of thing you want running 100% locally so I have Quen 34B
[00:06:00] as my LLM SQLite database for rag all that running on my machine so I can say you know top five clients in Frankfurt with the biggest debt send in the question quen 3 is going to generate the
[00:06:10] query and I can even approve it before it runs and then get the final answer so just a quick example of the kind of app you can build with your entire system running locally so there's nothing leaving
[00:06:20] my machine in fact I'm in airplane mode right now and everything still works here and QAC isn't just another way to run local models like Olama or LM Studio it's the entire ecosystem
[00:06:30] a dozen AI capabilities behind that single mpm install like text generation rag fine-tuning image genen video genen speech they have it all and you can bring in
[00:06:40] any open models like deepseeek or quen any gguf file they have their own models as well and Laura fine-tuning that you can run on your phone so all this is for anyone building
[00:06:50] a desktop or mobile app with AI in it and for a bank or law firm where data legally can't leave the building this is the only way to ship at all it's Apache 2.0 0 and there are no API
[00:07:00] keys in any of this all of the models are just stored on my drive so also nothing here can get rate limited or repric from under me i'll have a link in the description and if you think it's as cool as
[00:07:10] I do please go ahead and give them a star on GitHub so I've done a ton of testing with the harness already so let me just show you some things from my existing conversations so first thing
[00:07:20] here every single action that you see like context injection tool calls asking us questions these capabilities are each individual plugins that we built on top of the
[00:07:30] harness everything you see on my screen here and in your harness UI is a plugin even this button even attaching files these are individual plugins we can customize
[00:07:40] and even disable if we want for whatever reason and so going to the settings the plug-in list is everything that is built right into the open source project and then the plug-in marketplace is all the thirdparty
[00:07:50] plugins and any that we have built ourselves and with every conversation in the harness we also have this trajectory view which I absolutely love i've never seen this in a coding agent before
[00:08:00] it looks like the kind of thing you would have in an AI observability platform like Langfuse or Langmith so every single part of the agent loop which you can customize the agent loop
[00:08:10] in this as well you're able to see the action and specifically where it came from so I can click on the context injection right here for one out of three i can go to the source and see where it
[00:08:20] came from right like this specific action in the agent loop is because of the DSH system prompt plugin this is one of them that comes right with the open source project or we can go to the
[00:08:30] tool here and see the source for that i delegated to claude code here which I'll talk about that in a second but I love the auditability that this gives us and it also just shows us like we have access to
[00:08:40] the inner agent workings that you really don't have with other coding agents i mean even pi it doesn't give you this level of granularity now let's go back to the conversation here cuz I want to show
[00:08:50] you the sub aent delegation now so just by saying I want to use the cloud code sub aent I can delegate certain work to cla code I can do the same thing for codecs as well this
[00:09:00] is great because yeah deepseek's a good model this harness can do a lot by itself but sometimes you do want to lean on the power that comes out of the box with these other coding agents and so I just say I want to use a sub
[00:09:10] agent for this so it does the delegation with the tool call reasons about what comes back and then just continues the conversation here and I can do the exact same thing with codeex as well right just have
[00:09:20] codeex write this Python function for me i know there's a bunch of silly examples as I'm testing out the harness here but you get the idea of how you can build different coding agents within larger workflows
[00:09:30] that you kick off from this harness and both the use of codecs and cloud code as sub aents you can probably guess at this point is simply a plugin that we have
[00:09:40] within the harness here so I go to plug-in list i search for codeex and there we go sub aent codeex or I go to claude sub aent claude code everything is a plugin and here's another one
[00:09:50] deepseek by itself can't process images so if we want to work with a PNG or something like a JPEG in a conversation we need a tool call to reach out to another model that can process
[00:10:00] that and then give us back some kind of description and like you guessed if I go to settings this time to plugin marketplace because it's third party we have a plugin for that mod lens it is
[00:10:10] the vision bridge for texton models and here's another example i'll go to this conversation right here i can fetch GitHub stars very easily from any GitHub repository
[00:10:20] we got a tool call for that repo stats so if I go to the settings and I go back to our install plugins we have repo stats right here and I know this path is
[00:10:30] really really tiny on my screen right now but this is a local path because repo stats is actually a plugin I built myself so I went to new session i went to the creator mode right
[00:10:40] here and I simply said build me a plugin so I can easily fetch the number of stars in any open source GitHub repo i'm not going to go through the full process here but it asks me clarifying questions
[00:10:50] builds the plugin with me and then it automatically installs it so I have it in the list right here just like you can see for repo stats so straightforward now I know this is kind of an overly simplistic
[00:11:00] example of building a plugin i mean this isn't like super useful but I'm sure your imagination can run wild at this point for the ways that you can extend this harness i
[00:11:10] know that you're like me where you're probably using coding agents like Cloud Code or Codeex and they work well most the time but I feel like it's like a solid you know once per day where you have that super frustrating
[00:11:20] conversation where the LLM is way too verbose or there's little glitches in the way it's using sub aents or workflows or it just like goes down this weird tangent and that's when you're like
[00:11:30] "Damn it I wish I could just fix you." Right you can't just fix claw code or codeex you can try to make things work well with rules but it's never really perfect but with the DeepSeeks harness we
[00:11:40] can actually do that right you can modify or create plugins to even change the inner agent loop of the harness itself that's what makes it so you can really optimize the harness
[00:11:50] over time for your specific workflows it's definitely a larger investment in time to really get it there but it's going to pay dividends down the road because you get to the point where your
[00:12:00] coding agent along with you or your development team whatever is just working as a welloiled machine now I still think it's a fair question to ask is this really worth it right starting this
[00:12:10] minimalistic and then anything we need we have to build on as plugins or components now I think the answer is yes especially because building these components is becoming easier and easier
[00:12:20] we have a harness that can understand itself so it truly is self-extensible but at least for now I can understand if you just want something out of the box like Claude or something
[00:12:30] built out a bit more and a bit more refined like Pi but we are going to get to the point where it doesn't really make sense to not have something that's as customized as possible
[00:12:40] this is going to be optimal in the next year or two i don't know if it's going to be Deep Seeks harness specifically but it's going to be something like it that's why it's worth us understanding
[00:12:50] right now how this kind of system works what it really means for an agent to be self-extensible in the first place and of course I want to repeat as well that Deepseek's harness is definitely unrefined\n[00:13:00] i mean just going through some of the conversations here you'll see a lot of little glitches with their tool calls and different plugins even the ones that are built right into the open source so certainly not perfect
[00:13:10] at this point but it's worth checking out already i mean there's a reason it's gotten to 165,000 stars on GitHub already this is the future of AI coding and
[00:13:20] so that's everything I have to show you here if you appreciated this video you're looking forward to more things on self-acensible agents and using AI to code in general I would appreciate a like and a subscribe and with that
[00:13:30] I will see you in the next
```

