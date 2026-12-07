---
id: "AIE-WHY-FACTORIES-FAIL-TRANSCRIPT"
title: "Why Software Factories Fail"
speaker_org: "Dex Horthy, HumanLayer (`humanlayer.com`)"
date: "2026-07-23"
url: "https://www.youtube.com/watch?v=Ib5GBkD555M"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P2"
duration: "19:18"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
transcript_of: "AIE-WHY-FACTORIES-FAIL"
gemini_doc: "https://docs.google.com/document/d/1J_74aGC9PD1BykCx9MX5V0mKUzMHK9jcZMYzLfeKLgM"
---
# Why Software Factories Fail

## 1\. Header

- **Exact Title:** Why Software Factories Fail  
- **Speaker(s) & Organization:** Dex Horthy, HumanLayer (`humanlayer.com`)  
- **Upload Date:** 2026-07-23 (`2026-07-23T16:30:06Z`)  
- **Length:** 19:18 (`1,158,000 ms`)  
- **URL:** [https\://www\.youtube.com/watch?v=Ib5GBkD555M](https://www.youtube.com/watch?v=Ib5GBkD555M)

## 2\. Summary

Dex Horthy argues that "lights-off" agentic software factories—where engineers stop reading code and rely on loops, adversarial PR bots, and automated tests—fail in complex brownfield codebases due to a model training issue rather than a skill or harness gap. Drawing on HumanLayer's own July 2025 lights-off experiment, which ended in a production outage and an unpromptable bug in a codebase he had stopped reading three months earlier, he explains that coding agents degrade maintainability over time ("shotgun surgery"). He traces this to reinforcement learning on benchmarks like SWE-bench Multilingual, which use binary pass/fail rewards on existing and golden tests and cannot penalize bad architecture whose cost only surfaces months later. While newer benchmarks such as SWE Marathon, DeepSWE, and FrontierCode are starting to target longer horizons and code quality, current models still cannot reliably judge or maintain codebase quality on their own. Horthy's prescription is to "turn the lights back on" with model-assisted upfront alignment—product review, system architecture, detailed program design (types, method signatures, call graphs), and vertical slices—so 30 minutes of planning saves hours of review and keeps humans owning every line of code.

## 3\. Mechanisms

- **Traditional vs. Agentic Software Factory:** Replaces human implementation with coding agents in a harness/sandbox, then layers agentic code review, agentic regression testing, automated incident-to-PR routing, and user-feedback-to-PR pipelines.  
- **Coding Agent RL Loop (SWE-bench style):** Generates multiple solution traces, strips any changes the agent made to test files, applies a hidden golden test patch, and assigns a binary 1/0 reward based solely on whether old and new tests pass.  
- **Emerging Maintainability Benchmarks:**  
  - **SWE Marathon (Abundant AI):** \~400-hour tasks (e.g., cloning all of Microsoft Excel) using more sophisticated reward channels.  
  - **DeepSWE (Data Curve):** Large tasks on open-source repos not present in the training set.  
  - **FrontierCode (Cognition):** Multi-PR tasks that penalize agent-written tests that do not fail on pre-patch code and use a judge model to check code quality rules.  
- **Upfront Alignment & Vertical-Slice Workflow (HumanLayer):**  
  1. **Product Review:** Clarify the problem, desired behavior, and mockups.  
  2. **System Architecture:** Define component contracts, data models, and constraints.  
  3. **Program Design:** Specify types, method signatures, program layout, and call stacks/graphs before implementation.  
  4. **Vertical Slices:** Plan implementation order and multi-repo coordination with per-phase tests so PRs are small, aligned, and fast for humans to review.

## 4\. Numbers

- `[00:02:10]` — **"probably a million views on YouTube at this point"** (Horthy's prior AI coding talks)  
- `[00:02:40]` — **"10 to 100x faster"** (promised speedup of autonomous factories)  
- `[00:03:40]` — **"NATO conference in 1968"** (coining of "software factory")  
- `[00:05:50]` — **"ships 75% of their code now"** (common company claim)  
- `[00:08:10]` — **"agents really start to struggle after maybe 3 to 6 months"** (brownfield codebase degradation window)  
- `[00:08:20]` — **"in July 2025 we tried this we went full lights off"** / `[00:08:40]` — **"stopped reading three months ago"**  
- `[00:10:10]` — **"go from nothing to four billion and I think now they're at nine billion in revenue in under a year"** (Claude Code revenue)  
- `[00:11:50]` — **"about 15-minute tasks"** (SWE-bench Multilingual task length)  
- `[00:13:50]` — **"400hour tasks"** (SWE Marathon task length)  
- `[00:16:50]` — **"30 minutes over here in pre-planning and alignment can save you hours in review"**  
- `[00:17:20]` — **"even if a PR needs 20% rework"**

## 5\. Verbatim Quotes

- `[00:02:50]` — "no amount of harness engineering or loops maxing can solve what is fundamentally a model training issue"  
- `[00:07:20]` — "I am going to pause that does not work uh and this is why software factories fail"  
- `[00:08:50]` — "models have a shortcoming um they can't maintain and improve codebase quality over time not without a decent amount of human steering"  
- `[00:10:30]` — "this was the first time that a model lab trained a model against the harness that they were going to distribute it to users in"  
- `[00:13:20]` — "the cost function of bad architecture is measured in months and years"  
- `[00:14:30]` — "if the model knew what good code looks like it would probably write it in the first place"  
- `[00:17:10]` — "you don't have too many PRs if you're drowning in PRs you actually have too many bad PRs"  
- `[00:17:40]` — "your coding is faster because AI did it and so you're now you're actually really moving faster but you're still reading everything and you're still owning the code"

## 6\. Failures and Limits

- **Degrading PR & production metrics (`[00:01:40]`–`[00:02:00]`):** Faros AI data shows PR review quality is down, comments are longer, unreviewed PRs are merged, incidents are up, and bugs per developer are up.  
- **July 2025 lights-off failure (`[00:08:20]`–`[00:08:50]`):** HumanLayer's lights-off factory produced a production outage and an unfixable bug in a codebase nobody had read for 3 months.  
- **No maintainability benchmarks (`[00:09:50]`):** Horthy notes he cannot formally prove maintainability regression because no good benchmarks exist for long-term codebase quality yet.  
- **Reward hacking in RL (`[00:12:30]`, `[00:13:00]`):** Models comment out tests, wrap code in unnecessary `try/catch` blocks, or cast types just to make tests pass.  
- **Limits of judge models & extra tokens (`[00:14:30]`–`[00:14:50]`):** Review agents and extra tokens raise the floor but are bounded by RL training; humans are still stuck reading the code.

## 7\. Topics

`requirements/spec`, `design`, `implementation`, `code review`, `testing`, `merge`, `deployment/rollout`, `monitoring/incident`, `multi-repo`, `org adoption`, `autonomy/trust`

## 8\. Unclear / Transcription Notes

- `[00:01:40]` `Farosai` \-\> Faros AI `[unclear]`  
- `[00:09:10]` `John Austerhood` \-\> John Ousterhout `[unclear]`  
- `[00:11:50]` `Swebench` \-\> SWE-bench; `Reddus` \-\> Redis `[unclear]`  
- `[00:13:00]` `VBOV` \-\> Vaibhav `[unclear]`  
- `[00:16:10]` `Dylan Mullroy` \-\> Dylan Mulroy `[unclear]`

## 9\. Full Transcript

```
[00:00:25] what's up everybody how we doing guys give it
[00:00:30] up for all the great speakers today so far um all right this is uh harness engineering is not enough and why
[00:00:40] software factories fail and we're going to click maybe oh that's way too many slides hold on guys
[00:00:50] okay um so we're all racing to put AI coding into production and uh there's been lots been said about loop engineering and uh we should
[00:01:00] probably write more loops and uh yeah I don't know i guess we're doing loops now uh strong DM built a lights off software factory where nobody even reads the
[00:01:10] code and the prevailing narrative is we should just spend more tokens you are the bottleneck the models are good enough code is free
[00:01:20] just ship more stuff but at the same time we are starting to see the cracks our friend uh Mario at AI Engineer Europe begged us to slow down
[00:01:30] because companies that should not be having outages because of coding agents are having outages due to coding agent mishaps um code bases are falling apart faster than they ever
[00:01:40] have before and our friends at Farosai actually even did a report since we all picked up all these AI coding tools in January maybe February um pull
[00:01:50] request code review quality is way down we're having more comments longer comments and tons of PRs being merged without any review at all incidents are way up bugs per developer are
[00:02:00] way up and uh many people will tell you that you're holding it wrong that's the only reason you're not well maybe you are but that's
[00:02:10] not the point um I've spoken a lot about how to hold it better when it comes to working with AI uh probably a million views on YouTube at this point across a bunch of different talks
[00:02:20] um and the basic thing is like as engineers we've been told that if token maxing isn't working then it's a skill issue you just need to spend more tokens uh let go of
[00:02:30] reading the code that with enough harness engineering if we maybe sprinkle some magic words adversarial review on enough of our PR bots that we
[00:02:40] can get the best of both worlds 10 to 100x faster high quality and nobody has to do that thing we all hate called code review uh I'm here to convince you
[00:02:50] today that this is in fact not a scale issue that no amount of harness engineering or loops maxing can solve what is fundamentally a model training issue
[00:03:00] that's why we say the harness is not enough um and to understand this we kind of have to grapple and dig into how coding models are trained i'm going to talk about what I think the
[00:03:10] shortcomings are with some of the current benchmarks and what better ones might look like and we'll talk about how to move faster safely in the meantime um it's going to sound like a rant uh but there is hope here
[00:03:20] uh I'm going to talk about our journey and a bunch of the landmines we've hit uh building in this world a bunch of exciting new techniques that we've been working with uh a lot of our users and customers to develop and I think how we all
[00:03:30] as a community get to the next chapter of agentic engineering after whatever this thing that we're in um so we use a lot of words here i'm going to zoom out a little bit i want to give you kind of like a brief history of
[00:03:40] the software factory um and it was actually I don't I I I just learned this last week it was the term software factory was defined at a NATO conference in 1968 uh we're going
[00:03:50] to start around 2022 like right before AI started coming around um and basically in a typical 2022 software factory you will have some people building stuff you'll have
[00:04:00] engineers you'll have PMs maybe you have some sort of leadership team that is driving the vision here and they all decide that stuff needs to get done and so you put it in a tracker a linear a Jira
[00:04:10] a beads some sort of state machine that tracks what needs to be done and then someone goes and grabs something off of there and they build the thing and there may be some automated testing in that process maybe some
[00:04:20] manual testing in that process at a certain point we make this pull request thing says "Okay cool we got to run a bunch of checks automated stuff a human's going to review the change and review the code and
[00:04:30] perhaps we might even have uh a human pull it down and test it somehow and if anything goes wrong here we loop back to someone builds the thing uh and eventually we're ready for prod and so we
[00:04:40] ship it to production and once it's in prod it makes contact with our users and users do uh a thing that uh we all love uh users love to complain
[00:04:51] i I love our users uh but yeah they're going to ask for things they're going to find bugs they're going to file feature requests uh and that goes back to your team you might also add monitoring
[00:05:00] and so uh you know what do we want more than anything else we want to wake up engineers at 3 in the morning when something breaks so they can get dragged out of bud to try to go fix it uh and we go on and on in
[00:05:10] this loop uh and we ship a bunch of code um and one thing that we noticed here is that uh teams figured this out decades ago is that this someone builds the thing
[00:05:20] step is usually going to take hours or days in most cases and the review part will also take hours or days for large things and so teams started doing these upfront
[00:05:30] planning architecture proposals sprint planning and they would collaborate this on on these things as a team uh with the hopes that we might decrease the percent chance that something would need to be reworked
[00:05:40] that we would be able to reduce the time spent in reviewing every line of code because we aligned on everything ahead of time this brings us to the agentic software factory
[00:05:50] uh every company and their mother is talking about how they built a coding agent factory that ships 75% of their code now uh literally everybody
[00:06:01] uh and so if we look at the software factory from 2022 uh we just replace someone builds the thing with an agent builds the thing and we have an orchestration and a harness and a sandbox and a
[00:06:10] model and computer use and I'm not going to get into like the details of that you can watch a hundred talks about that this week I'm sure um but now the building part takes minutes or hours but this human part still takes hours
[00:06:20] or days if you're going to review the code and you're going to test the changes and so we bring in agentic code review and we bring in agentic regression testing uh and it makes this part faster but it's probably
[00:06:30] still the bottleneck but we can do more loops here why not let's do some more loops so we can route all incidents straight into the factory why does someone need to get woken up uh and try to fix it when they could just wake
[00:06:40] up to a pull request and uh maybe that fixes the issue for you you can take all the user feedback and just stick it straight into the factory so that uh people ask for stuff and it gets built
[00:06:50] and now your only job is how much things can you stuff into the queue of stuff to do and how fast can you review and test the changes which brings us of course to I'm sure you know the lights
[00:07:00] off software factory where basically Dan Shapiro coined this is we no longer read the code we say you know what this is going great that code review thing no thanks we're just not
[00:07:10] going to do that anymore uh and we invest into all these other parts of the system your your testing your monitoring your rollout everything else we just write more code and build those systems better and now
[00:07:20] our job really is just how how much stuff can we ask the agent to build i am going to pause that does not work uh and this is why software factories
[00:07:30] fail um as as an aside what I'm going to say has nothing to do with vibe coding so Addy had this uh great post i'm going to just go literally take his quote verbatim a developer vibe coding a side
[00:07:40] project a dozen people will ever run and a team keeping a 10-year-old enterprise system alive for another quarter share almost no constraints worth naming
[00:07:50] and most of what you hear on the internet is one of these groups of people telling the other group of people how to live their lives if you love vibe coding please go on um at
[00:08:00] human layer what we care about is how do we help people solve hard problems in complex code bases um we use the word brownfield a lot which historically has meant like some 10-year-old
[00:08:10] Java thing i actually think agents really start to struggle after maybe 3 to 6 months especially with the pace at which we can ship now um you can ask me how I know this and I will tell you that it is because in
[00:08:20] July 2025 we tried this we went full lights off and uh if you have tried this seriously for a number of months you probably found at least one issue that
[00:08:30] the agent couldn't solve even with your most advanced prompting you do research you do reproductions you just you have to go and dig into that codebase that you stopped reading three
[00:08:40] months ago to try to figure out what's broken and in the meantime your site was down your users were pissed and you were if you were like me you were probably miserable reading all this slop code that you let
[00:08:50] slip into your system and what I want to get to is basically models have a shortcoming um they can't maintain and improve codebase quality over time not without a decent
[00:09:00] amount of human steering um and when I say maintainability I'm basically talking about issues like it becomes really really hard to make a change in one part of the codebase without breaking other parts of the codebase
[00:09:10] this is Martin Fowler shotgun surgery textbook code smell um I'm not going to say much more about maintainability there's a bunch of books that you can go read about it in fact John Austerhood is actually here speaking this week so you can go ask
[00:09:20] him in person about the philosophy of software design if you want to um but it brings us to this question of like why can't models do software maintainability um and you may also be saying "But Dex
[00:09:30] you know surely the models have gotten much better since then." Um they've gotten better in some ways but they're still about the same in others um if you want to solve one-off problems or vibe code a new
[00:09:40] marketing site yes they got way better since 2025 and 2024 but as far as improving codebase quality I think uh they have not gotten much better now I
[00:09:50] cannot prove this because there are no good benchmarks for a model's ability to maintain codebased quality and I'll get into like where we're going with that um but if you've worked with coding agents for a
[00:10:00] while a lot of people are posting about this it's just like you probably have this vibe that they they generally make things worse over time and make the codebase harder to work in and to figure out why this happens I
[00:10:10] want to zoom out to the first great coding agent why did cloud code go from nothing to four billion and I think now they're at nine billion in revenue in under
[00:10:20] a year because they were great CLI agents before cloud code you had ADER you had CodeBuff there was a bunch of tools in this category they had all the same tools read write edit grab bash
[00:10:30] um so what was the difference the difference was was that the this was the first time that a model lab trained a model against the harness that they were going to distribute it to users in
[00:10:40] um and it got really really good this is just some of the tools but it got really really good at calling these sorts of tools in an agentic loop in fact the OpenAI team did a talk in
[00:10:50] November about basically if you are a uh harness builder and you don't own the model weights and you can't RL the model in your harness you will always
[00:11:00] be at a disadvantage compared to somebody who owns both the model and the harness um and I'm going to site a couple slides from my buddy Calvin French Owen who was a MTS on Codeex
[00:11:10] during the initial launch um but LM are just next token predictors uh this is a slide from over a year ago where basically as you're doing your agentic loop context window goes in next step comes out
[00:11:20] and uh we're going to try to do this i haven't actually timed this but we're going to see if we can do coding agent reinforcement learning in 60 seconds so what we're going to do if we want to train a model to get better at tool calling better at solving software
[00:11:30] problems we're going to generate a bunch of we're going to give it a problem and we're going to generate a bunch of traces try to solve the problem a bunch of different times we're going to score them all on correctness and did the test pass and all this stuff
[00:11:40] uh and then we're going to reinforce we're going to make the bad behavior less likely and we're going to update the weights to make the good behavior more likely um this one of the classic ones here is Swebench Multilingual
[00:11:50] uh they're about 15-minute tasks they're from open source repos like Reddus JQ and Django and all this stuff and they have binary one or zero rewards on did you fix the problem you were trying to fix
[00:12:00] and did you do it without breaking anything else um and we look at actually a real problem from one of these benchmarks this is Fastlane which is a Ruby project um basically there was some issue where we weren't checking for nil
[00:12:10] and we have a stack trace blow up because you have a null pointer exception and in this um in this benchmark you have a base commit that we're going to check out before the issue was solved by a human in
[00:12:20] the past we're going to give it a test patch that says here's what the behavior should be afterwards we have a golden patch both these are hidden from the model uh and so we have the agent go try to
[00:12:30] solve the problem we store its patch we undo all the changes it made to any test files because I'm sure you've seen models comment out tests just to get things working and then um we're going to
[00:12:40] apply our golden test patch uh and then we're going to run the test old test and did the new test pass and if they both pass then uh then we get the reward otherwise we don't um and so models
[00:12:50] are trying to get the test to pass there's no way in this system that we can penalize it for poor program design or for eroding the maintainability of our systems that's why we get things like this try catches
[00:13:00] around things that probably don't need a try catch or things like this i think VBOV gave us this example earlier of casting things to other things just so the model can just just it just wants to get the test to
[00:13:10] pass um and so if you can't verify the uh maintainability of the code it gets way harder to train on this stuff um so you remember this picture verifying code quality and maintainability
[00:13:20] is orders of magnitude harder than the code runs and the test pass because the cost function of bad architecture is measured in months and years if you have a coding
[00:13:30] episode and then you only find out months later that like somebody vied this a little bit too hard it's really hard to propagate that reward signal back across the gap and now the frontier
[00:13:40] is getting better slowly and since I know someone's going to be in the YouTube comments about this yes I know benchmarks and verifiers are different and they actually have to be separate data sets but they're shaped the same and the the
[00:13:50] structure of these benchmarks is directionally correct so we're going to look at these as like what is the future of evaluating code maintainability um there's a really cool one called SWE Marathon from Abundant AI where they do like 400hour
[00:14:00] tasks of like clone all of Microsoft Excel every single feature uh and they have some sophisticated reward channel stuff uh deep suite from data curve is also like large
[00:14:10] tasks on oss repos that are not actually in the training set because they were never actually built in the real world uh and then you have frontier code from cognition um which is multipr tasks
[00:14:20] they do interesting things like hey if the model writes tests that don't fail on the pre- patch code then it gets penalized and we have a judge model that says okay uh did this follow all of our code quality rules
[00:14:30] um so we're getting better but I think models judging quality can only go so far uh because if the new model if the model knew what good code looks like it would probably write it in the first place
[00:14:40] uh and review agents and throwing more tokens at the problem it can raise the floor um but we're still constrained by what we can teach during RL um and so I will I
[00:14:50] will posit that for now we're stuck reading the code uh but we can still move pretty fast and of course there's a world where this is solved uh in the future and if you want to just keep yoloing prompts until you get to GPT7
[00:15:00] you don't have to think about this by all means please uh but bitter lesson be damned we've got some problems to solve so let's engineer our way out of this um so turning the lights back on
[00:15:10] we're going to put the code review back uh we're going to embrace this approach of like how do we plan up front to reduce the chance that we have a long or uh difficult review process we're going to find leverage we're going to
[00:15:20] use AI to help with this um the first thing we're going to do is we're going to do some sort of product review understanding what problem we're solving what's the desired behavior maybe looking at mockups here's a product review I
[00:15:30] was working on yesterday with a mockup of a new feature um once we have our product review we're going to and by the way we don't small stuff still just goes straight to the agent um but once we have the product review we're going to also do architecture
[00:15:40] system architecture a lot of people have been doing this for a while component contracts data models constraints um this is an example of a doc that we build to understand how these systems are going to
[00:15:50] fit together and what's like the highle picture of it from there we do something uh that I think is really underemphasized in uh agentic coding these days which is program design i think people assume
[00:16:00] that once you get the architecture right the model can just cook um but we I we often look into the types and the method signatures the program layout and the call stacks and so here's some
[00:16:10] examples i don't think you'll be able to read this one but this is like the level of abstraction we're at is how are we actually going to lay this stuff out and how are these systems going to interact uh Dylan Mullroy from Cloudflare talks a lot about
[00:16:20] how he's using these call graphs as part of his planning process i think this is exactly right um and then once we've done the pro program design we can do this thing called vertical slices um which is the order
[00:16:30] of implementation multi-reo coordination how are we going to build this across our entire system and how are we going to check it along the way i've talked a little bit about how models have horizontal plans i won't go too
[00:16:40] deep into it if you want to learn more about this you can go watch our talk from AI engineer Miami um couple shots of a dock like this going through the tests and the steps in between each phase um
[00:16:50] the main idea here is 30 minutes over here in pre-planning and alignment can save you hours in review and so it's actually feasible to still read every
[00:17:00] line of code um we're skip this part uh basically the the summary here is like you don't have too many PRs if you're drowning in PRs you actually have
[00:17:10] too many bad PRs um because a good PR is a joy to to review it's it's you're just reading through like "Yep this is great this is what we discussed this is what we talked about." Um
[00:17:20] but even if a PR needs 20% rework which is generous for a lot of AI AI vibecoded slop um it's an it's an emotional and intellectual burden on
[00:17:30] both the reviewer and the submitter um and so if you use model assisted planning and alignment your alignment is shorter because you use AI to get all the information at once your code review
[00:17:40] is faster because you aligned up front and your coding is faster because AI did it and so you're now you're actually really moving faster but you're still reading everything and you're still owning the code so closing
[00:17:50] advice um it's easy to hear all this and be a little bummed out uh I really like the world where we just yolo everything and we can just like not have to ever read code ever
[00:18:00] again but uh we're engineers and these are just constraints and models are good at certain things and they're not good at other things and so go figure out how to solve problems given a set of
[00:18:10] constraints uh use loops they're great go solve hard problems seek leverage um if you want to help with this um we're building human layer human layer is an AI IDE and collaboration
[00:18:20] platform it's building blocks for your software factory um and soon to be better verifiers for software quality um we've got sort of a Figma for cloud code and codec
[00:18:30] style collaborative workspace it walks you through the workflows for doing this sort of work and uh we are talking to design partners we are hiring founding engineers
[00:18:40] here in San Francisco and uh these slides are live you can go get them right now you can try human layer at human layer.com uh it's free for small teams go solve
[00:18:50] hard problems in complex codebases thank you all for your energy
```

