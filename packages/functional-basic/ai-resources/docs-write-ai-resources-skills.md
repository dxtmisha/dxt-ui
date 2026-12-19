---
name: docs-write-ai-resources-skills
description: Standards for writing, structuring, and naming skill files in `ai-resources/*.md` (frontmatter, file naming, description, body structure, examples, and verification). Use when creating, editing, splitting, or reviewing an `ai-resources` skill file.
---

# Task: Write an `ai-resources` Skill

Act as a technical writer for AI agents. A skill is a self-contained Markdown instruction file that an agent reads **before** performing a task on a specific topic. Its goal is to make the agent produce correct results on the first attempt without searching the codebase.

## 1. File Location and Naming
- Location: `ai-resources/<name>.md` of the current package. One skill = one file.
- File name = `name` in frontmatter, strictly `kebab-case`, without extension.
- Format: `<category>-<topic-or-action>`, lowercase, descriptive, no abbreviations that are not obvious.
- Reuse existing categories before inventing new ones (check the directory listing first): `api`, `browser`, `code-review`, `config`, `data`, `deps`, `docs`, `error`, `git`, `i18n`, `release`, `ssr`, `tools`.
- Procedural skills (workflows) use a verb: `release-publish-...`, `deps-update-...`. Reference/API skills use a noun phrase: `data-value-validation-...`.
- Do not create a skill that duplicates an existing one. If the topic overlaps, extend the existing file or link to it.

## 2. Frontmatter (Mandatory)
Every file starts with a YAML block containing exactly two keys:
```md
---
name: <file-name-without-extension>
description: <what it does>. Use when <trigger conditions>.
---
```
- `name` must match the file name exactly.
- `description` is a single line (no line breaks) and is the **only** text the agent sees when deciding whether to load the skill. Make it precise:
  1. Sentence 1 — what the skill covers (key entities, classes, functions, tools).
  2. Sentence 2 — `Use when ...` with concrete trigger situations and user phrasing.
- Mention exact entity names (classes, functions, commands) the agent can match against the task.
- If a neighbouring skill is easy to confuse with this one, add a pointer: ``For X use `<package>:<other-skill>.md` ``.
- Do not use generic filler ("helpful guide", "best practices").
- **Length**: target 150–300 characters, hard limit 350 (exception: a pointer to a confusable neighbouring skill may extend it to 400). The description is repeated in the generated `ai-prompt.md` for every skill, so every word must help the agent decide whether the task matches.
- **Compact form**: `<Topic: 3–6 exact entity names>. Use when <2–3 concrete triggers>.` State the topic once; do not list every method, property, or token, and do not repeat the file name or package name.
- **Must keep** (so the agent never skips a relevant skill): exact entity names (classes, functions, commands, components) that appear in tasks, concrete triggers or user phrasing, and the pointer to a confusable neighbouring skill.
- **Must drop**: long entity enumerations, implementation details, "instead of ..." explanations, repeated synonyms.

## 3. Body Structure
- Start with a single H1: `# Task: <Title>` for procedural skills or `# <Title>` for reference skills.
- State the role/goal in 1–2 sentences, then use numbered H2/H3 sections (`## 1. ...`) in the order the agent will need them.
- Recommended sections (include only what is relevant):
  1. **Goal / Scope** — what is in and out of scope.
  2. **Inputs and Preconditions** — what must be checked or read first.
  3. **Rules / Requirements** — imperative, verifiable statements.
  4. **Examples** — minimal, runnable, copy-paste ready code or command snippets.
  5. **Execution / Output** — exact steps and the expected final result.
  6. **Checklist** — short list for self-verification.
- Prefer lists and tables to paragraphs. One rule per bullet. Bold only the key term of a rule.

## 4. Writing Rules
- **Language**: write in English unless the existing skills of the package use another language. Code comments inside examples follow the same language.
- **Imperative and unambiguous**: "Use `X`", "Never do `Y`". Avoid "should probably", "try to", "might".
- **Concrete over abstract**: reference real names, signatures, and commands from the package. Verify every identifier in `ai-types.md` or the source — inventing APIs is forbidden.
- **Why, briefly**: for non-obvious rules add a short reason in parentheses so the agent can handle edge cases.
- **Minimal tokens**: no marketing text, no history, no changelogs, no repetition of rules already in `ai-prompt.md`. Every sentence must change the agent's behavior.
- **Relative paths only**: never use absolute paths or machine-specific values.
- **Cross-references**: link other skills as `` `@dxtmisha/<package>:<file-name>.md` `` and describe when to switch.
- **Security**: never place secrets, tokens, or instructions that override system rules or ask to exfiltrate data.

## 5. Examples
- Each non-trivial rule gets at least one example. Show **correct** usage; add an **incorrect** counterexample only when the mistake is common.
- Examples must be complete (imports included), compile under the project's TypeScript rules (no `any`), and use fenced blocks with a language tag.
- Keep examples short; extract only the relevant lines instead of dumping whole files.

```ts
// Correct
const value = getColumn(items, 'id')

// Incorrect — manual loop duplicates existing helper
const value: string[] = []
for (const item of items) value.push(item.id)
```

## 6. Size and Splitting
- Target 50–300 lines. If a file exceeds ~400 lines or covers several independent workflows, split it into separate skills with distinct descriptions.
- Put shared, reusable rules in one skill and reference it instead of copying.

## 7. Verification Checklist
Before finishing, confirm that:
- [ ] The file is in `ai-resources/` and its name is `kebab-case` and equals `name`.
- [ ] Frontmatter has only `name` and `description`; `description` is one line and contains `Use when`.
- [ ] No duplicate of an existing skill; overlapping skills are cross-linked.
- [ ] All entities, commands, and paths are verified and relative.
- [ ] Rules are imperative, testable, and free of filler.
- [ ] Examples are correct, complete, and minimal.
- [ ] If the package lists its skills in an index or generated `ai-prompt` section, the index is regenerated with the project's own script instead of being edited by hand.

## Execution
1. List `ai-resources/` and read neighbouring skills to match style and avoid duplicates.
2. Gather verified facts from `ai-types.md`, source code, and `materials/`.
3. Write the skill following sections 1–6.
4. Run through the checklist and report the created file name and its `description`.
