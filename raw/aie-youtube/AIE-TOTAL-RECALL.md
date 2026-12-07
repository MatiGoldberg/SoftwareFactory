---
id: "AIE-TOTAL-RECALL"
title: "Total Recall: Agent Memory and Harness Engineering — Ignacio Martinez, Oracle"
speaker_org: "Ignacio Martinez (Developer Advocate, Oracle)"
date: "2026-09-18"
url: "https://www.youtube.com/watch?v=xs-ob87TTzg"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P3"
duration: "1:00:47"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1CHHbsDUyVdymUhQS81JMglcvrO-nqwVoSf08bXOuVvg"
---
# Total Recall: Agent Memory and Harness Engineering — Ignacio Martinez, Oracle

## 1\. Header

- **Title:** Total Recall: Agent Memory and Harness Engineering — Ignacio Martinez, Oracle  
- **Speaker(s) & Organization:** Ignacio Martinez (Developer Advocate, Oracle)  
- **Upload Date:** 2026-09-18  
- **Length:** 1:00:47 (`3647` seconds)  
- **URL:** [https\://www\.youtube.com/watch?v=xs-ob87TTzg](https://www.youtube.com/watch?v=xs-ob87TTzg)

## 2\. Summary

Ignacio Martinez (Developer Advocate at Oracle) leads a hands-on workshop arguing that because LLM weights are frozen and rented, the primary leverage for AI engineers lies in the **agent harness** and the **data layer**. He defines an agent as a model plus a seven-layer harness designed to turn a non-deterministic reasoning core into reliable, repeatable outputs. On storage, he critiques pure file-based memory for lacking ACID transactional consistency, backups, and hybrid search—forcing workarounds like git worktrees—and advocates a hybrid approach backed by Oracle's converged database and Oracle DBFS (Database File System). To combat "context rot" from quadratic attention scaling, he introduces the **Oracle Agent Memory Package (OAMP)** for single-line context card assembly, a semantic layer ("Umwelt") capturing enterprise tribal knowledge, and the **Toolbox/Skillbox** patterns using HNSW vector indexes to retrieve only needed tools. He also introduces a **hysteresis variable** to bound model patience (8–12 tool calls) and **skill promotion**, which distills multi-hour successful workflows into updated `SKILL.md` files before retiring old versions. The second half walks attendees through GitHub Codespaces, a "Mission Control" appbook, and a 19-todo student notebook using OCI Generative AI.

## 3\. Mechanisms

- **Five-Layer Agent Stack:** Application → Data (where the harness lives) → Model (frozen reasoning) → Infrastructure (orchestration/routing) → Compute (GPUs/database engine).  
- **Seven-Layer Agent Harness:** Gateway/MCP → Storage Layer (hybrid files \+ DB) → Memory Engineering (encoding, search, retrieval) → Semantic Layer ("Umwelt" / enterprise tribal knowledge) → Agent Loop (observe–reason–act, fault-tolerant) → Context Engineering (Toolbox & Skillbox patterns) → Continual Learning (skill/workflow promotion).  
- **Hybrid Storage (Files vs. Databases & Oracle DBFS):** Short-term ephemeral state (e.g., agent to-do lists) lives in files, while long-term/shared memory (preferences, episodic, procedural) is promoted to a converged database supporting relational, JSON, graph, spatial, and vector data in one engine, with **Oracle DBFS** providing POSIX-like file storage with ACID transactions and replication.  
- **In-Database Embeddings & Bi-Encoder/Cross-Encoder RAG:** Embedding models run inside the database (avoiding third-party API calls for data security), followed by vector search and cross-encoder reranking.  
- **OAMP (Oracle Agent Memory Package) Context Card:** Single-line Python call that handles compaction/summarization and assembles a structured context card containing Topics, Summary (current intent), Relevant Information (facts, preferences, memories), Episodic Memories (unanswered questions), and Recent Messages.  
- **Toolbox & Skillbox Patterns (HNSW \+ LLM-Enhanced Docstrings):** Stores tool/skill definitions in an HNSW vector graph index so thousands of tools are queried in near-constant time, using LLM-enhanced docstring descriptions to increase separability between similar tools.  
- **Hysteresis Variable & Model Routing:** Caps agent retries/tool calls (e.g., 8–12 calls for Grok 4.1 Fast Reasoning) before giving up or routing harder tasks to frontier models and simpler tasks to small language models (SLMs).  
- **Skill & Workflow Promotion:** Distills successful 3–4 hour workflows into an improved `SKILL.md` and retires the old version.

## 4\. Numbers

- `[00:00:50]` **5 minutes; 30 minutes; 1.5 hours:** *"it takes like five minutes ... I'm going to use the first 30 minutes to give you an introduction ... and then in the next hour and a half we're going to go actually go through uh the workshop together"*  
- `[00:04:50]` **7 years; 4 years:** *"I've been working for Oracle for seven years I've been a developer advocate for about four of them"*  
- `[00:05:50]` **7 layers:** *"followed by the seven different layers that make up an agent harness"*  
- `[00:06:30]` **5 layers:** *"every AI agent sits on on these five layers"*  
- `[00:09:10]` **4 shapes:** *"AI applications today they take up four different um four different shapes right"*  
- `[00:14:10]` **Last 6 months:** *"this dilemma that has been going on about the last six months about files versus databases"*  
- `[00:16:00]` **99.9% of the time; millions of dollars:** *"99.9% of the time you will have a model and the weights of the model will never change uh unless you have millions of dollars"*  
- `[00:18:10]` **8, 16, 32 agents:** *"working I don't know with 8 16 32 agents at a time"*  
- `[00:19:20]` **35–40 years ago \[unclear\]:** *"these are things that the database fixed 354 years ago"* (ASR for 35–40 years ago)  
- `[00:20:00]` **3 places:** *"let it be you know in three different places in the world with a replication factor"*  
- `[00:20:20]` **3 agents:** *"trying to modify a file with three different agents"*  
- `[00:24:00]` **32 bits:** *"dense embeddings of 32 uh bits"*  
- `[00:25:30]` **5 databases:** *"You don't need to worry about updating five different database"*  
- `[00:26:20]` **3 hours:** *"a problem that took us three hours"*  
- `[00:28:30]` **15 million context window:** *"let's just put like 15 million uh context window"*  
- `[00:29:30]` **30 minutes; 8 hours:** *"I might have the a chat with you for 30 minutes ... But if the conversation goes on for eight hours"*  
- `[00:32:00]` **1 line of code:** *"you can actually just do all of this in one single line of code"*  
- `[00:32:40]` **3 parts:** *"the relevant information has three different parts which is the the facts the preferences and the memories"*  
- `[00:39:00]` **3 continual learning techniques:** *"these are the three types of continual learning techniques"*  
- `[00:39:50]` **3–4 hours:** *"those workflows that you've done for three four hours"*  
- `[00:46:40]` **8 or 16 cores:** *"if you want to create this with eight or 16 please don't because I I don't I'm paying for this myself"*  
- `[00:47:10]` **1 hour 15 minutes:** *"use the remainder of the time that we have 1 hour and 15 minutes to go through the notebook"*  
- `[00:48:41]` **19 to-dos:** *"There are a total of 19 things that you need to do"*  
- `[00:50:50]` **16 steps:** *"It's taking 16 steps"*  
- `[00:52:50]` **Millions of users; 5 million; 100–1,000; 2,000; 10,000:** *"until you reach millions and millions of users ... You might not get 5 million ... typically don't ex like exceed 100 or a thousand ... make a a query 2,000 just as simply as you would 10,000"*  
- `[00:56:10]` **8 to 12 tool calls:** *"for Grog 4.1 fast reasoning ... I found that a value of 8 to 12 like maximum number of tool calls before giving up is correct"*  
- `[00:56:30]` **2 vs. 16 steps:** *"in this case it was just able to to to to show it in two before it was able to find it in 16"*  
- `[00:57:30]` **100 million parameter models:** *"they have developed like a 100 million parameter models that work exceptionally well for one type of problem"*  
- `[00:58:00]` **10% of tokens saved:** *"I'm going to charge you 10% of the tokens that I'm going to save you from the original uh amount of money"*

## 5\. Verbatim Quotes

- `[00:04:00]` *"language models they are the frozen part of the reasoning right we just have to accept what we are given"*  
- `[00:10:10]` *"to me an AI agent is essentially a model large language model plus a hardness"*  
- `[00:13:10]` *"what we want to do with the harness is to turn this nondeterministic nature of a large language model and be able to produce reliable and repeatable results"*  
- `[00:19:20]` *"these are things that the database fixed 354 years ago and people have kind of forgotten about that"*  
- `[00:28:50]` *"one of the problems that that happen with with working with a with a context is this thing called context rot or context degradation over time"*  
- `[00:35:30]` *"the semantic layer is essentially the agent's velvet"* (Umwelt)  
- `[00:40:10]` *"if we promote a skill for instance we can promote it through a distillation process and create a better skill.md than the original"*  
- `[00:56:40]` *"what I like to define is a variable like a hysterosis variable that holds the amount of patience that the harness will get with the model"*

## 6\. Failures and Limits

- **No transactional consistency in files:** Concurrent agents (8–32) cannot safely mutate the same file simultaneously without git worktrees, and files lack backups and hybrid search (`[00:18:00]`–`[00:19:20]`).  
- **RAG data sprawl:** Using separate stores for text, JSON metadata, and 32-bit vectors creates high synchronization overhead and multiple security attack vectors (`[00:24:00]`–`[00:25:30]`).  
- **Context rot & quadratic attention:** Stuffing 15M tokens into context degrades model attention quadratically (`[00:28:30]`–`[00:30:20]`).  
- **Live workshop friction:** Attendees had Wi-Fi issues (`[00:42:50]`–`[00:43:30]`), and the speaker's Codespace disconnected due to inactivity during the live demo (`[00:45:20]`–`[00:45:30]`).  
- **Personal cost of Codespaces:** Speaker paid out of pocket and asked attendees not to select 8- or 16-core Codespaces (`[00:46:40]`).  
- **Infinite loop / hallucination cost:** Without a bounded hysteresis cutoff (8–12 tool calls), hallucinating agents burn money indefinitely (`[00:55:45]`–`[00:56:10]`).

## 7\. Topics

- `design`  
- `implementation`  
- `identity/security`  
- `cost`  
- `autonomy/trust`

## 8\. Unclear

- `[00:05:10]` / `[00:52:10]` "Andrew Ang" / "Andrew Yang" — ASR for "Andrew Ng".  
- `[00:10:10]` "hardness" — ASR for "harness".  
- `[00:19:20]` "354 years ago" — ASR for "35, 40 years ago".  
- `[00:22:30]` "benccoder" — ASR for "bi-encoder".  
- `[00:34:30]`–`[00:36:20]` "belvelt" / "velvet" / "onset" / "Jacob von Wexul" — ASR for German *Umwelt* and Jakob von Uexküll.  
- `[00:56:00]` "Grog 4.1" — ASR for "Grok 4.1".  
- `[00:56:40]` "hysterosis" — ASR for "hysteresis".  
- `[01:00:10]` "i feel like Cesar" — unclear aside at end of workshop (`[unclear]`).

## 9\. Full Transcript

```
[00:00:12] hello Hello Perfect Yep So perfect Yeah this this volume is
[00:00:20] perfect It's just a website that I I registered the domain on Saturday just to do the registration of the workshop But for those of you who are going to follow
[00:00:30] along with me just know that after you complete that that process in the in the workshop you will get an invitation to the repository
[00:00:40] and just view the invitation accept it and then you will be able to run the workshop We'll be running the workshop on GitHub Codespaces So if you want to start that up it takes like
[00:00:50] five minutes Um just for reference I'm going to use the first 30 minutes to give you an introduction to agent harness
[00:01:00] and lots of other concepts and then in the next hour and a half we're going to go actually go through uh the workshop together Sound good
[00:01:10] okay perfect And thank you by the way for being here because I know it's Monday 9:00 a.m So I commend you all for for being here Uh
[00:01:20] just two minutes before we begin So I will shut up
[00:03:22] All right Well let's let's begin guys So thank you for being on this uh at this time
[00:03:31] here with me Um I know it's 9:00 a.m like I said so hopefully I can and and we me and my team can make your time
[00:03:40] worthwhile At the end of this session what I would like you to leave with is some knowledge on agent memory and agent harnesses How you can build your own agent harness
[00:03:50] which is nowadays one of the hot topics on AI I would say Um lots of people are talking about models constantly but the thing is that models
[00:04:00] like language models they are the frozen part of the reasoning right we just have to accept what we are given and uh during the past
[00:04:10] few weeks you will if you're following the news you will have seen that this is this has never been more true than now So the harness is what
[00:04:20] we're going to talk about For those of you who weren't here uh you can scan this QR code or go to that website workshopwaiting room.com
[00:04:30] and just register You will get an invitation to a GitHub repo and on this GitHub you will be able to create a GitHub code space
[00:04:40] where we will run the workshop and you will have everything set up for you So just little introduction on on who I
[00:04:50] am I've been working for Oracle for seven years I've been a developer advocate for about four of them and you can find you know my talks
[00:05:00] and I'm very active on GitHub as well So if you're a GitHub user uh just check out my GitHub profile if you like Uh what is the highlight of my career so
[00:05:10] far i launched a course with Andrew Ang on agent memory So if you're interested on the memory components of what we're going to what we are going
[00:05:20] to discuss today you could just check out that course if you'd like Um these are the things that we are going to uh talk through today Right Uh first of
[00:05:30] all we're going to do an little introduction on what the agent stack is and then we're going to zoom into the data layer where the memory lives Then we're going to
[00:05:40] explore a little bit about the shapes the different shapes that AI applications take nowadays Uh what an agent is uh followed by the seven different
[00:05:50] layers that make up an agent harness So we if you just follow these seven different structures you will be able to create an agent harness a
[00:06:00] minimal agent harness that you can connect any model to Then we're going to finally talk a little bit about continual learning and how
[00:06:10] as as Oracle we are uniquely positioned to help you achieve and and develop agent harnesses and and AI applications
[00:06:20] So the agent stack and by the way if you have any questions just raise your hand I'm very happy to to take questions as well So the agent stack
[00:06:30] the agent stack like every agent every AI agent sits on on these five layers You either you have an application which is the product
[00:06:40] surface right what we interact with as users you have data and that has lots of components You have memory you have knowledge you have retrieval
[00:06:50] encoding search you have the model itself the reasoning large language model that is behind everything Uh infrastructure which is the orchestration
[00:07:00] what model do we serve depending on the reasoning effort that we need and things like that And then we have compute which is the cloud or GPUs and also
[00:07:10] the the database engine and the application the model the infrastructure and the compute these four layers except for the data they are
[00:07:20] uh increasing increasingly commoditized What do I mean by that they are trying to take away the complexity from these layers out of out of our
[00:07:31] domain Right so the thing that we have the most control over when working with AI applications is actually the data and that's the part that we're
[00:07:40] going to focus in because the agent harness excels and you know lives very closely with the with the data layer So let's focus
[00:07:50] on the on the data layer The data layer is where an agent harness appears and it has you know many components
[00:08:00] The first component is the gateway and MCP is interesting because that's the one that connects an agent harness to
[00:08:10] data and tools So kind of think of of a large language model like a isolated thing that wouldn't be able to work
[00:08:20] at all if it didn't have access to things like data Right so you you you then have like the memory layer
[00:08:30] the semantic layer retrieval layer context layer and tools and skills that are built on top of the gateway and MCP layer Let's say for instance that you have a
[00:08:40] I don't know an application on your computer and your large language model doesn't have access to it For instance Outlook right so if you might want to
[00:08:50] have your large language model connect to that you can create an MCP you specify some functions and then the LLM all of a sudden is able to communicate with
[00:09:00] this program So gateway and MCP is like the layer that connects a large language model to the outside world or the factor to our computer or
[00:09:10] wherever you're working And AI applications today they take up four different um four different shapes right
[00:09:20] you have LLM chat bots which are very passive uh they just respond when you ask a question you also have rag applications which are semi-passive because
[00:09:30] they have to do some kind of processing in the background but then you also have a passive nature of it and then you have the more active components of AI applications which are
[00:09:40] what we kind of use every day like cloud code etc etc which are a combination of LLM driven workflows that provide automation and AI
[00:09:50] agents that provide autonomy and we'll go we'll we'll explain later what what I mean by that but first I want you to have a
[00:10:00] very clear definition of what an AI agent is so to me an AI agent is essentially a model large language model
[00:10:10] plus a hardness The model itself will be the reasoning and everything else will be the harness Um so this definition
[00:10:20] is something like this An autonomous entity whose cognitive functions are powered by a large language model for reasoning They are augmented
[00:10:30] by a database or files for memory They are extended through tools for actions and grounded in inputs that let it p perceive
[00:10:40] uh its environment So an agent is a a model plus the harness So if the agent is the model
[00:10:50] plus the harness in this diagram right we have reasoning and the reasoning is the part that we don't control It's the part that we are
[00:11:00] that's that's heavily subsidized the part that we rent If uh if you're like me you're subscribed to every imaginable subscription on earth
[00:11:10] and that's the thing that we do not control right we have no control over what we are offered and then we have memory tools and perception that actually
[00:11:20] we get some customiz customizability that we can do Um so the goal of harness engineering is to
[00:11:30] create reliable and predictable outputs over and over Whereas a reasoning model is very non-deterministic You might give it
[00:11:40] the same out the same input and it might produce different outputs every time Right so I said that you know in a AI applications
[00:11:51] the most typical ones nowadays cloud codeex uh and any other type that you can think of is a combination of automation
[00:12:00] plus autonomy Why well because automation provides reliability to a system and autonomy gives flexibility And this is a combination
[00:12:10] that is very convenient when we are developing ourselves By the way raise of hands Who is working as an AI engineer or
[00:12:20] as an AI developer oh my god Okay good So you must all have used one of these systems right so all of them
[00:12:30] they have this commonality which is they have autonomy and they have flexibility Um yeah So the idea is
[00:12:40] that these systems right they are built on top of an a proprietary agent harness and an agent harness is
[00:12:50] nothing more than everything that we spoken about an AI agent all the things that you need to do around that to enable it to produce reliable and
[00:13:00] repeatable outcomes right so the model itself nondeterministic same input different outputs every But the harness
[00:13:10] what we want to do with the harness is to turn this nondeterministic nature of a large language model and be able to produce reliable and repeatable results
[00:13:21] So the reasoning which is the part that we do not control we're not going to focus actually the harnesses are built on top of models
[00:13:30] that are kind of swappable you just need like a common interface like an open AI protocol or the anthropic API specification right all these things make it so that the
[00:13:40] model part is swappable and the harness is what we're going to focus on today So seven things
[00:13:50] that make up an agent harness And as I said we're not going to touch on the model layer because we have no control over it But let's go a little bit more
[00:14:00] uh in detail into each of these Right you need a storage layer on your agent harness that essentially
[00:14:10] determines where the data is going to live where the memory physically lives uh and we'll see about this dilemma that has been going on about the last six
[00:14:20] months about files versus databases and why I think a hybrid uh combination of both is actually the best part Then you also
[00:14:30] have memory engineering components which are all the encoding the search and the retrieval components of it And also
[00:14:40] the semantic layer which is kind of the the hidden things that happen or the hidden vocabulary that we assume that a large language model knows that is kind of
[00:14:50] proprietary to our companies or our knowledge What we don't say to the LLM kind of that's the semantic layer We'll lightly touch on agent
[00:15:00] loops and what an agent loop is and how to implement a very very minimalistic agent loop and finally go about some context engineering techniques
[00:15:10] that you know keep the window as salient as possible the context window as salient as possible You want to minimize the context window as much as possible so
[00:15:20] that that the task that you're solving stays relevant So until here we have done an introduction to what an AI agent is right
[00:15:30] its use cases and now we're going to dive deeper into uh an agent harness and each one of the individual components So the model layer
[00:15:40] right the frozen reasoning core I say it's frozen because typically the weights of a model don't change and I say typically because
[00:15:50] uh we are actually I'm actually in the process with Casio sitting right there We're going to record a new course with Andrew on continue learning for
[00:16:00] a agents So if you're interested just check that out in a couple couple weeks But the thing is that 99.9% of the time you will have
[00:16:10] a model and the weights of the model will never change uh unless you have millions of dollars or you know a lot of time or GPUs it's very hard to change the
[00:16:20] weights of a model So there are other ways in which you can affect the reasoning without actually changing the weights of the model But this is motivation for for the continual
[00:16:30] learning part that we will see in the workshop where does the memory live right the files versus databases dilemma that we've been having uh
[00:16:40] since January kind of some people are very maximalists of files and some of us are well oh I will not include myself but some
[00:16:50] of some people are also maximalists of the database um and you know both things are right files have convenient things convenient characteristics
[00:17:00] and also the databases So the files right they are very easy to like they are very they match the model's
[00:17:10] instincts they are very easy to create they are very easy to insert and append data into files right it's very it has a very unstructured nature to
[00:17:20] it and databases on the other hand or the conception that people have is that they have a very structured way right but that's when you're thinking about SQL like SQL
[00:17:31] And the thing is that you don't actually need to like choose one or the other You can actually use both of them
[00:17:40] Like files are attractive because the models picks them and they kind of work very very easily with operating systems They follow posic semantics
[00:17:50] So they are compatible on Debian Ubuntu any other operating system that you might want And they also have some disadvantages
[00:18:00] for instance they don't have transactional consistency So this is uh one of the problems that I wanted to talk about If you
[00:18:10] are a degenerate like me and you are working I don't know with 8 16 32 agents at a time Uh the problem with this
[00:18:20] is that files cannot be modified and inserted and modified at the same time So what is the solution nowadays to not having transactional consistency
[00:18:30] and working with files any suggestions work trees Exa Exactly So agents what they when they want
[00:18:40] to modify a file but another agent is working on this thing they just create a different work tree right they will do all the progress in the work tree and then after
[00:18:50] the implementation is done they will merge to master or the merge to main sorry So this is the way that is a workaround against
[00:19:00] not having transactional consistency right and you also have other characteristics like for instance hybrid search um this is not available
[00:19:10] on files but is very very easily achieved on databases Um you don't have backups either So if your operating system gets corrupted or
[00:19:20] something you will just lose everything And these are things that the database fixed 354 years ago and people have kind of forgotten about that
[00:19:30] So what I want to do is to give you kind of the best of each of the of the implementations right you can get the benefits of
[00:19:40] files and the benefits of databases in the same place And we'll see why But these are some of the advantages right you have acid consistency So atomic
[00:19:50] operations consistent operations isolated and durable You have high availability You might replicate the database and let it be you
[00:20:00] know in three different places in the world with a replication factor You also have vector search which is very easy In files you just have to do like
[00:20:10] regular expression matching or a derivative of that and you know lots of other lots of other things So what we will do
[00:20:20] on the on the actual workshop is we're going to run an actual example of trying to modify a file with three different agents that will be
[00:20:30] working on the same file and trying to update a counter on this file and let's see who's faster I know the answer of course but you will you'll get to know it later
[00:20:40] But what I want to introduce to you is that we have a thing called the Oracle DBFS or the database file system where you can store files
[00:20:50] inside the database on a file system and that gives you you know lots of the advantages that we said You will get files with acid trans
[00:21:00] uh transactional consistency You will get vector search relations security high availability etc Right and my suggestion
[00:21:10] is that since a hybrid system works best um we can have things like for instance uh short-term memory right that lives in files and
[00:21:20] when something needs to be promoted into a long-term memory for instance user preferences things like this they can go into a more structured space like a database
[00:21:30] and this is what we'll do in the workshop for the encoding the search and the retrieval which was another of the components in
[00:21:40] the agent harness We also have a lang chain integration that I want to mention called langchain Oracle DB that makes it very easy to insert
[00:21:50] into vector stores search in the vector stores and retrieve from the vector stores So also we have another thing called in database embeddings
[00:22:00] Have you ever heard about in database embeddings yes Okay So in database embeddings is very convenient especially for enterprise customers because
[00:22:10] you will get the embedding model inside the database so that when you're doing embeddings you don't have to call a third party service and that's very convenient for
[00:22:20] isolate like data retention and data security purposes So this is what a an an embedding searching and reranking model
[00:22:30] would look like from a chatbot interface for instance right you have a lot of documents then you kind of use a benccoder so a benccoder is essentially an embedding
[00:22:40] model you will create eno embeddings out of these document you will split them and create vectors put it into a vector store right and then you will get
[00:22:50] a user prompt a user query a question you can also create an embedding out of that and then compare it to what you had previously on your vector store
[00:23:00] And this is how you get the most relevant vectors in in an answer Then you will run an a cross encoder which is a reranker
[00:23:10] and take a look at the question plus the result and that's how questions are answered kind of in in in rag applications Right
[00:23:20] so these things we are also going to to touch briefly on the workshop and the things that you know imagine this rag application
[00:23:30] from the beginning from the documents you create you do lots of things right you do tokenization then you create the embeddings um you have to
[00:23:40] do things like the duplicating the data normalization uh personal like redacting personally identifiable information lots of
[00:23:50] things right and then on your on your store you have textual data from the documents you have metadata which is typically stored in JSON you have vectors which are
[00:24:00] represented as as dense embeddings of 32 uh bits like you have so many types of data that you need to work on that typically what
[00:24:10] people have is for instance I don't know I will not name names so I don't get in trouble but you know you might need like different databases for each one of
[00:24:20] these right you you get what I mean so there is a very high nowadays very high data synchronization logic overhead for AI engineers or
[00:24:30] even for agents right so lots of maintenance required and and and lots of engineering effort on it And this is something that we want to avoid
[00:24:40] So what I want you to do today is just to try us out as Oracle Uh try our database We have support for
[00:24:50] every type of data imaginable that you can think of Um we are called the converg database We are the only converg database in the market that we support
[00:25:00] JSON we support relational we support uh spatial graph JSON anything that you can think of you'll be able to to create with us and you'll get like one database
[00:25:10] engine uh one query interface and uh one single development stack everything will be in the same database So also for data
[00:25:20] security purposes you just have to you know secure and save all your data in one place So a single attack
[00:25:30] vector is what you need to worry about You don't need to worry about updating five different database You can just worry on securing one database
[00:25:40] So we can be the engine of your AI applications not just a single step which is what people think of when they're working with databases right
[00:25:50] um yeah So agent memory agent memory is essentially
[00:26:00] a description of all the mechanisms and the systems that allow an agent to retain reuse refine and recall
[00:26:10] information We want to reuse the data and refine it in the process But we want to reuse the data So that the next time that an agent or us as engineers we
[00:26:20] are working on a problem that took us three hours the next time that we observe this problem the problem becomes easier either for AI agents or for
[00:26:30] us And agent memory has lots of lots of components right we have short-term memory we have long-term memory and then we have shared memory which is something that's
[00:26:40] relatively new Um and this shared memory is kind of what happens when a sub agent is communicate with it is communicating with it with its parent for instance or two agents
[00:26:50] are trying to collaborate on solving one specific problem uh together and then what I want you to to see is that depending on the type of memory
[00:27:00] or or or the type of thing that we want to store it will be in one place or the other right so short-term memory is kind of ephemeral is very
[00:27:10] shortlived And it's very useful for things that are happening right now For instance the to-do list on a coding agent right it's happening right now
[00:27:20] but you actually don't want to save that u you know in long term But then there are things like for instance episodic memory things that previous conversations
[00:27:30] that you've had that's very useful to have for instance um I don't know if you if you use clot some people are using cloud um here
[00:27:40] uh but in in cloud you might take your previous conversations and try to refine all your workflows and your skills based on the things that you've done in the past So this is
[00:27:50] something that makes sense to to save in the long run right you also have things like procedural memory previous workflows that have worked very well for your system
[00:28:00] For instance you worked on this front end and then you created a very beautiful design that you like You might take the whole conversation
[00:28:10] and turn that into a workflow that is repeatable and re reusable so that the next time you're working on a front end the results will be similar to the previous one Right
[00:28:20] so these are the things that we we will see on the workshop and some people say okay why do I even need all of these like people that are very
[00:28:30] that have animosity towards agent memory people say okay let's just put like 15 million uh context window even though it's not not possible yet
[00:28:40] but some people really believe that this is the the thing right but the context window is a type of short-term memory so it's useful for some things but not
[00:28:50] for all of them And one of the problems that that happen with with working with a with a context is this thing called context rot
[00:29:00] or context degradation over time And what happens is that the more things that you put into the context window the less attention there will be for
[00:29:10] each one of the things that are in the context So at the beginning of a conversation and this is a a famous problem that that the context window has is at the beginning of the
[00:29:20] conversation it will stay on track a lot because you are just you just started the conversation So let's say that for instance like in school right or if
[00:29:30] I'm having a conversation with you um I might have the a chat with you for 30 minutes and your attention to me is very very high because I just started speaking
[00:29:40] But if the conversation goes on for eight hours then you want to punch me right because I haven't shut up and you haven't learned almost anything at the end
[00:29:50] And the the problem is that attention like us humans is very limited So the more things that you put in the context window the attention matrix of the neural network
[00:30:00] will all also degrade and it will like scale quadratically because the attention matrix you know is one token It's essentially a
[00:30:10] reference of one token for every other token in the context window So the bigger the context window is the matrix scales on the number of rows and on the
[00:30:20] number of columns as well which is a problem So you want to keep the context window as small as possible to avoid context rot and memory
[00:30:30] engineering the components of memory engineering Um so it's like designing building and doing everything around building agent
[00:30:40] memory for AI agents and we want to retain recall reuse and refine this data in some type in some way
[00:30:50] So it is a discipline right and here we have Valentine for instance and we have people from Oracle uh my colleagues all over the the
[00:31:00] room So if you see them you can say hi to them Valentine here he's working on the development or he worked on the development of this agent
[00:31:10] memory package So if you have any questions about this you can ask him Um OAMP or Oracle agent memory package is the managed answer that we have in
[00:31:20] Oracle to lots of the problems that you will find when working with this type of data For instance as an engineer if you
[00:31:30] do not have a managed solution you need to make a lot of decisions You need to see when do I do context compaction when do I summarize how do
[00:31:40] I write it the summarizer what do I keep what do I not keep um what do I extract from my previous conversations and when
[00:31:51] how many tokens do I use for this problem and lots of these things right with OAMP an Oracle agent memory package you
[00:32:00] can actually just do all of this in one single line of code And we want to make it easier so that we reduce the cognitive load of AI engineers
[00:32:10] and AI agents as well And with this context card uh thing you will get something like what you see on the left And
[00:32:21] this is kind of an explanation of what each part does on it But essentially the the topics uh that you see for instance from
[00:32:30] any conversation you can create a context uh card from the thread or from the conversation The topics will orient the model The summary will compact
[00:32:40] the thread and it will state the current intent of an AI agent and the relevant information has three different parts which is the the facts
[00:32:50] the preferences and the memories that are associated to this conversation uh then you have the episodic memories that explicit explicitly track
[00:33:00] the unanswered question that is going on right now and the recent messages give like local context to the model So whenever you're feeling
[00:33:10] like unsure what do I need to do right now with the data that I have or this conversation you might use the Oracle agent memory package on on Python and it
[00:33:20] is all assembled by one single call Yes So you're not suggesting that this goes directly into the model This is actually something
[00:33:30] that is used by the harness Exactly What's going into the model yes Yes The component that you're talking about that uses it knows about the structure
[00:33:41] Exactly Exactly So this structure this is an abstraction that we build on top of the model because the model we have no control over in most cases
[00:33:50] right um the thing is that we can build on top of that whatever abstractions we want to make the model perform as reliable as reliably
[00:34:00] as possible Yep So the memory and the semantic layer they kind of work together We I know we talked only about memory components
[00:34:10] Uh I'm going to walk you quickly because I'm I don't have a lot of time um to the semantic layer to the semantic components of it Right and the semantic
[00:34:20] layer is the the meaning of what's going on behind it that you kind of assume that that happens Right so anyone from
[00:34:30] Germany okay So I apologize for my pronunciation but I'm going to try So the is like the ambient of a model
[00:34:40] and this was coined by Jacob von Wexul Um and this guy said that essentially every organism in
[00:34:50] the world uh that is living perceives its reality through a lens and the lens is what it has access to For us humans for instance we have
[00:35:00] our eyes our senses right so everything that we perceive and everything that we leave all our experiences are seen through this lens right and
[00:35:10] an agent doesn't have human like senses but it has also a kind of semantic layer or a semantic lens that
[00:35:20] everything that you ask it is filtered through And this lens is essentially what you train it with And then what you also give context to So everything
[00:35:30] that you talk to the agent right when you talk to the agent this agent will look it through the belvelt and the semantic
[00:35:40] layer is essentially the agent's velvet So the onset is what what what I want to focus on like for instance organizational knowledge
[00:35:50] or enterprise knowledge things that when you're working with a colleague you don't mention this because this is already you know known between you
[00:36:00] and your colleague you need to specify everything that you work on every day If there was someone else like a a child that wanted to that wanted to
[00:36:10] start uh working with you you would have to specify everything very very in detail These are all the answers and this is what the semantic layer captures
[00:36:20] So the answer is the actual tribal knowledge that that an enterprise has right institutional knowledge as well like how the data is modeled
[00:36:30] how the queries are executed what is the metadata all these things are in the semantic layer Um and quickly
[00:36:40] just for you to know that we're also going to implement a very minimalistic agent loop And an agent loop is like the driver of the model right it lets a model be
[00:36:50] kind of independent and autonomous and it is what makes a model it it turns a model into an agent
[00:37:00] right and this is like the simplest agent look that you can find is kind of this observing and
[00:37:10] reasoning and then acting part that happens all of the time All of the time And you know it's it has to be failure uh failure
[00:37:20] resistant so that we never exit the loop This is the idea that the agent you give autonomy to the agent Well you give autonomy to the model so that it becomes the agent
[00:37:31] And then on the context engineering part which is the last part of the seven layers of an agent harness You also have lots of things that
[00:37:40] you can do For instance the toolbox pattern and the skillbox pattern which we are this is on the workshop as well And these are ways in which you can store
[00:37:50] the available tools and the available skills of a model so that they are retrieved optimally And what you want to do is only retrieve
[00:38:00] the tools and the the skills when they are actually needed and put it on the context window only when needed every iteration of an agent loop you
[00:38:10] will see if this is actually the right place and then if it's not you can just take them out temporarily so
[00:38:20] uh oh sorry I thought I saw a question so we will see all of this in the workshop I don't want to take up too much time but the idea is that we will assemble the
[00:38:30] context at every iteration on the agent loop and then continue learning is the part that that we talked before about the ability
[00:38:40] to get better over time with the things that we've done with a model right so a frozen model as we saw it doesn't get better right
[00:38:50] but there are ways in which we can make an agent improve in the weights which is the parts that we are going to work on
[00:39:00] uh in the representation part So on the embedding and the reranking part and also in the context window and these are the three types of
[00:39:10] continual learning techniques We are going to focus on the workshop on the context and the token space because it's one of the easiest ones and one of the
[00:39:20] least expensive ones as well I assume no one is a millionaire or not many of us are millionaires So this is also the most achievable and
[00:39:30] the most realistic way to change the model behavior over time So without further ado I just
[00:39:40] want to introduce you to this part which is skill promotion and workflow workflow promotion So those skills or those workflows
[00:39:50] that you've done for three four hours right you've been working for the whole day on a workflow you were able to successfully do your job
[00:40:00] Um and then these things can actually be retrieved they can be stored into the memory components that we'll see And then we will see about skill
[00:40:10] promotion So if we promote a skill for instance we can promote it through a distillation process and create a better skill.md than the original
[00:40:20] So we will retire the old version and update from the new version And this allows us to do some kind of continual learning on our own skills
[00:40:30] that turn them into more customized skills for ourselves for our tone our way to work our preferred like our preferences
[00:40:40] Like for instance let's use this specific library because I really like the look and feel of it let's use this uh specific database engine because
[00:40:50] it has less bugs or I found it easier to work with All these things can be promoted into reusable and improvable skills over time
[00:41:00] So this is what the whole harness would look like at the end of the of the workflow uh sorry at the end of the workshop and
[00:41:10] hopefully what you leave this uh you'll leave today with a better understanding of all the specific components that make up an agent harness
[00:41:20] So let me go to here before I forget If you are interested in the Oracle
[00:41:30] agent memory package or are working on the agent memory package we have a discord server in which you can just chat with us as stuff If
[00:41:40] you're a Discord user just feel free to to join this discord server I'll put the link later as well But without further ado let's begin
[00:41:50] with the actual workshop and I will tell you how So let me show you first what we are going to build right this is an
[00:42:00] app book Oh sorry uh you don't see this Yeah
[00:42:15] First yes the workshop instructions right so for those of you who weren't
[00:42:20] here you can just go into this website register with your GitHub user and then you will get an invitation like this to
[00:42:30] a GitHub repo and from here we will create a GitHub code space Uh so please make sure to do that right now and all my colleagues are are around
[00:42:40] the room to answer any questions that you might have during the creation of the code space etc Yes
[00:42:50] Yeah The internet Are you having issues with the with the internet okay Let's see
[00:43:00] So do you guys have my the same Wi-Fi um AI.gineer Wi-Fi Okay So can someone assist people with the
[00:43:10] Wi-Fi if possible whether you can help each and every one of us you need to fix the system Yeah please fix the system Whoever
[00:43:20] do it I can't I can't Yeah Yeah Uh
[00:43:30] my colleagues will we'll take a look at that if Right
[00:43:43] Yeah Yeah It always happens you know Yep
[00:44:00] All right Say again sir slides that you were showing or they Yes they will go into the AI I believe
[00:44:10] they they will go into the AI engineer So if you go into the session uh I'll make sure to to to go there If not if
[00:44:20] you either join the discord or any other you know you can just message me as well on LinkedIn I'll gladly give you the the slides if you want All right
[00:44:30] Um video team can you turn me on uh sorry switch me on
[00:44:40] please Uh oh perfect Thank you So what I'd like you to to show you is that we have built also apart
[00:44:50] from the notebook that we're going to go through we also built this app book And with the app book you can actually test every of the individual components
[00:45:00] of an agent harness uh individually right so just for me to show you that this is possible and you will get this automatically deployed in GitHub code spaces
[00:45:10] as well So you will have um this uh already deployed and you will say well how am I actually making requests we are going to be making requests
[00:45:20] to uh Oracle Uh oh Okay Not file Demo time Um
[00:45:30] the idea is that Yeah Okay I I know what's happening So I lost connection to my to my code space because of inactivity Let me restart
[00:45:40] Uh this appbook is going to allow you to create and chat and interact with the whole agent harness and the models that we're going to use
[00:45:50] are actually deployed on a managed service that we have on Oracle called OCI the generative AI service We have partnerships with Google with Meta
[00:46:00] and with OpenAI and with XAI for the time being And we can actually provide inference to their models through our
[00:46:10] managed uh server So think of us as the enterprise open router if you'd like So let me just go so you
[00:46:20] get started Uh you can get started This is the repo right so the agent harness workshop If you're here and thank you for starting that by the way
[00:46:30] Um if you're here you just have to click on open in GitHub code spaces and it will take you here and you can select as many
[00:46:40] course as you like uh if you so if you want to create this with eight or 16 please don't because I I don't I'm paying for this myself but
[00:46:50] uh you might also create this with more resources but just create the code space and I'm going to pay for it as I said so don't worry about that and this will create
[00:47:00] a new a new code space instance and once it finishes which it hasn't yet I
[00:47:10] will show you what we can do with the appbook and the notebook But the idea is to use the remainder of the time that we have 1 hour and
[00:47:20] 15 minutes to go through the notebook and you will actually have to let me show you on on GitHub actually
[00:47:31] Um you can go here and inside the notebook after you deploy the code space you will get uh a student notebook
[00:47:40] here and this is one part of the of the workshop right and here we're going to implement the whole agent harness substrate
[00:47:50] from scratch So we're going to start with only the model and then we're going to keep adding layers to the agent harness as we saw the seven layers right and
[00:48:00] we're going to be here to to assist you You will have to do some to-dos So let me show you There are a couple of things to do for you
[00:48:10] So for instance the first thing that you need to do you need to create a question right the simplest thing of everything you just have to
[00:48:20] communicate with a model with no agent harness implemented right so the first thing you'll need is to ask any question that you like This will go through
[00:48:30] the OpenAI completions API and it will return you a response This is the simplest of all And then we will start adding search retrieval encoding
[00:48:41] and all the other components that we that we have seen There are a total of 19 things that you need to do If you finish first raise your hand
[00:48:50] and I will give you a hug because I don't have anything else And yeah so anyone
[00:49:00] already deployed the code space okay one person Okay good job So any yeah if you have any questions or
[00:49:10] any problems uh let me know But this is what it looks like when you have it deployed Okay So let me go through this quickly So
[00:49:20] you will get an app right um and the app will already have everything that you need If you want
[00:49:30] to deploy this app yourself you might change this total recall port here Let me
[00:49:40] show you how I did it again I go into ports I clicked on the visibility of the port and I changed this to public
[00:49:50] And then this is now using a public gateway So that if I open the browser I can actually get access to my individual u total
[00:50:00] recall instance So for instance if I ask a question like show the total revenue by product category and of course this is
[00:50:10] mission control So this is this has all of the components that we've uh spoken about implemented already You will get also a context window visualization of
[00:50:20] the things that are going on on the background For instance these are the tools that were selected by the agent harness to be loaded into the context to answer this question
[00:50:30] This is the schema that's happening And then we can also take a look at the individual agent traces that are going on For instance which skills which skills are
[00:50:40] being loaded what sources of data are we taking and what are the tool calls being used like for instance running SQL commands etc to answer your
[00:50:50] question So the question is still being built It's taking 16 steps and you know it's gonna for instance here it detected an error
[00:51:00] right but because our agent harness is um fault tolerant it will keep trying because it's part it has an agent loop implemented etc
[00:51:10] right so all these things will actually yield you this result uh from from the data in the database right and you can actually go into the context
[00:51:20] window see how many tokens we're using And if you're particularly interested in some of these parts for instance the Oracle Asian memory package for instance you can
[00:51:30] interact also with only the uh the context card how to how the context card is being created etc etc So you will all get this
[00:51:40] deployed in your codebase Yeah
[00:51:50] Yeah So
[00:52:00] his question for those of you who didn't uh listen where what happens if you have thousands of tools in an organization right well we
[00:52:10] introduced this concept called the toolbox pattern in this course with Andrew Yang and the thing is that you can optimize so that
[00:52:20] the retrieval of these tools is negligible So you will use uh hierarchical navigable small world indexes that use a
[00:52:30] graph u a graph structure and then each node in the graph is a vector index or a vector store and then you can actually like hnssw indexes
[00:52:40] they can be create created for these types of problems only in the database not not in files Um so great question It doesn't have
[00:52:50] to worry you until you reach millions and millions of users and tool calls like different specific tool calls You might not get 5
[00:53:00] million It's more like reading a file writing a file grapping all these kinds of tool calls that that that we do every day they typically don't ex
[00:53:10] like exceed 100 or a thousand Um but by being on a vector store you abstract the complexity
[00:53:20] uh the complexity and the amount of it You can just make a a query 2,000 just as simply as you would 10,000 because of the storage component
[00:53:30] that we we choose it which is an HNSW index
[00:53:45] Yeah some of them they have access to confidential data for instance Some of them don't
[00:54:01] Yes Great question So his question was
[00:54:10] what happens if the tool descriptions that two different companies have are very similar right and one of the things we we can do on the toolbox pattern is actually generate
[00:54:20] with LLM enhanced toolbox descriptions for these for specific tools to increase the separability of the of the tools So if you think that the current
[00:54:30] descriptions of a tool or of a skill as well are not enough you can actually enhance them with LLM retrieval like you would uh
[00:54:40] instead of running for instance named entity recognition which is very uh caveman style You can also do something more sophisticated which is enhancing the
[00:54:50] kind of like dock string uh enhanced representations of a tool so that you increase the separability when you're doing vector search Does that
[00:55:00] answer the question the agent loop
[00:55:10] is that Oh yes Yes
[00:55:20] We have seen some
[00:55:45] Yes So there there is a there is a limit of course because we
[00:55:50] don't have infinite money So we can't just keep trying and trying over and over if the generations are just hallucinations right Uh there is a cutff point that
[00:56:00] I set depending on the frontier LLM that I'm using for instance for Grog 4.1 fast reasoning which is the one that we're using here
[00:56:10] Um I found that a value of 8 to 12 like maximum number of tool calls before giving up is correct
[00:56:20] Uh depends also on the on the accuracy and the and the correctness of the model like for instance in this case it was just able to to to to
[00:56:30] show it in two before it was able to find it in 16 So t sometimes it will have a faster retrieval sometimes you will need to be a little bit more patient But
[00:56:40] what I like to define is a variable like a hysterosis variable that holds the amount of patience that the harness will get with the model Then
[00:56:50] you can do some other things like for instance if the model is garbage You can just use or use like a router for more different
[00:57:00] like for difficult types of problems you will route this problem to a frontier LLM and then for the easier types of problems you can just attach an open weights SLM for instance
[00:57:10] which will be more more interesting Do you recommend models for Yes Yes I think that's
[00:57:20] like my personal opinion is that the future is a mixture of small experts for for each type of problem some companies that
[00:57:30] they have developed like a 100 million parameter models that work exceptionally well for one type of problem and if you just have an aggregator and
[00:57:40] an orchestrator that routes the correct model to that like the correct query to that model then you will have a very token efficient
[00:57:50] type of uh agent harness So you you can actually do model routing inside the agent harness Some companies are actually essentially
[00:58:00] only doing that and they will charge you like let's do I'm going to charge you 10% of the tokens that I'm going to save you from the original uh amount of money that you were going to spend
[00:58:10] right uh so let's uh let me show you the the student notebook right so once you are inside the student notebook
[00:58:20] for those of you who are not familiar with Visual Studio Code you might need to select a kernel here so that you run
[00:58:30] the the notebook So you might select Python 3.12 here and then you can just start reading If you stumble into a to-do that
[00:58:40] you need to do you have a docs folder with all the explanations the individual explanations that you need to solve this specific problem For instance
[00:58:50] the first to-do which is just talking to the reasoning core to the model layer without doing anything else It will just explain what you need to implement on that
[00:59:00] sale so that it works and you can proceed to the next one and also have the solution But if you if you're not lazy you will try
[00:59:10] and hope that you that you try and we will be here answering questions around the room I'm gonna turn off my microphone
[00:59:20] just come down with my colleagues and then let's chat about it uh for the remainder of the of the session And if you have any questions or you like to talk
[00:59:30] um more to us please come by and and swing by the booth the Oracle booth We'll be there every day uh all the time And
[00:59:40] you know it makes it makes us feel good like we are wanted and we have friends So if you want to come up to us just chat with us a little bit It
[00:59:50] it will be nice Internet How is the internet
[01:00:10] i feel like Cesar Right
[01:00:21] So I'm gonna leave this here I'm going to keep this here And I'm going to come down
```

