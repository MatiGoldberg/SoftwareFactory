---
id: "AIE-HOW-CODEX-WORKS"
title: "How Codex Works — Dominik Kundel, OpenAI"
speaker_org: "Dominik Kundel, OpenAI"
date: "2026-08-10"
url: "https://www.youtube.com/watch?v=shRR1e2HXMk"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P2"
duration: "20:55"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1u6L6MbwxWtckoXlye7TbZlsTvyYpSL7hoELg-sgyrtE"
---
# How Codex Works — Dominik Kundel, OpenAI

## 1\. Header

- **Exact Title:** How Codex Works — Dominik Kundel, OpenAI  
- **Speaker(s) & Organization:** Dominik Kundel, OpenAI  
- **Upload Date:** 2026-08-10 (`2026-08-10T16:00:06Z`)  
- **Length:** 20:55 (`1,255,000 ms`)  
- **URL:** [https\://www\.youtube.com/watch?v=shRR1e2HXMk](https://www.youtube.com/watch?v=shRR1e2HXMk)

## 2\. Summary

Dominik Kundel walks through the internal architecture of the OpenAI Codex agent harness, which is open source under an Apache 2 license and written in Rust. Messages flow from the UI to the harness via the App Server protocol and from the harness to LLM inference via the Responses API, both designed for an open ecosystem. To balance context size, flexibility, and prompt cacheability, Codex keeps model instructions static, marks dynamic tools (such as MCP tools) as deferred for on-demand discovery via tool search, and caps the available skills list at 2% of the context window. For actions, Codex supports asynchronous subagents and background terminals, code-execution-based browser automation using Playwright in a persistent Node REPL `[unclear]`, and file editing via a trained `apply_patch` tool paired with a shell tool inside OS-level sandboxes (Seatbelt on macOS, Bubblewrap on Linux, and a custom open-source Windows sandbox). To eliminate approval fatigue without enabling risky full-access mode, Codex uses an Auto Review subagent with read-only permissions to judge sandbox escalations against user authorization and risk taxonomies. To fix network bottlenecks exposed when GPT-5.3 Codex Spark hit 1,000 tokens per second on Cerebras, Codex introduced a stateful WebSocket mode that sends only incremental deltas instead of full conversation histories. Finally, long-horizon goals run by injecting continuation prompts until the model calls an `update_goal` tool, supported by server-side auto-compaction.

## 3\. Mechanisms

- **App Server Protocol:** Connects any UI (the official Codex app, T3 Code, RemoteCodex `[unclear]`, a Claude Code plugin, or even Doom) to the Codex harness.  
- **Responses API & Open Responses Schema:** Connects the harness to LLM inference with built-in agentic primitives (web search, image gen, tool search, `apply_patch`, WebSockets, server-side compaction), codified with partners including Ollama, LM Studio, and NVIDIA.  
- **Cache-Friendly Context Construction:** Separates predictable, static model instructions (preserving prefix cacheability) from dynamic skill lists and tool registries.  
- **Deferred Tools & Tool Search:** Available since GPT-5.4; tools (especially from MCP servers) can be marked for deferred loading so they stay out of the initial context window and are discovered via built-in or custom tool search.  
- **Skills Context Cap:** Caps the available skills list at 2% of the maximum context window, progressively trimming skill descriptions as more skills are installed.  
- **Async Subagents & Background Terminals:** `spawn_agent` creates new agent instances and `send_input` sends content, waits, or shuts them down; background terminals use the same pattern via stdin and wait calls.  
- **Code-Execution Browser/Computer Use:** Evolves past single-action-at-a-time computer use by letting the model write JavaScript (Playwright `[unclear]`) in a persistent Node REPL `[unclear]` across turns to control Chromium and scrape or navigate faster.  
- **File System Tools (`apply_patch` \+ Shell):** Models trained since GPT-5 use `apply_patch` (diff-based file edits and creation) alongside a shell tool that ships with `ripgrep` (or uses PowerShell natively on Windows).  
- **OS-Level Sandboxes:** All file system and shell actions run inside Seatbelt (macOS), Bubblewrap (Linux), or a custom open-source Windows sandbox built by OpenAI.  
- **Auto Review Subagent:** When a task escalates outside the sandbox, Codex spawns an isolated read-only subagent (which cannot spawn other subagents) and passes it the transcript, tool calls, user authorization level, and risk taxonomies to auto-approve safe actions while blocking unrequested destructive actions or data exfiltration.  
- **Stateful WebSocket Mode:** Replaces HTTP/SSE with a persistent WebSocket connection holding stateful context so each turn sends only the delta (e.g., a single tool call result) instead of resending all prior items.  
- **Goal Continuation Loop (`/goal` `[unclear]`):** The harness injects a continuation prompt containing the user's objective after turns until the model calls `update_goal` (`[unclear]`) to mark the goal achieved.  
- **Server-Side Auto-Compaction:** Triggered manually or automatically on the server side, condensing prior context into a compaction item in a format the model was trained on so performance stays consistent across hours or days.

## 4\. Numbers

- `[00:00:12]` — **"speak basically at 2x"** (speaking pace)  
- `[00:00:30]` — **"over the next 20 minutes"** (talk duration)  
- `[00:01:20]` — **"Apache 2 license"** (open-source license of Codex harness)  
- `[00:03:10]` — **"released last year"** (Responses API launch)  
- `[00:06:20]` — **"cap the available skills list at 2% of your context"** (skills context window budget)  
- `[00:06:40]` — **"since GPT 5.4"** (deferred tool loading availability)  
- `[00:07:10]` — **"three common actions"** (async actions, computer use, file system)  
- `[00:10:20]` — **"starting with GPT5"** (`apply_patch` model training)  
- `[00:15:40]` — **"GPT 5.3 Codex Spark ... at a thousand tokens per second"** (Cerebras inference speed)  
- `[00:17:10]` — **"sending like in this case for example like nine items back while for the other one we're only sending one back"** (HTTP/SSE vs. WebSocket payload size)  
- `[00:17:20]` — **"AI Engineer World's Fair in 2026"** (conference year)  
- `[00:18:50]` — **"run for hours or days at a time"** (long-horizon agent duration)  
- `[00:19:40]` — **"three things I want you to take away"** (closing summary count)

## 5\. Verbatim Quotes

- `[00:01:20]` — "the codeex harness and everything I'm showing you is actually open source uh it's MI it's Apache 2 license and the harness is written in Rust"  
- `[00:04:40]` — "the more context you have in your uh in your context um the higher it is that you have contradicting information and uh it causes confusion for the model"  
- `[00:12:30]` — "especially if you're trying to push the model through prompting to really have high agency that can be misinterpreted by the a by the agent to not match up with your expectation"  
- `[00:14:20]` — "if you ask it to delete a.get folder great if you didn't ask it to it should probably not touch that part and like completely delete your history"  
- `[00:15:50]` — "it's running on Cerebras at a thousand tokens per second so with that we realized that with all of these tool calls and the interactions inference wasn't no longer uh was no longer the bottleneck it was actually the network"  
- `[00:18:30]` — "that is the reason why you actually don't want to you know write full essays like I know a lot of you have been trying to um into your goal but instead have very concrete and verifiable um prompts so that uh it's easy to detect when things are done"  
- `[00:20:00]` — "most of the features that are standout for codecs are actually features that are exposed in the responses API"

## 6\. Failures and Limits

- **Full-access misinterpretation (`[00:12:30]`–`[00:13:10]`):** High-agency prompts in full-access mode can cause unexpected behavior, such as uploading a file to an external file share when an email tool cannot attach it, or bad shell escaping deleting too much data.  
- **Legacy computer use limits (`[00:08:12]`–`[00:08:30]`):** Early Responses API computer use only allowed one action at a time and forced developers to implement specific action shapes manually.  
- **Windows sandboxing gaps (`[00:11:20]`–`[00:11:40]`):** Existing Windows sandboxing alternatives were insufficient, forcing OpenAI to build a custom open-source Windows sandbox.  
- **Live demo server crash (`[00:16:31]`, `[00:17:40]`):** The live demo server crashed during the WebSocket/goal demonstration, requiring a switch to a hosted backup.  
- **Essay-length goals (`[00:18:30]`):** Long, vague essay prompts make it hard for the model to detect completion and call `update_goal`.

## 7\. Topics

`design`, `implementation`, `testing`, `identity/security`, `cost`, `autonomy/trust`

## 8\. Unclear / Transcription Notes

- `[00:00:50]` `I engineer works worlds fair` \-\> AI Engineer World's Fair `[unclear]`  
- `[00:01:20]` `codeex` / `codecs` \-\> Codex `[unclear]`  
- `[00:02:50]` `remoteex` \-\> RemoteCodex `[unclear]`  
- `[00:09:10]` `node ripple` \-\> Node REPL `[unclear]`  
- `[00:09:20]` `playride` \-\> Playwright `[unclear]`  
- `[00:10:40]` `rip grap` \-\> ripgrep `[unclear]`  
- `[00:14:20]` `a.get folder` \-\> `.git` folder `[unclear]`  
- `[00:17:30]` `SLG goal` \-\> `/goal` `[unclear]`  
- `[00:19:00]` `autoco compaction` \-\> auto-compaction `[unclear]`

## 9\. Full Transcript

```
[00:00:12] hi everyone uh we're going to start right on time because uh I'm going to speak basically at 2x i'm sorry I have a lot of content i'm trying to
[00:00:20] get you out here in time i want to start with a quick raise of hands so how many of you have built your own agents or are currently building your own agents perfectly you're the right audience for this
[00:00:30] um over the next 20 minutes I want to talk to you about a couple of different things that we're doing in the codeex harness that hopefully you can learn to apply to your own uh use cases or even just
[00:00:40] use the codeex harness with this in um in your own projects or at bare minimum learn what happens when you actually use codecs uh since we're at I engineer
[00:00:50] works worlds fair and we're actually on an agentic engineering track I'm gonna like stop bothering you with like how does an agent work what is an agent and instead I want
[00:01:00] to talk a bit more specifically about some key features that we have in the agent that I think are particularly interesting and are challenges you have to solve and uh so let's
[00:01:10] cover it from the lens of like what actually happens when you send off a message uh also a quick reminder if you're unaware the codeex harness and everything I'm showing
[00:01:20] you is actually open source uh it's MI it's Apache 2 license and the harness is written in Rust so feel free to either learn from it ask codeex deeper questions about what I'm
[00:01:30] covering uh or fork it and make it your own also a disclaimer before we dive deep into it this is a current state of affairs like things
[00:01:40] change so quickly um you can always refer back to asking codeex what the current state is but especially with new model releases we often release new APIs and change sort of how the harness
[00:01:50] works uh so feel free to follow along as new models come out if we want to talk about how the codeex agent works we first need to talk about what actually happens when you send
[00:02:00] off your message um namely there's two protocols that are involved with uh code uh with the codeex agent the first one is what happens when you send it off in the UI and
[00:02:10] it goes to the harness we call that the app server i talked about that yesterday so we're not going to spend too much time about it there will be a talk online that you can follow along um the second part is the responses
[00:02:20] API which is handles the communication between the harness and the inference both of these though are designed for an open ecosystem meaning if you're
[00:02:30] building your own UI you're building your own uh agent interface you can actually build on top of the codeex harness using the app server protocol we use that same
[00:02:40] app server to power the Codex app so it has really all of that functionality uh that you might expect from uh codeex as well as like we have a lot of thirdparty community projects that
[00:02:50] build on top of it including the T3 code or remoteex for example i even use that same app server to put codec into cloud code so if
[00:03:00] you're a cloud code user and you want to leverage codeex you can use that plugin and if you joined my talk yesterday you saw me using that same protocol to actually put codecs
[00:03:10] into Doom um which was a fun adventure as well i mentioned the other part is the responses API so response API was released last year as like a rethinking
[00:03:21] of the chat completions API in a more agentic world meaning um we redesigned the slightly the structure but more importantly we added a lot of like built-in
[00:03:30] capabilities are important for agents like web search image gen or other other more complex capabilities that you will see as part of this talk we also want to
[00:03:40] make sure that this is like an open ecosystem so we worked with a lot of partners including Olama LM Studio Nvidia and others to uh codify an open responses
[00:03:50] schema and have a governance buddy for that so that other uh companies and and platforms can actually build on that same responses API and you can use any responses API
[00:04:00] compatible um harness uh model provider and actually plug it into the codeex harness so that's an overview of how these protocols
[00:04:10] work we're going from the UI to the harness with the app server protocol and then from the harness to the LM inference using responses but what happens in the actual
[00:04:20] harness the first step and arguably one of the most important ones is context construction and during that we care about three things uh quite
[00:04:30] a lot the first one is size we want to make sure that you know we don't blast through your token budgets and throw in a bunch of unnecessary content but also the more context you have in your
[00:04:40] uh in your context um the higher it is that you have contradicting information and uh it causes confusion for the model the other part is flexibility we want to make
[00:04:50] sure that regardless of many or how little skills you're using you have a great experience regardless of how many plugins and MCPs you install and of course we want to make sure that
[00:05:00] things are performant and cost we know you're cost sensitive so cachability is important as well to show you this and a couple of other things I actually built this little nano codeex
[00:05:10] here um which functions the same way it's built on uh built using the same code that is on the public repo just turned into TypeScript but we can see
[00:05:20] here when we send off a message um we have a couple of different parts of the uh of the actual uh context that gets assembled and some of these
[00:05:30] are fairly standard and predictable like the model instructions um again these are open source if you actually want to read them but these are fairly structured and don't really change in size
[00:05:40] or uh like mess around with cachability but there are some parts that are harder to predict namely for example how many skills do you have available or the tool
[00:05:50] registry where uh especially if you install MCPs for example you might have additional context that is like growing as you're installing more MCPS for that reason
[00:06:00] we do two things to maintain costs the first one is or size of the context the first one is having deferred tools so uh we're marking some of these tools as deferred
[00:06:10] and that means that they're not added directly to the context window but instead are available through tool search later on um and then the other part is that for available
[00:06:20] skills we actually cap the available skills list at 2% of your context uh to like maximum context window and that means that um if
[00:06:30] it gets longer we're reducing slowly the amount of like description that we're putting in there tool search specifically is actually something that is available in the responses
[00:06:40] API so even if you're building your own harness you can leverage this since GPT 5.4 before you can mark any tool as deferred loading um and that means that these tools are
[00:06:50] only available if you're using tool search and then you can give the model either our built-in tool search tool or implement your own if you feel like you can better do that uh discovery yourself
[00:07:01] great we talked about how we're building the context but an agent really only becomes an agent if it performs actions and there's three common actions I wanted to
[00:07:10] talk about the first one is async actions things that are happening while the agent has to continue to do work computer use and then the file system for async actions
[00:07:20] a good example is sub agents where we want to be able to delegate tasks off and then have the main agent continue to do work if necessary the way
[00:07:30] that works in practice is that we give the agent a spawn agent tool which then allows the agent to create new au new agent instances and then use
[00:07:40] a send input tool to either send new content to that uh to those new newly created agents wait for an agent or shut it back down um
[00:07:50] we use that same concept actually for background terminals as well so the codeex agent has a tool to spin up a new uh background terminal and then continuously interact
[00:08:00] with it by sending new data through standard in to that new agent or wait for a specific amount of time for that agent to finish a task
[00:08:12] computer use is an interesting one because we actually introduced uh computer using the responses API last year and it was fairly limited
[00:08:20] it only allowed you to do one action at a time and um you had to basically declare that you wanted it to do computer use and from there you were up to
[00:08:30] actually implementing specifically the type of actions that were exposed to that tool this was uh great in terms of like that state uh that point in the journey
[00:08:40] of of building agents but since then we've evolved it and uh the recent models and the recent API shapes allow you to use code execution instead to actually
[00:08:50] do computer use which means that the agent can script its own interactions with the uh with whatever computer implementation you want to have you can choose the language like
[00:09:00] JavaScript or Python and you are you have a much more flexible harness in fact that's what we use for browser use um so the what happens when
[00:09:10] uh codeex uses browser use is it actually interacts with a persistent node ripple that gets persisted throughout different uh throughout the turns and then it writes
[00:09:20] JavaScript um essentially playride code to interact with that uh browser instance in the node ripple um so here's an example where
[00:09:30] on the right side we have a chromium browser and the first time um it writes some code to get the overall status and like pulls up the right tab and then
[00:09:40] on subsequent terms we can see here that it is able to like reference those new tabs pull in information and script the respective actions um to
[00:09:50] understand what actually has to be done and so that ma speeds up these actions significantly because uh codecs in browser use can actually look at for example one page
[00:10:00] understand the structure and then write a script to perform like scraping for example on subsequent pages more easily the third thing is file system interactions
[00:10:10] i think if you're using codecs or any coding agent of course you want it to be able to interact with the file system in the case of um our models all all of the recent models starting
[00:10:20] with GPT5 have been trained on the concept of an apply patch tool to do file editing which means that they're used to using that to change files by giving it a diff
[00:10:30] and then um also using that same thing to create new files and then for everything else it uses a shell tool where it will uh do file search or other
[00:10:40] file system navigation uh you will see the model naturally trying to use rip grap um since that's what what it got used to during training so we're actually
[00:10:50] in the codeex harness shipping rip grap with uh with the harness if you don't have it installed on your own on Windows we also trained the model to use PowerShell natively
[00:11:00] so if you're running it on Windows you will see it uh start writing uh PowerShell code instead one of the things you're seeing here is um the sandbox
[00:11:10] pulling in so all of the interactions that you see with the file system actually go through our sandbox layer um and on Mac OS
[00:11:20] we use seat belt for that similar to most agents and on Linux we use bubble wrap on uh Windows it's slightly different where we actually had to build our own
[00:11:30] custom um open open-source Windows sandbox it's in the same GitHub repository if you want to take a look and there's a many reasons why we had to do this
[00:11:40] and I could probably fill a whole talk about that so instead I would recommend you to actually check out the check out the article that David wrote about this um it goes into all of the other Windows alternatives
[00:11:50] and why we actually had to build our own uh sandbox there highly fascinating if you really want to nerd out about Windows internals with sandboxes
[00:12:00] though uh one of the biggest complaints is always approval fatigue um how many of you get like annoyed by approvals especially for long tasks and like have run in full
[00:12:10] access all right and I don't think the audience gets filmed so like we're going to do this again like how many of you know that like it and security really hates that you turn on full access
[00:12:20] yeah yeah I know so for that reason and um you know our own security team wanting to be happy as well um we worked on um an auto
[00:12:30] approval mode and the idea here is really to um derisk some of the like full access things because there are things that can go wrong as much as these
[00:12:40] models have gotten better especially if you're trying to push the model through prompting to really have high agency that can be misinterpreted by the a by the agent to not match up with
[00:12:50] your expectation like you asking a model to send out a file to through an email pushing it to have high agency and it realizes it can't attach the file so it uploads it to a file
[00:13:00] share um and like uses that instead or messes up some escaping and accidentally deletes too much data those things can still happen even with the models getting better
[00:13:10] and so you want to still be careful with these um full access modes and so instead we built autoreview with this goal to cover all of the things that are harder to predict
[00:13:20] that an agent might do and especially in a long run and um approve those automatically without having to escalate them to you while keeping things like
[00:13:30] uh data exfiltration outside of it the way this works is when we um kick off a task that runs into a sandbox like
[00:13:40] deleting a file in this case um the model when it tries to escalate spins up an auto review uh sub agent and
[00:13:50] uh let's see didn't do it yet there we go so it spins up an autoreview sub aent and this sub aent runs entirely separate it can't spin up other sub
[00:14:00] aents it has read permissions only um but it we're giving it a bunch of context around sort of how what what is user authorization which we'll see in a second
[00:14:10] how do things like uh risk taxonomies work how do we want it wanted to judge these things um and then eventually we give it um
[00:14:20] the transcript as well as sort of the tool calls that are actually happening and this is important because the context matters right like in some cases you want the agent to actually delete a
[00:14:30] file in other cases you don't if you ask it to or if it like is part of the project it makes sense especially like things like if you ask it to delete a.get folder great
[00:14:40] if you didn't ask it to it should probably not touch that part and like completely delete your history um and so we're giving it all of this context and ask it to
[00:14:50] then come up with um a judgment based on like the user authorization in this case it's high because we explicitly told it to delete the file um
[00:15:00] what is the impact of the deletion or like the action itself and what should we do so this could apply both to file system actions but also to network calls for example where
[00:15:10] like curling Google to see if if the internet works is fine but maybe not uploading a file for example this is a gross oversimplification
[00:15:20] of all the thoughts and uh work that went into this by engineers and and the research team so if you do want to learn more about it check out the autoreview um
[00:15:30] blog post that we wrote the next thing I wanted to talk about is speed um because agents can do a lot of tool calls and while we're doing a
[00:15:40] lot of work on speeding up inference it's only part of the equation we noticed this when we uh launched GPT 5.3 Codex Spark uh and it's
[00:15:50] running on Cerebras at a thousand tokens per second so with that we realized that with all of these tool calls and the interactions inference wasn't no longer uh was no longer the bottleneck
[00:16:00] it was actually the network so for that reason we introduced websocket mode which means that the responses API doesn't run through serverside events and HTTP but
[00:16:10] instead uses web uses a persistent websocket connection which allows us to save both on network overhead but also provides stateful context
[00:16:20] which means we only have to send the data that actually changed so for example if there's a tool call we only send back the result of the tool call rather than sending all of the items back
[00:16:31] so in practice oh great in this case my demo server crashed um let me see if I have a backup
[00:16:40] here um oh spoiling the rest of the demo nope um
[00:16:50] all right um in practice you will see that it's going to send um one like it's going to send only one item after another oh wait sorry I've pressed the
[00:17:00] wrong button for this one there you go here's the backup um so it's going to only send like one item after another rather than sending like in this case for example
[00:17:10] like nine items back um while for the other one we're only sending one back and so over time this actually speeds up things quite significantly
[00:17:20] um and can have a pretty drastic impact on the performance all right we're at AI Engineer World's Fair in 2026 the only thing like I have to
[00:17:30] talk legally about is loops u so we're briefly going to talk about it um specifically SLG goal because I got the questions a couple of times during this event how does this actually work
[00:17:40] um and of course since the demo server crashed which also shows that that was real data uh
[00:17:50] we're gonna show you the demo here this is a hosted demo by the way so you'll be able to replay this afterwards um but basically what happens is in this
[00:18:00] case we're having it try to guess a number and it's only achieving that goal when it's actually done with guessing that number and while it until it's done with that
[00:18:10] um it will actually automatically the harness will inject this continuation prompt and this continuation prompt includes among other things your objective that's the goal that you set
[00:18:20] and then uh we continue to do this until the model itself calls an update plan uh update goal tool which specifies that the plan was actually
[00:18:30] or the goal was actually achieved so that is the reason why you actually don't want to you know write full essays like I know a lot of you have been
[00:18:40] trying to um into your goal but instead have very concrete and verifiable um prompts so that uh it's easy to detect
[00:18:50] when things are done the last thing I want to talk about is compaction if we have these agents run for hours or days at a time you don't want to stand there and actually approve everything
[00:19:00] all the time um and because of that we introduced uh end end of last year autoco compaction and this has been used by codec since then to automatically
[00:19:10] trigger compaction on the server side in a way that the model got trained with so that the performance stays the same um the way this works is you
[00:19:20] can either trigger this manually or automatically and it will turn your transcription into or your your previous context window into a new one that you're going to use instead on subsequent
[00:19:30] turns and it contains a compaction item that has all of the necessary information in it that you need all right to wrap things up thank you for staying
[00:19:40] with me speed running through these slides um three things I want you to take away from this uh the first one is the codeex app server and the harness are open source
[00:19:50] you can use this as a blueprint to learn how we build our agents or you can actually use it as the harness itself that you can build on top of the other part is that
[00:20:00] most of the features that are standout for codecs are actually features that are exposed in the responses API so even if you want to build your own agent you can leverage these things like tool search apply
[00:20:10] patch websockets or serverside compaction you can use this directly regardless of what harness you're using and the last thing is as models evolve keep an eye out on how
[00:20:20] we're evolving the responses API how we're evolving codecs and uh use that as a way to understand how you want to update your own agents to make make use of
[00:20:30] these new capabilities and with that thank you so much that's the link to the slides and I'll be heading down to the booth if you have any questions
```

