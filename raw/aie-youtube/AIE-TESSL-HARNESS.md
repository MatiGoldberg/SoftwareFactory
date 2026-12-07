---
id: "AIE-TESSL-HARNESS"
title: "Harness Engineering: How to Build a Software Factory — Dru Knox, Tessl"
speaker_org: "Dru Knox, Head of Product & Design, Tessl"
date: "2026-10-06"
url: "https://www.youtube.com/watch?v=X6l4lpA0_NY"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P2"
duration: "20:31"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1gpRRwcVlmOQIfHyNZ2Kg-9c3cKFM7C-x_GeDgJofY6Y"
---
# Harness Engineering: How to Build a Software Factory — Dru Knox, Tessl

## 1\. Header

- **Title:** Harness Engineering: How to Build a Software Factory — Dru Knox, Tessl  
- **Speaker:** Dru Knox, Head of Product & Design, Tessl  
- **Upload Date:** 2026-10-06  
- **Length:** 20:31 (1,231 seconds)  
- **URL:** [https\://www\.youtube.com/watch?v=X6l4lpA0\_NY](https://www.youtube.com/watch?v=X6l4lpA0_NY)

## 2\. Summary

Dru Knox defines a software factory as an agentic system where agents write all end-user product code while engineers become internal tool builders who improve the factory's autonomy, automation, and quality. Rather than merely shipping faster with "slop," Knox argues the true payoff of a factory is higher code quality, eliminated bug backlogs, and broader participation from non-technical teammates. Reaching this state requires "harness engineering" (also called loop engineering), organized around three feedback cycles: fast inner loops before a PR is opened, exhaustive outer loops on the PR (like agentic QA and mutation testing), and meta loops that inspect logs, PRs, and user feedback to prevent recurring mistakes. Knox breaks factory construction into three sequential layers: a legible control plane (issue trackers, PR reviews, skills registry), an agent-ready stack (CLI/API access, production logs, execution sandboxes), and continuous improvement loops. He concludes by showing how Tessl's skills registry, Linear-to-GitHub connectors, Tessl Agent, and Tessl Launch help teams adopt these workflows incrementally while tracking manual takeovers, human PR comments, and unprompted PRs.

## 3\. Mechanisms

- **Three Factory Pillars:** Optimizes **autonomy** (reducing human nudges/corrections), then **automation** (reducing human review/verification), while holding **quality** constant and eventually raising it.  
- **Inner Loop (Pre-PR):** Fast, cheap iterative checks run continuously by the coding agent while working on a PR to improve autonomy without human intervention.  
- **Outer Loop (At PR):** More expensive, exhaustive verification checks run once when a PR is opened—such as agentic QA or mutation testing—to replace manual human verification; the agent iterates on the results.  
- **Meta Loop (Cross-SDLC):** Sits outside development, observing coding agent logs, PR comments, issue trackers, and user feedback to detect mistakes that slipped through or required human correction, feeding updates back into inner/outer loops (e.g., updating a playbook/skill).  
- **Layer 1 — Control Plane:** Moves workflows onto legible surfaces: all work starts as an issue in an issue tracker (e.g., Linear), executes via a headless agent in a sandbox, opens a GitHub PR where engineers comment, and standardizes playbooks in a skills registry or shared repo.  
- **Layer 2 — Agent-Ready Infrastructure:** Exposes internal services, CLIs, APIs, production logs, and clickable product environments with proper governance/compliance, plus documented "company brain" workflows and execution sandboxes.  
- **Layer 3 — Improvement Loops:** Automated daily/weekly codebase sweeps (architecture quality, code duplication, test suite quality, security vulnerabilities), CLI feature playbooks, and mining PRs/issues for repeated tasks (e.g., hunting flaky tests) to convert into automated GitHub Actions.  
- **Tessl Product Suite:**  
  - **Skills Registry:** Versions workflows/automations with built-in security/quality reviews and publishing permissions.  
  - **Issue-to-PR Connectors:** Linear-to-GitHub integration to trigger GitHub workflows from tickets, plus agentic code review standards.  
  - **Tessl Agent:** Mines PRs and issues to surface repeated tasks and turn them into automated skills, alongside one-click weekly maintenance scans.  
  - **Tessl Launch:** Runs any codified skill on a chosen coding agent (Codex, Claude Code, Gemini, or Tessl Agent) inside a long-running sandbox with a GitHub token to open PRs and respond to review comments.  
- **Factory Progress Metrics:** Tracks manual takeovers, human PR comments, and percentage of PRs initiated without human input.

## 4\. Numbers

- **\[00:13:30\]–\[00:13:40\]** "spend a week spend two weeks" — *"this is probably the most unplannable and most like spend a week spend two weeks and just get it done"*  
- **\[00:16:30\]** "six months later", "40% there" — *"so that you six months later like oh wow we're like 40% there to a software factory we never had to stop and delay shipping"*

## 5\. Verbatim Quotes

- **\[00:02:20\]–\[00:02:30\]** *"a software factory is any agentic system where all of the end product of what you're building and shipping to users is created by agents and your software engineering teams effectively focus on building the factory"*  
- **\[00:03:40\]–\[00:03:50\]** *"you can have high autonomy in the sense that agents frequently are oneshotting the problems you're giving them but low automation because you don't trust it yet"*  
- **\[00:05:10\]–\[00:05:20\]** *"with a software factory the idea of a backlog kind of goes away and so you actually just have much more capacity to work on test quality improvements architectural refactors"*  
- **\[00:06:10\]–\[00:06:20\]** *"harness engineering uh as a sign of how fast terms evolve it's also started to be called loop engineering over the last couple weeks"*  
- **\[00:09:30\]–\[00:09:40\]** *"you're coming up with best practices that go out of date the next week and then two weeks after that and actually at some point they become antiatterns"*  
- **\[00:10:00\]–\[00:10:10\]** *"harness engineering is fundamentally unplanned work so you will start shipping a feature you have no way to anticipate will agents fail how will they fail"*  
- **\[00:13:20\]–\[00:13:30\]** *"there's no one who has come in thinking like yeah yeah yeah it's not going to be that hard for us has left saying that at the end"*  
- **\[00:19:40\]–\[00:19:50\]** *"driving down manual takeovers driving down human PR comments so these are like metrics that you can track to see like how far am I towards software factory"*

## 6\. Failures and Limits

- **Rapidly Obsolescing Best Practices:** Harness engineering changes weekly; today's best practices can become anti-patterns within weeks, forcing teams to act like AI researchers (`[00:09:20]–[00:09:50]`).  
- **Unplanned Work vs. Deadlines:** Fixing agent failures competes directly with feature shipping, trapping teams between missing deadlines or never improving the agent (`[00:10:00]–[00:10:40]`).  
- **Illegible Local Signals:** Critical failure signals are trapped in local coding agent logs, individual machines, or engineers' heads rather than shared surfaces (`[00:10:50]–[00:11:10]`).  
- **Hidden Infrastructure Dependencies:** Making a stack "agent-ready" exposes hidden local configs, missing CLI/API access, and compliance hurdles around production logs (`[00:12:51]–[00:14:10]`).  
- **Initial Quality Dip:** Teams may experience a small initial quality dip while transitioning to a factory before quality rises (`[00:05:30]–[00:05:40]`).

## 7\. Topics

- requirements/spec  
- implementation  
- code review  
- testing  
- deployment/rollout  
- monitoring/incident  
- identity/security  
- org adoption  
- autonomy/trust

## 8\. Unclear / Auto-Caption Notes

- `[00:00:12]` "Drew Knox" / "Tessle" / "Tesla" — \[unclear\] auto-caption spellings of **Dru Knox** and **Tessl**.  
- `[00:19:00]` "codeex cloud code" — \[unclear\] auto-caption for **Codex, Claude Code**.

## 9\. Full Transcript

```
[00:00:12] quick introduction my name is Drew Knox i'm the head of product and design at Tessle tessle is
[00:00:20] an agent enablement platform we help you go from scaling skills to building your own software factory so today I'm going to talk about a
[00:00:30] few things the core is going to focus on harness engineering which we see as sort of the new discipline of agentic development and how you can use it to
[00:00:40] ladder up to a software factory so before we get started a few prerequisites this is a bit of an advanced talk in the sense that
[00:00:50] like if you aren't already using coding agents what I'm about to walk through is probably not where you want to get started so I'm sort of assuming that if you're working with coding agents you're
[00:01:00] used to having a couple sessions at a time uh you've gotten to a place where coding agents will for like easy tasks
[00:01:10] and maybe medium complexity tasks frequently do the right thing this you're sort of at the sweet spot for starting to think about harness engineering starting to think about a software factory
[00:01:21] what I'm going to say here is not exclusive to that but that's where you'll get your best results so I'm going to walk through a few things first I want
[00:01:30] to define software factory and talk a little bit about why you might want to build towards one second we're going to then focus a lot on harness engineering which is
[00:01:40] kind of the core practice or skill that you'll use to reach a software factory we'll talk about what are going to be the components you work on while you're doing harness
[00:01:50] engineering and finally I'll walk through how the Tesla product uh briefly can help you along that journey but most of the topics I'm going to talk through here today work
[00:02:00] with any stack they're mostly techniques tesla makes them easy but they're not exclusive to us okay part one software factories what
[00:02:10] are they there's no strict definition i'm sure you're all probably as frustrated as I am with how quickly terminology changes and migrates
[00:02:20] in the in the industry today but roughly speaking a software factory is any agentic system where all of the end product of what
[00:02:30] you're building and shipping to users is created by agents and your software engineering teams effectively focus on building the factory so they work on making
[00:02:40] the factory more autonomous more automated and raising the quality of what it produces i'll go into each of those terms in just a second that's kind of the core idea of a
[00:02:50] factory though is everyone on your team effectively becomes internal tool builders and then you're building a system that produces your product
[00:03:00] so I mentioned three key metrics these are sort of like the pillars you need to think about when building towards a software factory and they sort of go in this order so
[00:03:10] autonomy is effectively how much human intervention do you need to get to the right answer so how many times you need to correct the code or provide
[00:03:20] a nudge on how the agent should be building automation uh oh sorry I've gotten them flipped here uh autonomy is the first one it's how much do you have to
[00:03:30] do humans have to correct automation is how much can you let them run right how much do you need to review or build trust in the solution before you accept
[00:03:40] it they sound quite similar but there is a difference you can have high autonomy in the sense that agents frequently are oneshotting the problems you're giving them
[00:03:50] but low automation because you don't trust it yet and so you're reviewing all of the code directly you are manually verifying everything so they are distinct things that
[00:04:00] obviously have a connection right you have to build up autonomy first before you can move to automation the final quality probably the most self-explanatory
[00:04:10] how good is the product that you're actually producing for your users these metrics are like your usual user analytics your uh
[00:04:20] test quality your test coverage etc as you work towards a factory you're going to go improving autonomy then approving automation all
[00:04:30] while keeping quality constant and then the sort of payoff at the end why would you want a software factory is that ultimately we think you can raise quality once you have a
[00:04:40] factory so talk about this a bit i think most folks look at factories as a way to ship faster they'll say like oh yeah you'll get a little
[00:04:50] bit of slop but my god you'll you'll launch so much more features like the cost return the ROI will be worth it i think that's a very shortterm phenomenon right
[00:05:00] as agents are sort of coming online and getting better in reality yes you will move to higher velocity with a factory but every team
[00:05:10] has backlogs of bug fixes or improvements that they wish they could be making that they just don't have time to do or explorations that they wish they were they were
[00:05:20] doing with a software factory the idea of a backlog kind of goes away and so you actually just have much more capacity to work on test quality improvements
[00:05:30] architectural refactors so at Tesla we believe that yes at first as you transition you will want to keep quality constant or maybe like a very small dip
[00:05:40] but that the ultimate payoff is you should see better quality uh in the code that you're producing also it's great for your overall team collaboration styles so
[00:05:50] once you've moved to a software factory it's much easier for people who aren't in technical roles to contribute ideas so it's easier to explore more and to have more perspectives coming
[00:06:00] in and contributing while your engineering team is much more focused on building the underlying system that everyone is using to push features out to your users so I think ultimately it
[00:06:10] leads to a more dynamic and inclusive uh development experience so how do you get to a software factory harness engineering
[00:06:20] uh as a sign of how fast terms evolve it's also started to be called loop engineering over the last couple weeks um this is really the core discipline that
[00:06:30] you're going to take to get towards a software factory at its core harness engineering is you know I mentioned the software factory is building your product
[00:06:40] you are building the loops that automate and improve the quality of your factory so what do I mean by loops what are the loops that
[00:06:50] you might be working on there are three core concepts each at maps to a certain phase of development so
[00:07:00] you have your inner loop which is as the coding agent is working on a PR before it has put it up right so these are very fast iterative loops you want them
[00:07:10] to be cheap you're expecting the agent to run them all the time improvements here will drive better autonomy the they help catch things and correct the agent without your
[00:07:20] uh coming in and human intervention once the PR is up you move to the outer loop so this is where you're going to put more expensive
[00:07:30] exhaustive checks that don't make sense to run over and over again as the agent is iterating on features but they do encode things that otherwise a human would have
[00:07:40] to verify to build confidence in the system and so this is because they're more expensive but they are taking away human review time they can be worth it right so this is where you might put something like
[00:07:50] aentic QA or where you might say like run mutation testing to check the quality of our test suite this is for expensive things you want to run once when
[00:08:00] the PR goes up and then have the agent iterate on on the results finally you have the metal loop this is where you'll drive
[00:08:10] quality so the metal loop sits outside of the development process it observes your coding agent logs it looks at PRs your issue
[00:08:20] tracker user feedback and it's basically finding mistakes that are making their way through the pipeline to your users or that you had
[00:08:30] to correct as a human to stop that from happening and it feeds back into the inner and the outer loop to make sure that that mistake is not made again so the outer loop
[00:08:40] is what really kind of once you have the infrastructure for each of these loops the outer loop or sorry the metal loop is where you're going to be actually driving from
[00:08:50] a certain percentage of like how AI native am I you're going to be driving it up by investing in your metal loop before
[00:09:00] we get into like what are the components what do you do to actually accomplish this i think full disclosure upfront harness engineering at least uh raw unassisted
[00:09:10] harness engineering is hard for a few specific reasons that basically come down to human psychology so the first hopefully this one will go away
[00:09:20] over time but it's a new discipline and it's changing very fast and so a lot of teams that get into harness engineering you basically
[00:09:30] become an AI researcher just to try and keep up you're reading papers you're watching blogs you're coming up with best practices that go out of date the next week and then
[00:09:40] two weeks after that and actually at some point they become antiatterns and you don't want to do them anymore uh and so there just like a lot of time and space you'll devote to keeping up with how
[00:09:50] to do harness engineering and so if you want to get into this discipline you need to have a sort of upfront approach to how you're going to solve this problem how are you going to make time and space
[00:10:00] to keep up with the knowledge that's changing every week the second and this one is more durable in my opinion harness engineering is fundamentally unplanned
[00:10:10] work so you will start shipping a feature you have no way to anticipate will agents fail how will they fail how long is it going to take me to fix it
[00:10:20] and all of that work that you're going to do to try and make the agent better competes with shipping right so it will slow you down from getting the features out and we all know that is just a perpetually
[00:10:30] hard trade-off to make you either don't do it and you get stuck in the local maxima of the agent never improves or you do it and you miss your deadline for the feature and you get in trouble
[00:10:40] and so no one ever does it the final piece is that once you've solved these initial problems to like make time and space for harness engineering
[00:10:50] you'll find that a lot of the information you want access to is not available it's hidden away in local coding agent logs or it is on someone's machine somewhere it's in
[00:11:00] someone's head a lot of the signals that you want to see to make agents better you need to do some work to move your workflows onto surfaces where everything
[00:11:10] is saved and publicly available for later optimization loops okay with all that aside then what are the pieces that you should be working on as
[00:11:20] you're doing harness engineering i've broken it into three layers these aren't by any means standard terms though if you want to help me make them so I would be
[00:11:30] forever grateful the first layer and these are sort of like in the order you need to do them as far as Tesla is concerned is you have to get your control plane right and so
[00:11:40] I mentioned how most of the data that you want to have access to to make agents better and move towards a software factory is not legible if you
[00:11:50] move your workflows into for example at Tessle we have all issue all work starts as an issue on the issue tracker it gets sent to a headless agent
[00:12:00] running in a sandbox the agent puts up a PR and then engineers engage with comments on the PR so it still has manual correction it still has manual
[00:12:10] interface but now all of your touch points with the agent are legible so we can you can then point tools at them to pull that information down and make things better
[00:12:21] typically the three things that everybody comes to when they're trying to set up a control plane so you have some way of tracking issues and kicking off agent work from that
[00:12:30] you're going to have some way to review github PR review is probably like the easiest uh and then you're going to have some way to uh standardize and distribute workflows
[00:12:40] playbooks things that make the agents better typically that ends up being something like a skills registry or a shared GitHub repo where you push skills that improve agent quality
[00:12:51] next is a massive grab bag that I call agent it which is uh if anyone's ever tried to move like a project that had a lot
[00:13:00] of local config into something that someone else can set up and you realize with horror all of the dependencies that you thought were cleanly isolated and are not you basically are going to have to go
[00:13:10] through the same thing with agents there's going to be all these things that you thought were easily accessible by an agent right like CLI API access giving a way for the agent to click
[00:13:20] through your product to build it i I promise it's worse than you think like there's no one who has come in thinking like yeah yeah yeah it's not going to be that hard for us has
[00:13:30] left saying that at the end and so there's just like a lot of pieces you'll work work through and this is probably the most unplannable and most like
[00:13:40] spend a week spend two weeks and just get it done but it will come through things like writing writing down in your company brain how you get work done what are your
[00:13:50] workflows etc you're going to have to give access to all your internal services which will require governance and like API access questions you're going to
[00:14:00] want to give a way to access production logs uh and that's going to have its whole own question of like what's your compliance stance things like that uh and then you'll need an environment where the agent can
[00:14:10] execute the code that it is running there's infinite more but they're generally pretty company specific and you'll just work through as you try to get agents to put code up without you intervening you'll quickly
[00:14:20] learn what are the problems finally this is where you'll end up spending most of your time these are the improvement loops so these are the things I mentioned before
[00:14:30] the like inner outer metal loop these are components that tend to go into your metal loop so repo maintenance you're going to want things that sweep your codebase every day
[00:14:40] every night every week something like that to look for problems you're going to want playbooks for common development practices so how to add a feature to your CLI
[00:14:51] you're going to want to find a way to identify repeated tasks and automate them and ideally as quickly and easily as possible because otherwise people won't do it
[00:15:00] and then you're going to want something that looks at the output quality just on a consistent basis and brings back improvements and learnings to the rest of your codebase so say things like oh I
[00:15:10] saw the agent made this mistake let's update a skill on add like the playbook you have for adding features to the CLI let's update that so it doesn't make this mistake again in the future
[00:15:22] so those three control planes Tessle sort of exist to try and help you solve them as I mentioned everything I've said before here are just techniques
[00:15:30] you could go do them all yourself if you wanted there's plenty of tools that do that so I'm going to talk a little bit through how Tessle will help you if you want to use us
[00:15:40] to start why would you want to use us so we focus really hard on making it relatively iterative and sustainable to get to the cutting
[00:15:50] edge so we try to make it like a bunch of small lifts rather than one massive snake eating the moose all at once we're batteries included so we
[00:16:00] solve the knowledge gap by saying we will keep up and you will have an agentic experience that basically knows the best practices of harness engineering is kept up to date on your behalf
[00:16:10] we have a real commitment to being modular and open so we don't think every component of a factory is going to be bestin-class with a single company we want to make sure you can pick and choose
[00:16:20] what is the most important piece for your stack and then like I said we focus on making it easy so we have automated loops for you that you can install and just react to the changes that
[00:16:30] are proposed and we really try to make sure it's just incremental steps so that you six months later like oh wow we're like 40% there to a software factory we never had to stop and
[00:16:40] delay shipping or anything like that so the first place that Tesla helps is in setting up your control plane we have a skills registry where
[00:16:50] you can publish and version the workflows and the automations that you're working on with built-in governance things like security reviews quality reviews controls for who can publish
[00:17:00] and update what we also have easy connectors for issue trackers to GitHub right now we're focused on linear to GitHub so you can basically file a linear
[00:17:10] ticket and get it to run a GitHub workflow uh with more connectors coming soon uh and then we also have a suite of tools for code review so this make it easy to set
[00:17:20] up your standards for agentic code review as well as more targeted checks see here an example of something that like a workflow that has been posted to the registry
[00:17:30] being scanned for security quality uh and how much it actually improves the agents output after this I'm going to play a video while
[00:17:40] we talk see how this goes so uh we have an agentic experience called Tesla agent which will help you with creating and then maintaining
[00:17:50] your improvement loops over time so the first thing that we do is we will help you with that change management of like how do I actually make the time to
[00:18:00] find repeated tasks and set them up in automation so the agent will mine through PRs issues things like that and find like every
[00:18:10] week you do a hunt for flaky tests why don't we just set that up as a skill for the workflow and then we'll put it in automation on a GitHub action so we help you actually make time to do the automations
[00:18:20] just like one workflow at a time the second is that we come with a lot of out ofthe-box maintenance tasks so I mentioned you want to have weekly scans
[00:18:30] for things like architecture quality code duplication uh how good are your test suites do you have any security vulnerabilities so if you use Tesla
[00:18:40] you can just sort of like oneclick install a bunch of those things and just get weekly improvements to your codebase without any other effort and then finally we offer a way to turn any skill into
[00:18:50] an automated workflow so it's through a command called Tesla launch where you effectively take a sk a skill that codifies a workflow you can then pick a particular
[00:19:00] coding agent that you want to handle it tesla agent can be one of them but for most coding tasks you probably want to use something like codeex cloud code gemini we have access to all of them and
[00:19:10] we will run them in a sandbox that has the appropriate permissions can be long running uh we'll have GitHub token so that it can put up a PR and respond to comments as you leave them
[00:19:20] uh so it just makes it really easy to automate workflows like that and so with these things together we just make it really easy to get started and just one at a time
[00:19:30] find an improvement take a workflow turn it into a skill ship it to everyone and then get your improvement loops going the what you're going to
[00:19:40] want to focus on as you're doing this work is driving down manual takeovers driving down human PR comments so these are like metrics that you can track to see like how far am I towards
[00:19:50] software factory and then over time you want to see more PRs initiated without human input that's a sign that you're automating more and then of course you want to first
[00:20:00] hold quality constant and then aim to drive it up after that that's it if you want to learn more Tesla booth is just that way please give a scan come
[00:20:10] over see us we'd love to chat um thank you all for your time
```

