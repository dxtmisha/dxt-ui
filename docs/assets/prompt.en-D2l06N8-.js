import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/2. AI/1. System Prompt`}),`
`,c.jsx(n.h1,{id:`consolidated-system-prompt-ai-promptmd`,children:`Consolidated System Prompt (ai-prompt.md)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ai-prompt.md`}),` file is the central consolidated document of the monorepo, serving as the `,c.jsx(n.strong,{children:`Single Source of Truth`}),` for all Large Language Models and AI coding assistants (Claude, Gemini, Antigravity, Cursor, Windsurf, Claude Code, GitHub Copilot).`]}),`
`,c.jsxs(n.p,{children:[`The file is generated automatically by the `,c.jsx(n.code,{children:`dxt-prompt`}),` utility, merging base engineering principles, Vue component standards, and the complete documentation of all monorepo packages and installed dependencies.`]}),`
`,c.jsxs(n.h2,{id:`key-problems-solved-by-ai-promptmd`,children:[`Key Problems Solved by `,c.jsx(n.code,{children:`ai-prompt.md`})]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Eliminating "Context Amnesia"`}),` — Developers no longer need to write tedious system prompts, explain BEM rules, or prohibit `,c.jsx(n.code,{children:`any`}),` types manually. The assistant automatically receives the full monorepo standard at the beginning of each session.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Protection Against Hallucinations (Zero Hallucinations)`}),` — The document embeds an accurate index of all available libraries, complete with their descriptions, capabilities, and links to verified type declarations (`,c.jsx(n.code,{children:`ai-types.md`}),`). The agent only uses genuine methods and interfaces.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Instant Monorepo Synchronization`}),` — Whenever public methods or components are updated in any package (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(n.code,{children:`@dxtmisha/functional`}),`, etc.), running `,c.jsx(n.code,{children:`npm run prompt`}),` updates the root file so all AI assistants immediately gain access to updated signatures.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tool and Environment Agnostic`}),` — A single standardized markdown rules file works identically across any IDE, code editor, and AI model.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`internal-structure-of-ai-promptmd`,children:`Internal Structure of ai-prompt.md`}),`
`,c.jsx(n.p,{children:`The file is structured into four interconnected logical layers:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`System Role & Global Principles (AI Code Promise)`}),`
Strict code quality and agent discipline rules:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chronological Guard`}),` — Mandatory reading order (`,c.jsx(n.code,{children:`ai-prompt.md`}),` ➔ `,c.jsx(n.code,{children:`ai-memory.md`}),` ➔ `,c.jsx(n.code,{children:`ai-types.md`}),` ➔ `,c.jsx(n.code,{children:`ai-developer.md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Copy-Paste Ready`}),` — Complete, fully runnable files without missing parts or placeholders.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Uncompromising TS`}),` — Strict typing, prohibition of `,c.jsx(n.code,{children:`any`}),`, mandatory interfaces for all I/O.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Strict Scope Lock`}),` — Prohibition of unsolicited refactorings, configuration changes, or arbitrary edits.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Vue Component Implementation Rules (Vue.js Style Guide)`}),`
UI component standards:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Strictly use `,c.jsx(n.code,{children:`<script setup lang="ts">`}),`.`]}),`
`,c.jsx(n.li,{children:`PascalCase component names and kebab-case BEM classes.`}),`
`,c.jsx(n.li,{children:`Unidirectional data flow (Props Down, Events Up).`}),`
`,c.jsx(n.li,{children:`Prohibition of modifying base UI styles of existing library components.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Package Registry`}),`
Metadata overview for each discovered package:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Package name and local path.`}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Package Description`}),` — Concise technical purpose of the library.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Triggers for Studying ai-types.md`}),` — Explicit conditions when the AI must read full type signatures.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Key Capabilities`}),` — List of core functional modules.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mandatory Rules`}),` — Mandatory domain regulations and study triggers from `,c.jsx(n.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Relative paths to `,c.jsx(n.code,{children:`ai-types.md`}),`, `,c.jsx(n.code,{children:`ai-developer.md`}),`, and the `,c.jsx(n.code,{children:`ai-screenshot/`}),` directory.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`High-Priority Directives`}),`
Custom project overrides from `,c.jsx(n.code,{children:`ai-instruction.md`}),` (if present in the root directory), taking precedence over all default rules.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Mandatory Final Self-Audit`}),`
A mandatory verification checklist executed before concluding any task.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example-ai-promptmd-excerpt`,children:`Example ai-prompt.md Excerpt`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-markdown`,children:`# System Role: AI Coding Assistant & Project Analyzer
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
`,c.jsx(n.h2,{id:`running-the-generator`,children:`Running the Generator`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Via npm script:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run prompt
`})}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Via npx CLI:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt
`})}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`With MCP (Model Context Protocol) resource generation:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt --mcp
`})}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};