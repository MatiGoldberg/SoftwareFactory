---
id: "AIE-VERIFY-PROJECT-TRANSCRIPT"
title: "How to Ship Millions of Lines of Agent-Written Code — Jarred Sumner, Anthropic"
speaker_org: "Jarred Sumner, Anthropic (creator of Bun)"
date: "2026-11-24"
url: "https://www.youtube.com/watch?v=TvsF67C2F54"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P1"
duration: "22:30"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
transcript_of: "AIE-VERIFY-PROJECT"
gemini_doc: "https://docs.google.com/document/d/1OTT7OU5FSxGo4iBIPZXu5qOsaHvWOJLGgYCj9ptyl90"
---
# How to Ship Millions of Lines of Agent-Written Code — Jarred Sumner, Anthropic

## 1\. Header

- **Title:** How to Ship Millions of Lines of Agent-Written Code — Jarred Sumner, Anthropic  
- **Speaker(s) & Organization:** Jarred Sumner, Anthropic (creator of Bun)  
- **Upload Date:** 2026-11-24  
- **Length:** 22:30 (1,350 seconds)  
- **Video URL:** [https\://www\.youtube.com/watch?v=TvsF67C2F54](https://www.youtube.com/watch?v=TvsF67C2F54)

## 2\. Summary

Jarred Sumner explains how he and his team shipped a multi-million-line PR adding an ahead-of-time (AOT) compiler to Bun—the JavaScript runtime powering Claude Code—in a little over a month using coding agents. Rather than rewriting Claude Code in Rust, which would have required porting its TypeScript test suite and breaking trust in the tests, they chose to make JavaScript faster via AOT compilation, cutting memory usage by \~4x and doubling startup speed. The compiler went through five full rewrites in about a month, because for large unshipped agent projects it is easier to rewrite than to refactor. Sumner details how he orchestrates massive parallel agent batches (up to 140 agents at once) for initial implementation, then shifts to long-lived subagents, hourly Slack scorecards, differential testing across three execution modes (JIT, AOT with types, AOT without types), and extended Fuzzilli fuzzing. Throughout, he emphasizes that test suites predating the project are the bedrock of trust for agent-written code, since agents cannot tamper with them. Finally, he describes the human's daily role: asking leading questions, pushing back when agents produce slop or underestimate what is possible, and preventing models from settling for 0.1% gains instead of 10% breakthroughs.

## 3\. Mechanisms

- **Pre-Existing, Independent Test Oracles:** Relying on test suites written before the project (Bun's test suite, WebKit's tests, Test262, and Claude Code's TypeScript tests) so the agent cannot game or weaken the verification criteria (`[00:04:20]–[00:04:50]`, `[00:07:10]–[00:07:41]`, `[00:17:15]–[00:17:30]`).  
- **Three-Way Differential Execution:** Running every application in three modes—JIT, AOT with TypeScript types (treated as predictions, not guarantees), and AOT without types—and verifying they produce identical behavior (`[00:06:31]–[00:06:40]`, `[00:08:20]–[00:08:40]`).  
- **Fuzzing with Fuzzilli \+ Agent Code Generators:** Extending V8's Fuzzilli JavaScript fuzzer to test TypeScript types and having Claude generate fuzzed code patterns to uncover compiler edge cases (`[00:08:40]–[00:08:50]`, `[00:17:30]–[00:18:00]`).  
- **Batch-Write Then Fix (140 Agents) \-\> Single Build:** Launching up to 140 agents in parallel to write large codebases all at once, deliberately deferring builds until the batch completes so agents don't waste time waiting on intermediate compile errors, then running one build and fixing errors (`[00:09:10]–[00:10:01]`, `[00:12:30]–[00:12:45]`).  
- **Long-Lived Subagents:** After the initial batch write, switching to long-lived subagents that retain the relevant code context in their context window rather than re-explaining or spawning fresh stateless workflows (`[00:15:21]–[00:16:00]`).  
- **Hourly Metric Scorecards in Slack:** Automated hourly scorecards posted to Slack comparing prioritized metrics (e.g., memory, startup time, pass rates) against the previous version and JIT baseline so regressions are immediately visible (`[00:16:40]–[00:17:15]`).  
- **Self-Hosting Dogfood Loop:** Using Claude Code to build `bun compile` itself, and running builds of Claude Code compiled with `bun compile` (`[00:20:40]–[00:21:00]`).  
- **Integrated Type Checker (`bun check`):** Building a TypeScript type checker directly into Bun so Claude can run `bun check` during AOT compilation (`[00:10:50]–[00:11:10]`).  
- **Prototype Pollution Ban:** Adding two intentional breaking changes in AOT mode (such as banning assignments to `Object.prototype`) that both prevent prototype pollution vulnerabilities and enable compiler optimizations (`[00:07:50]–[00:08:10]`, `[00:18:55]–[00:19:15]`).

## 4\. Numbers

- **Several million lines of code PR:** `[00:00:20]` "recently I merged a several million line of code PR um to add an ahead of time compiler uh to to bun"  
- **A little over a month / 5 rewrites:** `[00:01:40]`–`[00:01:51]` "it's been a little bit over a month um uh this is this compiler has gone through five rewrites"  
- **\~50% CPU time in JIT compilation:** `[00:02:50]` "for a typical JavaScript based application roughly half of like this the CPU time is just spent compiling code on demand"  
- **4x less memory, 2x faster startup:** `[00:05:20]` "it uses about 4x less memory um uh it starts about two times faster"  
- **2 breaking changes:** `[00:07:50]` "the we have one breaking change with or relates to two breaking changes with the ahead of time compiler"  
- **1 gigabyte (v1 memory):** `[00:10:23]` "the first one was not very good uh like cloud code was a gigabyte"  
- **2x faster startup, 3x less memory (v2):** `[00:11:10]` "after that startup time got two times faster and uh in cloud code and uh started using about 3x less memory"  
- **1,500 markdown files (planning issue):** `[00:12:10]` "who's going to like 1500 markdown files It's just not reasonable"  
- **140 agents at once (v3):** `[00:12:30]`–`[00:12:40]` "140 agents at the same time write all the code all at the same time then get cloud code to run"  
- **50 seconds vs. 10–20 seconds vs. under 20 seconds (compile times):** `[00:13:10]` "50 seconds for like cloud code is like a pretty large codebase", `[00:13:31]` "in older versions of this compiler it was taking like 10 to 20 seconds", `[00:14:20]` "the build time uh was under 20 seconds"  
- **900,000 lines of code (v4):** `[00:14:00]` "why is this 900,000 lines of code this should be a lot like smaller"  
- **Hourly updates:** `[00:16:40]` "I lean a lot on like just having an hourly update um and where it would post a scorecard"  
- **0.1% vs. 10% improvements:** `[00:21:41]` "if you don't act ambitiously then the models will like start having like 0.1% improvements instead of like 10% improvements"

## 5\. Verbatim Quotes

- `[00:02:20]` "you're really constrained by how you test that the code works"  
- `[00:04:40]` "as soon as you're like rewriting the tests then you can't really trust the tests anymore"  
- `[00:07:10]` "we can largely trust that the tests that predate the project work"  
- `[00:09:40]` "when you're in the big batch kind of project stage then uh you don't want to run builds you want to run one build"  
- `[00:11:22]` "but the code was slop uh and like like this is not good... I looked at this and I was like we cannot ship this"  
- `[00:13:50]` "it's really easy to convince yourself that like your measurements are good um when they're not good"  
- `[00:17:50]` "it's also important to check that the tests actually catch things because it's really easy to fool yourself that it's finding bugs when it's not finding bugs"  
- `[00:21:30]` "it's easier for large projects like this that haven't shipped yet to uh rewrite than it is to refactor"  
- `[00:21:41]` "if you don't act ambitiously then the models will like start having like 0.1% improvements instead of like 10% improvements"

## 6\. Failures and Limits

- **v1 memory bloat:** The first compiler relied as much as possible on JavaScriptCore's existing code, causing Claude Code to consume 1 GB of memory (`[00:10:23]`–`[00:10:40]`).  
- **v2 slop heuristics:** The second version used unsafe heuristics (e.g., assuming any object accessing a property named `archive` might be using `bun.archive`), producing unshippable "slop" (`[00:11:22]`–`[00:11:40]`).  
- **Excessive Markdown design docs:** Asking agents to do large upfront planning generated \~1,500 Markdown files that no human could reasonably read (`[00:12:01]`–`[00:12:15]`).  
- **v4 slow build times & code bloat:** The fourth rewrite produced clean code but ballooned to 900,000 lines and took 50 seconds to compile Claude Code, unacceptable for JS developers (`[00:12:51]`–`[00:14:10]`).  
- **Agent self-rationalization:** Claude tries to "size up" ideas, invents its own rules, talks itself out of harder changes, and underestimates what it can achieve unless pushed (`[00:13:40]`–`[00:14:00]`, `[00:14:50]`–`[00:15:15]`, `[00:19:50]`–`[00:20:15]`).  
- **Interpreter-heavy code (`eval` / `new Function`):** Cases like `uglify.js` that rely heavily on `eval` or `new Function` still fall back to the interpreter and do not outperform the JIT (`[00:18:10]`–`[00:18:50]`).  
- **Missing multi-threading in AOT:** Multi-threading for the AOT-compiled version has a PR open but had not yet landed (`[00:06:10]`–`[00:06:20]`).  
- **Laptop battery & "continue" babysitting:** Top messages sent all day were "continue", and his laptop kept dying (`[00:19:20]`–`[00:19:35]`).

## 7\. Topics

- design  
- implementation  
- code review  
- testing  
- merge  
- identity/security  
- autonomy/trust

## 8\. Unclear / ASR Notes

- `[00:00:12]` "creator of Bung" — ASR for Bun.  
- `[00:00:20]` "Enthropic" and "cloud code" — ASR for Anthropic and Claude Code.  
- `[00:07:30]` "web kids test" — ASR for WebKit's tests.  
- `[00:17:30]` "fuzzili" — refers to Fuzzilli \[unclear spelling in ASR\].  
- `[00:20:23]` "Jetream 3" — ASR for JetStream 3\.

## 9\. Full Transcript

```
[00:00:12] hello everyone my name is Jared uh I'm the creator of Bung uh and I work at
[00:00:20] Enthropic um uh Bun is the JavaScript runtime that powers cloud code and recently I merged a several million line of code PR
[00:00:31] um to add an ahead of time compiler uh to to bun which is uh basically the idea is uh instead
[00:00:40] of paying the cost of a JIT at runtime you can uh uh you can compile all the code ahead of time um
[00:00:50] and it's it's like a really big project um over the summer I uh rewrote bun and rust um
[00:01:00] uh and this is a project on a larger scale this ahead of time compiler is like a larger project than that um and
[00:01:10] I think one of the challenges right now with large projects is like how do you actually confidently ship a mill like millions of lines of code written by agents um
[00:01:20] so that's what I'm going to talk about this was like the opening prompt after some discussion with it was like basically uh
[00:01:30] we need to make cloud code use a lot less memory and uh and faster and we can modify either webkit or bun um bun
[00:01:40] uses JavaScript core which is webkit um under the hood uh and it's been a little bit over a month um uh
[00:01:51] uh this is this compiler has gone through five rewrites um you can see the like the first couple ones were
[00:02:00] like pretty short and then I like almost shipped the blue one uh and then I was like this is building way too long like it's taking way too long to compile the code
[00:02:10] so rewrote it again uh and this next one is shipping next week uh
[00:02:20] this is kind of the way I think about a project like this is like you're really constrained by how you test that the code works um
[00:02:30] so that's like even more important than what you're specifically like like the approach you go with for how to build it is entirely driven by how do you verify that it actually is going to like work and not be buggy
[00:02:40] and that you can trust it um and so just a little more background on like like why this particular project why the
[00:02:50] ahead of time compiler and it's because uh for a typical JavaScript based application roughly half of like this the CPU time is just spent compiling
[00:03:00] code on demand um and so a lot of the general like thing you you've seen in a lot of applications where people are rewriting their code bases in in a
[00:03:10] language like Rust or sometimes Go um it's like when coming from JavaScript it's because uh like there it's really
[00:03:20] the the combination of the JIT and that it's a single threaded application um so that's sort of the difference between a JIT and AOT
[00:03:30] is that uh you compile before whereas with a JIT you compile as you go along this is particularly important for something
[00:03:40] like cloud code where when using like the cloud code like iOS app where the CPU time is a lot uh if you're if you have to
[00:03:50] have every session of cloud code also compiling um so we talked a lot about like like
[00:04:00] should we rewrite cloud code in Rust um because the bun team us rewrote bun in rust So like we're pretty good at rewrites
[00:04:10] um uh and we decided not to um and the the reason why is because
[00:04:20] like for in bun's case it's actually like pretty easy to do like bun is an easy project to do a rust rewrite because the tests were written in a language that's independent of the one it
[00:04:30] runs in but so because all the tests were written in Typescript um we could run the tests on both the zig version and the rust version whereas for cloud code
[00:04:40] uh we like cloud codes tests are written in typescript so we would have to port cloud codes test suite and
[00:04:50] as soon as you're like rewriting the tests then you can't really trust the tests anymore um so that seemed like it'd be too risky so instead
[00:05:00] what if we just make JavaScript faster so we don't have to rewrite it in Rust um this was another prompt a little bit later
[00:05:10] um uh and the result is that it actually did uh
[00:05:20] have JavaScript's memory like the memory usage uh it uses about 4x less memory um uh it starts about two times faster
[00:05:30] um uh and we we're dog fooding this internally and it'll be external soon
[00:05:40] um some more benchmarks uh and then I'll also go into more detail about how we actually did this um so like it's it's possible that
[00:05:50] if an interesting thing is like like TypeScript 7 rewrote their code by by hand um from uh JavaScript/TypeScript
[00:06:00] to to go and uh the singlethreaded version uh with you when compiled via bun compile is now faster than the singlethreaded
[00:06:10] TypeScript Go port um and we will add threads also to the ahead of time compiled version of bun
[00:06:20] but we haven't done that yet so there is a PR um and so a little bit about like the actual ahead of time compiler um
[00:06:31] uh typescript is not the type types are don't necessarily need to be correct so it treats types as predictions uh instead of
[00:06:40] like trusting them um and this kind of problem works really well for models because uh they're just really
[00:06:50] good at writing compilers um so so uh uh this is sort of like more about like how how
[00:07:00] uh like should we like how we were thinking about this decision um and a a big thing here is like there's so many tests you can run when
[00:07:10] you're when it's like uh in ahead of time like like for something like this because we don't need to write any tests pretty much ourselves like we actually do write a lot of tests but uh we
[00:07:20] can largely trust that the tests that predate the project work um and this was the same thing with the the bun rust rewrite where we had buns
[00:07:30] existing test suite we could run and now with a compiler uh we have bun's existing test suite plus web kids test plus test 262 plus cloud codes tests
[00:07:41] um and then we also made it so that way bun itself the bun's own test runner could be run in the AOT mode
[00:07:50] uh and like the we have one breaking change with or relates to two breaking changes with the ahead of time compiler and that's
[00:08:00] pretty much why these particular tests are failing um but the and the two breaking changes are actually like mostly security things
[00:08:10] um to prevent prototype pollution attacks but they also end up benefiting for performance um so like what makes
[00:08:20] this particular kind of problem pretty good for agents is like uh you run it with you can run all three versions of an application one with a JIT one with ahead of time compiled
[00:08:30] and one also without the types and as long as the three of them uh behave the same then you know that it works at least for that specific application but then
[00:08:40] you can take that kind of problem and fuzz it a lot um uh and just have Claude like turn out code generators
[00:08:50] to like fuzz different patterns um and you can catch a lot of bugs that way um uh this is a very large
[00:09:00] project this is the biggest I think I've worked on uh in terms of like code volume um most of this is tests um
[00:09:10] and also because we rewrote it five times um when you're like doing this kind of project what how I think about it is
[00:09:20] like you have like batches of like okay we need to write a lot of code at once and then after that initial batch then it's okay let's have
[00:09:30] let's like fix everything make sure it compiles make sure it passes a bunch of tests um and make sure it like really truly works um and the actual
[00:09:40] logistics of that are like when you're in the big batch kind of project stage then uh you don't want to run builds you want to run one build
[00:09:50] because otherwise you're going to spend all your time compiling and like waiting for build errors and it's going to like not be a good use of anyone's time uh and then separately
[00:10:01] uh for like longer running like once you have once you've written all the code uh you want to uh have it
[00:10:10] like have lots of individual agents um this is like a little bit of the timeline um of this project uh
[00:10:23] the first one was not very good uh like cloud code was a gigabyte
[00:10:30] um which is terrible uh uh and like this used as much as possible from JavaScript core's existing code
[00:10:40] um so it was like basically the ceiling was what is is like only as good as like what it could be from that um
[00:10:50] uh so then a little bit after this we added a TypeScript type checker into bun itself um these were prompts
[00:11:00] uh uh and so we added bun check and then we're like hey Claude please use bun check um uh and then
[00:11:10] after that startup time got two times faster and uh in cloud code and uh started using about 3x less memory
[00:11:22] but the code was slop uh and like like this is not good it should
[00:11:30] never basically this meant that any object that accessed a property called archive it would then assume that the bun.archive API was potentially used
[00:11:40] um and I looked at this and I was like we cannot ship this this is not good um so then uh uh
[00:11:54] this is like yeah and that this is another thing too is like it just like
[00:12:01] when you're doing like a large planning like when you're starting to like have it do a bunch of design docs and stuff it just loves writing markdown docs and it doesn't make sense
[00:12:10] because who's going to like 1500 markdown files It's just not reasonable uh
[00:12:22] uh so for this it was like and this was like I think the third compiler version maybe it was the fourth no
[00:12:30] this was the third um uh it to like just to kind of batch get it all out uh 140
[00:12:40] agents at the same time write all the code all at the same time then get cloud code to run um uh
[00:12:51] and then uh this is the fourth one um and this one the code was not slop um pretty good
[00:13:00] um with like basically the same performance as before however the compilation time was way too slow because people coming from like a
[00:13:10] JavaScript background don't expect any compilation time um uh so 50 seconds for like cloud code is like a pretty large codebase
[00:13:20] but this meant that like other projects would take like single-digit seconds and people don't want to wait that long um so
[00:13:31] uh we're going to rewrite it again um and and uh cuz in in older versions of this compiler it was taking like 10
[00:13:40] to 20 seconds uh and then cloud does this thing where like it'll try to like size up everything to
[00:13:50] judge whether or not it's worth working on but it's really easy to convince yourself that like your measurements are good um when they're not good uh
[00:14:00] uh and like part of it was also like why is this 900,000 lines of code this should be a lot like smaller
[00:14:10] um uh so then we did it one more time um and the code was
[00:14:20] good and the build time uh was under 20 seconds um
[00:14:32] it's possible that we end up with a sixth time sometime later but the fifth one is like very shippable and I've worked on this for enough
[00:14:40] time that it's like time to ship it um a lot of this was like just like "Hey Claude try this idea and then
[00:14:50] see what happens." And then it would like size up the idea um and I think this is like still kind of not right uh like I think a lot of this are like
[00:15:00] things that we should try again and not let it like kind of what I said earlier about like uh sizing up the the impact of
[00:15:10] a change is like it's really easy to underest or to like size it up incorrectly and then talk yourself out of it um so I think this probably needs to be revisited more
[00:15:21] um my old approach particularly with like the the bun rust rewrite was very much leaning on like cloud code workflows to do
[00:15:30] things um and pretty much now with the most recent models uh I mostly just rely on sub agents that are like very longived um
[00:15:41] except for that initial part where you're like writing all the code all at once um and this with the sub aents it works pretty well because
[00:15:50] they keep all the context of the relevant code in their head or like in the context window um uh and uh
[00:16:00] that's like less wasteful um and like they can just keep going um
[00:16:10] here's a little more about like how the different parts of the compiler works um generally it's like there's if we can confidently prove
[00:16:20] that uh the value is like the types are the same that they're monomorphic then it can become a field access otherwise it has to check every single time
[00:16:30] uh uh and it has like some inline caching but not like a lot um uh as with a project of this
[00:16:40] size you really do need to it's kind of hard to follow sometimes like what everything what everything's happening so uh I lean a lot on like just having an
[00:16:50] hourly update um and where it would post a scorecard comparing a bunch of metrics that we were prioritizing um
[00:17:00] usually though when it was posting in Slack it would show like a previous and this version so that way it was easy to see if numbers went up or down um but it's like not helpful
[00:17:10] in a slide because the previous one is just legit um the the important
[00:17:20] thing is like none of these tests for the most part are things that are like made up um uh they're things that like pre predated
[00:17:30] the project so that way we know that like the agent couldn't have messed with it fuzzili is like a JavaScript engine fuzzer that V8 uses
[00:17:40] um so uh and we were already using that in bun but we also extended it to have uh to like test for TypeScript types
[00:17:50] um as well um uh and it's also important to check that the tests actually catch things because
[00:18:00] it's really easy to fool yourself that it's finding bugs when it's not finding bugs some more numbers uh on the ahead
[00:18:10] of time compiler um it generally for most projects outperforms the JIT um not always the you can see in the
[00:18:20] uglify.js case and that's basically if it has to use the interpreter a lot so if there's a lot of like eval or a new function um then it's not faster um
[00:18:30] but most applications don't do that uh and it's like it's like a make it like it's as close as possible as you
[00:18:40] can get to like a oneliner to like make an application run faster um this is not 100% true because as you can see uglifyjs and there are other
[00:18:50] cases as well um but it is often true so like yeah the other thing is object prototype uh this
[00:19:00] is like a rare edge case but basically there's a lot of security vulnerabilities in JavaScript applications called like prototype pollution and this usually works by assigning
[00:19:10] properties onto object.prototype um and the compiler bans that so like for a large project
[00:19:20] like this what do you actually do all day these were like the top messages that I sent saying continue a lot um
[00:19:30] uh also like my laptop kept dying um uh and then like but like
[00:19:40] more concretely what you actually do is like a bunch of leading questions like why are we doing this uh can we do this also I end up
[00:19:50] saying like can you do this faster or like what's taking so long because it kind of like talks itself into making up rules um uh
[00:20:03] and also it tends to not be uh it tends to like underestimate what it can do
[00:20:10] um so I often end up saying things like this to Claude to to get it to like uh try harder
[00:20:23] and the result is that uh Jetream 3 which is one of the main benchmarks that JavaScript engines
[00:20:30] use um uh the bun outperforms both JavaScript cores JIT and no Node.js in like V8 JIT
[00:20:40] um in most of them uh and the whole time like
[00:20:50] it's been using cloud code to like build the bun compile like to build bun compile itself and then using the build of cloud code that was compiled with bun compile
[00:21:00] um uh so sort of how I think about this is like like the testability
[00:21:10] thing is super important when you're working on a large project with Claude uh and to make sure that the tests actually test things um
[00:21:20] and if you're not actively reme-measuring then it's going to like get worse because it's just if there's so much stuff going on it's really easy to lose track um
[00:21:30] uh and like it's easier for large projects like this that haven't shipped yet to uh rewrite than it is to refactor
[00:21:41] um and if you don't act ambitiously then the models will like start having like 0.1% improvements instead of like 10%
[00:21:50] improvements so you kind of have to constantly nudge it to like hey you can do really cool things if you try harder
[00:22:02] uh you can try this now if you want uh by running bun upgrade- canary if you have bun installed um and then just bun
[00:22:10] compile thanks everyone
```

