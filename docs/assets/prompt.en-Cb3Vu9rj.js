import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/2. AI/1. System Prompt`}),`
`,c.jsx(t.h1,{id:`consolidated-system-prompt-ai-promptmd`,children:`Consolidated System Prompt (ai-prompt.md)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ai-prompt.md`}),` file is the central consolidated document of the monorepo, serving as the `,c.jsx(t.strong,{children:`Single Source of Truth`}),` for all Large Language Models and AI coding assistants (Claude, Gemini, Antigravity, Cursor, Windsurf, Claude Code, GitHub Copilot).`]}),`
`,c.jsxs(t.p,{children:[`The file is generated automatically by the `,c.jsx(t.code,{children:`dxt-prompt`}),` utility, merging base engineering principles, Vue component standards, and the complete documentation of all monorepo packages and installed dependencies.`]}),`
`,c.jsxs(t.h2,{id:`key-problems-solved-by-ai-promptmd`,children:[`Key Problems Solved by `,c.jsx(t.code,{children:`ai-prompt.md`})]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Eliminating "Context Amnesia"`}),` — Developers no longer need to write tedious system prompts, explain BEM rules, or prohibit `,c.jsx(t.code,{children:`any`}),` types manually. The assistant automatically receives the full monorepo standard at the beginning of each session.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Protection Against Hallucinations (Zero Hallucinations)`}),` — The document embeds an accurate index of all available libraries, complete with their descriptions, capabilities, and links to verified type declarations (`,c.jsx(t.code,{children:`ai-types.md`}),`). The agent only uses genuine methods and interfaces.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Instant Monorepo Synchronization`}),` — Whenever public methods or components are updated in any package (`,c.jsx(t.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(t.code,{children:`@dxtmisha/functional`}),`, etc.), running `,c.jsx(t.code,{children:`npm run prompt`}),` updates the root file so all AI assistants immediately gain access to updated signatures.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tool and Environment Agnostic`}),` — A single standardized markdown rules file works identically across any IDE, code editor, and AI model.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`internal-structure-of-ai-promptmd`,children:`Internal Structure of ai-prompt.md`}),`
`,c.jsx(t.p,{children:`The file is structured into four interconnected logical layers:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`System Role & Global Principles (AI Code Promise)`}),`
Strict code quality and agent discipline rules:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chronological Guard`}),` — Mandatory reading order (`,c.jsx(t.code,{children:`ai-prompt.md`}),` ➔ `,c.jsx(t.code,{children:`ai-memory.md`}),` ➔ `,c.jsx(t.code,{children:`ai-types.md`}),` ➔ `,c.jsx(t.code,{children:`ai-developer.md`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Copy-Paste Ready`}),` — Complete, fully runnable files without missing parts or placeholders.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Uncompromising TS`}),` — Strict typing, prohibition of `,c.jsx(t.code,{children:`any`}),`, mandatory interfaces for all I/O.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Strict Scope Lock`}),` — Prohibition of unsolicited refactorings, configuration changes, or arbitrary edits.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Vue Component Implementation Rules (Vue.js Style Guide)`}),`
UI component standards:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Strictly use `,c.jsx(t.code,{children:`<script setup lang="ts">`}),`.`]}),`
`,c.jsx(t.li,{children:`PascalCase component names and kebab-case BEM classes.`}),`
`,c.jsx(t.li,{children:`Unidirectional data flow (Props Down, Events Up).`}),`
`,c.jsx(t.li,{children:`Prohibition of modifying base UI styles of existing library components.`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Package Registry`}),`
Metadata overview for each discovered package:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Package name and local path.`}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Package Description`}),` — Concise technical purpose of the library.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Triggers for Studying ai-types.md`}),` — Explicit conditions when the AI must read full type signatures.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Key Capabilities`}),` — List of core functional modules.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mandatory Rules`}),` — Mandatory domain regulations and study triggers from `,c.jsx(t.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Relative paths to `,c.jsx(t.code,{children:`ai-types.md`}),`, `,c.jsx(t.code,{children:`ai-developer.md`}),`, and the `,c.jsx(t.code,{children:`ai-screenshot/`}),` directory.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`High-Priority Directives`}),`
Custom project overrides from `,c.jsx(t.code,{children:`ai-instruction.md`}),` (if present in the root directory), taking precedence over all default rules.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Mandatory Final Self-Audit`}),`
A mandatory verification checklist executed before concluding any task.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example-ai-promptmd-excerpt`,children:`Example ai-prompt.md Excerpt`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-markdown`,children:`# System Role: AI Coding Assistant & Project Analyzer
Consolidated documentation, architectural guidelines, and mandatory rules for the project.

## Global Code Implementation Rules
### Global Development Principles (AI Code Promise)
0. Mandatory Deep Study (CHRONOLOGICAL GUARD):
   - Step 1: Read root ai-prompt.md and study library descriptions.
   - Step 2: Read/create local ai-memory.md strictly in current package root.
   - Step 3: Study ai-types.md via search BEFORE writing code.
   - Step 4: Study ai-developer.md when directly modifying package code.
1. "Copy-Paste Ready": Generate complete runnable files. No placeholders.
2. Zero Hallucinations: Strictly use package.json dependencies.
3. Uncompromising TS: No any. Interfaces for all I/O.

# @dxtmisha/d1
## Project location: Root directory
The project is located at: 'node_modules/@dxtmisha/d1'.

## Package Description & Module Overview
This package provides a comprehensive collection of Vue 3 UI components and design system utilities built on top of constructor primitives.

Key Capabilities: UI Components, Form Controls, Navigation Elements, Layout Containers, Data Display

## Mandatory Rules
You MUST evaluate whether your task relates to any of the following topics:
- 'node_modules/@dxtmisha/d1/ai-resources/d1-color-tokens-palettes-and-dark-mode.md': D1 color tokens, palettes, dark-mode scopes, and utility classes.
- 'node_modules/@dxtmisha/d1/ai-resources/d1-sizing-spacing-grid-and-border-radius-tokens.md': D1 sizing, spacing, grid, and border-radius tokens.

## Package Type Definitions (Must Read in Full When Working with Package)
'node_modules/@dxtmisha/d1/ai-types.md'

## Component Visual References (Screenshots)
- 'node_modules/@dxtmisha/d1/ai-screenshot/screenshot-8_1.webp'
`})}),`
`,c.jsx(t.h2,{id:`running-the-generator`,children:`Running the Generator`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Via npm script:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run prompt
`})}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Via npx CLI:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-prompt
`})}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`With MCP (Model Context Protocol) resource generation:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-prompt --mcp
`})}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};