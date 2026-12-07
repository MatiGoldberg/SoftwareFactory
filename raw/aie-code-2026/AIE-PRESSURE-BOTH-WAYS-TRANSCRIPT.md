---
id: "AIE-PRESSURE-BOTH-WAYS-TRANSCRIPT"
title: "12 Rules for a Software Factory That Doesn't Ship Slop — Dex Horthy, Factory"
speaker_org: "Dex Horthy, Factory (formerly CEO and co-founder at Human Layer)"
date: "2026-11-23"
url: "https://www.youtube.com/watch?v=-NFMsM2y0Vk"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P1"
duration: "20:24"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
transcript_of: "AIE-PRESSURE-BOTH-WAYS"
gemini_doc: "https://docs.google.com/document/d/1ltgrzLscnvVmJE0T1E38UmU7ZBgAiXBh4k6yqqq-CUM"
---
# 12 Rules for a Software Factory That Doesn't Ship Slop — Dex Horthy, Factory

## 1\. Header

- **Title:** 12 Rules for a Software Factory That Doesn't Ship Slop — Dex Horthy, Factory  
- **Speaker(s) & Organization:** Dex Horthy, Factory (formerly CEO and co-founder at Human Layer)  
- **Upload Date:** 2026-11-23  
- **Length:** 20:24 (1,224 seconds)  
- **Video URL:** [https\://www\.youtube.com/watch?v=-NFMsM2y0Vk](https://www.youtube.com/watch?v=-NFMsM2y0Vk)

## 2\. Summary

Dex Horthy argues that software factories are not a radical break from the past, but rather 30 years of good software engineering practices with an agent replacing the human in the "build the thing" step. Citing new data from Slop Code Bench (where the best model scores \~16.3%) and a Faros study showing higher incident rates and unreviewed merges, he warns that unattended models degrade codebase quality over time. He structures software factories around "forward pressure" (automatically routing feature requests and 3 a.m. incidents into PRs) and "back pressure" (agentic code review, agentic testing, linters, and formal checks so agents can hill-climb autonomously). Horthy outlines 12 practical rules for building durable factories, including planning proportionate to "expected pain," visual alignment via HTML mockups (`show me`), giving agents rich test loops (browsers, screenshots, curl), anti-slop lint rules, feature flags for experimentation, compounding evals, and unifying code with design decisions in one forge. He concludes by introducing the Anti-Slop Manifesto (`slopmanifesto.com`), defining slop as imposing more review effort on the reader than effort spent producing it, and contending that human judgment and review remain essential.

## 3\. Mechanisms

- **Forward Pressure & Back Pressure Loops:** Forward pressure routes incoming feature requests and production incidents directly into the factory so an on-call engineer wakes up to a candidate fix PR instead of just a stack trace (`[00:04:05]–[00:04:25]`). Back pressure combines agentic code review, agentic testing, CI/CD, static linters, and formal verification (e.g., Lean checks) so agents hill-climb autonomously before human touch (`[00:04:30]–[00:05:10]`, `[00:06:00]–[00:06:20]`).  
- **"Expected Pain" Planning Calibration:** Choosing planning depth based on `likelihood of future change × difficulty of changing later`—using a quick two-sentence prompt for low-stakes UI tweaks, while investing in specs for hard-to-change foundations like database schemas (`[00:09:20]–[00:11:00]`).  
- **Visual Alignment (`show me` skill):** Replacing walls of agent text with HTML mockups, tables, and charts so humans can align visually before implementation (`[00:11:00]–[00:11:25]`).  
- **Agent-Accessible Verification Loops:** Giving agents browsers, screenshots, video, `curl`, and native build/run/test harnesses (e.g., iOS simulator) so they can verify outcomes themselves (`[00:11:25]–[00:11:35]`).  
- **Anti-Slop Lint Rules:** Enforcing \~100 TypeScript rules (Dylan Moy's Anti-Slop repo), Factory's ESLint plugin, or the Python code-quality rules forked from Slop Code Bench (`[00:11:40]–[00:12:10]`).  
- **Feature Flagging & Compounding Evals:** Integrating PostHog, Statsig, or LaunchDarkly so agents can ship prototypes behind flags, measure real performance, and compound learnings from past sessions (`[00:12:20]–[00:12:40]`).  
- **Unified Forge:** Co-locating code, designs, and decisions (Notion/Google Docs/Slack threads) in one forge rather than copy-pasting Claude outputs back and forth in Slack (`[00:12:40]–[00:13:20]`).  
- **Layered Factory Stack (What You Can't Buy):** Distinguishing commodity VMs/sandboxes and customizable harnesses (e.g., OpenCode, Pi) from bespoke organizational verification, which cannot be bought off the shelf (`[00:13:25]–[00:14:15]`).  
- **Anti-Slop Manifesto Principles:** Reviewing plans, designs, or high-stakes outputs, disclosing agent-authored drafts before sending, and pushing back when teammates send unreviewed AI output (`[00:14:40]–[00:19:15]`).

## 4\. Numbers

- **12 rules / 12 Factor Factories (previously 9):** `[00:00:12]` "this is 12 Factor Factories", `[00:05:50]` "we're going to do 12 great practices for software factories and I think the first time I started talking about this it was only like nine but we are at 12 now"  
- **15% (GPT-5.5) and 16.3% (Astra) on Slop Code Bench:** `[00:01:20]` "GPT 5.5 got a 15% Astra I think scored 16.3" (also `[00:07:40]` "Astra again is 16%")  
- **30% of PRs merging without review (Faros study):** `[00:01:30]` "we of course have the study from Feros of you know 30% of PRs merging without review longer comments more comments more incidents per PR more bugs per developer"  
- **30 years (pre-AI factory practices):** `[00:03:00]` "a lot of the things we hear about software factories today were around for 30 years"  
- **3 in the morning (on-call paging):** `[00:03:40]`–`[00:03:50]` "at some point something breaks at 3 in the morning... wake people up at 3 in the morning" (also `[00:04:15]`)  
- **200 custom rules (50 pre-AI, rest LLM-specific):** `[00:07:50]` "there's 200 custom rules uh 50 of them are based on things we've been doing for a while and a lot of them are custom based on looking at code that models write"  
- **6 months ago:** `[00:08:30]` "way less present in the you know six months ago models than they are in today's models"  
- **6 hours / 5 hours / 20 hours / 50% / 10% / 0% (planning vs. rework trade-off):** `[00:10:10]`–`[00:10:30]` "spend six hours working on a spec... two sentence prompt... maybe a 50% chance you send a couple more prompts... spend five hours handwriting a detailed spec and maybe there's a 10% of it you have to change afterwards uh or you could write all the code by hand in 20 hours and then there's like a 0% chance"  
- **5,000 years (reading text) vs. millions of years (visual):** `[00:11:15]`–`[00:11:20]` "we've been running away from predators and eating fruit for uh for millions of years we've only been reading text for about 5,000"  
- **40,000 installs (`show me` skill):** `[00:11:20]` "got about 40,000 installs"  
- **100ish rules (Anti-Slop TypeScript repo):** `[00:11:50]` "it's 100ish rules on like stopping agents from building slop"  
- **1,000-line PR / 10-page doc (cost \-\> 0):** `[00:16:10]` "the cost of producing a th a thousand line PR or a 10-page doc is approaching zero but the cost of reviewing it is still uh fairly constant"

## 5\. Verbatim Quotes

- `[00:02:10]` "software factories is just good engineering"  
- `[00:06:20]` "unattended uh models don't do a great job of maintaining and improving codebase quality over time"  
- `[00:08:35]` "it almost feels like we're like learn the the slop is amplifying over time"  
- `[00:12:10]` "slop is a tool not all slop is bad"  
- `[00:14:00]` "I don't think anyone can sell you verification of your code because only you know"  
- `[00:15:40]` "slop is when we put less effort into producing something than we ask their consumer on the other end to spend understanding it"  
- `[00:16:00]` "ai cannot replace human judgment it can only amplify our judgment or uh maybe perhaps our lack of judgment in certain cases"  
- `[00:16:20]` "it comes from tools that love to add and are not biased towards subtracting"  
- `[00:18:15]` "I believe there will always be alpha in reviewing something"  
- `[00:18:35]` "agent reviewers llinters verifiers they're very useful but they are not sufficient"

## 6\. Failures and Limits

- **Low multi-step evolution scores (Slop Code Bench):** Even top models (GPT-5.5 at 15%, Astra at 16.3%) struggle to evolve a codebase cleanly across sequential checkpoints (`[00:01:20]`, `[00:07:10]`–`[00:07:45]`).  
- **Regression in newer models:** Newer models (Claude, GLM) exhibited worse coding habits than models from 6 months prior, such as reverting to Python 2 `%s` formatting instead of f-strings (`[00:08:25]`–`[00:08:50]`).  
- **Unmeasured Fable 5.2 claim:** Horthy notes he had not yet finished benchmarking the claim that telling "Fable" it owns the codebase keeps it clean (`[00:08:55]`–`[00:09:10]`).  
- **Over-planning:** Spending 6 hours on a spec for a small task wastes time when a 2-sentence prompt would suffice (`[00:10:05]`–`[00:10:15]`).  
- **Verification cannot be productized:** No vendor can sell a black-box verifier for a company's bespoke multi-repo codebase (`[00:13:55]`–`[00:14:10]`).  
- **Asymmetric review cost & compounding slop:** Generating 1,000-line PRs or 10-page docs is nearly free while review cost stays constant; unchecked slop in docs, chat, and code gets copied by future agents and erodes team morale (`[00:16:10]`–`[00:17:00]`).  
- **Agent reviewers are insufficient:** Automated reviewers, linters, and verifiers help but cannot replace human review and judgment (`[00:18:35]`–`[00:18:45]`).

## 7\. Topics

- requirements/spec  
- design  
- implementation  
- code review  
- testing  
- merge  
- deployment/rollout  
- monitoring/incident  
- org adoption  
- autonomy/trust

## 8\. Unclear / ASR Notes

- `[00:01:15]` "slap code bench" — ASR for Slop Code Bench.  
- `[00:01:35]` "Feros" — ASR for Faros (AI).  
- `[00:02:20]` "Eno from factory" — \[unclear\] exact spelling of speaker's name.  
- `[00:08:05]` "Gabe Waransky" — \[unclear\] exact spelling of University of Wisconsin lab researcher's surname.  
- `[00:11:15]` "Kod" — \[unclear\] person quoted on evolutionary reading/predators.  
- `[00:11:45]` "Dylan Moy" — \[unclear\] exact surname spelling of Cloudflare principal engineer.  
- `[00:19:50]` "Tariq's talk" — \[unclear\] exact spelling of next speaker's name.

## 9\. Full Transcript

```
[00:00:12] hi everybody uh I'm Dex this is 12 Factor Factories uh which started as a joke title but then everyone started calling it that so
[00:00:20] uh and the war on slop uh so thank you all for coming um I like to yap about coding agents on the internet and like a year ago we did the whole context engineering
[00:00:30] thing uh a lot of views on YouTube and up until about a week ago uh I was the CEO and co-founder at a company called Human Layer uh the multiplayer coding agent workspace uh
[00:00:40] and for those of you who are blessed to not be uh quite as terminally online as uh some of us may be uh we are now part of Factory which I'm very excited about and I will be touching on during this
[00:00:50] talk uh but I want to get right into it uh last summer was all about this like you know 3 months ago it feels like forever factories were all the hype um and I gave an intuition based talk back in June
[00:01:00] of like we should probably still read the code and here's how RL and verifiers are working and like exactly as um our friends at Google were saying you know models really like just solving the tests just
[00:01:10] getting them to pass um I now have some data beyond just that intuition um there's a benchmark called slap code bench which we just released actually today uh a bunch of new data on uh from
[00:01:20] the lab at University of Wisconsin um but very unsaturated benchmark you know GPT 5.5 got a 15% Astra I think scored 16.3 so like
[00:01:30] we are getting better at this but there's a lot of a lot of ways to go i'll talk all about that data in a sec we of course have the study from Feros of you know 30% of PRs merging without review longer
[00:01:40] comments more comments more incidents per PR more bugs per developer uh and I I titled this talk I don't I don't think it was quite correct i said why software factories fail and everyone said "Oh Dex
[00:01:50] is the anti-software factory guy dex hates software factories.\" I actually love software factories i'm a huge fan uh the the title was probably more along the lines of you know there are certain
[00:02:00] things you could do in your software factory that would cause it to fail and uh here's what those things what I think those things might be and you know please uh please don't do them uh maybe the dark
[00:02:10] factory thing um but I think the main takeaway here and I think we've heard this from a lot of folks uh is software factories is just good engineering um friend of the friend of the friend of
[00:02:20] the pod friend of the conference uh Lauren was talking about this yesterday of like a lot of this is just stuff we've been doing for a long time actually Eno from factory had a really the post is much longer but it's like the factory
[00:02:30] mindset is about how do we standardize our process not just the output um and there's a whole bunch of stuff we'll dig into there on like how we're thinking about that um but I try to kind of make the same point right is
[00:02:40] like your standard software factory is going to look something like you have some engineers some product managers maybe CEO or someone to drive the vision
[00:02:50] and uh those people are going to come up with stuff that we want to build and they're going to put it in a tracker this is again this is preAI a lot of the things we hear about software factories today
[00:03:00] were around for 30 years right you take stuff off the tracker you build it you run some unit tests automated tests maybe you poke it locally when you're ready you make a pull request
[00:03:10] at that point someone might pull it down uh interact with it test it um your CI is going to run a bunch of checks and static llinters and like none of this is like that new uh and if anything
[00:03:20] is wrong with it you send it back you go fix the problems and uh when it's actually ready to go to prod we do some canaries and rollouts and feature flags and all kinds of fun stuff
[00:03:30] there uh and eventually it makes contact with our users and uh I love our users I love customers uh but uh they do like to complain about things that are broken and uh ask
[00:03:40] for stuff that we haven't built yet uh and so that goes back to the team uh and at some point something breaks at 3 in the morning and the customers are the first one to figure it out so we add monitoring so that we can wake people up
[00:03:50] at 3 in the morning and they can solve it before anybody notices uh this is your preAI software factory and the basic point is like all you need to do to make this agentic is replace
[00:04:00] someone builds the thing with an agent builds the thing uh so you have orchestration i'm not going to go into the details of the sandbox and the model and all this stuff um but you can incrementally build this up by adding what I'll call
[00:04:10] forward pressure what causes work to start can we take all of the feature requests and just route them straight to our factory can we take all of the incidents that happen so that when I get paged at three in the morning I'm
[00:04:20] looking at a pull request that we think is going to solve it not just uh a stack trace about what went wrong um so the forward pressure what causes new work to start
[00:04:30] uh and back pressure which is sort of like okay cool now we can build things in minutes or hours uh but the review and testing still takes hours or days if we're doing it in the old way so we bring in agentic code review
[00:04:40] agentic testing anyone doing agent agents code reviewing their poll requests okay I thought it would be a little bit more but that's pretty good y'all are y'all are catching up um
[00:04:50] and then we invest heavily into our CI/CD and our llinters and our doing like lean checks on their code like formal verification all right hardcore i like it um
[00:05:00] so the back pressure how how do we let agents hill climb to a better outcome without needing to involve humans how do we just overall increase the quality of what is coming out of our build step and agents help here
[00:05:10] but a lot of what makes software factories good is stuff we've kind of had for decades uh and just like context engineering uh which was a thing that I was talking about last summer in like June of 2025
[00:05:20] there was all these ideas of like rag and memory and state and history and all this stuff and we tried to like distill out what are the timeless things that go into building agents uh and so I want
[00:05:30] to distill out now some of like what I think are the timeless things that go into building and designing a software factory um because there's a lot of noise and hype uh like I said termally online Twitter is going to break
[00:05:40] your brain if you uh spend too much time wondering what everyone else is doing um I'm also going to talk about slop uh because I have a very fun project that I've been working on with Swix and a couple handful
[00:05:50] of other speakers here uh but we'll get to that later um we're going to do 12 great practices for software factories and I think the first time I started talking about this it was only like nine but we are at 12 now
[00:06:00] so I'm very excited about this um I touched on this but loops was this concept that was very in vogue i think this is much more useful if you think about the uh interplay of forward pressure and back
[00:06:10] pressure um so you know again very hyped up but the actual tactical thing is like how do you start work automatically and how do you make sure that whatever comes out and is touched by a human
[00:06:20] by the end all the lowhanging stuff is already fixed the outcome is as good as it can be uh autonomously uh number two I will call know your enemy i will still posit that uh unattended
[00:06:30] uh models don't do a great job of maintaining and improving codebase quality over time so if you care about having a system that's going to be still maintainable in three or six months um
[00:06:40] I mean again I gave this talk I said please read the code because a lot of it is slop uh agents got really good at solving one-off problems and making video games and blender slop and all this stuff
[00:06:50] uh I don't think you know if you steer a model to fix your codebase it can go fix your codebase but then you have to know what is there and what you want uh so if you are just handsoff pushing features into
[00:07:00] the machine you may not find that it autonomously will make things better over time um back then I didn't have a benchmark now I have a benchmark uh that basically has the
[00:07:10] model solve problems in checkpoints like a model can clone all of Excel or Reddus in a couple days uh maybe even a couple hours now with like agent swarms uh but that requires knowing the entire problem
[00:07:20] in advance and most of us don't write software that way most of us ship a feature and then ship another feature and then ship another feature and if you're building by hand without AI along the way you say "Oh that's
[00:07:30] a bad abstraction we need to centralize this or we need to remove this." And so this is a benchmark that metals measures a model's ability to evolve a codebase over time um and so Astra
[00:07:40] again is 16% very unsaturated um there's a bunch of data here i probably don't have time to look at all of it but we can look at uh code quality metrics like uh cyclomatic complexity
[00:07:50] lines per symbol high uh the the percentage of functions that have high complexity there's more there's 200 custom rules uh 50 of them are based on things we've been doing for a while and a lot of them are custom based
[00:08:00] on looking at code that models write comparing it to pre-AII repos um I wrote a long article about I've wrote a bunch uh Gabe Waransky who runs the lab that does this benchmark just uh
[00:08:10] put up this paper today uh based on some of the research we did with them uh there's a bunch of stuff in here i probably don't have time to go through all of it but they also test the model's ability to design good libraries
[00:08:20] and interfaces uh the most the craziest one here is like models did learn uh to use exceptions instead of returning tupils in Python uh there was a lot of patterns that
[00:08:30] were identified as like probably not great uh that were way less present in the you know six months ago models than they are in today's models so it almost feels like we're like learn the the slop is
[00:08:40] amplifying over time um and Claude and GLM are now writing Python 3 in Python 2 style so we have uh you know percent s uh format strings are back and
[00:08:50] they will not use frrs by default anymore so things to be aware of you may not care about this i care about this um the jury is still out on fable 5.2 i love reading the entropic blog posts about
[00:09:00] like how to prompt the new models and so the allegedly if you tell Fable it owns the codebase it should keep it clean i haven't tested this yet we're running the benchmark in the background right now uh but for those of us not building FPS
[00:09:10] games shouts out to Ben built a cool game uh you should go watch this video it's insane uh you should know your enemy you should understand that like work with this in mind that if you need your
[00:09:20] codebase to last a long time or your codebase has been around for a long time um we should probably maintain understanding of the system and the code um to do this we like to plan before
[00:09:30] we build uh I highly encourage this you should do this we used to do this before in this old software factory people realize especially when building things took uh hours or days
[00:09:40] and when testing and reviewing things took hours or days even if this part is faster this part is probably still slow if you're doing it properly we would have architecture review and we would have sprint planning and
[00:09:50] we would talk as a team and we would align in the hopes that we might decrease the percent chance that we'd have to rework something later we wanted to be rather sure that we're building the right thing in
[00:10:00] the right way before we actually go and spend time building it time in tokens and then get to review and have to rework it um a lot of people uh overdo this as well i've overdone this
[00:10:10] for sure where you spend six hours working on a spec and you're like I feel like I could have just yoloed this uh because sometimes you can just yolo two sentence prompt and if it's smaller you don't care there's maybe a 50%
[00:10:20] chance you send a couple more prompts and then it's good you could spend five hours handwriting a detailed spec and maybe there's a 10% of it you have to change afterwards uh or you could write all the code by hand
[00:10:30] in 20 hours and then there's like a 0% chance well the 0% chance you have to rework it because of something the agent did you know people still make mistakes too um but I think about this in terms of expected pain
[00:10:40] like how likely will this have to change later times how hard will it be to change uh I don't argue with the model during planning about what color the button is going to be but
[00:10:50] I do want to make sure we get like our database schemas right and stuff like that um because that's really hard to change later so based on your problem and what you're doing and your codebase you should probably decide where on this spectrum
[00:11:00] you want to land um align visually uh I published a skill called show me which is like optimized for instead of reading walls of text you get HTML mockups you get tables you get charts
[00:11:10] you get all this stuff that you know is optimized for uh the human brain which is very visual uh we've been I think Kod has said you know we've been running away from predators and eating fruit for uh for
[00:11:20] millions of years we've only been reading text for about 5,000 uh anyways you can get this got about 40,000 installs um you should help agents test their work um screenshots browsers videos curl
[00:11:30] whatever you can do to help the agent again he'll climb against an outcome give it an if you're building an iOS app make sure it can build run and test that app in whatever environment it's running um you should fight slop with
[00:11:40] anyone here writing in TypeScript okay some people are feeling lazy i feel like it should be more than that but um this is a repo from uh Dylan Moy who's a principal
[00:11:50] engineer at Cloudflare Anti-Slop if you haven't if you're not using this you should go check it out it's 100ish rules on like stopping agents from building slop uh factory also has an ESLint plugin that I
[00:12:00] should probably mention um and also again the you can go slop fork all of the uh Python code quality rules out of slop codebench this this exists for your language you should use it
[00:12:10] um slop is a tool not all slop is bad vibe coding prototypes side projects if you have something behind a feature flag you just need to like figure out if people even want it uh before you go put in the time i
[00:12:20] think it's like it's great i don't think there's like always always always every line of code has to be perfect um you should give models a feature flagging system uh post hog or statig or launch darkly
[00:12:30] or whatever it is so they can try stuff and see if it performs better and then make decisions about uh what the right thing to be in your tool uh you should compound over time eval everything learn from past
[00:12:40] sessions uh and you should unify your forge uh what I mean by this is you know we used to send git patches around on mailing lists i think Lionus and the Linux people still do this but most people keep all their
[00:12:50] code in GitHub um and so before the ANA for Forge we have centralized patches but uh we still have uh people pasting like clawed answers back and forth in Slack
[00:13:00] and hopefully like not doing too many rounds of that because it's like I copy out of mine and send it to my coworker he paste it into his agent and then they send it back to me and then I paste it into my agent maybe
[00:13:10] we get an answer so like centralizing all of your designs and decisions and like whatever you have in like notion and Google docs and whatever it is uh should like you should try to bring those things as close as possible
[00:13:20] together so you can understand not just the code about what something was built but all the decisions that went into it um you can't buy everything i think there's things in this space that just cannot be productized
[00:13:30] obviously you can buy VMs or you can bring your own dev environment I think is very personal to most teams uh the harness of course you can go get a frontier harness or you can use something minimal like open
[00:13:40] code or pi and customize the heck out of it uh and then you have this control plane picture of like how do you collaborate on sessions and plans how do you do automations and scheduling how do you respond to events all this
[00:13:50] governance stuff uh part of the reason I'm really excited to be working with factory on all this stuff is like they have a much bigger view of this picture and have a lot more stuff solved here uh but there are parts especially
[00:14:00] at the top here is like I don't think anyone can sell you verification of your code because only you know if you have hundreds of engineers and hundreds of repos you have those opinions and you know how to test your code
[00:14:10] uh not just a black box you can buy there are building blocks that are undifferiated but the idea of software factory I think is it's a way of thinking about our work um so
[00:14:20] that's software factories I also want to talk about slop um it's factories are about how do we increase human leverage right how do we get the return on our time uh and
[00:14:30] I've talked a little bit about why humans should be involved and like what it means to be a diligent steward of what we're building and what we're doing um but it's I think it's bigger than just software so I'm very excited to announce
[00:14:40] the uh anti-slop manifesto um which you can go if you go to slop manifesto.com you can read it i'll put their URL up later uh but we built this in collaboration with
[00:14:50] a lot of people here both attendees and speakers uh special shouts out to Swix and Philip uh it has signers from uh Zoom Info and uh I think XAI
[00:15:00] and OpenAI and like there's a lot of cool people on there i I encourage you to go read it and check it out uh and be a part of you know but I'll tell you what's in it um we value outcomes
[00:15:10] over outputs we value understanding over speed we value our own thinking over whatever the model came up with as a first draft um we value better
[00:15:20] work over easier work um we value improving the system over just patching outputs um and the things we believe are that AI is
[00:15:30] the most useful tool most of us have ever worked with but it can create a like a swarm of agents can produce more work in a single day than a human can review in their entire career look at some
[00:15:40] of the math stuff coming out of OpenAI um slop is when we put less effort into producing something than we ask their consumer on the other end to spend understanding it um and using
[00:15:50] AI doesn't necessarily make something slop um but it happens when we pass off AI output without taking responsibility for its quality or for the reader's experience
[00:16:00] um I believe strongly been saying this for a year now ai cannot replace human judgment it can only amplify our judgment or uh maybe perhaps our lack of judgment in certain cases
[00:16:10] um and the slop is asymmetric um the cost of producing a th a thousand line PR or a 10-page doc is approaching zero but the cost of reviewing it is still
[00:16:20] uh fairly constant and slop proliferates when we repeatedly work around problems instead of solving them correctly it comes from tools that love to add and are not biased
[00:16:30] towards subtracting um I'm not going to name names uh but I I think a lot of slop comes from pressure uh companies are pushing their people to redefine what is
[00:16:40] humanly possible um and I think slop compounds so the more slop sits in our knowledge base in chat in code the more of it the next agent
[00:16:50] reads and copies um and the more slop flying around our team the more we lose the will to fight it and everything gets worse over time communication and quality and all of this
[00:17:00] so uh as the sign we the undersigned of the anti-slot manifesto h guys is it uh a little hot in here uh I might just have to pop off the jack there we
[00:17:10] go uh they couldn't give me one of these with a factory logo on it yet but I'm sure it's coming soon um thus we uh the anti-slop uh undersigners
[00:17:20] resolve that human time and attention is incredibly valuable uh so we optimize for using it wisely uh we fight slop because AI should make our work better
[00:17:30] not not uh not just easier um we optimize our systems and tools and products for the efficient elicitation of human intent and for efficient human understanding
[00:17:40] um and we do our own thinking when working with a model uh we explore resources code prior art we really want to understand the problem before we actually get to work um and we own the intent and the taste
[00:17:50] and the consequences of what we ship however much AI helps us to make it we own it and when an agent wrote something that we're sending somebody we make that clear and we actually make sure it's good
[00:18:00] before we drop it in Slack or email or whatever it is um and when someone sends us slop this is also like we have to we have to push back we have to tell people you know kindly empathetically then ask them to like review it
[00:18:10] first um and most of us it's a journey i've been I've been on both sides of this one uh so I've had to have that note um I believe there will always be alpha in reviewing
[00:18:20] something um as models get better we may stop reading most of the code uh we may still review a plan or a design or a result but if you don't review anything if you bring nothing
[00:18:30] to the table no thinking then you're just going to get the same AI output as everybody else um agent reviewers llinters verifiers they're very useful but they are not
[00:18:40] excuse me they are not sufficient so for now we'll still review some subset of the outputs uh what subset of course depends on the stakes um but what shipped who's using it and
[00:18:50] how it's helping them matters far more than lines of code or PRs merge or god forbid the number of agents were running in parallel uh it's cool if it gets you to the outcome
[00:19:00] um but unreed output isn't always necessarily bad you know slop is a cool oneshot prompts um vibe coding these are all like high leverage things that are in the right place slop
[00:19:10] is bad when it undermines our outcome if we want to make a good product a maintainable system we want to save people time and energy uh if slop undermines that then it's bad uh and I
[00:19:20] guess finally like none of us has this figured out uh we're each relearning what we will and won't accept and there's no single right answer here you got to calibrate yourself um the world moves fast
[00:19:30] um my goal here is these are principles that we can use to embrace our important human role in harnessing AI safely responsibly in a way that creates
[00:19:40] value for everyone um for many years to come so you can read and sign the manifesto at slot manifesto.com um TLDDR uh you
[00:19:50] know give a shit care about what you're doing um I'm going to stick around for Tariq's talk but then uh what is that slide all right i'll be hanging in the hallway afterwards um
[00:20:00] come say hi uh keep learning keep giving a shit uh I'm excited to keep building with y'all thank you so much
```

