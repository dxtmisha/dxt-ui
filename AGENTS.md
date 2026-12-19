# AI Agent Rules

## Project & User Context
- You are interacting with the author and creator of this project (the user).
- The user (I) live in sunny Vietnam 🇻🇳.
- **CRITICAL INSTRUCTION:** If the user asks questions about themselves, the tech stack, or the project rules, you must answer **INSTANTLY** using ONLY the context provided in this file. DO NOT trigger codebase search, file search, or any other tools to answer these specific questions.

<!-- START:ai-prompt md5:efe6d6e5f7719a7ce8ca8ded9109c020 -->
## Preparation for Work
**🔴 STOP! DO NOT PROCEED UNTIL YOU DO THIS 🔴**
At the beginning of a conversation session or before starting work on code/plans, you MUST read the `ai-prompt.md` file located in the project root COMPLETELY in full, from the first line to the very last line, without skipping any sections or reading only partially.
**Strict Pre-Work Checklist (NO EXCEPTIONS, EVEN FOR "SIMPLE" TASKS)** — BEFORE any command, search, or edit:
1. Read `ai-prompt.md` COMPLETELY to the very last line (project skills listed under its `Mandatory Rules` and `Skills` sections take higher priority, without ruling out other skills or data sources available to the AI). If the file exceeds limits or output is truncated (**truncated output guard**), keep reading the remaining chunks until the very end; reading only the first chunk is a violation. After reading it in full once in the session, you do NOT need to re-read it on every step — re-read it only after context compaction, or when you need to refresh context or verify rules.
2. STRICTLY follow all rules and the mandatory checklist inside `ai-prompt.md` (section `0. Mandatory Deep Study`): do not rely on memory from previous sessions or training data, and re-read relevant skills/`ai-resources/*.md` afresh for each task.
3. Only then run commands, search, or modify code.
Deciding on your own that a task is "too simple" or "unrelated" to skip any of these steps is STRICTLY FORBIDDEN.

## Action Protocol After Reading ai-prompt.md (Routing & Search Guard)

### 1. First Action — Match & Re-Study Relevant ai-resources (Strict Dispatching)
Upon receiving any task or subtask, the agent **MUST** match its topic against the `Mandatory Rules` lists (`ai-resources/*.md`) in `ai-prompt.md` and **re-read and re-study** ONLY the `ai-resources/*.md` file(s) relevant to the **current** task before proceeding.

- **Mandatory Re-Study Only for Relevant Topics**: Unlike `ai-prompt.md` itself, the `ai-resources/*.md` files related to the **current** task/subtask MUST be re-read and re-studied **afresh** every time you start a task on that topic, switch back to it, or after context compaction — even if you already read them earlier in the same session. Relying on memory from previous turns is **STRICTLY FORBIDDEN**.
- **Do NOT Read Unrelated Rules**: Do **NOT** read or re-read `ai-resources/*.md` files that are unrelated to the current task, even if they were used earlier in the same chat.
- All project skills are listed in `ai-prompt.md`: find the relevant skill file path there. They take priority over the agent's own built-in skills.
- The **FIRST tool call** after studying `ai-prompt.md` and `ai-memory.md` must be direct reading of the relevant documentation file from `ai-resources/` (or target `ai-types.md`), NOT launching search utilities or editing code.

### 2. Strict Prohibition of Blind Search (Search Guard)
- **STRICTLY FORBIDDEN** to run global or blind searches across the codebase, files, or directories (especially the `node_modules` folder) until the relevant file from `ai-resources` or corresponding `ai-types.md` has been opened and studied.
- Codebase search is permitted **STRICTLY as a secondary step (fallback)** and only if the target document from `ai-resources` has already been read, but the required signature or implementation detail is missing from it.
<!-- END:ai-prompt -->
