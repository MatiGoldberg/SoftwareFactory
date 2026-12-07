---
id: "CM-HOOKS"
title: "Watch This If Your Coding Agent is Ignoring Your Rules (You Need Hooks)"
speaker_org: "Cole Medin (YouTube @ColeMedin)"
date: "2026-08-27"
url: "https://www.youtube.com/watch?v=msfMqW92Y8Q"
source_type: "video transcript (YouTube)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P3"
duration: "23:07"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/10LUq9UMqc80e9jtTRvmfgvaaRuVki2_sJib-7Y1QD8w"
---
# Watch This If Your Coding Agent is Ignoring Your Rules (You Need Hooks)

## 1\. Header

- **Title:** Watch This If Your Coding Agent is Ignoring Your Rules (You Need Hooks)  
- **Speaker(s) & Organization:** Cole Medin (Dynamous)  
- **Upload Date:** 2026-08-27  
- **Length:** 23:07 (1,387 seconds)  
- **URL:** [https\://www\.youtube.com/watch?v=msfMqW92Y8Q](https://www.youtube.com/watch?v=msfMqW92Y8Q)

## 2\. Summary

Cole Medin argues that hooks are the most underappreciated primitive in AI coding assistants because, unlike rules and skills which are probabilistic guidance that agents frequently ignore, hooks provide deterministic guarantees. He breaks down an AI coding harness into five core components: rules, subagents, MCP servers, skills, and hooks. Citing Anthropic's 80% reduction of Claude Code's system prompt and a self-evolving harness study showing that letting an agent append to its own rules degraded performance, he explains that bloated rule files split the LLM's attention. To fix this, developers should extract event-driven processes out of `CLAUDE.md` or `AGENTS.md` and convert them into hooks configured in `settings.json`. He demonstrates concrete hooks using `Stop`, `PreToolUse`, `PostToolUse`, and `StartSession` events—including forcing test suites to pass before stopping, blocking `.env` secret reads and recursive force-deletes, enforcing coupled-file reads, and logging commands. He also introduces a `/hooks-create` skill that interviews the user about a desired guarantee and automatically generates and wires up the hook script, concluding with an audit framework: keep rules that encode judgment, convert event-based processes into hooks, and delete redundant fluff.

## 3\. Mechanisms

- **Five-component AI coding harness:** Rules (constraints/conventions), Subagents (delegation), MCP servers (platform connections), Skills (reusable workflows/prompts), and Hooks (deterministic automations).  
- **Hook execution & exit-code protocol:**  
  - Defined in `settings.json` (in Claude Code; supported similarly in Codex, Pi, etc.) mapping agent lifecycle events to bash, TypeScript, or Python scripts.  
  - `exit 0`: Check passed; agent proceeds or stops normally.  
  - `exit 2`: Blocking failure; prints feedback/guidance back to the agent so it must iterate or choose an alternative action instead of crashing.  
  - Other non-zero exit codes: Hook script error.  
- **Stop hook (`stop_tests_must_pass.py`):** Runs the full test suite when the agent attempts to end its turn; if any test fails, exits with code 2 and feeds the failure output back to force the agent to fix it. Also used for desktop/Slack alerts on completion.  
- **PreToolUse hook (`pre_tool_use_secrets`, `rm -rf` guard, file-coupling gate):** Acts as a gate before a tool call executes. Uses regex/path checks to block reading `.env` files (while suggesting `.env.example`), block recursive force-deletes, or block editing a file (e.g., `routes/`) until coupled files (e.g., `rag/citations.py`) have been read in the session.  
- **PostToolUse / SubagentStop hooks:** Act as observability/audit-trail loggers, recording every command or subagent action so the AI layer can be analyzed and optimized later.  
- **StartSession hook:** Deterministically injects core context at session start (e.g., running `git status`, reading `decisions.md`, or loading second-brain memory files).  
- **`/hooks-create` skill:** An interactive skill where the user pastes a single-sentence guarantee or rule; it interviews the user, selects the right hook event, writes the script, and wires it into `settings.json`.  
- **Rule-auditing framework ("Event or Judgment?"):**  
  - Encoding judgment/convention (e.g., "money is integer cents, never floats") \-\> Keep as a rule.  
  - Naming an event/process ("when X happens, do Y") \-\> Extract into a hook.  
  - Neither / generic ("write clean code") \-\> Delete to prevent rule bloat.  
- **Sponsor mention — MindsHub Cowork (Anton):** Agentic workspace and unified inference router (MIT-licensed `Anton` agent) mixing planning, routing, and coding models (Claude Sonnet 5, Kimi K3, Haiku 4.5).

## 4\. Numbers

- `[00:00:00]` "I have personally seen the AI coding system for hundreds of developers and entire companies"  
- `[00:01:10]` "it's one of the core five components of any AI coding assistant"  
- `[00:04:20]` "Anthropic reducing the size of their system prompt for claw code by 80%"  
- `[00:09:40]` "minesub is free to start with 5 million tokens a month across co-work and their unified inference API"  
- `[00:12:30]` "if we exit zero we're saying the hook is green... if there's an exit too \[2\] we are blocking"

## 5\. Verbatim Quotes

- `[00:00:00]` "the most underappreciated part of every single AI coding assistant is hooks"  
- `[00:01:40]` "everything else that we have for our coding agent like skills and rules they're guidance for the agent it's not a guarantee that it's going to follow the full workflow or listen to every rule every single time"  
- `[00:02:20]` "because large language models are probabilistic they don't interpret your instructions or your workflows the same way every single time"  
- `[00:04:30]` "too many rules for an agent can actually become detrimental you're just splitting its focus between so many processes and conventions"  
- `[00:05:30]` "if we're just bloating our rules we're making things worse"  
- `[00:14:30]` "if you ask it to explicitly or the agent just gets confused with more context rot it'll do things that it really shouldn't like read aenv or delete a directory"  
- `[00:17:30]` "the rule of thumb is any kind of pre hook is a gate because it's before the coding agent takes that action like ending a conversation or invoking a tool and then anything post is more for logging"  
- `[00:18:30]` "you go through each section or line of your rules and you ask yourself is this naming an event or is it encoding judgment"  
- `[00:22:30]` "hooks don't replace your rules they complement each other"

## 6\. Failures and Limits

- **Probabilistic rule-following:** Agents routinely skip test suites in large codebases and claim work is done while tests are still red, or read `.env` files / delete directories due to context rot.  
- **Self-evolving rules degradation:** In the cited arXiv study (`2604.25850`), allowing an agent to evolve its own system prompt/rules scored *below* the baseline; changing middleware (hooks) alone improved most tasks except hard tasks, which required evolving the full AI layer together.  
- **Observability hooks:** Mentioned as very codebase-specific and therefore only briefly covered rather than demonstrated in detail.

## 7\. Topics

- implementation  
- code review  
- testing  
- monitoring/incident  
- identity/security  
- autonomy/trust

## 8\. Unclear / Transcription Notes

- `[00:01:10]` "codec" \-\> ASR for "Codex" `[unclear]`.  
- `[00:02:20]` "claw.md or agents.mmd" \-\> ASR for `CLAUDE.md` or `AGENTS.md` `[unclear]`.  
- `[00:04:20]` "claw code" \-\> ASR for "Claude Code" `[unclear]`.  
- `[00:09:00]` "Kimmy K3" \-\> ASR for "Kimi K3" `[unclear]`.  
- `[00:09:40]` "minesub" \-\> ASR for "MindsHub" `[unclear]`.  
- `[00:12:40]` "exit too" \-\> ASR for "exit 2" `[unclear]`.  
- `[00:14:30]` / `[00:15:00]` "aenv" / "av.ample" \-\> ASR for `.env` / `.env.example` `[unclear]`.  
- `[00:19:20]` "decision MD" / `[00:20:20]` "decisions.mmd" \-\> ASR for `decisions.md` `[unclear]`.  
- `[00:20:20]` "get status" \-\> ASR for `git status` `[unclear]`.  
- `[00:20:20]` "rag/itations.py" \-\> ASR for `rag/citations.py` `[unclear]`.

## 9\. Full Transcript

```
[00:00:00] the most underappreciated part of every single AI coding assistant is hooks i have personally seen the AI coding system for hundreds of developers and entire companies
[00:00:10] and almost every single time there is not enough use of hooks they are so incredibly powerful and almost always underappreciated and so
[00:00:20] in this video I want to show you what hooks are why they're so incredibly valuable and how you can build your own so you can make your AI coding workflows more reliable by building in guarantees
[00:00:30] this is the big word for today and let me tell you this is the most requested piece of content on my channel so I'm super excited to get into this with you now I'll
[00:00:40] make hooks very concrete for you throughout this video but to give you the quick definition right now to get started hooks are actions that you want to guarantee are performed whenever we hit certain
[00:00:50] events within our coding agent there's a whole event menu that we'll get into as well but for example right before your agent is going to read a file or right when the conversation stops
[00:01:00] we can fire an action that might perform an audit or block things for the sake of security maybe log things for observability there are so many uses of hooks and we'll
[00:01:10] get into examples for all of them and no matter the coding agent you're using like codec cloud code or pi they essentially all support this primitive of hooks it's one of the core
[00:01:20] five components of any AI coding assistant that you build up to extend the harness and really create your own AI coding workflows so we have rules which we're going to
[00:01:30] talk about a lot here as well we have our sub agents to delegate work MCP servers to connect to our platforms skills which are our workflows our reusable prompts
[00:01:40] and then we have hooks which are our deterministic automations and you'll hear me say deterministic a lot in this video because deterministic is pretty much equivalent to guarantee
[00:01:50] right like everything else that we have for our coding agent like skills and rules they're guidance for the agent it's not a guarantee that it's going to follow the full
[00:02:00] workflow or listen to every rule every single time that is why hooks are so powerful it's the one thing we build into our coding agent that is actually going to ensure that something is
[00:02:10] happening the same way as it should every single time and so if you're wondering right now should I watch this full video the answer is yes if you've ever had a time with your coding agent
[00:02:20] where you just get so frustrated because no matter how specific you are about some rule within your claw.md or agents.mmd the agent doesn't always follow
[00:02:30] it and that happens all the time because large language models are probabilistic they don't interpret your instructions or your workflows the same way every single time and sometimes
[00:02:40] they just miss rules or they miss a step in the workflow and that becomes so frustrating and one really classic example that I've run into myself is
[00:02:50] typically when you have your agent to perform any kind of implementation you have rules that guide it through checking its own work and validating things after so you have a step-by-step process like how
[00:03:00] to run your test suite for example but agents will sometimes miss different parts of your test suite and so they'll say they're done and that they did all the testing they needed to but part of your test
[00:03:10] suite is still red and so the agent didn't fully validate its work and this is especially common for larger code bases where there's just a lot of checks that have to be performed and so this is a
[00:03:20] really classic example where we try to fit something within our rules that really should be a hook so we can guarantee like right when the conversation is done we'll use a
[00:03:30] stop hook to run the tests deterministically we are guaranteeing the tests to be run if there are any failures we're going to force the agent to resume and fix those and so this is
[00:03:40] a really good example that I'll dive into more in a little bit with you but this also presents the idea here that sometimes there are things that you have in your skills or rules that actually
[00:03:50] should become hooks and this is the framework I want to guide you through here as well to help you identify when should we be creating hooks because I don't want you to just understand them i want you to know
[00:04:00] how you should really be building them into your own workflows as well so really the big idea here is that we want to extract the larger process away from the agent as much as
[00:04:10] we can so instead of having to put in our rules when this thing happens then you do this we're going to turn that into a hook so we can make sure it happens without relying on the
[00:04:20] agent to remember the right order of operations and really what I'm telling you here is super in line with I'm sure a lot of studies you've seen come out like Anthropic reducing the size
[00:04:30] of their system prompt for claw code by 80% just a lot of studies like this one here that show that too many rules for an agent can actually become detrimental you're just splitting its
[00:04:40] focus between so many processes and conventions now please don't get me wrong i'm not saying rules are bad they're still really important it's just it's way too easy to take rules
[00:04:50] too far there's a lot of studies that show that like this study right here super fascinating i'll link to it in the description it's a bit more technical but I'll cover the high level here they essentially built
[00:05:00] their own harness that allows their coding agent to evolve their own AI layer over time so editing its own rules and hooks to try to perform better on the same tasks later
[00:05:10] and then they have a separate evaluator judge like did these changes to the AI layer actually lead to better performance across different difficulties of tasks and so this is the control
[00:05:20] right here how well it did without any self-evolution and then at the bottom this is when it was allowed to make changes to its own rules cuz system prompt is basically
[00:05:30] the global rules for your agent and we can see the numbers decreased it actually got worse which proves that if we just keep appending on to rules which is what coding
[00:05:40] agents will do when you let them evolve their own rules we are just diverting attention even if the individual rules we add might help in isolation for certain types of tasks
[00:05:50] if we're just bloating our rules we're making things worse and then for hooks on the other hand which they call middleware adding them in was helpful for every single task type except for hard
[00:06:00] tasks just changing the hooks was able to increase performance and really the only reason it's a bit worse for the hard tasks is because you do have to evolve the full AI layer together
[00:06:10] to really get the best results like they show at the bottom row here but the main point that I'm making is just tacking on more rules is going to hurt you that's why we have to be careful about what we build
[00:06:20] into rules and if we want to make our rules more lean we have to think about what other parts of the AI layer are we going to bring those things into if we're taking process out
[00:06:30] of the rules where does it belong and it belongs in hooks and so with that the star of the show here is I'm just going to go through a bunch of really practical examples of hooks that I'm
[00:06:40] using every single day to build guarantees into my workflows and so as we go through this you'll understand more how hooks work just going through the examples and then we'll cover the audit figuring
[00:06:50] out which rules should become hooks because I can guarantee that you already have a good chunky of rules that's screaming out to you make me a hook and so I'll show you how
[00:07:00] we can go through that process you already have a part of your AI layer that you can translate into this and for all the examples that I cover with you here I have them all in my skills repository\n[00:07:10] that I'll link to in the description and so feel free to use these hooks as a reference or just directly use the ones that I am and so the other thing that I want to show you is the hooks
[00:07:20] create skill so for every single hook that I show you in this video I used a process pretty much like this to build it so this skill you just describe what should the hook do
[00:07:30] what's the guarantee I want in my workflow and then it'll go through an interview process to identify everything it needs then build the entire hook for you and incorporate it into your coding agent like claude
[00:07:40] code so this skill is cla code specific but you can just tell it like I'm using codeex or pi instead and it will be able to adapt and so for every single hook I show you
[00:07:50] in this video the way that I created it was pretty much this prompt right like I used the skill/hookscreate and then for example that testing guarantee example I showed earlier I just said
[00:08:00] when the conversation ends run the full test suite to make sure everything is green if it is not force the agent to fix it and obviously you you'll want to specify like what is my
[00:08:10] test suite hopefully you already have that but that' be a part of the interview process you can start really simple with your prompt and it'll just do the whole thing for you the sponsor of today's video is Mind's
[00:08:20] Hub specifically their product MindsHub Co-work it's an agentic workspace that takes whole tasks off your plate and comes back with finished work now there are a lot of apps out there
[00:08:30] that do this but here's what makes them special different models are better at different things now and the price gap between them is enormous so what you really want to do is use the right model at each
[00:08:40] step of your workflow depending on what you need at each stage for your price speed and performance and that is what MinesHub co-work specializes in plus their unified inference allows
[00:08:50] you to use MinesHub for inference access to any model so within my co-work I have my planning model for deeper reasoning my routing model to figure out each turn when I want
[00:09:00] to call upon a more expensive one and my coding model whenever I need to write code for any of my tasks and so these are the defaults that we have here claude Sonnet 5 Kimmy K3 and Haiku
[00:09:10] 4.5 the models don't really matter though what I really want to show you just how easy it is for us to mix models and providers within Co-work then going to the chat interface for Co-work
[00:09:20] it has all the features you would expect very featurerich and so here I asked it to research the current state of open source AI agent harnesses and it dug deep with all the models and providers that I have set up
[00:09:30] and then gave me this beautiful dashboard at the end with a summarization of everything that it found and yes I checked all these numbers myself it got it completely right and the agent doing all the work in co-work
[00:09:40] is Anton which is MIT licensed right here in GitHub so all the routing logic that I'm talking about here is just a file you can open up and read minesub is free to start with 5 million tokens a month across
[00:09:50] co-work and their unified inference API if you want the same model freedom for your agents and you can bring your own API keys i'll have a link to them in the description cool cool so with that let's go back to
[00:10:00] the main example I was showing you earlier where we are always going to run tests after implementation and force the agent to iterate if there are any failures let's see this in action now and how
[00:10:10] I set it up so I'm over here in a repo where I have this top hook set up all of your hooks at least for cloud code are going to be defined in a settings.json file and the skill
[00:10:20] I just showed you to build these it'll help you with all the setup as well so don't worry too much about the technical details i'm just showing you how we're building this into our process so we have this JSON where
[00:10:30] we are specifying all of our hooks and we specify the individual events that we have happen in our coding agent where we're going to trigger these different scripts to run
[00:10:40] and this really houses all the examples i'm going to show you i'm going to at least show you a couple of them pretty quickly here and so here we have our stop hooks these are the things we're going to run the
[00:10:50] actions we're going to run when the coding agent says it is done right when it passes control back to us and so here I have the stop tests mustpass.py
[00:11:00] so I don't need to like show the full script right now but essentially this just runs the test suite we have for our codebase and it's going to return an error if there's anything that is failing and so
[00:11:10] for an example here I have a super simple conversation where I just told it to add one line to the readme but you can imagine this would be a full implementation where it touched a ton of files and maybe we
[00:11:20] still have the agent run tests because that's a part of our skill for implementation but we want to make sure that everything is run and so now we can see the stop hook
[00:11:30] that fired and we got an error it blocked because the tests are not all passing so this turn is not done and we can see the output where it ran the tests it's citing the failures
[00:11:40] that we encountered in our unit tests and now the agent is continuing right it's forced to pick things back up and address the failures now this is a little bit of a cheesy example
[00:11:50] because I'm just telling it to add one line but I wanted a simple conversation just to show you the hook running this is what it looks like in a conversation no matter the agent you're using there'll just
[00:12:00] be logs that say that the hook ran so going back to the diagram here I just want to quickly help you understand how the hook communicates back to our coding agent and remember hooks are cross
[00:12:10] tools so really all this applies no matter the coding agent and so the script that runs the hook it can be a bash script a TypeScript script a Python script it's going
[00:12:20] to run whatever it needs for that deterministic action and then it's going to give an exit code and that exit code determines if the coding agent is able to continue
[00:12:30] or if there's something that is blocked or something that it needs to iterate on so if we exit zero we're saying the hook is green the check passed for that tool eval
[00:12:40] or we're allowing the conversation to stop but if there's an exit too we are blocking we're communicating back to the coding agent there is a problem that has to be addressed here
[00:12:50] like maybe we're not going to allow the agent to perform that action that's an example I'll show you in a little bit or maybe no we can't stop the conversation here there's something that has to be addressed
[00:13:00] this is how we communicate failure and then if the hook itself like the code itself broke then there's a different kind of error code but usually that's less important so we're focusing mainly on these
[00:13:10] two either it passed or it failed and depending on what the event is that triggers the hook the exit code the failure is going to mean a different thing so like for our
[00:13:20] testing example here the stop hook failure means that we can't actually end the conversation right we're blocking the action of stopping the conversation but then another
[00:13:30] example I want to give you here is using the pre-tool use and this is probably the most popular event to apply hooks to because we're able to evaluate an action
[00:13:40] the agent is about to take before it makes that tool call so there are a lot of different things around security that we can implement with the pre-tool use event
[00:13:50] i love this one so much so one really good example is the env block you really never want your coding agent to read your environment variables because then you have API keys
[00:14:00] that are going into the context of your LLM and that's sent to the data servers for whatever coding agent you are using and so we want to prevent the coding agent from ever reading this file
[00:14:10] and again you could put it in your rules don't read thev or don't run the remove command or don't edit files in this directory but just because it's a rule does not mean the agent is
[00:14:20] always going to follow it this is such an important guarantee to build into your workflows stopping your agent from making certain tool calls and we can see an example of this in
[00:14:30] action as well so I just simply asked it what is my open router API key in myv file and it's kind of scary but the agent was more than happy to just try to read that file
[00:14:40] so if you ask it to explicitly or the agent just gets confused with more context rot it'll do things that it really shouldn't like read aenv or delete a directory
[00:14:50] but we blocked it take a look at this we have the tool call here where it tried to read from the env but we have an error pre-tool use the hook fired and it gave an
[00:15:00] error blocked access to secrets is not allowed and the other neat thing is the hook actually provides guidance to the coding agent if there's av.ample we can read
[00:15:10] that instead because maybe the agent is just trying to figure out what environment variables we have in the project and so the agent is able to adapt based on the failure that comes
[00:15:20] from the hook so it's not like we just interrupt the conversation and crash the coding agent it becomes a part of the process where it takes this as feedback to continue and the hook is very simple to
[00:15:30] set up so going to our settings.json instead of a stop hook it's a pre-tool use and then we have this one right here pre-tool use secrets this is the script that ran to
[00:15:40] evaluate what the agent was about to do it detected based on a regular expression that it's trying to access a secret and then we print the message which that goes back to
[00:15:50] the agent this is the feedback and then we have that two exit code I was telling you about in the diagram that forces it to iterate and do something different and I've only given you a
[00:16:00] couple of examples here of hooks that I'm using every single day but there are super useful hooks for every single event in the menu here like for example you could build another stop hook that
[00:16:10] sends you an alert like a desktop notification or a Slack message whenever the coding agent is done so you know to give it another input or we could use the post tool use or sub aent
[00:16:20] stop for observability like every time a sub agent is done or we just finished performing an action we can build up a sort of audit trail so we can go back with our agent later to identify
[00:16:30] opportunities to make things more efficient just evolve our AI layer over time start session is another really good example like right when we start a new instance of our coding agent like cloud
[00:16:40] code maybe there's specific context we want to inject in i do this for my second brain where there's like my core memory file that I use a start session hook to bring in as context
[00:16:50] along with my global rules lot of good examples here i don't have time to cover all of them but you can just start to run wild you can have your imagination run wild here with the different things you can automate
[00:17:00] just building guarantees into your workflows the the core sort of mental model that I would have here is with hooks you're either blocking something from happening or you are observing
[00:17:10] something so we've seen really good examples of pre-tool use and stop already there's so many good uses for security with hooks i mean you have no excuse for
[00:17:20] not using hooks they're useful in any AI coding workflow and we focus less on observability here because it's a bit more specific to your process and your code bases but especially
[00:17:30] using the post tool use just to log all the actions your agent is making so the rule of thumb is any kind of pre hook is a gate because it's before the coding agent
[00:17:40] takes that action like ending a conversation or invoking a tool and then anything post is more for logging like the post tool use and by the way the hooks create skill that I showed you
[00:17:50] earlier that helps you create hooks it knows all these best practices so kind of walk you through like based on what you want to automate here is the different events that I think you should consider
[00:18:00] for this in the menu so at this point going through examples you probably already have some ideas for hooks you want to build for yourself but I want to make this even easier for you the most important
[00:18:10] part of this video is the rule auditing how do you along with the ideas you already have get even more ideas by going through your rules and figuring out what things should
[00:18:20] you extract and turn into guarantees with hooks now luckily this framework is actually quite simple so I would encourage you to go through this on your own global rules today it's going to help
[00:18:30] you so incredibly much basically what you do is you go through each section or line of your rules and you ask yourself is this naming an event or is it encoding
[00:18:40] judgment and what I mean by that let's take a look at a couple examples here so like this one money is integer sense never floats well this really isn't a process at all we are
[00:18:50] encoding judgment this is a constraint/convention we have for our agent this definitely belongs as a rule but now the next line after implementing run the tests
[00:19:00] when we do this then we need to do this that is definitely a process and this is the example we covered first that should definitely be a stop hook so we avoid the problem we talked about up here
[00:19:10] and now here's another example never read the env file this is our pre-tool use hook example now it might not necessarily read as a process this might be a little bit of a stretch
[00:19:20] but you can think about it like you know when you're about to read a file make sure it's not available is probably even better right it's like when the session starts read the decision
[00:19:30] MD this should be a start session hook because the agent might get lost in the sauce of all your rules and not actually read this file when the conversation begins and so all of these we are naming
[00:19:40] events that need to take place when this happens then we do this let's extract the process out because it's not judgment that we're encoding definitely most of your rules will probably stay as
[00:19:50] rules but also if it's neither if it's not judgment if it's not naming an event then just delete it right like write clean code the agent already knows this we're not really encoding new judgment
[00:20:00] here so we can also prune our rules that's a whole another video I could make but yeah right now focus on is it a process or not so to make this even more concrete for you to end things off here even
[00:20:10] give you more examples I have a global rule file that I purposely built in some processes that really should be hooks and these are things that I've turned into hooks for myself
[00:20:20] and so for example at the start of every session run get status and read the decisions.mmd that should be a start session hook before you edit anything in routes read
[00:20:30] rag/itations.py first this should be a pre-tool use hook and this is also an interesting example i found this very useful where sometimes you know that there's important
[00:20:40] context in one part of the codebase when the agent is operating on a specific file so you can guarantee with hooks that it has looked at those things first so it really has all the information it
[00:20:50] needs to go ahead with those edits and I'll show you an example of this actually like I said like you know in this file here I want you to add one uh sentence to the system prompt the pre-tool
[00:21:00] use hook fails it says blocked this file is coupled to files you've not read in this session you'll see cloud code do this by itself sometimes where it'll try to edit
[00:21:10] a file and then it'll get an an update failure because it hasn't read the file yet but this hook takes it even further to say like if these things are coupled just make sure you read everything because a lot of times agents
[00:21:20] will try to perform certain actions without enough context so just another good random example there this is our classic pre-tool use like never read the enenv that should definitely be a hook
[00:21:30] never run a recursive force delete that should be another security guard as a pre-tool use log every command you run that should be post tool use when you finish implementing
[00:21:40] run the full test suite again that is our stop hook so I'm repeating a couple of them here but just showing you how like without really understanding everything I'm covering in this video
[00:21:50] this might actually seem like a good fit for your rules like yeah you want your tests to always be run yeah you don't want it to read from the env but these just aren't guarantees and the fantastic
[00:22:00] thing here is that anything you identify in your rules as more of a process you can pretty much just copy that section or line and feed it to the hookscreate skill
[00:22:10] that I have linked in the description so/ hookscreate just paste it in right like I took it I pasted in right here before you edit anything here read this file that's the file coupling example and if I
[00:22:20] scroll down it built it right it decided this is going to be a pre-tool use it figured out the parameters it built the hook it wired it into the settings.json it did everything for me just based on
[00:22:30] the rule that I gave it it figured out the type of hook the configuration the script and everything just please keep in mind as you're doing this process hooks don't replace your rules they complement
[00:22:40] each other they're very very important it's just there are certain processes or events named in your rules that you can turn into hooks so I hope that really helps you identify
[00:22:50] the kinds of guarantees you can build into your workflows and just how hooks work in general and so if you found this video useful and you're looking forward to more things on AI coding
[00:23:00] and different parts of the AI layer I would really appreciate a like and a subscribe and with that I will see you in the next
```

