---
id: "AIE-COOKING-CODEX"
title: "Cooking with Codex — Charlie Guo & Gabriel Chua, OpenAI"
speaker_org: "Charlie Guo & Gabriel Chua, Developer Experience Team, OpenAI"
date: "2026-10-06"
url: "https://www.youtube.com/watch?v=FwiS44-xyYw"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P3"
duration: "1:07:23"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1eVYpWxk50Df95qXS2KU_9kiWHYFmnErj2QT-UDc5j44"
---
# Cooking with Codex — Charlie Guo & Gabriel Chua, OpenAI

## 1\. Header

- **Title:** Cooking with Codex — Charlie Guo & Gabriel Chua, OpenAI  
- **Speakers:** Charlie Guo & Gabriel Chua, Developer Experience Team, OpenAI  
- **Upload Date:** 2026-10-06  
- **Length:** 1:07:23 (4,043 seconds)  
- **URL:** [https\://www\.youtube.com/watch?v=FwiS44-xyYw](https://www.youtube.com/watch?v=FwiS44-xyYw)

## 2\. Summary

Charlie Guo and Gabriel Chua present a six-step playbook for moving from one-off Codex prompts to repeatable, autonomous software factory workflows. Starting with context ingestion (via appshots, dictation, plugins, `AGENTS.md`, Memory, and Chronicle) and rapid artifact building (Sites, `/code-review`, image generation), they demonstrate Codex building a live macOS translation app from a Slack screenshot in 4 minutes and 2 seconds. They then cover action-taking via three browser/OS control modes: macOS computer use (without stealing the user's cursor), the Chrome extension (borrowing signed-in browser credentials), and the in-app browser (deep DOM/layout hooks for local testing). For long-running tasks spanning 5 to 15+ hours, they detail context compaction, verifiable `define-goal` criteria, subagents (`subagents.toml`), thread-to-thread handoffs, ephemeral `/side` threads, and deterministic `config.toml` hooks. Next, they show heartbeat and scheduled automations that provision servers, triage Slack feedback into worktree PRs, and self-improve skills against ground-truth outcomes. Finally, they introduce the open-source Codex App Server protocol—demonstrated via a custom UI called Retrodex—for embedding the Codex harness into internal platforms and products.

## 3\. Mechanisms

- **Six-Step Codex Workflow:** (1) Give Codex context, (2) Build things, (3) Take action (computer use/browser), (4) Collaborate on long-running tasks, (5) Work over time (automations/loops), (6) Bring Codex everywhere (App Server).  
- **Context Ingestion Primitives:**  
  - **Appshots:** Double-Command key capture that embeds both screenshot and text from any app (e.g., Slack, Google Docs).  
  - **Dictation:** Spoken rambling transcribed for reasoning models.  
  - **Plugins:** Bundles of skills (best practices/prompts), apps (external service connectivity like Slack, Gmail, Linear, macOS, OpenAI Developers, DigitalOcean, Convex), and MCP servers (tools).  
  - **Personalization:** `AGENTS.md` / custom instructions, **Memory** (opt-in persistent preferences like using `uv`, with option to skip tool-output chats), and **Chronicle** (Pro research preview observing screen context like failing GitHub/GitLab pipelines).  
- **Three Browser/Action Modes:**  
  - **Computer Use:** Background macOS cursor driving legacy/desktop apps without APIs and without stealing the user's cursor.  
  - **Chrome Extension:** Drives signed-in browser tabs using existing credentials (e.g., Google Forms) to avoid login/CAPTCHA loops.  
  - **In-App Browser:** Deep hooks into page layout/rendering for local web app QA.  
- **Long-Running Collaboration Primitives:**  
  - **Compaction:** Natively trained multi-window context compaction (introduced in GPT-5.1 Codex Max) for 5–40 hour sessions.  
  - **Goals (`define-goal`):** Self-evaluating verifiable completion criteria (stored in `goals.md` \+ `progress_dashboard.html`).  
  - **Subagents (`subagents.toml`):** Custom-model/prompt delegates (e.g., lightweight code reviewer) with isolated context windows; hidden from main user view unless inspected.  
  - **Thread-to-Thread Handoff & `/side` Threads:** Visible inter-thread delegation (e.g., remote session spawning a local thread for Chrome QA, or creative-director sign-off) and ephemeral `/side` threads for status checks and mid-flight steering without polluting main context.  
  - **Blocked State & Secure Key Entry:** Agent marks itself blocked on auth/keys, surfaces step-by-step unblock flows (e.g., Vercel CLI login, bash snippet for Convex deploy key).  
- **Hooks (`config.toml`):** Deterministic checkpoints at turn end or pre-tool call for logging, API-key leak scanning, tool allowlisting, linting, and repo tidying.  
- **Automations:**  
  - **Heartbeat Automations:** In-thread timers (e.g., every 5 minutes) polling server provisioning or deployment pipelines.  
  - **Scheduled Automations:** Cron/periodic threads that triage Slack feedback into compliments/bugs/feature requests, spin up git worktree threads, open PRs, tag reviewers, and cross-validate drafted replies against human-sent ground truth to update skills.  
- **App Server Protocol:** Open-source core protocol (`openai/codex`) powering Codex App, CLI, and VS Code extension, enabling custom UIs (e.g., Retrodex) and ChatGPT token-budget embedding.

## 4\. Numbers

- **\[00:01:10\]** "nearly 300 sub aents" — *"a session with nearly 300 sub aents has anybody beat that"*  
- **\[00:04:50\]** "2026", "50%" — *"it's been 2026 this slide barely summarizes everything we've shipped and we're only 50% literally 50% of the year"*  
- **\[00:05:30\]** "six steps" — *"these are the six steps to cooking with CEX"*  
- **\[00:06:40\]** "4 4:44 p.m" — *"We sent it at 4 4:44 p.m"*  
- **\[00:08:30\]** "six changes" — *"you have like six changes sandbox agents codex as a tool tool search realtimes agents"*  
- **\[00:13:10\]** "4 minutes and 2 seconds" — *"this is what Codex built in say 4 minutes and 2 seconds"*  
- **\[00:18:40\]** "90 plus%" — *"you know 90 plus% of the time it can figure out the right thing to do"*  
- **\[00:22:32\]–\[00:23:00\]** "last seven days", "1st of June to today which is the 29th of June" — *"download the uh number of commits for the last seven days as a CSV... from like the 1st of June to today which is the 29th of June"*  
- **\[00:29:10\]–\[00:29:30\]** "20our", "15 hours 30 minutes and 55 seconds" — *"kick off a 20our longrunning task... I'm running a goal it's been running for 15 hours 30 minutes and 55 seconds"*  
- **\[00:29:40\]** "400 people" — *"it's going to be in a room for like 400 people"*  
- **\[00:31:10\]** "5 hours and 57 seconds" — *"here's another example that ran for uh 5 hours and 57 seconds"*  
- **\[00:31:20\]** "seven of you" — *"it's a small team of like seven of you"*  
- **\[00:31:40\]–\[00:31:50\]** "7 hours 1 minute and 40 seconds" — *"this one ran for uh let's see I think 7 hours 1 minute and 40 seconds"*  
- **\[00:37:10\]** "3:00 a.m" — *"at 3:00 a.m while sleeping Codex opened Chrome it went through the form building flow"*  
- **\[00:41:00\]** "five of us" — *"we're like maybe five of us"*  
- **\[00:42:20\]–\[00:42:40\]** "seven hours", "5 hours", "12 hours", "November 19" — *"codex worked for seven hours it worked for 5 hours it worked for like right now I think the other one is like 12 hours... in November 19 when we released GPT 5.1 Codex Max"*  
- **\[00:43:30\]** "15 hours" — *"we have a goal that's already been running for 15 hours"*  
- **\[00:44:30\]–\[00:44:40\]** "40 hours" — *"used a SLGO that was running for 40 hours uh that did a reimplementation of Doom in native Swift code"*  
- **\[00:51:40\]–\[00:52:30\]** "5 minutes", "every 5 minutes", "every 10 minutes" — *"resume this track in about 5 minutes... run every 5 minutes every 10 minutes"*  
- **\[00:53:01\]** "45 minutes" — *"in the last say 45 minutes we had a bunch of users"*  
- **\[00:53:40\]** "every half an hour" — *"every half an hour can you just like look at the comments"*  
- **\[00:54:20\]** "24 hours" — *"ask Dom to like approve it within like 24 hours"*  
- **\[00:55:40\]–\[00:55:50\]** "every five minutes", "16 minutes", "checkpoint 13" — *"run an automation every five minutes... we only have 16 minutes... right now it's at checkpoint 13"*  
- **\[01:06:20\]** "100 USD in Codex credits and 100 USD in API credits" — *"we are giving 100 USD in Codex credits and 100 USD in API credits"*  
- **\[01:06:40\]** "2our mark" — *"at the end of the 2our mark"*

## 5\. Verbatim Quotes

- **\[00:10:40\]–\[00:10:50\]** *"in a sense everyone's become a manager"*  
- **\[00:18:00\]–\[00:18:10\]** *"we're beyond the the era where you have to make sure every single word is correct when talking to a large language model"*  
- **\[00:28:10\]–\[00:28:20\]** *"Google has detected I'm on a headless Chromium and it's just sending me this infinite capture loop"*  
- **\[00:44:00\]–\[00:44:10\]** *"goal is is kind of like a genie in the sense that when it works well it is insanely magical uh and when it doesn't sometimes I feel like I've entered into a monkeykey's paw type situation"*  
- **\[00:49:10\]–\[00:49:20\]** *"you want to give the model as many boundaries as it can as you can and let it fill in the lines"*  
- **\[01:02:40\]–\[01:02:50\]** *"you want to go from just asking in individual turns to building loops right we've all heard about loop maxing"*  
- **\[01:04:10\]–\[01:04:20\]** *"how do we figure out how to build the machine that builds the machine"*

## 6\. Failures and Limits

- **Live Audio Routing Glitches:** The live macOS translation app demo required manual audio input/output switching on stage due to speaker/mic feedback (`[00:14:10]–[00:15:10]`).  
- **Image Gen vs. SVG Fallback:** The IKEA-manual visualization task defaulted to SVG instead of invoking the image generation skill (`[00:20:41]`).  
- **Token Budget Overhead:** Memory and Chronicle consume extra token budget (`[00:19:00]`), and tool-output memories carry persistence risks if sensitive data is saved (`[00:16:30]–[00:16:40]`).  
- **Headless Browser Auth/CAPTCHA:** Standard headless browsers fail on signed-in apps and trigger infinite CAPTCHA loops (`[00:28:10]–[00:28:20]`).  
- **Monkey's Paw Goals:** Vague goal criteria lead Codex to technically satisfy the prompt in unintended ways (`[00:44:00]–[00:44:20]`).  
- **Ephemeral Side Threads:** `/side` threads go stale and must explicitly pass context back to the main thread to persist (`[00:36:10]`).  
- **Auth/Identity Blockers:** Autonomous overnight runs still block when external service credentials (Vercel, Convex) are missing (`[00:39:30]–[00:40:40]`).  
- **App Server Local Limit:** Local-only features like computer use are not available via the remote App Server (`[00:59:41]–[00:59:50]`).

## 7\. Topics

- requirements/spec  
- design  
- implementation  
- code review  
- testing  
- deployment/rollout  
- monitoring/incident  
- identity/security  
- org adoption  
- autonomy/trust

## 8\. Unclear / Auto-Caption Notes

- `[00:05:30]` "cooking with CEX" — \[unclear\] auto-caption for **Codex**.  
- `[00:07:20]` "bam that's a app" — \[unclear\] auto-caption for **appshot**.  
- `[00:16:50]` "agents.mmockdown" — \[unclear\] auto-caption for **`AGENTS.md`** (`agents.md` / Markdown).  
- `[00:32:30]` "goals.mmuckdown" — \[unclear\] auto-caption for **`goals.md`**.  
- `[00:44:30]` "a SLGO" — \[unclear\] auto-caption for **`/goal`** ("a `/goal`").  
- `[00:54:50]` "work tree threads" — \[unclear\] refers to **git worktree** threads.  
- `[01:00:20]` "5.5.4 mini" — \[unclear\] auto-caption for model name (likely **GPT-5.4 mini** or similar).

## 9\. Full Transcript

```
[00:00:18] all right
[00:00:21] good morning everybody uh thanks for bearing with us there was a long line outside so we just wanted to make sure everybody could get in and get a seat
[00:00:30] um thank you so much for being here this is the cooking with Codeex workshop we're so excited to have you uh my name is Charlie i'm on the developer experience team at OpenAI
[00:00:40] and my name is Gabriel also on the developer experience team flying in from Singapore nice to be here uh so before we
[00:00:50] kind of dive into the nuts and bolts you know I wanted to do a quick review of what have folks been cooking with Codeex it is a cooking show
[00:01:01] uh these you might have seen some of these tweets um but you know there's a real range of stuff that people have been making some of
[00:01:10] it pretty pretty incredible uh I think this one uh a session with nearly 300 sub aents has anybody beat that
[00:01:20] in a given session no i think I think Dom might have but we'll see um Codeex working on a synth
[00:01:30] plugin uh for Ableton um really really cool stuff i think on our team um we have a team member Brent who's doing at
[00:01:40] this point video editing with codeex driving premiere right which is not what you would normally expect to see from from a coding app
[00:01:51] uh playable you know games I think like gaming to me is is really a place where where the models and the app can shine the ability to
[00:02:00] go and check your work um for the game as it's done or to hand off between different threads and you know manage audio versus art design versus
[00:02:10] game mechanics versus you know difficulty balancing um I think I think the different threads and sub aents are amazing here and last but not least
[00:02:20] um you know building a self-driving golf cart with codeex uh which I think is just absolutely incredible um it kind of makes me wish I was back
[00:02:30] at school so I could be hacking on uh stuff in my nights and weekends again but where have people been
[00:02:40] cooking i think that's pretty fun so you we sort of see it everywhere everyone's codex mixing everywhere anywhere all the time i mean literally in between
[00:02:50] meetings you've seen people like holding their laptops everywhere keeping it open it's become a meme at this point fortunately we now have Codex on mobile so this uh gentleman in Japan
[00:03:00] was able to like bounce between ideas in bouncing between cities while on the bullet train or while walking a dog and you don't just ha
[00:03:10] you don't necessarily have to use Codex on the Codex app or use it within like the chat GPD app you can just put Codex anywhere with it being open source
[00:03:20] there being the app server which we'll talk about briefly at the end you can put it here so this Daniel for example put it into three e- in devices so you really can codex max
[00:03:30] anywhere so if it's your first time sort of using codeex uh do check it out do give it a download what's really nice is that if you have existing configuration for other agents
[00:03:40] you can just bring it in and just get started really cook quick and today we want to through the cooking show help you cook really fast and cook something really cool
[00:03:50] so there's a quick agenda we're going to talk about what's new and then the real pun intended meat of the session is the six ways to cook with codeex some closing
[00:04:00] thoughts and then the second hour of the session we'll have like a mini hackathon where we're going to have live cooking right in this room and we'll be like walking around helping to be your sue chef to your main
[00:04:10] chef so what's new what's fresh from the oven a few a bunch of things I think fundamentally to just really help you give context to Codex really fast
[00:04:20] there was record and replay you spend time maybe describing oh you got to press that button you got to press this button maybe just show codeexc by doing it it builds on sort of our technology
[00:04:30] with computer use and so forth tread handoff really fun you can sort of push things from the cloud to the remote to your local and vice versa we'll demonstrate some of that and
[00:04:40] the mobile app is now in generally available so now there's like sort of onetoone device pairing a much more secure way of working with codecs so it's
[00:04:50] it's been 2026 this slide barely summarizes everything we've shipped and we're only 50% literally 50% of the year some things have been really fun
[00:05:00] the plugins computer use multimodality being able to use Codex on the mobile app shots that's a personal favorite these things really make Codex and the Codex app really fun to use and we'll
[00:05:10] be talking about some of these they are all sort of key ingredients so that's cooking a Codex uh we wanted to like start with
[00:05:20] this quote where it's from our favorite movie Ratatouille anyone can cook but only the fearless can be great and today with the sort of ingredients we're going to share with you some of the recipes but
[00:05:30] with your ingenuity we think you're going to cook some really fun stuff and these are the six steps to cooking with CEX number one you got to give Codex your context
[00:05:40] there's a lot of context in like your documents in your brain in your conversations in your email in notion linear so forth you got to give codeex that context
[00:05:50] that's a really important ingredient and then once you have it you can literally just build things and that's already just a step two for the power users in the room there's some interesting stuff where
[00:06:00] Codex can actually take action you might notice right now like on I'm on Chrome and you just see this thing nice thing at the top saying Codex started debugging this browser what's happening in background is actually codex is
[00:06:10] reading the slides as I'm speaking and then you can sort of collaborate with codex on longrunning tasks and you want to work over time where you want to put this make it repeatable
[00:06:20] sort of ensure consistency and really like build those loops and finally we want to bring codex everywhere if you want to embed it in your own product or in your own internal platforms that's also possible
[00:06:30] so let's just dive right in for the first two steps cooking a codeex where you give it your context and you can just build So
[00:06:40] a few days ago like on Friday uh Charlie and Christine and myself we were thinking "Yikes it's it's Friday it's Friday night." We sent it at 4 4:44 p.m
[00:06:50] we don't have a demo idea for this workshop uh we had any suggestions then Christine suggested "Hey let's build a real-time translator." Charlie uh suggested "Hey let's use GPT realtime
[00:07:00] translate it's one of our latest models it's really good." And then we can even have a plugin i've never built a Mac OS app but with the plug-in all the best practices are there so maybe you would like copy
[00:07:10] paste you would like Google or search or what these things are then you go to codeex but I'm going to do something fun so I'm going to take my two thumbs over here my my right thumb and my left thumb i'm going to put it on
[00:07:20] the command key i'm just going to press it and bam that's a app all that context on Slack all the conversation that brainstorming is just right there and let's just ask Codex
[00:07:32] hey can you just build this yeah cooking show is over no I'm kidding
[00:07:40] and we're going to let Codex cook on that and what happens with a appshot is that when you take a it's like a screenshot but all the text is embedded as well and it's very nice because
[00:07:50] that's where you have a lot of personal context the conversations there's brainstorming you don't have to like repeat yourself you just give codecs and you can like just figure it out so we're going to look let let that work
[00:08:00] on it for a bit and we're going to try something else as well so we have the agents SDK it's open source it's pretty nice and uh you got like some things that have come up in the recent months
[00:08:10] so I was thinking hey maybe we could build like a website to sort of just briefly describe what's new and we're going to use this thing called sites so sites is something that we launched earlier in the month in June for
[00:08:20] in preview for enterprise and business plans it lets you sort of create a simple site and it's really about just creating artifacts you can share so here we sort I worked with Codex for a bit and let's just see what Codex
[00:08:30] cooked here so we're going to open it up and it's all what's new with the agents SDK you have the it's pretty nice you have like six changes sandbox agents codex as a tool tool search
[00:08:40] realtimes agents we'll be talking about that in a in the next few days as well and then you can see like the code snippets are here so yeah it's pretty nice with sites you can then create artifacts that you can share with your team so that's
[00:08:50] another example of bringing context because you have a code base it's a really large codebase there's git commits there's history to it is a lot of things that's that context and that's step one you're just going to give it
[00:09:00] to Codex to build it and that's step two you can just build things so let's give in that last last example here maybe like now we're Charlie's out on the streets think uh taking a walk with his kids his dog
[00:09:10] and he's wondering hey maybe you wanted to build something so I'll let Charlie uh take the stage here got it cool uh so what I want to show
[00:09:20] you is Codex remote gabe mentioned we might be out in the world right we might be you know on the beach we might be um camping something but we still want to get work done we still want to keep cooking so Codex
[00:09:30] remote is a feature that's now available in chatbt a mobile app and allows us to connect to a you know laptop or remote server and issue commands that can be executed uh
[00:09:40] remotely so in this case let's say we want to visualize something about this agents SDK right um for me personally you know last weekend I was building a bunch of IKEA furniture so that's kind of on
[00:09:50] the brain uh why don't we try to visualize how this repo works in the style of an IKEA manual
[00:10:00] can you create a visualization of this repository in the style of an IKEA instruction manual uh I want to understand how all of the primitives fit together
[00:10:12] so this is going to send for my phone and here we go so
[00:10:20] you can use remote to keep working uh you know you leave your laptop on codex will keep the the laptop open while it's cooking in the background um and it means that you know you can sort of free yourself from having to
[00:10:30] be at the computer all the time or having to walk around with your laptop open all the time which is 100% a thing that I've been doing lately it's almost like a regular occurrence
[00:10:40] every weekend everyone's like leaving their laptop in the room at home and just like walking out touching grass you know still checking in hey Codex is everything okay is there anything I can do to help unblock you and
[00:10:50] in a sense everyone's become a manager so let's see go back to the live translation we'll see what's going on over here all right it's building it's did some web search it's finding out what's going on so
[00:11:00] I think we've sort of covered very briefly uh to another concept called plugins so just going to the slides so we go there
[00:11:14] here it is yeah so plugins are a bundle that sort of
[00:11:20] bundle together skills which are best practices external prompts uh maybe practices that are custom to your team apps which have the configuration
[00:11:30] and provide the connectivity to external services and MCP servers which provide the tools that are necessary and wow already sort of popped it up there we'll just
[00:11:40] skip that in a bit so that's plugins and if you just take a look at some of the plugins we were using here so if you just go over to the Codex app and you just scroll right up here
[00:11:50] there's this button called plugins and you'll see a bunch of plugins so for example what we were using was the built Mac OS plugin which has a bunch of best practices uh in terms of the skills for
[00:12:00] how to use AppKit how to use liquid glass how to sign and inspect the built application and we were also actually using the OpenAI developers plugin so it's
[00:12:10] 2026 um we're not going to go to the developer platform and click uh create API key save it somewhere pray that you actually saved it somewhere now with Codex and
[00:12:20] the plugin it can just directly create the API key for you as necessary and it really keeps things really smooth as you it doesn't really interrupt you in that flow so those were the sort of two plugins we
[00:12:30] were using but there are other plugins that may be relevant like say uh Gmail Outlook uh maybe use Microsoft Teams use Slack and that provides all the relevant connectivity
[00:12:40] you need for your agent to work to bring context into the kitchen i think I think I would add to that you know the Codex app um comes with the skills to build your own plugins
[00:12:50] so in giving the app context a lot of times I will work through a difficult problem or a workflow that you know I'm not sure how I wasn't sure before how to tell Codeex how to do it and when I get to the end
[00:13:00] of that conversation I will often say "Hey make this a skill or even better make this a plugin so that to next time I need to do this you can just invoke the plugin and get the job done and we don't have to step through all of this work again."
[00:13:10] So this is what Codex built in say 4 minutes and 2 seconds let's see if it works so it's a live translation so let's let's maybe do like I I understand
[00:13:20] there's some German speakers in the room so let's go let's do German and let's just make sure the audio is working as well and let's see what Codex can do so again I've never used built a
[00:13:30] Mac OS app i'm a data scientist by training not very not the best at like sort of working with like web RTC websockets but with the Codex app and the plugins
[00:13:40] I'm able to get that sort of best practices through the through that so let's just do that make sure the input change to the phone the output is here and all right fingers crossed
[00:13:50] this is a live app it's it's built so this is like we don't know how this is going to taste and fingers really fingers crossed oops
[00:14:10] hello there hello mic test one two three okay let's change
[00:14:20] the audio you know it's a real demo live
[00:14:30] demo when you got to do it on stage it's real mic test one two three are you there
[00:14:43] yeah thanks for the tip hello are you dead
[00:14:51] hello so right now I'm at the AI engineer conference
[00:15:00] conference and I'm like winging this live i have really It's actually not the most set up
[00:15:10] yeah cuz like actually right now the speakers my mic how was that
[00:15:20] all right
[00:15:31] so one thing is that context is not just about best practices or external information there's a lot of context in our heads whenever you talk
[00:15:40] to Codex there's a lot of a lot of things that Codex can learn about you and that's where memory comes in it's really useful it's I think about it as bringing context over time so it is off
[00:15:50] by default but if you go to Codex app you can turn it on and let's say like for example I use UV and then Codex would learn that over time i prefer using UV for Python package management but memories
[00:16:00] and context isn't just textural it's also about what we're doing what's on screen and so forth and we have a research preview called Chronicle for pro subscribers also worth checking out and
[00:16:10] with that you could literally for example be on the GitLab GitHub looking at your pipeline it failed and you just ask Codex why is this failing and it sees ah you were looking at your GitLab your GitHub pipelines
[00:16:20] and then it'll sort of figure it out so to sort of set that up it's quite straightforward you can just go to the Codex app you go into settings and then it's called personalization and you can
[00:16:30] enable it so you can enable memories and also sort of given the um as a safety feature you can also sort of skip uh generating memories in chats
[00:16:40] that involve tools because sometimes the tools might return information that you might not want persisted over time so that's also worth considering right now I'm using a business plan so that isn't chronicle
[00:16:50] but if you're on a pro plan you would see chronicle as option to enable here as well and then there's this thing called custom instructions so here you can sort of en it's like setting the agents.mmockdown
[00:17:00] in the home directory it applies to all conversations so for example I said here always reply like a pirate then in the subsequent commentary Codex would always reply like a pirate a trivial
[00:17:10] example so that's context and to summarize I'll let Charlie uh sort of summarize our first two dishes of the day
[00:17:21] so to recap uh part one right we want to give codecs context um you need to know which ingredients you're actually using for your recipe
[00:17:30] um that includes bringing in external content via plugins right me personally I am a pretty heavy user of Slack Gmail linear um and then it makes it really easy to just say like hey
[00:17:40] go look at my you know unread Slack messages for today and create a daily agenda for me to to think about when I get into work um you want to be able to like keep the flow when you're adding
[00:17:50] your own individual context for the tasks that you're working on uh I love dictation i think just being able to you know as we've been demoing up here on stage say "Here's the context um go do it." I
[00:18:00] think dictation to me is a really underutilized feature because we speak so much faster than we can type right and these days you know we're we're beyond the the era where
[00:18:10] you have to make sure every single word is correct when talking to a large language model you can just give it reams and reams of your own rambling uh in transcription form and it'll generally figure out the
[00:18:20] right thing to do right and you're able to actually talk through the idea and and get to a better space by the time you send it to the model uh likewise appshots I think are are incredible and also very heavily underused
[00:18:30] um the ability to just like from any app I think I I don't copy and paste you know anything from Slack anymore i just appshot my my Slack window or I just appshot
[00:18:40] my browser and send it directly into codeex um and tell it go figure it out right and you know 90 plus% of the time it can figure out the right thing to do last but not
[00:18:50] least we've got personalization um I think you know agents MD which hopefully folks know and love uh and then memories as well uh in the Codex app via Chronicle um worth noting I think memories
[00:19:00] uh and Chronicle will use up a little bit more of your token budget but uh it can be a really magical experience to have the app just kind of understand what it should be doing based on conversations
[00:19:10] you've had it in the past it really levels it up and makes it starts to feel like a true collaborator um there's a ton more stuff I think both in like context and personalization in the Codex app
[00:19:20] strongly recommend you go check it out um pets is like a universally beloved uh personalization feature which we're not really going to showcase here today but um is would would yeah definitely go
[00:19:30] make your pet cool and once you have all the ingredients it's you you're here to build and to really help you build
[00:19:40] and you want to distribute it sites is a great thing at OpenAI we've been using sites extensively uh I for example have been using sites to summarize like an event like an event after like like after
[00:19:50] an event like today's I would ask hey Codex can you summarize what happened today create a site then we can share it with the team the rest of the organization I create a site to sort of uh we we were planning
[00:20:00] offsite and then Cory Cory on the team created a site to help us plan choose different locations understand the trade-offs so you can create artifacts to help you make decisions specific
[00:20:10] for code you can even you can also it helps with code review so let's just give a quick example with a live translate what we had just built you just do slashcode review and then you can review against uncommitted
[00:20:20] changes and then voila you're firing off a code review task it's a bit like having that uh you know sue chef like double check everything you know you've seen the movies right before
[00:20:30] the chef like sends out a dish they always do a quick taste test i think that's a bit like that image gen where you can create images and let's see what the example Charlie kicked off created
[00:20:41] oh okay it used SVG but not too bad not too bad so then what you could also do is use the image gen skill and ask codeex to sort of cook it so
[00:20:50] we'll come back to that in a bit but let's try that let's use this and spreadsheets document and slides we won't be talking much about it today but you can sort
[00:21:00] of build these artifacts as well and in the subsequent talks in the rest of the days and the AI engineers uh Jason for example will be sharing more about how he's sort of building with codecs for sort of these uh
[00:21:10] deliverables so those are the first two steps context and building but it doesn't just stop there so if you're sort of new to Codex
[00:21:20] it's your first time still using coding agents i think that's really helpful but I'm I'm pretty sure this AI engineers welfare we're in a room full of power users so for the next four steps we hope we're going to share something that's
[00:21:30] practically useful for you and the first one is computer use so Codex can sort of take actions like as you see right now in the browser Codex is debugging something i won't tell you what's happening
[00:21:40] i will we'll reveal the surprise at the end but sort of working in the background thinking about something so let's give an example so I I used to work in a large organization before open AAI
[00:21:50] and not everything had an API you had a lot of enterprise software that had like they were legacy there were different dashboards you wanted to download data so let's say for example we have this dashboard that somehow
[00:22:00] pulls data from the OpenAI Python GitHub repo there's this nice date range picker but imagine I had to get data for every month from the start
[00:22:10] of the year the year to today I'll press Monday to Sunday Monday to Sunday Monday to Sunday Monday to Sunday it's a lot of buttons you have to press then there are different data sets
[00:22:20] you could choose so what if Codex could help me with that and the answer is yes so again I'm going to take a shot my two thumbs and then just take it okay let's just make sure we're in a new conversation
[00:22:32] i'll just ask hey um can you help me download the uh number of commits for the last seven
[00:22:40] days as a CSV and the number of pull requests the pull request data as a JSON from the start of the month to today uh yeah use like computer
[00:22:50] use and go for it so again it's like two different dates i'm asking it for the like Monday to Sunday or the last seven dates days but also from like the 1st of June
[00:23:00] to today which is the 29th of June and you would see okay Codex has correctly invoked the computer use skill and very soon it's going to like start looking at the application
[00:23:10] um you see here looked at application and very soon in the chain of thought summaries you would see more of it and very very soon again my hands are not on the keyboard
[00:23:20] and you can see this is my cursor I'm just going to like park it over here right next to enterprise is uh you would see another cursor pop up there it goes and yeah there it is it's moving it's downloading it
[00:23:30] again my hands are here charlie's hands are here my phone is like unlock it's locked and Codex is downloading all this data by itself it's a bit like a mag it's like pretty magical the first time you see it and that's we're going
[00:23:40] to let Codex work in the background and that's the beauty of computer use of Codeex you don't have to wrestle with the agent for control of your screen you can let it work in the background i I think it's also worth pointing out that on
[00:23:50] Mac OS you know it doesn't uh steal your cursor right like Gabe still opening the app he can still use a different tab i can go scroll on Twitter and something yeah yeah and so you can still drive your computer
[00:24:00] while things are just happening you know in the apps that Codex needs access to so we're going to let that work but sometimes not everything is like a native application and there's some
[00:24:10] sometimes you're like maybe using Google Drive you're creating a feedback form like for today's workshop you know I mean feedback forms are I personally find it very cumbersome
[00:24:20] to create a feedback form you need to like uh create a question you need to like fill in the different options and I always forget to mark it as mandatory even though I want it to be mandatory and it's you press
[00:24:30] so many buttons with creating these feedback forms so I already have the questions drafted here and let's see if Codex can help me with that so I just create a new thread so again appshot
[00:24:42] it's quite addictive I must say the user interface and we just say hey um can you create these uh this feedback form
[00:24:50] for me using the questions in the Google docs um remember to make mark each question as mandatory and just to give codeex
[00:25:00] a bit of a I mean just to make things for exposition purposes what we're using here is the Chrome extension which is slightly similar to computer use so that's this is computer use but
[00:25:10] here it's directly controlling a specific application which is Chrome so we're going to fire that off and we're going to see very soon another cursor come up so I'm going to put this two side by side over
[00:25:20] here and you would see codeex thinking about the task it realizes hey I have the question form questions already then it still needs to drive the live tab to actually create it
[00:25:30] and again like what we saw earlier it's going to sort of start pressing buttons so let's just wait for a bit to see the first button get pressed and then we'll swap back to the slides in a bit so
[00:25:40] ah there it is you see it again my cursor is here and then you see the blue ones here so you can continue to go do different tasks let's say like maybe I'm interested to learn something about the codeex repo we were talking
[00:25:50] about memories so I can just like ask hey um can I configure the model that's used for memories in codecs and what's the config uh term I need to change
[00:26:01] so you see while you're continuing to do other tasks codeex in the background is sort of doing the button pressing for you and we'll fire that off so that's computer use and
[00:26:10] there are like different flavors of it like you know how maybe you know your favorite dishes come in different flavors and I'll let Charlie just really give a nice summary of what where the different
[00:26:20] flavors are yeah at this point there's there's like mentioned a few different ways that Codex can start controlling the applications that you're using um
[00:26:30] and it's kind of important to understand you know when you should reach for each one the three that we currently have today are computer use which you saw uh the Chrome extension which you also saw uh and the inapp browser
[00:26:40] which I think we did not demo um the inapp browser why don't I start there is a feature where in the Codex app you know it has it the ability to open uh a browser tab on the side just like you would kind of a
[00:26:50] normal um you know desktop coding editor these days uh but in addition to just opening and rendering web pages uh Codex has really deep hooks into that browser engine
[00:27:00] uh deeper than it has at the Chrome extension um and so as a result uh I think the inapp browser is really great for when you're building local web applications and you want to do a lot of deep testing
[00:27:10] um on the interaction design on how it's rendering because Codex can see much further into the uh into the the layout at that point but going back to the two that we talked about today
[00:27:20] um we have computer use right which is great for um I mean anything on your on your laptop or your computer um but it really shines when you have applications that otherwise
[00:27:30] don't have a programmatic interface to them right um it's great if it's a web app and you can reverse engineer the API calls but you know there's a lot of desktop software out there there's a lot of legacy software
[00:27:40] out there which doesn't easily expose that kind of interface to an agent and so if you just need C codeex to drive the app in the same way that you a human being would computer use is really
[00:27:50] incredible and kind of unlike anything else that that I've tried it it to this day it's still just so magical to watch those little cursors fly around um then there's the Chrome extension uh which is
[00:28:00] your sign-in browser and I think that is the most useful for when you need to hand off um state or authorization to the agent so I think we've all you know probably run into the issue where
[00:28:10] we want to build an agent to go and you know use the worldwide web the exact same way that we do and the first thing that it immediately runs into is like "Oops I can't log into your Gmail account." Um and worse than that
[00:28:20] like Google has detected I'm on a headless Chromium and it's just sending me this infinite capture loop right uh and so the Chrome extension allows codeex with your permission to go and read from certain websites as
[00:28:30] you uh and borrow your credentials so that you don't have to worry about the authentication step as you're building cool um so that's Codex
[00:28:40] take action and then next we're going to move on to collaborating on complex tasks so this one's a really fun one so I think people have really talked about how Codex
[00:28:50] is really good at like complex refactors longunning tasks and in the sort of next 15 to 20 minutes I want to share some tips on how you can sort of work
[00:29:00] best with codecs on these complex tasks so it's going to be a bit hard to like kick off a 20our longrunning task and we're all just going to sit here enjoy lunch dinner and breakfast
[00:29:10] so I started off some tasks the night before and they're like four different tasks each covering a slightly different flavor so this one it's still running for like 15
[00:29:20] hours it's running on my remote uh uh instance you can see at the bottom here I'm running a goal it's been running for 15 hours 30 minutes and
[00:29:30] 55 seconds so I got to scroll scroll scroll and here I am right at the top so it's a bit of like a green field project i want to build a live Q&A site uh it's going to be
[00:29:40] in a room for like 400 people there's like a admin view there's a participant view there is a onstage view and then like I describe oh maybe the admin can
[00:29:50] do like AI generated tags there's a moderation features on the stage view there's a 16x9 uh run every application through our moderation API make the experience feel
[00:30:00] like something OpenAI would launch so on and so forth uh here I'm being particularly prosaic in the prompt for exposition purposes you could just ramble to codeex as well and it'll get it'll get the job done
[00:30:10] but here just like exposition purposes I know people are excited to take photos this is like an example of how you're being clear i think one misconception these days is like people always
[00:30:20] ask does prompt engineering matter in so far as the instructions are clear it still matters like I can't read your mind codex can't read your mind so you just need to tell Codex very
[00:30:30] clearly what you want but it's prompt engineering where you see as oh I got to use this magic phrase i don't think we're in that state anymore reasoning models are really intelligent and they sort of the real thing is
[00:30:40] about context so actually goes back to our first step giving context clearly so how I wrote this prompt was I was just talking to Codex i was I was yapping it on yapping to it on the phone i just hey Codex can like polish
[00:30:50] this prompt so I can show it on stage so yeah it's building this thing and I'm using like a few different things like convex there's a a plugin for convex that helps to do uh real-time interactions going
[00:31:00] to deploy in a cell and of course the open AAI uh plugin and all right the feedback form is done so that very nicely came up and yeah that's one example so it's like a green
[00:31:10] field project but you know not everything is like you're going to start from scratch so here's another example that ran for uh 5 hours and 57 seconds so here's
[00:31:20] an open source repo for a form builder and I wondered hey could I like repurpose this and build it internally in sites so maybe you don't want to buy SAS it's a small team of like seven of you you want to
[00:31:30] just have a internal form builder you want to use the chat GPT authentication that comes with these sites to sort of ensure that only people within your team use it and then you got to let Codex sort of
[00:31:40] build it and I I will show you an example what that looks like later then the last example of a long-running task that was running this one ran for uh let's see I think 7 hours
[00:31:50] 1 minute and 40 seconds so it's like some uh gradu uh research papers from my graduate school days uh it was like written in like Julia then I think like an R and I was like hey
[00:32:00] can I like write a Python package with a Russ backend and then I told Codex again I gave some constraints I don't want to use dynamic programming you got to use like some heruristics and then codex read
[00:32:10] the papers and did it so those are the three longrunning tasks and I want to like give some examples and some of the best practices that come with it so in one of these for example
[00:32:20] what I told Codex was this over here you can define a goal so there is actually a skill in the openi skills repo called define goal and I
[00:32:30] told codex hey don't create one goal create a series of goals and put it in a goals.mmuckdown file again it's just very arbitrary but it's just a collection of files that you sort of see and you can can inspect it
[00:32:40] and then create a dashboard progress dashboard.html so you can go back to it and see what's going on because in this seven hours you don't really know what's going on you want to have some some way to like see
[00:32:50] what's happening and rather than having this one thread do all the work it's actually spawning new threads so if we go to the see I've pinned the project but if we go to the
[00:33:00] the thread but if we go to the project you'll see it's it's spun many other threads so for example at different milestones it ran code review and then it also ran a goal audit
[00:33:10] so it's seeing like hey are you on track there's this initial thing you talked about like goals mount down are you deviating from it if it is then it will nudge back the main thread hey remember
[00:33:20] this or do we need to rethink the plan and so forth so it ran at different times that's why there's like different milestones M2 M3A and so forth uh there's another example here with
[00:33:30] like the live Q&A site uh this is still running so this is running on a remote session so it's like my gaps remote and I want to like do testing so what I told Codex
[00:33:40] is that hey you can spawn a local thread on my machine and use the Chrome extension to then inspect it so you would see for example this is a thread that came and you would see it says here
[00:33:50] send by codeex from another thread so the remote thread can communicate with the local thread and says hey you got to do click ops you got to do browser you got to do QA testing then the local thread did
[00:34:00] all the QA testing and it send the results back to the remote thread so that's another thing that's uh worth uh thinking about for these longunning tasks and let's see what else we
[00:34:10] can call out here in the long running tasks ah communication so one other way of thinking about this is that maybe you could just ask codeex to send you Slack messages
[00:34:20] so here I have a few demos so I was building a live Q&A site and without having to set up additional infrastructure you can just use the Slack plugin and just say "Hey um reply
[00:34:30] to this thread and give me like a summary of what's done what's not yet done and are there any blockers?" Because sometimes there are blockers maybe there's like a authentication issue there's an API key that you need to give
[00:34:40] to Codeex and so forth so I asked Codex to speak to me and over the weekend like on Sunday while I was out with my friends I was just regularly checking is there anything I can help unblock Codex for these different tasks
[00:34:50] um let's just give some screenshots of what that process looked like so just take a look at it so another nice feature with codeex
[00:35:00] is that while you have the main thread so right here in you see in the screenshot on the right left is the main thread on the right you can start a site thread so
[00:35:10] you literally see here and say let's focus on signing in with chat GPD first i want to sleep soon i assume you need me to do that because I know like okay I think Codex needs probably some help with that because I'm running
[00:35:20] a building a new instance on the app server a new user interface so it needs to get some credentials so it needs to know where my credentials are and it says okay actually the credentials are already here so okay update
[00:35:30] the main thread so you can use the site thread to update the main thread so let's do an example of that live as well so here this one is still running you could just do slash
[00:35:40] site and it creates a site thread and you can just ask codeex like what's going on so maybe we just ask it takes a while this I think due to the network but let's say uh hey um
[00:35:50] what's going on can you list like uh what you've done so far maybe in the last hour what do you plan to do next is there anything I can do to unblock you and then from this when you get the agent tells what's going to
[00:36:00] do next you can also get a sense of like what maybe it's like on the wrong wrong track then you can sort of tell codex hey maybe you don't want to do that we should do this instead then the site thread can communicate with the main thread
[00:36:10] so that's a pretty nice uh feature it's worth noting with side threads those are ephemeral so if there is any context that you want to keep longterm in your project make sure you're communicating that back to the main thread because they
[00:36:20] will get stale after a while uh here's another example where what we were doing earlier was a site thread talking to the main thread this example
[00:36:30] is where two different main threads are talking to each other specifically on the right uh the left side um we have uh codecs saying
[00:36:40] test spawning a local thread in the local form builder project if it succeeds make that the default location for all local future local threats especially for Chrome or end to end
[00:36:50] testing so again on the what's happening here is that it's running on the remote service but so it doesn't have access to my chrome chrome browser then it send a message to the local host
[00:37:00] and then it can then from there uh see uh chrome appears to be installed and then from there it can do the testing with chrome so there you can get the remote session to work with the local session
[00:37:10] and this was the test that it did so while it's working in the cloud locally on my laptop like me at 3:00 a.m while sleeping Codex opened Chrome it went through the form building flow
[00:37:20] and it created a form end to end sub aents are also a particularly helpful thing in these longunning tasks because you want to make sure context is well separated uh
[00:37:30] agents sort of focus on different tasks and here's one nice example so it was building a application and I just like took a peek at it and I just
[00:37:40] not necessarily best practice i just sent it to the main thread saying not very good yeah and then Codex said yeah agreed that's technically cleaner but it's still a bad chat
[00:37:50] interface and you notice here what it did was that it messaged the sub agent so the sub agent was already previously spawned but then the main agent messaged the sub aent and you would see this the message over here
[00:38:00] so for example it says this so it sent it and says update your verification task with this new user screenshot and directive so there you have the sort of inter agent communication
[00:38:11] uh so this was that what it did thereafter so it did its own tests because I sent a screenshot with the messages flushed to the bottom i didn't want that so then Codex
[00:38:20] did its own test and it says uh send retroex visible okay in one short sentence and it sent it so CEX itself did its own QA testing to sort of verify my feedback
[00:38:31] um and this is an example for the live QA where the main thread was spawning different other site threads for example the audit of the goal the code
[00:38:40] review but also doing that communication back to Slack so this thread over here where it says provide slack thread URL that's over here where I was providing all these updates so a separate sort of
[00:38:50] session was managing that we earlier talked about goal and here is a dashboard that the codex created for the goal so you would see it has all these different milestones
[00:39:00] what's been completed what's active what's yet to be started and then the dashboard also gave me a sense of like what the different threads are doing like oh this thread is the main orchestrator
[00:39:10] there's a communication thread there's one thread doing like visual UX there's one doing like the managing the app server protocol and so forth and even like creates it into
[00:39:20] like more conceptual work streams like one workstream on off one workstream on testing one workstream on UI polish but throughout the night sometimes codeex
[00:39:30] does get blocked so then with the example of convex in versel it said oh um I I marked it as blocked because the critical path it didn't have the authentication didn't have like the identity to
[00:39:40] access these external services but still I did everything I could up till that point so it said it was blocked so it will come up in the UI and then I just selected it and I say add to
[00:39:50] site chat and it says can you please explain what's going on because I just woke up like I I didn't have context of what's going on but Codex is telling me he was blocked so I'm trying to get Codex to to catch me up to speed
[00:40:01] so here it's like saying explain step by step what I can do to unblock you here so it gave me different options how I can give the code VLE details the convex details
[00:40:10] and then I sort of did it so here it I sort of I selected it and say do that so then the site thread told the main thread to sort of create the CLI
[00:40:20] login flow and I'll just click it over here and I'll be able to then authenticate and give vers uh codeex which again is running on a remote instance access and the right permissions to manage
[00:40:30] my versel project then in the case of convex there's a deployment key so I was like hey I'm not going to paste that into the chat so I asked Codex give me a secure way to do it then it gave me this
[00:40:40] like bash code that I could just paste it in and I could then set the key into the remote environment so that was like a way where you could collaborate with Codex in a remote instance do different testing
[00:40:50] managing permissions and so forth um so let's see what they actually built from this entire process so let's look at a site builder site one so this is it the internal
[00:41:00] form builder so to recap again there's an existing repo where of a form builder but I want to like customize it for like maybe my internal team we're like maybe five of us
[00:41:10] i don't want to spend money on SAS so we can build our own form builder so it creates a new draft you could call it like AI engineers uh workshop hello
[00:41:20] and then just say like yeah I should I should ask the Chrome extension to do this but you know for exposition purposes okay and you can like preview the form and
[00:41:30] then you can sort of share it thereafter you can like copy publish the link then there'll be a sharable link you open the link and then someone else in your team can fill it in and
[00:41:40] again because this is hosted on sites only people that have access to your chat GPT workspace can then access this form so that's really nice yeah then you can see all the responses and so forth so this
[00:41:50] was again what we did so to summarize on the complex task we had three different projects one was a machine learning one where I wanted to reimplement a
[00:42:00] package with a Rust back end one was to take a existing uh to build from scratch like a green field project a live Q&A site and the third was
[00:42:10] to take an existing open source project and customize it for my sort of needs and codex was able to sort of get it done in those cases so underlying this are a few
[00:42:20] sort of uh concepts and primitives here let's go back to the slides so the first thing is compaction
[00:42:30] you saw how codex worked for seven hours it worked for 5 hours it worked for like right now I think the other one is like 12 hours and many times it's compacting its context window this is
[00:42:40] not a new technology in November 19 when we released GPT 5.1 Codex Max yes the name was GPT 5.1 Codex Max we natively
[00:42:50] train the model on multiple uh context windows through a process called compaction and that's what lets Codex be really good at it um some examples of what people
[00:43:00] have said about compaction to quote did open AI basically solve compaction I pretty much never had issue with 5.5 and codecs across ultra long threads spanning many
[00:43:10] compactions uh this individual from Japan said like in fact codeex has strong compaction so even if you make a lot a lot in the same thread it's less likely to forget
[00:43:20] and in that sense because it only remembers the good stuff there's some token efficiency to that I suppose and as always people think it's pretty quoted i'll let uh Charlie
[00:43:30] share a bit more about like specific uh primitives and concepts that enable this such as goal yeah thanks Gabe so as you saw we we have a goal that's already
[00:43:40] been running for 15 hours and uh I think you know goal is is one of these primitives that um is incredibly powerful if you can use it in the right way uh one of the biggest things that I tell people
[00:43:50] who are just trying it out for the first time is be really specific with the criteria that you're giving the model to to know when it's done um and specifically you want that criteria to be as
[00:44:00] verifiable as possible uh sometimes I do feel a little bit like goal is is kind of like a genie in the sense that when it works well it is insanely magical uh and when it doesn't
[00:44:10] sometimes I feel like I've entered into a monkeykey's paw type situation where you know it has done the thing technically that I asked it to do but like very much not in the way that I was expecting um so it
[00:44:20] when you give it a task it'll run off it'll keep evaluating itself against the success criteria against the verifiable criteria that you've given it um and at each turn it'll check hey did this actually
[00:44:30] complete um and if not should I keep going right um there are quite a lot of use cases uh for very large projects in this way um you know Tama as you can see used a SLGO
[00:44:40] that was running for 40 hours uh that did a reimplementation of Doom in native Swift code um if that's the type of thing that that you want to give a shot um but also
[00:44:50] things like code migrations large refactors uh retrying loops uh experiments and you know like games or or full oneshotting apps with fairly detailed specs
[00:45:00] um I think goal is is pretty incredible uh we've also got sub aents which we uh saw a little bit of a preview of here right sub aents in codeex
[00:45:10] um you know by default will get used out of the box you can tell tell the model hey uh you know think about delegating to sub agents here um but you can also customize them so
[00:45:20] if you want if you know you have a sub agent that should be your um you know code reviewer right you can have a specific prompt set of developer instructions here um if
[00:45:30] you know you want that code reviewer to just be focused on um like just be a lightweight model so that it runs quickly or if you want it to be a much more intelligent model so that it's very thorough you
[00:45:40] can customize that in its own uh sub aents.totml file um and you can give these names you can say oh go you know check with the code reviewer go check with the docs researcher um in order to to
[00:45:50] implement right sub aents uh can work in tandem with uh thread-to-thread handoff in codec so um thread to thread is is quite new i think we just released it in the
[00:46:00] last week yeah um and so uh that's just an even higher level of abstraction um and the way that I think about balancing them is um when the
[00:46:11] the delegation of work needs to be visible to you the user versus when it just needs to be visible to the model so sub aents we started with because I think that
[00:46:20] is when the work you know primarily needs to be visible to the model um if you want to delegate you know some uh like a subcontractor you know I don't really care what they're talking about i just want to make sure that the work
[00:46:30] comes back good sub aents are a great fit and the model is great at figuring out when it should be um handing off into sub aents uh it also keeps the the context separate i think unlike you
[00:46:40] know a lot of other tools that um we've we've brought to codeex to help keep context windows efficient um sub agents are one where uh you know you're keeping the context separate and the mo the
[00:46:50] the models are communicating with each other thread to thread handoff is useful for when you still want to be in the loop and you still want to be able to like look at everything that's happening um and perhaps even larger than that you are mentally thinking
[00:47:00] about separating these two uh these two threads right so um one example is over the weekend I was working on a game um and I had a creative director thread
[00:47:10] right i could have used a sub agent and that would have worked fine but I wanted to see all of the different things that were happening and I I didn't want it to just be delegated into the ether via sub agents so with the creative
[00:47:20] director thread I opened up um different threads one to work on the art direction one to work on the music one to polish the animations one to figure out the game mechanics and I was using
[00:47:30] those um and I told them in the agents MD file when you're done go and check with the creative director thread which I'd given a bunch of extra context on you know the look and feel I
[00:47:40] wanted for the game go check with the creative director and get sign off before you consider this task done right uh and they all did so that you know it was actually really interesting to watch the threads
[00:47:50] just constantly sending messages to each other back and forth as they worked on the game uh we didn't quite show it here but we also have hooks in the Codex
[00:48:00] app um if you want to set up your own hooks you can do so in your config.toml file uh in your codeex home directory um these are really great for when you want to start introducing
[00:48:10] uh deterministic behavior at specific checkpoints in your software development life cycle or in your just you know general uh development life cycle so I think in these cases
[00:48:20] you might use hooks to do things like um you know send your conversation to a logging engine right um you might want to scan inputs or outputs i think there's quite a lot of security
[00:48:30] use cases for hooks right before Codeex takes a specific action maybe you want to look at the prompts and figure out hey have we accidentally pasted an API key that's that's going to go somewhere um or
[00:48:40] before it takes an action to call a tool hey is this tool you know on like not on our approved white list or something that we need to be extra sensitive about when calling the tool to evaluate if it's if
[00:48:50] it's safe to use um and we can also do custom validation checks as well when the turn stops these days you know you can tell the agency MD hey go and use the the llinter right
[00:49:00] before you consider the work done to check your work um and it's really good about doing that but if there are things that are a little bit more sophisticated or a little bit more complex that you want to do to validate the output uh you can use hooks
[00:49:10] to to take care of that as well um you know I find that when building more and more complex projects some of the most important things are figuring out like I've said the verification criteria or the success criteria
[00:49:20] you want to give the model as many boundaries as it can as you can and let it fill in the lines um in accordance with like the boundaries that you've given it
[00:49:31] cool um and that brings us to working over time thanks Charlie so
[00:49:40] just to quickly share on hooks uh slipped to my mind as well so we have the OpenAI agents SDK and there's actually a quick example of hooks right over there so if you go to settings
[00:49:50] all the hooks are sort of there and you would see the hook for the agents SDK repo and here it's sort of doing at the every end of its turn a Python script to just tidy the
[00:50:00] repo so again there like some of these housekeeping that maybe you want the language model to do you can run it deterministically with a hook and hooks become particularly useful with longunning tasks because
[00:50:10] there is that trade-off you're giving the agent more autonomy it's going to work off work longer and longer without your supervision or abstracted supervision and to that to that end hooks become
[00:50:20] useful in getting the guardrail so on working over time what we're trying to show here is that now we sort of collaborated codecs we have some of the power tool power
[00:50:30] user tools like computer use how can we like sitch this all together and let you know codeex work on its own i mean for exposition purpose here we are like prompting and like being more
[00:50:40] methodical but in reality you can just like let codeex work on it like with thread handoffs in practice I could have all my demos in one thread and just ask that thread to segregate
[00:50:50] to separate it and send it and delegate it to the various threads so here's one quick example of a automation so right now you notice like on my uh screen
[00:51:00] over here that these like blue orbs so this is just showing that it's a remote host and maybe you want to create one so we have a nice plugin here with the digital ocean plugin which we just
[00:51:10] uh released last week and then you saw do it you can just try it in chat i'm just going to like fire it off as well and what it's going to do is going to like provision this infrastructure
[00:51:20] it's going to take some time and I'm not going to like stand here and look for for it to provision this infrastructure uh and Codex is not going to like just keep um like waiting what it's going to do
[00:51:30] is create a heartbeat automation so it's going to like monitor and so forth so it says yes and let's just show in the spirit of this being a cooking show an example that was already done
[00:51:40] so here provision a digital ocean droplet okay yes and then it created the automation here i set a codeex heartbeat to resume this track in about 5 minutes
[00:51:50] so it's going to keep tracking every 5 minutes is it ready is it ready is it ready is it ready and once it's ready it will take the next step so in this case it did it so okay the droplet's
[00:52:00] ready and it even gave a nice link so if you click this link it's a deep link it's a link like a deep link to the settings page within the Codex app which automatically sets up the
[00:52:10] SSH instance for you so you just need to press it and then it'll preconfigure everything it knows where it will create the SSH key for you if necessary and so forth so that's nice and you can
[00:52:20] extend this to other parts of like say the software development life cycle uh maybe you're building something you need to deploy you have a pipeline that triggers event based and it takes time so you can get codeex to like run
[00:52:30] every 5 minutes every 10 minutes check is it ready is it ready is it ready and maybe depending on the event then it sort of spawns different tasks and so forth so that's a heartbeat automation it runs within
[00:52:40] the thread but we can also do automations that sort of spawn new threads uh so one example of this so right now I have actually
[00:52:50] the Slack channel so see if it's up so remember the Mac OS translation app so in the last say
[00:53:01] 45 minutes we had a bunch of users all called Gabriela and they've been using it they've been giving a lot of feedback on the translation app for example
[00:53:10] oh the screen feels focused i can tell where to start so it's positive is there a way to do a quick sound check before the audience sees caption so so there's a lot of feedback people are giving feedback
[00:53:20] and I want to like you know give this feedback the attention it deserves so I want to create an automation to do that so just make sure we are in I'm just going to close this since we don't need it
[00:53:30] already over here we create a new thread and then I'm just going to like do a appshot
[00:53:40] um every half an hour can you just like look at the comments and uh suggestions in this channel and reply to them uh I think there'll be like a few categories there's one
[00:53:50] category where it's like compliments there's one category where it's a bug report there's one category where it's a feature request uh so forth let me just like fire that off
[00:54:00] so it's going to create an automation and I I just sent it but I realized oh wait um if it's a feature request or a bug fix I want to do something different so I'm going to like steer this
[00:54:11] oh um if it's a uh bug fix or feature request can you also then like spin a new thread in a work tree and actually address that and then open
[00:54:20] a PR and then like request Dom to review it and then so forth and ask Dom to like approve it within like 24 hours if not just keep reminding him so yeah it's it's it's a
[00:54:30] comical example but here it's where I'm try I what I was first doing was steering so I'm going to I don't have to wait for codeex to finish i can sort of steer it midway and what I'm
[00:54:40] trying to do is in addition to all this feedback and classifying it if it's a it's a bug report if it's something that uh we can fix codex would then sort of spawn a thread so we're putting all these primitives
[00:54:50] together the automation the plug-in which can can read slack the fact that one codex thread can communicate with other codex threads and even create work tree threads and so forth so imagine then
[00:55:00] you wake up and this is a bit like that software factory where all the PRs are ready then you can even add additional comp layers to it where it's all this review you build a test version you
[00:55:10] send it to someone they test it and then they give the thumbs up then it's good to go that feedback gets fed back to the PR then the PR reviewer sees all this holistically so yeah there's a lot of it you can chain together to build
[00:55:20] that automation so then every half an hour it would do this and it will find DOM as well in the uh channel so you
[00:55:30] we were talking earlier about how we've actually been running a automation in the background and let's find that so let's see here it is so
[00:55:40] earlier while everyone was coming into the room I was asking Codex can you run an automation every five minutes taking a screenshot of what's happening on screen the Google Chrome uh Google
[00:55:50] drive presentation we only have 16 minutes and I'm asking Codex to estimate to what extent are we going to overrun so right now it's at checkpoint 13 it's seeing if the demo is there it's
[00:56:00] flashing 12 uh 10 12 and so forth so Codex is doing its own assessment of like to what extent are we going to finish on time so it's a bit of a meta example of how you can use automations and chain together other tools
[00:56:10] like in this case the Chrome extension it looks like it's telling us we might be a little bit behind the ball here yeah it's it's a you know it is what it is so automations have been really useful in my
[00:56:20] personal life to extent really like getting a lot of things done uh some automations that may be useful too uh one automation you can run maybe every Friday you ask Codex to look at all your
[00:56:30] conversation threads and see are there skills that you could improve are there like things you could add to the agents markdown or are there skills you could just remove maybe skills that you haven't been using
[00:56:40] a second automation or approach that may be useful maybe you're using automations to draft email replies you can have one automation that drafts the email reply but you can run a second automation that
[00:56:50] sort of cross validates against the eventual reply you sent because that is the ground truth then it updates like a markdown file with the best practices tips and so forth and
[00:57:00] in that regard the email drafting automation can get better over time so um I'll let uh Charlie just recap what automations are and share a bit more about the app
[00:57:10] server as well our final step cool uh so I think yeah automations uh there's two types two types of automations right um I think
[00:57:20] the more powerful one these days tends to be the inapp or inthread heartbeat automations and so those just live in a single thread they run on a timer um they you know keep going over and over until they're they're
[00:57:30] done um these I find like have just almost unlimited use cases uh me person Gabe shared some of his i think me personally um I feel like I'm drowning in Slack and email and
[00:57:40] linear notifications every day uh so I have an automation that just sort of uh goes through and checks the latest updates from you know all the sources that might need my attention i have a local Obsidian
[00:57:50] uh vault and so it's just constantly updating my daily notes it's constantly updating my uh notes on different work streams and it's keeping a lot of context there and that way I can just pull from that later if I say "Hey
[00:58:00] you know what's going on with the latest uh AI engineer world's fair talk?" Like you know how far are we on the demos how far are we on the notes and then I can just Codex can just quickly tell me here's what's happened since the last time you checked
[00:58:10] in uh but automations can also live in a new thread if you set them up in the Codex app uh under scheduled the scheduled page um you can have them spin out in their own thread as
[00:58:20] well um and then that's useful if you just want to say "Look every week I want you to do a recap of what all of my direct reports have been doing or I want you to look at all of the analytics from this uh
[00:58:30] system and then we're just going to do a one-time look together and then I'm going to archive the thread and not worry about it again." Uh I think last but not least we've got embedding codecs
[00:58:40] anywhere um and so I think we're for this one uh I want to talk a little bit about the app server protocol right which is um the core protocol that underpins
[00:58:50] the Codex app the Codex CLI uh the Codex VS code extension um the app server is basically uh what allows all of these services to talk
[00:59:00] with the main codeex harness right um and it's integrating all of the tool calls and the plugins and the context compaction that you know and love um we have you know built
[00:59:10] a lot of the components of the Codex ecosystem to be open source because uh we really want to encourage developers to build wherever you are and for whatever use case that that you have and so to
[00:59:20] that extent um you know if you're not aware you can embed codecs into your product using app server uh I think this brings a lot of the uh power of codecs directly to you
[00:59:30] um and it brings the ability for your users to uh use their chat GBT subscription and perhaps more importantly use their chat GBT token budget uh to power the products that you're building
[00:59:41] um and like I said it has all the same underlying features that we've been demoing you know compaction steering the ones that need to live on your computer like computer use are are you know not going to be there but
[00:59:50] for everything that exists in the core uh you know agent harness we've got that in the app server so as a quick demo of that so
[01:00:00] there was a fourth longrunning task that I kicked off last night it was actually to build my own user interface for codeex with the app server called Retroex so it's been working for
[01:00:10] a while i think there are different tasks I worked with it and this is sort of the work in progress retroex it's using the app server uh let's just okay zoom in then optimize
[01:00:20] it for the stage but yeah you can like choose the model 5.5.4 mini the reasoning effort so I told like oh make it a bit funky when you change the reasoning effort so at low there's like a small glitter
[01:00:30] at medium the color changes you think high and extra high it's like woo a bit more so you could just like simply say like uh hello and let's see this
[01:00:40] is in retroex going to send hello and then allow access it's going to run and it's going to reply back hello and what's nice and to just prove that it's all running on the same
[01:00:50] app server is that if we go to the Codex app in the same project uh retroex you should see that over here let's see
[01:01:05] yeah it should we can change the threads I believe but yeah that's an example of how you can build it's it's
[01:01:10] a trivial example of building a funky user interface but let's say you want to build agents on the cloud you want to manage different agent providers uh you're considering in a large organization your different
[01:01:20] sort of providers you're using and you want to build a unified layer the app server is a useful way for you to integrate it into your own platforms and because it's open source if you go to you get clone
[01:01:30] openai/codex you can just ask codeex about codeex you could just say like uh hey can you tell me more about the codeex app server and then you can fire it off
[01:01:40] and you can start building your own applications or integrations from there immediately so that's the app server And we have a nice blog post talking about it and there
[01:01:50] have been more engineering blog posts about like our Windows sandbox first of its kind how we built the agent loop amazing stuff and it's a good reference point also like if you're AI engineer seeing
[01:02:00] the codeex repo it's a great source and we'll have uh further talks in the subsequent days about this so I'll let Charlie share some closing thoughts after seeing this entire cooking show
[01:02:13] uh thanks Gabe and thanks everybody again for being here i think um hopefully you've learned a bit today about how you can use Codex to kind of level up your
[01:02:20] workflows some of the co closing thoughts that I want to end on here are you know questions that I repeatedly ask myself as I'm trying to get to the frontier of what Codex can do right um
[01:02:30] they start pretty simple just by asking have I tried asking Codex to do it right um I think like one of the things around the office that we say uh more frequently than ever now is have you asked
[01:02:40] Codex um but I think as you evolve that workflow right you want to go from just asking in individual turns to building loops right we've all heard about loop maxing that is the new thing um
[01:02:50] and I think we want to think about how does that how does that work right like what is it that the loop needs to be checking at each turn right um as you go down this path there's going to be additional questions like okay
[01:03:00] you know as it's progressing how how like what blocked Codeex from actually getting to the answer right um was there context that it needed were there permissions that it needed
[01:03:10] are there ways to build that context into repeatable tools like skills or plugins that Codex can use the next time it runs into this problem um how do I start scaling kind
[01:03:20] of from one agent to many right like as you think about the work is there ways that you could be prompting Codex to implicitly delegate the structure of the things that you are building um or to start orchestrating
[01:03:30] across multiple threads to have different Codex instances communicating with each other and then ultimately uh you know if you take a step back and ask the question okay why does this process need a human
[01:03:40] at all right I think like as we've shown you know one thing that you might assume uh when building with codeex or when building with the open AI API is that a human needs to be involved to like
[01:03:50] go to the platform page and go get an API key and then paste it into the environment right I think like uh as we've shown with the developers plugin that is not the case anymore the plug-in itself can just go fetch the
[01:04:00] API key and set it up locally for you um and ultimately you know we do still want humans in the loop like where they need to be but uh for everything that's not that like how do we figure out how
[01:04:10] to take the human out of the process to unblock ourselves and how do we figure out how to build the machine that builds the machine right I think like it is one thing to sit with a coding agent
[01:04:20] and build a single piece of software is another thing to start zooming out and say actually I want to build a software factory right I want to build a system that um
[01:04:30] that then builds individual pieces of software on an assembly line as we Um and so a lot of these things are kind of how I start to get from um just an individual ask to
[01:04:40] something significantly bigger cool and I think with that um we are a recap of Yeah yeah good so
[01:04:50] um thanks so much for joining us today on a 9:00 a.m on a Monday it's the I hope it's a great way to kick off your uh AI engineer welfare and that's not
[01:05:00] it so tomorrow we have our opening keynote it's going to be fun do check it out we also have Jason on the developer experience team giving a talk about how he gets the most out
[01:05:10] of Codeex it's a nice foil to today's presentation about how he's using on a day-to-day basis and then he has a workshop after that where he goes through step by step like
[01:05:20] setting up the plugins doing app shots and so forth so today's session is more uh like a whirlwind tour this workshop will go through the step by steps of how to get to set
[01:05:30] yourself up for success with codecs we then have a session on uh from the harness about the harness and then sessions about voice agents charlie
[01:05:40] will be talking about that as well uh Dom will be doing a session on building on the Codex harness and then another session explaining behind the Codex harness so
[01:05:50] the first one is you build on top of it then the second one is explain the harness then lastly a session about LLM inference in production and so how we sort of do that at OpenAI
[01:06:01] so thank you for joining us and that's the end of the first segment of today's workshop where we sort of give that whirlwind tour of everything codex and hopefully
[01:06:10] you have something fun to cope with so it's time to build and to help you with that for today's session uh first things first if you've not downloaded downloaded the Codex app do give it
[01:06:20] a download and for credits so we are giving 100 USD in Codex credits and 100 USD in API credits so we'll leave leave this QR code up there's their phones
[01:06:30] up and take a photo yeah I could like appshot this and say "All right send this via email to everyone who attended but we don't have your emails." Yeah cool and I would also
[01:06:40] mention uh please stick around uh to the end of the build session um if you can we brought uh swag for everybody so at the end of the 2our mark um on
[01:06:50] your way out you can pick up a sweatshirt I believe we love to see what you're building as well yeah yeah well we will be here we will be here in the audience we've got uh opening eye staff here as well um to
[01:07:00] help unblock you or to answer any questions about uh using codecs thank you
```

