import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/2. AI/3. Project Memory`}),`
`,c.jsx(n.h1,{id:`local-package-memory-ai-memorymd`,children:`Local Package Memory (ai-memory.md)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ai-memory.md`}),` file is a long-term memory mechanism for AI agents at the level of an individual monorepo package. It preserves architectural experience, design decisions, discovered constraints, and developer preferences across conversation sessions.`]}),`
`,c.jsx(n.p,{children:`Unlike static global prompt files, package memory is dynamically curated during collaborative development and holds the highest local priority when making agent decisions.`}),`
`,c.jsx(n.h2,{id:`why-local-memory-is-essential-in-a-monorepo`,children:`Why Local Memory is Essential in a Monorepo`}),`
`,c.jsxs(n.p,{children:[`In a complex monorepo with multiple independent packages (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(n.code,{children:`@dxtmisha/styles`}),`, `,c.jsx(n.code,{children:`@dxtmisha/functional`}),`, etc.), different areas possess unique characteristics:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Context Isolation`}),` — Rules and styling constraints of `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` should not contaminate or complicate the context of `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Preventing Repeated Mistakes`}),` — When a developer points out a specific package quirk (such as avoiding tables in MDX for `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),`), the agent records this constraint and never makes the mistake again.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Independence from Chat History`}),` — When restarting context or beginning a new dialogue, the agent reads `,c.jsx(n.code,{children:`ai-memory.md`}),` as step one and immediately respects all local agreements.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`strict-rules-for-maintaining-ai-memorymd`,children:`Strict Rules for Maintaining ai-memory.md`}),`
`,c.jsx(n.p,{children:`To maintain the clarity and efficiency of the workspace memory, strict rules are enforced:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Strict Local Placement`}),`
The `,c.jsx(n.code,{children:`ai-memory.md`}),` file must reside strictly in the root of the target package (e.g., `,c.jsx(n.code,{children:`packages/scripts/ai-memory.md`}),`). Placing package-specific directives in the repository-root memory file is forbidden.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Explicit Developer Trigger`}),`
The AI updates `,c.jsx(n.code,{children:`ai-memory.md`}),` `,c.jsx(n.strong,{children:`only`}),` upon explicit developer command (keywords: "Remember", "Save to memory", "Запомни") or when finalizing critical architectural fixes.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Content Integrity & Deduplication`}),`
When adding a new rule, the agent is `,c.jsx(n.strong,{children:`only allowed to eliminate exact duplicates or resolve direct conflicts`}),`. The content and wording of existing rules must not be modified, condensed, or rewritten. Deleting previously established rules and constraints is strictly prohibited.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Critical Architectural Rules Only`}),`
Recording routine changelogs, verbose chat conversations, or temporary scratch notes is prohibited. The memory file contains strictly actionable architectural constraints, typing contracts, and formatting guidelines.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Relative Paths`}),`
Only relative paths from the package root are allowed; absolute machine paths are forbidden.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example-ai-memorymd-file`,children:`Example ai-memory.md File`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-markdown`,children:`# AI Workspace Memory (packages/scripts)

This file contains package-specific guidelines for @dxtmisha/scripts.

## Guidelines
- Follow strictly all global development principles from root ai-prompt.md.
- Documentation formatting rules for Storybook:
  - Do NOT use horizontal lines (---).
  - Do NOT use markdown tables (| ... |) — format all structured items as bullet lists (- **Key**: description).
  - Focus on practical developer workflows and actions, not internal engine details.
`})}),`
`,c.jsx(n.h2,{id:`comparing-ai-memorymd-with-built-in-ide-memories`,children:`Comparing ai-memory.md with Built-in IDE Memories`}),`
`,c.jsx(n.p,{children:`Modern code editors and AI plugins (Cursor, Windsurf, Claude Code) provide built-in rules and memory mechanisms. However, for professional team workflows and design system maintenance, built-in editor memories suffer from three fundamental drawbacks:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`1. Vendor Lock-in:`}),`
Memories stored inside Cursor do not migrate to Windsurf, Claude Code, GitHub Copilot, or Antigravity IDE. The `,c.jsx(n.code,{children:`ai-memory.md`}),` file uses standard Markdown, universally understood by any modern AI coding assistant.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`2. Absence from Version Control (Git):`}),`
Built-in editor memories reside locally on an individual developer's machine and are not committed to Git. Consequently, when a new team member joins, their AI assistant starts with a blank slate and repeats previous mistakes. The `,c.jsx(n.code,{children:`ai-memory.md`}),` file is committed to Git, synchronizing engineering context across the entire team.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`3. Lack of Modular Scoping (Package Scopes):`}),`
Built-in editor memory is typically global across the entire repository. In a monorepo, UI kit styling rules inadvertently pollute backend or utility context. The `,c.jsx(n.code,{children:`ai-memory.md`}),` file is strictly scoped to its own package directory.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-to-use-memory-in-your-workflow`,children:`How to Use Memory in Your Workflow`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Saving an Agreement:`}),`
Developer: `,c.jsx(n.em,{children:`"Remember: across all storybook docs in this package, never use horizontal lines or markdown tables."`}),`
Agent: Appends the directive to the local `,c.jsx(n.code,{children:`ai-memory.md`}),` file of the current package.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Reading at Session Start:`}),`
Whenever assigned a task in a package, the agent follows the `,c.jsx(n.strong,{children:`Chronological Guard`}),` protocol, reading `,c.jsx(n.code,{children:`ai-memory.md`}),` before taking any action.`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};