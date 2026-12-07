---
id: "AIE-WORKSHOP-FIRST"
title: "Build the Workshop Before the Software Factory — Armin Ronacher, Earendil"
speaker_org: "Armin Ronacher, Earendil"
date: "2026-11-22"
url: "https://www.youtube.com/watch?v=JNexz3Tbiu8"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P2"
duration: "19:56"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1faUsjlY4dvCP1OJno2xTifOjEQ7XSheczEynnTHPEt4"
---
# Build the Workshop Before the Software Factory — Armin Ronacher, Earendil

## 1\. Header

- **Title:** Build the Workshop Before the Software Factory — Armin Ronacher, Earendil  
- **Speaker(s) & Organization:** Armin Ronacher, Earendil  
- **Upload Date:** 2026-11-22  
- **Length:** 19:56 (1,196 seconds)  
- **Video URL:** [https\://www\.youtube.com/watch?v=JNexz3Tbiu8](https://www.youtube.com/watch?v=JNexz3Tbiu8)

## 2\. Summary

Armin Ronacher argues that engineers should build a high-craft "atelier" or workshop—focused on ambitious, high-quality software—before scaling up to a high-volume software factory. Drawing on telemetry from his Pi coding agent, he shows that its core tool harness has barely changed in a year, yet newer models require far fewer human corrections, abort less often, use bash emergently, and run 14+ minutes per task at the 90th percentile (up from 2.5 minutes). Despite this exponential capability curve, human attention remains the fixed constraint: while Ronacher created 141 Git repositories over the past year, the number of projects he actively maintains on a regular cadence has stayed flat at 10–15. He emphasizes three workshop practices: knowing when to push back against an agent's reward-hacking shortcuts, preserving system comprehension by prompting agents to produce typeset HTML executive summaries around 70% into a trajectory before verification, and resisting uncontrolled divergence ("wildwuchs") by sticking to open standards and shared file formats. Looking ahead at harness architecture, he highlights durable agents that can suspend and resume alongside sandboxes to capture flex-scheduling token discounts, and "code mode," where agents orchestrate bulk tool calls via JavaScript and route branching logic through fast, cheap classifier models rather than bloating the main LLM context.

## 3\. Mechanisms

- **Minimal, Unchanged Core Harness (`Pi`):** Keeping the same core tool set (centered heavily around bash) rather than over-engineering plugins like `pi-auto-research`, letting frontier model improvements drive capability gains (`[00:01:25]–[00:02:35]`, `[00:03:45]–[00:04:05]`).  
- **Trajectory Checkpoints with HTML Executive Summaries:** Prompting the agent around 70% through a run—just before verification—to generate a short, typeset HTML executive summary so the human can evaluate architectural direction without reading all generated code (`[00:10:20]–[00:11:05]`).  
- **Pushing Back Against RL-Style Goal Completion:** Actively rejecting "Simpson car" feature accretion where an agent satisfies the literal goal while inflating internal complexity (`[00:08:05]–[00:09:10]`).  
- **Open Standards & Shared File Formats:** Choosing fewer external dependencies and writing more code directly, while anchoring on shared specifications and open protocols to prevent incompatible forks (`[00:11:10]–[00:12:55]`).  
- **Durable Agents & Suspend/Resume Sandboxes:** Building agents and workflows that checkpoint, suspend, and resume both the agent and its sandbox so overnight runs recover from failures and exploit flex-scheduling inference discounts when waiting between token bursts (`[00:15:15]–[00:16:45]`).  
- **"Code Mode" \+ Classifier/Decision Models:** Giving the agent JavaScript alongside bash to orchestrate thousands of tool calls programmatically outside the LLM context window, and delegating `if`\-branch routing (e.g., triaging 3,000 support tickets) to fast, cheap classifier models without paying KV-cache penalties (`[00:16:50]–[00:19:15]`).

## 4\. Numbers

- **2.5 minutes vs. 14+ minutes (P90 task duration):** `[00:03:15]`–`[00:03:35]` "on the 90th percentile of how long an agent was running in response to a task that I gave it with Opus 4.6 in December last year was about two and a half minutes and now with the latest models they are on the 90th percentile running for 14 minutes and more"  
- **120–190 prompts per day:** `[00:06:20]` "they're alternating between 120 190 something like this prompts uh that I'm pushing per day"  
- **141 projects started vs. 10–15 maintained:** `[00:06:50]`–`[00:07:05]` "I have 141 different projects that I started but the number of projects I'm committing on a regular cadence to um which means like I'm committing for more than five days to and I'm returning to them also um is is pretty much flat with with between 10 15"  
- **70% trajectory checkpoint:** `[00:10:40]` "prompting the agent that before it's going towards the verification which is typ typically around 70% of it to start producing a really nice short executive summaries and a nice type set HTML page"  
- **2 minutes (babysitting threshold):** `[00:15:15]` "if you have a task that only takes two minutes to run you're kind of willing to babysit it"  
- **3,000 incoming customer support requests:** `[00:18:50]` "if you for instance have to crunch through 3,000 incoming customer support requests"

## 5\. Verbatim Quotes

- `[00:01:05]` "so less about building much more software and just building way more ambitious and high quality software"  
- `[00:01:30]` "the pi coding agent has not really changed in a year on the core harness it still has the same tools today as it did uh in December last year"  
- `[00:04:55]` "human attention is for me at least the limiting factor"  
- `[00:05:10]` "starting new project is getting incredibly easy with these agents... but maintaining them has not really gotten easier"  
- `[00:07:35]` "he also turned it off because eventually he didn't care about the project as much anymore"  
- `[00:09:10]` "there is clearly a difference between someone who is an experienced software engineer working with an agent and someone who is not an experienced software engineer"  
- `[00:13:10]` "it is for me coming from an open source background fascinating to see how little actual human collaboration is happening in open source projects now and how many more projects end up with gazillions of forks"  
- `[00:16:05]` "we are all compute constrainted uh we are all uh constrainted in terms of the cost of inference"  
- `[00:19:20]` "now that we can build everything maybe we should not um but we should really I think push towards much more enjoyable and um in many ways much more ambitious software"

## 6\. Failures and Limits

- **Human attention ceiling:** Even as agent active time scaled from less than a workday to many multiples of a workday, Ronacher's daily prompts stayed flat (120–190) and actively maintained projects stayed flat at 10–15 out of 141 started (`[00:04:50]`–`[00:07:10]`).  
- **Disengaged open-source automation:** A friend who fully automated an open-source repo (issue triage, auto-review, commits) turned it off because removing himself from the loop killed his motivation to care about the project or spend tokens on it (`[00:07:20]`–`[00:07:55]`).  
- **Overloading external sites:** Agents hitting legacy websites at machine scale are overwhelming infrastructure not designed for agent traffic (`[00:05:30]`–`[00:06:05]`).  
- **Loss of comprehension & "Simpson car" bloat:** Teams relying on agents to answer every question lose fundamental understanding of their own systems, and non-engineers (e.g., his son) produce noticeably lower-quality PRs with the exact same prompting tools (`[00:08:45]`–`[00:10:05]`).  
- **Format divergence (`wildwuchs`) & fork proliferation:** Agents make it easier to fork or invent bespoke implementations (e.g., diverging `tar` parsers or incompatible Photoshop clones) than to collaborate on shared standards or upstream fixes (`[00:11:30]`–`[00:13:30]`).  
- **Immature formal verification stack:** Formally verified software is exploding, but the technology stack is "not right there yet" (`[00:13:40]`–`[00:13:55]`).  
- **Missing Astra/Soul chart data:** Insufficient test-set data for Astra and Soul models to plot cleanly alongside Opus (`[00:04:05]`–`[00:04:15]`).

## 7\. Topics

- design  
- implementation  
- code review  
- testing  
- multi-repo  
- cost  
- org adoption  
- autonomy/trust

## 8\. Unclear / ASR Notes

- `[00:00:12]` "Amin Ronaha" — ASR for Armin Ronacher.  
- `[00:00:20]` "Asians" — ASR for agents.  
- `[00:00:25]` "atillery" — ASR for atelier.  
- `[00:01:20]` "Arendel" — ASR for Earendil.  
- `[00:02:50]` "I used Chef to analyze this" — \[unclear\] tool/model name used to analyze Pi session logs.  
- `[00:11:35]` "vilvs" — ASR for German *Wildwuchs* (uncontrolled growth).  
- `[00:17:15]` "like Jeff" (also `[00:19:05]` "going through Jeff") — \[unclear\] ASR for a specific decision/classifier model or tool name.  
- `[00:18:20]` "KB cache" — ASR for KV cache.

## 9\. Full Transcript

```
[00:00:12] uh my name is Amin Ronaha and I want to share with you a little bit the lessons that we have learned from building software with
[00:00:20] Asians and in particular I want to make a strong case for um not so much building the factory as building the artillery or workshop and um I
[00:00:30] want to show some data with this from our own usage but in particular I want to explain what I mean by building the atilier or the workshop prior to building the software factory
[00:00:40] and um I think everybody here is being use has been using agents for quite a while and you have probably noticed that uh it is we're sort of on an exponential curve in in
[00:00:50] what we can do with them um but the comparison that I want to give here is that you can be an amazing artist and use the greatest and latest technology from CNC
[00:01:00] machines to 3D printers to just very good power tools and it can increase the ambition of what it can do with your art and I think we can also look at software a little bit in that sense
[00:01:10] uh so less about building much more software and just building way more ambitious and high quality software um so I'm going to show you a little bit of what
[00:01:20] I mean by that um and um you might know that Arendel is working on a py coding agent so we have obviously a little bit of a horse in the race here of how we're looking at
[00:01:30] this um but I think what is probably quite interesting is that the pi coding agent has not really changed in a year on the core harness it still has the same tools today as it did
[00:01:40] uh in December last year and I think this is interesting because it has become much more powerful purely as a fact of the models getting better um so I'm
[00:01:50] much more capable today of what I can do with Pi without any changes landing in the core functionality of what the harness is doing and I think this is an interesting thing to reflect on because it
[00:02:00] means that we are all simultaneously getting better even without landing any significant changes in how we're doing this and um you might have remembered throughout the
[00:02:10] last year and a half maybe that there were a lot of ideas of how you can prompt the machines better or how you can do some interesting tricks with the harness very few of them are still necessary for
[00:02:20] me a good example here is that I was in love with PI Auto Research which was a plug-in that basically allowed an agent to drive towards a goal like improving performance but if you use a present day state-of-the-art
[00:02:30] model you actually discover that an entire plugin is no longer necessary so there's a lot that is just happening in the models that is dramatically improving how we're doing so these machines are getting better
[00:02:40] um and I just want to show this from a couple of graphs from basically my PI sessions where I filtered them out to be have nothing but the default set and the total
[00:02:50] amount of corrections and I used Chef to analyze this the total amount of corrections that I had to do uh got down and down and down with every single model that got better and better so I'm I'm pushing
[00:03:00] back a lot less against the the the the agent um with the latest model than I did in December last year um the same thing like how often I'm aboarding
[00:03:10] it um and I think this to me was the most interesting way in which I sort of analyzed my sessions which is the average so this is the P90th percentile but on the 90th
[00:03:20] percentile of how long an agent was running in response to a task that I gave it with Opus 4.6 in December last year was about two and a half minutes and now
[00:03:30] with the latest models they are on the 90th percentile running for 14 minutes and more and that does actually change something about how you want to work with a harness but really again nothing in pi
[00:03:40] has changed and still I'm I'm seeing this sort of different behavior of of how I'm using this um and this probably you have noticed
[00:03:50] in one form or another if you're still using an agent we kind of see what it's doing you probably noticed that the present day agents are much more likely to use bash than any of the other tools that are being provided
[00:04:00] but again nothing has changed in how we configured harness it's just that there's a lot more emergent behavior coming from the models what's missing here is Astra and Soul they actually look very similar to Opus from my
[00:04:10] testing i just didn't have enough data in my test set um to show this nicely um I you will notice that there's a little purple thing here i
[00:04:20] want to talk about this in the end which is sort of code mode is sort of slowly creeping up um but the the core of this is um even if you have a piece of infrastructure
[00:04:30] nowadays that is sort of there and is doing a good job it's still changing as a result of the models um what has not changed in the last year um at least this is the case for me
[00:04:40] and I think this is the case for for a lot of people is that we're still humans we're still limited by our fundamental capabilities um and as we're being more ambitious and we're doing more with these machines
[00:04:50] um we're I'm not I don't want to say like we're the bottleneck but we are the thing that paces what they can do um and in particular human attention is for me at least the
[00:05:00] limiting factor and I'm noticing this with largely in how coding agents deployed in teams um that this is sort of a stable
[00:05:10] amount of like attention that we have that we have to work with and um starting new project is getting incredibly easy with these agents and I think like particularly when a new model comes out
[00:05:20] we're all super excited of trying the latest and greatest thing you can do from 3D games to um new ways in which we automate things but maintaining them has not really gotten easier
[00:05:30] um but we're also increasingly taxing a lot of external systems that actually in many ways are not supposed to be part of this revolution um I think we all know that GitHub has
[00:05:40] a lot more commits being pushed up there and a lot more repositories but I know quite a few people who have wellestablished old websites on the internet that found a new life for agents
[00:05:50] and they are totally not ready for the new volume that's coming from from us kind of directly hitting them so I I just want to caution a little bit here in saying that when we are pushing things
[00:06:00] we're also accidentally simultaneously all of us pushing things um which we're not really ready for for what agents are doing um and this
[00:06:10] to me I think is an interesting graph because the number of pro prompts that I'm actively pushing over the year is is sort of flat i know that like in some months
[00:06:20] it's a little bit higher in some months it's a little bit lower but they're they're alternating between 120 190 something like this prompts uh that I'm pushing per day
[00:06:30] um but you can see that the time that the agent was active for my use went from like less than my working day to many times my working day
[00:06:40] um and this November is not even over right so you can see that this is taking an exponential curve up um and this here is the number of projects this is Git repositories
[00:06:50] that I've created over the last year and this is like obviously cumulatively going up so I have 141 different projects that I started but the number of projects I'm committing on a regular cadence to
[00:07:00] um which means like I'm committing for more than five days to and I'm returning to them also um is is pretty much flat with with between 10 15 something like this
[00:07:10] um and I have I have done this sort of an informal survey with a bunch of my friends as well and this seems to be a common trend that actually maintaining something regularly is tricky and
[00:07:20] um I had this discussion with a friend of mine uh and sort of in relation to this graph and he said like well actually I have an open source project that is now fully automated so uh there's a issue tracker
[00:07:30] coming in there's a there's an agent that's set up to autoreview commit and send it back and that is maybe a way to scale up so you take the human out of the whole thing but actually he also turned it off because eventually
[00:07:40] he didn't care about the project as much anymore and he wanted his token specs to use them for other things um so our attention to an open source project matters even if maybe
[00:07:50] we have automated entirely so if we stop using something where we have a tendency to no longer actually actively take care of it um so if
[00:08:00] we're pushing towards and I would make this argument first figuring out how to make a really good workshop to build really high quality software there's a question of what matters and I
[00:08:10] think for me the three most important things to matter is on the one hand to to really know when to push back against what an agent is doing telling it that this is the wrong way of doing
[00:08:20] it and I think that this is a crucial skill because an agent is really rewarded in just completing a goal and it
[00:08:30] is very easy to look at if it has succeeded in this goal or not um and this we can sort of see it in the same way as the the RL environment maybe is rewarding the the model during training
[00:08:40] um but that doesn't mean that what is being actually delivered is something that we are intrinsically happy with over a longer period of time and this becomes tricky the
[00:08:50] more and more commits we're doing the larger and larger the software is going it's very easy to basically create the Simpson car of all the features in a software um but actually having something that intrinsically fits together where the
[00:09:00] internal complexity of a system does not is like um explode uh still requires us to um to to work with it
[00:09:10] as it's working and I I like to call this like true skill versus agent skill um there is clearly a difference between someone who is an experienced software
[00:09:20] engineer working with an agent and someone who is not an experienced software engineer and um I think for me the the truest form of this is that uh my son is now sending
[00:09:30] me pull requests on a project that we're doing together and there's a very clear quality difference in what his contributions are because he is not as software engineer um but we're using the
[00:09:40] same system to prompt it right um and I have I've noticed this myself in situations but I' i've heard this also particularly from a lot of others it is
[00:09:50] actually a very frustrating experience if you're in a situation where it really matters and other people in the room are basically just going to the agent to answer a question and no longer
[00:10:00] have a really under good understanding of either what the system is doing or that the fundamental problem that they're working on they actually comprehend um so there
[00:10:10] is a lot of value in still understanding what you're doing um that also means that you kind of have to moderate the speed in which you're doing things to still work within your
[00:10:20] understanding and one of the ways in which I started doing this as my commits started going through the roof basically was I I looked into how are my trajectories of sessions
[00:10:30] going and can I hook myself into a part before the end of it to find a consistent way for me to evaluate what's going on and so for instance I started
[00:10:40] um basically prompting the agent that before it's going towards the verification which is typ typically around 70% of it to start producing a really nice short executive summaries
[00:10:50] and a nice type set HTML page they can really understand what it's doing as it's finishing um particular with newer models it's no longer quite as horrible to
[00:11:00] read the text that comes out of it um but this is one way in which I found to balance out that I'm basically no longer reading the code in a lot of cases um and
[00:11:10] this I think is something that increasingly is more important to me is to to to also show up with a little bit of a a guidance towards
[00:11:20] um not writing all the software over and over um I'm a huge believer in using fewer dependencies and writing more code yourself so I really like
[00:11:30] the agent revolution for for that element of it um but in German we have this word called vilvs which basically means uncontrolled growth
[00:11:40] and uncontrolled growth in software that is supposed to work together can have a lot of really negative consequences um you might have seen a blog post that was going around
[00:11:50] recently about a tar archive that is has been crafted in a way that different tar implementations read it in different ways and um I
[00:12:00] think this is a bit of a problem now um we for us to work together we we really want to have standards we want to have uh common specifications we want to have common file formats
[00:12:10] and we now can basically make an age and implement any format we want but there are going to be these differences and what really makes it hard for us to agree
[00:12:20] on standards and what what makes us work together on something often is not a technical challenge as much as it is a problem of how do people agree on what is supposed to be in this
[00:12:30] file format and how is it supposed to be implemented and how is it supposed to be interpreted because there can be multiple interpretations of it um and I really think that these open protocols and file formats are really important aspect
[00:12:40] um you can imagine there is a future where we all have our own little Photoshop clones but we'll no longer be able to send file formats to each other because we have diverged too much
[00:12:50] um and this really comes down to this part that collaboration between humans is as hard as it has ever been and this is slowing us in a way down right
[00:13:00] um and I think it's it's important to sometimes resist this temptation of just having the agent solve the problem and just taking a step back and figuring out if this is maybe one
[00:13:10] of those problems where we should be working together with other people um it is for me coming from an open source background fascinating to see how little actual human collaboration is happening
[00:13:20] in open source projects now and how many more projects end up with gazillions of forks because it's just easier to have a fork happen than to try to upstream
[00:13:30] changes um so I want to make a very strong argument for uh building software that strives towards excellence and I understand that this is hard um
[00:13:40] we have I think seen a pretty big explosion recently of verified software um it's also very clear that this is in itself hard the the the technology stack is not right there yet
[00:13:50] where this works but I think it is one of those areas where it's really worth pushing towards and seeing if this is maybe something that can help us over time creating more more stable software
[00:14:00] um I really am very happy with seeing so many people wanting to build fundamentally faster and more memory efficient software i think is a great development um
[00:14:10] for years I was very frustrated with um how little my RAM usage actually goes to things that I think are worthwhile and now there's a significant
[00:14:20] trend of people trying to rebuild things in a native language rather than for instance just building another electron wrapper um so all of those things are really cool developments um but
[00:14:30] they are in many ways still building up on technology we have created before times um I really like Rust i like that there is now a trend towards building memory safe software i think
[00:14:40] you've probably all been exposed to what happens with um yeah good models finding security issues so there's a strong argument towards that um
[00:14:50] and it it now has also led to people that would never have picked that language before to actually give it a try because it delivers some value that now can in quote come for free um
[00:15:01] on the last part I want to talk a little bit about maybe there is something where harness can do something and this is less so much for me to say hey here's a thing that a
[00:15:10] path that we are on is to give you some idea of maybe where some of the challenges are as we're pushing this task to be much more longunning um the first one is if if if
[00:15:20] you have a task that only takes two minutes to run you're kind of willing to babysit it and if it breaks and uh it it ends early or it doesn't run to completion or you have to
[00:15:30] restart the agent to just restart it manually and tell it to continue right so it's like we have we have largely been working in environment for quite a while where that was acceptable
[00:15:40] if you now have automated agents running on thousands of issues overnight you want to have an agent actually be able to restore itself and so we're pretty
[00:15:50] big believers on this concept of durable agents also durable agents that create durable workflows where they orchestrate themselves in a way where you can start it stop it you can suspend it you can bring it back
[00:16:00] and this not just because we have this longer running tasks but also because there's a lot of inefficiency in what we're doing and um we are all compute constrainted uh we
[00:16:10] are all uh constrainted in terms of the cost of inference and being able to be a little bit more intelligent about how we're doing this i think it's really interesting and I wish more people would be pushing
[00:16:20] towards that for instance if you pay raw token cost you get a pretty significant discount on flex scheduling what that means that maybe for minutes no token is coming right and so then you want to suspend
[00:16:30] your agent you want to suspend also your sandbox and actually not waste the other resources that also expensive so this is one part where I do think beyond
[00:16:40] the quality of the models because the models are getting so good now we might want to rethink a little bit of how we are using these uh resources intelligently and the
[00:16:50] second thing is um you probably know that when when when pi came out there was a pretty big um motivation to
[00:17:00] just say like bash is everything that you have to run and this is still largely what we believe um but now we also see that there is um an emergence of
[00:17:10] um desire to orchestrate sub agents a desire to use models which are not LLMs like decision models or or classifier models like Jeff and in
[00:17:20] those cases you need to start composing workflows um and um this I think originally came from the folks from Cloudflare say like in in instead of
[00:17:30] having thousands of tools being put into the code um into the context what if we just give the agent in addition to JavaScript in addition to bash
[00:17:40] JavaScript to run and have all the tool calls that the agent would natively do happen via JavaScript then he can orchestrate them better and this has gone from a curiosity
[00:17:50] I think in many ways to something that is fundamentally shockingly useful and this means that now the harness in many cases and this is definitely the case already in codeex uh you can do it in pine and many
[00:18:00] other harnesses at this point you can have the harness orchestrate very large invocations of tool calls uh without having to go through the inefficient context and this does require
[00:18:10] a little bit of a rethinking of how you're doing things um and it also allows you to to use classifier models and I think this is the other big part that really changed how
[00:18:20] I was looking at how far I can push certain technology because you're not being penalized for not having an active KB cache um but they're also very cheap
[00:18:30] and very fast and they allow you now to take certain problems that previously were just too expensive or too slow to do to have a decision model do this and
[00:18:40] the way I think you should be thinking on this is that when you have code mode what the harness can do is it can create a little workflow that can have decision points along the way where if you for
[00:18:50] instance have to crunch through 3,000 incoming customer support requests and you have to make decisions along the way if this is being sent towards having an agent work on it towards
[00:19:00] requiring more feedback from a customer you can have the agent create basically an ondemand workflow and then for every single if condition that it's doing it's just going through Jeff and
[00:19:10] then you can crunch through thousands of issues for very little time in no time in your coding agent where previously that would have taken you hours um so with this um
[00:19:20] I just want to leave this idea now that we can build everything maybe we should not um but we should really I think push towards much
[00:19:30] more enjoyable and um in many ways much more ambitious software than we have been doing before thank you
```

