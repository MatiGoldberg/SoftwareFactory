---
id: "AIE-HARNESS-CLAW"
title: "Every Harness Will Become A Claw — Sam Bhagwat, Mastra"
speaker_org: "Sam Bhagwat, Co-founder & CEO, Mastra"
date: "2026-07-21"
url: "https://www.youtube.com/watch?v=8qWIPUia2O8"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P3"
duration: "15:36"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1ZUzobcLYNzDIWQP5jHtTLTareox36ow9dZdAkD2ppBc"
---
# Every Harness Will Become A Claw — Sam Bhagwat, Mastra

## 1\. Header

- **Exact Title:** Every Harness Will Become A Claw — Sam Bhagwat, Mastra  
- **Speaker(s) & Organization:** Sam Bhagwat, Co-founder & CEO, Mastra  
- **Upload Date:** 2026-07-21 (`2026-07-21T21:30:06Z`)  
- **Length:** 15:36 (`936,000 ms`)  
- **URL:** [https\://www\.youtube.com/watch?v=8qWIPUia2O8](https://www.youtube.com/watch?v=8qWIPUia2O8)

## 2\. Summary

Sam Bhagwat maps the progression of AI systems along an "agentic spectrum" from raw LLMs to agents, local harnesses, always-on cloud harnesses, and finally "claws." Moving from an agent to a harness adds durability and doggedness—running for hours or days with stream persistence, planning mode, parallel subagents, skills, background bash tasks, auto-compaction, thread resumption, and mid-turn steering. Over the preceding three months, harnesses have shifted from local machines into always-on cloud sandboxes accessible via Slack, mobile apps, and GitHub PRs. The next step—from harness to claw—adds initiative and continual learning by listening to external feeds, waking on a heartbeat, communicating over messaging channels (WhatsApp, Telegram, SMS), persisting accessible memory, running a daemon/gateway, and self-improving via automatic skill or code generation. Bhagwat dubs this "Steinberger's Law": every harness will expand until it becomes a claw, driven by users' desire for a "dopamine casino" that works overnight. Drawing a parallel to the 2010s mobile app shakeout, he predicts a late-2020s consolidation in which users only retain a few claws that deliver either high economic value or high usage frequency.

## 3\. Mechanisms

- **Agentic Spectrum:**  
  - **Agent:** Loop, tool calls, memory, task retries, context engineering, and agent state.  
  - **Local Harness:** Adds durability and doggedness—stream persistence across disconnects, planning mode, parallel subagents, TUI/slash commands, skills, dynamic agent creation, background bash tasks, auto-compaction, persisted threads, cue/steer/interrupt, and session-long tool approvals.  
  - **Cloud Harness:** Moves execution into always-on cloud sandboxes with higher parallelism, Slack/team collaboration, mobile tunneling/apps, and GitHub PR output.  
  - **Claw:** Adds initiative and continual learning—external feed/event listeners, periodic heartbeat wakeups, messaging channels (WhatsApp, Telegram, SMS), accessible persistent memory beyond raw files, a daemon/gateway for incoming/outgoing requests, and continual learning (automatic skill generation or self-modifying code).  
- **Steinberger's Law:** Every harness will expand until it becomes a claw (named after Pete Steinberger `[unclear]` / OpenClaw).

## 4\. Numbers

- `[00:00:50]` — **"over the last 18 months"** (observing agents in production)  
- `[00:01:50]` — **"over the last we'll say year to to 18 months"** (industry evolution)  
- `[00:05:10]` — **"over the last really 3 months"** (local-to-cloud harness shift)  
- `[00:08:40]` — **"for the last three months as a framework"** (analyzing OpenClaw and Hermes Agent features)  
- `[00:09:40]` — **"18 or 24 months ago"** (simple LLMs)  
- `[00:11:10]` — **"in the 2010s"** (mobile app shakeout analogy)  
- `[00:14:10]` — **"rate of change increases 3 to 4x"**  
- `[00:14:50]` — **"probably sometime in the later 2020s"** (predicted claw shakeout)

## 5\. Verbatim Quotes

- `[00:03:20]` — "durability just the sheer quality of like being able to run not for minutes but for hours or days"  
- `[00:07:00]` — "what the harness to claw transition is which is imbuing these agents imbuing these harnesses with initiative and and learning"  
- `[00:08:20]` — "we haven't figured out what the right way of doing it is yet We're still exploring you know the industry is still exploring options"  
- `[00:09:50]` — "I believe every harness will expand until it becomes a claw"  
- `[00:10:20]` — "We want this dopamine casino that we get when we put in tokens and get out code"  
- `[00:12:50]` — "it either has to be very economically valuable or has to be very frequent And if it's neither one of the two um we just forget about it"

## 6\. Failures and Limits

- **Dangerous session-long approvals (`[00:04:50]`):** Approving destructive commands like `rm -rf /` for an entire session can wipe the machine on the first invocation.  
- **Local parallelism limits (`[00:06:00]`–`[00:06:20]`):** Local machines limit how many parallel subagents can run compared to cloud sandboxes.  
- **Unsettled continual learning (`[00:08:20]`–`[00:08:30]`):** The industry still does not know the right way to implement self-improving skills or self-modifying agent code.  
- **Unguarded claw control gap (`[00:08:50]`–`[00:09:00]`):** Users want claw capabilities with "power and control" rather than simply putting an unguarded claw in a box.  
- **Upcoming claw shakeout (`[00:11:00]`, `[00:13:40]`–`[00:14:50]`):** Users only have cognitive space for 1–2 claws per category; tools that are neither frequent nor high-value will be forgotten.

## 7\. Topics

`design`, `implementation`, `code review`, `merge`, `org adoption`, `autonomy/trust`

## 8\. Unclear / Transcription Notes

- `[00:02:20]` `Whimo` \-\> Waymo `[unclear]`  
- `[00:02:10]` `Tesla S FSD` \-\> Tesla FSD `[unclear]`  
- `[00:07:50]` `Damon` \-\> daemon `[unclear]`  
- `[00:12:30]` `Thumbtac` \-\> Thumbtack `[unclear]`  
- `[00:15:00]` `Monsterra` \-\> Mastra `[unclear]`

## 9\. Full Transcript

```
[00:00:12] i'll get us started Um so long day of talks and uh how are you all feeling
[00:00:20] Cool Yeah good to see we still have some energy You know I know there's a lot of like evening events Um we've heard a lot about the present and I'm going to talk about the
[00:00:30] future Um so my talk is called every harness will become a claw Um here's a little bit about me Um I am the co-founder CEO of Mastra
[00:00:40] We are a Typescript agent framework Um I am also the author of a book that you may have gotten a copy of either outside or at a previous event Um we have seen a lot of
[00:00:50] agents running in production um over the last 18 months And I'm not I'm saying that as kind of context for and stage setting for the
[00:01:00] thoughts and ideas that I'm about to share right now Um and uh the thing that I'm going to say is is welcome to the harness era
[00:01:10] What do I mean by the harness era Um well u let's just talk about the types of harnesses that we see right now We see local harnesses Um we use them every day daily
[00:01:20] driving our our coding right Um we see cloud harnesses Um these are both products that we can purchase as well as if we work and some of these uh companies that have
[00:01:30] built their own internal coding agents that live on Slack Um and then of course we have the your friendly local uh open source frameworks that have some of these primitives
[00:01:40] and give you the the tools that you need to build your own Um and that's where we that's where we fit in Um now let's talk about where we are sort of collectively as an industry
[00:01:50] um and how things have evolved over the last we'll say year to to 18 months Um last year at at AI engineer we were talking a lot about agents We're talking
[00:02:00] about the agent loop We were talking about agents versus workflows Um so so I want to you know there's as we're thinking about um the agentic spectrum I often compare
[00:02:10] it to uh self-driving as a spectrum right there are different levels of self-driving autonomy whether that's like lane assist whether that's Tesla S FSD whether that's I I'm
[00:02:20] sitting in the back of my Whimo and there's nobody behind the steering wheel right um there are various aspects of the agentic spectrum between LLMs agents harnesses and claws
[00:02:30] and I'm going to talk about what we've seen and where we're going What makes an agent different than an LM Hopefully we mostly know this but just as a quick
[00:02:40] refresher right It's the agent loop its tool calls its memory it's the ability to retry failed tasks it's context engineering Um Dex is a close friend and an inspiration for
[00:02:50] this uh one of the inspirations for this talk Um and it's agent state right These are some things that like hey I'm running an agent in a loop and I can't just do this with a oneshot call
[00:03:00] uh to to an LLM right I didn't I've tried to make these qualities I don't not sure what the quality of taking actions is active or something so I just put action
[00:03:10] but um you know qualities here are starting to emerge when we move from an agent to a harness durability and doggedness um a friend
[00:03:20] of mine was referring to an agent that he was using and he called it dogged which I really like and I'm taking that for this talk right So durability just the sheer quality of like being able to run not for minutes but
[00:03:30] for hours or days Um you know what what what encompasses this Well sometimes it's like hey I you know I uh lost a connection in the middle of
[00:03:40] the turn and uh you know but I persisted the stream and so now I can resume from the place where I started right There's planning mode We all see this in cloud code Um parallel sub aents
[00:03:50] being able to fan out multiple tasks at the same time Uh we have more affordances with a TUI and slash commands We have skills Um we
[00:04:00] don't have to define all our agents up front but we can dynamically create them on the fly This is you know very powerful Um you can sp the the harness can spin up background bash
[00:04:10] tasks right Um it will autocompact when it runs out of the context window Uh you know these are all things we'll see when we use cloud code or codecs right
[00:04:20] Um it persists it will persist threads right You can resume a thread once that's you've like disconnected from later Um you can cue you can steer you can interrupt You're not just
[00:04:30] blocked waiting on the LM Hey I take a turn and then you take a turn I'm playing playing Civilization here and I can't take a turn until all the other civilizations are playing No I'm playing Starcraft I'm playing Age of Empires
[00:04:40] And um right Uh you know session long um tool approval So it's not just like yeah I approved this specific tool call but yeah you can run all
[00:04:50] instances of rmrf for slash right that you see in the session even though the first one will probably wipe your machine Um okay so there there's like you know
[00:05:00] there's a um there's a few steps here and I'm I'm I'm about halfway through these and then afterwards we're going to talk about what it means and this is kind of a
[00:05:10] in between step I think this is something we've seen over the last really 3 months Um and I think we're all still starting to grapple with what it means which is
[00:05:20] this movement from a local harness to a cloud harness where the harness is always on What do I mean by a harness that is always on Well
[00:05:30] you might be talking to it in Slack Maybe you're talking to it in Slack along with your colleagues right Um maybe you're each giving it instructions and
[00:05:40] has to figure out how to parse that and use user metadata Uh maybe you have a mobile app I was just uh uh you know maybe you have a mobile app Maybe it tunnels to your local um to
[00:05:50] to your local machine Some of these uh some harness mobile apps do this Um often like cool How is this running Well it's probably running in a
[00:06:00] cloud sandbox because it's maybe it's running locally in your machine and you're tunneling into it but maybe it's just running in a cloud in the cloud somewhere and it's got a bunch of sandboxes which enables more parallelism You can
[00:06:10] get more um parallel sub aents beyond what you can do on your machine This is always a trade-off and always something you get with distributed systems right You can do more in the cloud than you can do locally
[00:06:20] You have more resources It requires a different architecture It's more powerful Um and then lastly you're not creating code you know on your just on your local machine or maybe even in a git work tree
[00:06:30] um you're you're probably creating you know if you're writing code you're probably creating a PR that that pushes right to to GitHub Um so so you know there's a shift
[00:06:40] right from from local harnesses to these always on kind of like cloud harnesses We're still in the middle of this You may have you may only be working with a local harness
[00:06:50] You may have started to see cloud harnesses pop up in your your organization right You may be figuring out how to use them Your teams may be figuring out how to use them Um and then I
[00:07:00] want to talk about what the harness to claw transition is which is imbuing these agents imbuing these harnesses with initiative and and learning right
[00:07:10] What is initiative Well um if you've used let's say a a personal assistant uh agent right And that agent texts you and says "Hey
[00:07:20] I saw an urgent email come in Is that email actually urgent Was someone like you know spamming you?\" you know but like like the agent is listening um to external feed
[00:07:30] services It has a heartbeat which means it wakes up every you know defined amount of time and um and does something right Uh again like channels some
[00:07:40] uh you might be able to text it WhatsApp it telegram it where whatever you want Um you you may persist the memory memory in a more accessible later
[00:07:50] place than just simple sort of like file storage right um you you might it might have a a Damon it might have a a gateway uh for for sending in
[00:08:00] and receiving incoming outcoming requests Uh it often will do continual learning right So this concept that you know the agent the harness runs
[00:08:10] and then you know based on the traces that it generates it it sort of autoimproves itself and there's different ways of doing this you see um skill
[00:08:20] automatic skill generation for example is a common one Um it could modify the code driving this as well Um we haven't figured out what the right way of doing it is yet
[00:08:30] We're still exploring you know the industry is still exploring options Um now the reason that and and maybe this is like our unique vantage point here but
[00:08:40] you know for the last three months as a framework we've just seen this as a f as the future And so we furiously looked at the the you know the features that you know
[00:08:50] openclaw have that Hermes agent have and say and and we we've said like look you know a lot of people a lot of folks want these features but they want them with power and control They don't want to just put
[00:09:00] a you know a claw on a box right they want to have more And so you know we we've been thinking about this because we we you know my I'm not doing
[00:09:10] my job well if I'm not giving everybody the tools that they need to build agents to build harnesses as with the maximum power right Um so so hopefully
[00:09:20] like again we hopefully I've walked a little bit through the step transition with actions durability doggedness always on initiative learning Again
[00:09:30] I I think I failed in like making them all the right tense phrase and making them all qualities but I hope you get the idea here right Um we're ascending on the agentic spectrum Um and
[00:09:40] what was a simple LLM 18 or 24 months ago is a lot more powerful So I've called this without sort of asking consent from Pete but I've called this Steinberger's law
[00:09:50] which is I I believe every harness will expand until it becomes a claw and and and that's a little bit um
[00:10:00] technological that's a little bit economic that's a little bit psychological So let me walk you through the reasoning here Um the first thing that I've observed um that we've all observed
[00:10:10] um as a is that harnesses tend to expand And they expand because we want them to expand Um we want to DM them in Slack
[00:10:20] We want to text them and like start overnight uh tasks before bedtime We want this dopamine casino that we get when we put in tokens and get out code
[00:10:30] right Um or or whatever other actions you know um agent agents are bigger than just coding agents but um we want our own dopamine casino
[00:10:40] And this this image is thanks to uh to Dex Horty Um but I see something else in our future um
[00:10:50] which is that and and it's something that like I don't think we we sort of talk about as much uh but after this after this phase
[00:11:00] where where we're sort of making everything more and more powerful um there will be a shakeout um and and let me walk you through sort
[00:11:10] of uh through my reasoning here which is that in the 2010s we had these platforms we had Android we had iOS
[00:11:20] And all of a sudden there were all these things we could do on our phones that we previously weren't able to do We could get directions we could hail rides um
[00:11:30] we could send payments Um we could play music Um other ones emerged over the course of the decade We could watch short form video Um we could watch long form
[00:11:40] documentaries We could browse the internet You know some were kind of ported over from the desktop We could browse the internet Um again you know some you know we could order food right Um
[00:11:50] we could put book accommodations but but if you look at most of these kinds of categories and there are quite a few categories there really only like one or two
[00:12:00] you know logos here that we use you know okay how many maybe you know we use Uber and we we use Lyft but like do anyone use another rideing app here
[00:12:10] you know like and and so when you talk to people that are smart about like consumer behavior the the The reason they say that
[00:12:20] this is is because you only really have space in your brain for like a limited number of things Like if if think
[00:12:30] about something like Thumbtac So uh Thumbtac didn't really serve a very high economic value Like Airbnb like we only use it Airbnb occasionally but when we use it we like really
[00:12:40] want it We really need it You know it's really valuable to us Thumbtac like a little bit less so right Um and then it's also like not frequent right like maybe maybe like
[00:12:50] you know something like Door Dash or Uber people can use multiple times a day right So there's there's sort of like it either has to be very economically valuable or has to be very frequent And if it's
[00:13:00] neither one of the two um we just forget about it right It's like that you know college friend that like we haven't really talked to in years It's not cuz like they weren't important at
[00:13:10] one point in our life but like there's just nothing that maybe they moved to a new city or we moved to a new city or our lives our friend groups our careers diverged and all of a sudden like you know maybe we're calling
[00:13:20] them once a once a year or once every other year or or whatever And you know there's just nothing that makes them pertinent and brings them up in our our brains
[00:13:30] And so right now we're like really excited because there's all this energy and excitement and we're all excited to these harnesses that we're like you know putting in tokens and getting out like useful things that we all love
[00:13:40] Um and and I think that in the notsodistant future there will be this very real shakeout and and these categories will kind of emerge and we'll realize that we only have space
[00:13:50] in our lives for so many of these claws They're very powerful We we love them very much Um and so I would I
[00:14:00] would think about um what what what does that mean for you So the the first thing is um the first thing is don't get this is the
[00:14:10] reason that like events are are are important that like staying up with like if the rate of change increases 3 to 4x that means you know we need to figure out
[00:14:20] what's going on even more frequently That's why we're all here Um but if you're building an agent make sure that it has the capabilities that your users need because if it doesn't and if there's newer
[00:14:30] things that come out like they may just you know pick pick something that's more powerful because that that's happening very quickly Um and then keep in mind that if you if you if you aren't if you're
[00:14:40] the thing you're working on um if even if you climb up to the top of the hill keep in mind there's going to be another wave of this sort of these like
[00:14:50] this this shakeout coming and you know probably sometime in the later 2020s Uh so um that I'm Sam um I'm the
[00:15:00] uh I'm the co-founder of Monsterra the the TypeScript agent framework I'm the author of Principles of Building AI agents Hopefully you can get a copy of the book outside or I've got a few here Um please stop
[00:15:10] by say hi Um it's great to see all of you Thank you all for coming out It's a real pleasure Um enjoy the rest of the conference
```

