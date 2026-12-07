# Raw source materials

Unprocessed source material for the Phase 1d refresh, collected 2026-12-07. Analysis into `sources/` notes and the book is a separate, later step. Index: [INDEX.md](INDEX.md).

## Layout
- `posts/`: company and frontier-lab blog posts.
- `aie-code-2026/`: AI Engineer CODE 2026 talks (Nov 10 to 12, San Francisco), from the ai.engineer reading editions.
- `aie-worldsfair-2026/`: World's Fair 2026 sessions that were abstract-only in `sources/14`, plus related library talks found while searching.
- `cole-medin/`: Cole Medin video transcripts.
- `inbox/`: drop zone for transcripts Mati supplies (Gemini output, downloaded transcripts). See `inbox/README.md`.

## File format
Each file is Markdown with YAML front matter:

| Field | Meaning |
|---|---|
| `id` | Proposed source ID (not yet in references.md) |
| `title`, `speaker_org`, `date`, `url` | Bibliographic data |
| `source_type` | blog, conference talk, video transcript |
| `retrieved` | Retrieval date |
| `retrieval_method` | How the text was obtained |
| `completeness` | `full` = complete original text or transcript; `extract` = detailed structured extract (sections, mechanisms, all numbers, short verbatim quotes, limitations), not verbatim; `abstract-only` |
| `priority` | P1 / P2 / P3 from NEW-CANDIDATES.md; `dup` = CODE 2026 re-run of a talk already in sources/14 |
| `transcript_url` | (talks) where the verbatim machine transcript can be downloaded |

## Why some files are extracts, not full text
From this cloud environment only anthropic.com and raw.githubusercontent.com can be downloaded directly, so those 20 files are full text. Every other site goes through a fetch tool that returns structured extracts and will not return verbatim copies. The extracts keep every number and a few short quotes, which is what the notes need. To upgrade AIE talks to full verbatim transcripts, use the transcript downloader in `inbox/README.md`.

## Caveats
- Talk transcripts on ai.engineer are machine-generated; the pages warn that recognition errors remain.
- Numbers in extracts were copied from the extract tool's output; spot-check P1 numbers against the original before quoting them in the book.
