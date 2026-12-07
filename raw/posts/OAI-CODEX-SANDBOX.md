---
id: "OAI-CODEX-SANDBOX"
title: "Inside the Codex sandbox"
speaker_org: "OpenAI (Michael Bolin)"
date: "2026-11-18"
url: "https://openai.com/index/inside-the-codex-sandbox/"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
---
Author: Michael Bolin, Member of Technical Staff, OpenAI Engineering. Nov 18, 2026.

## Mechanisms
- Limits filesystem and network access of commands Codex runs on a user's machine, using native OS sandboxing (macOS Seatbelt/sandbox-exec; Linux bubblewrap + seccomp-bpf; Windows moving to the MXC library), not VMs or containers.
- One harness API, spawn_command_under_sandbox(), takes a command and a permission profile; child processes inherit restrictions.
- Network modes: disabled, fully direct, or via a proxy enforcing domain allow/deny rules (resolves hostnames only after approval).
- Profiles in config.toml extend built-ins like :workspace; enterprise requirements.toml restricts which profiles users may select.
- Default :workspace: writes in the workspace, .git and .codex read-only, broad reads, network disabled. Runs on host (not Docker) so native toolchains and simulators work.

## Quotes
- "This lets Codex edit source code without seeking permission for every change"
- "MXC's filesystem policy denies access by default."

## Limitations
- Sensitive files elsewhere may stay readable; harmful actions possible (e.g., injecting code into a local package run outside the sandbox); not all programs honor proxy env vars; DNS exfiltration possible with broad rules; stdio MCP server launches not sandboxed by default; sandbox-exec deprecated; some Linux distros disable user namespaces.
