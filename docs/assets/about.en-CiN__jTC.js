import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/2. AI/# About the Approach`}),`
`,c.jsx(n.h1,{id:`concept-of-ai-driven-development-aidd`,children:`Concept of AI-Driven Development (AIDD)`}),`
`,c.jsxs(n.p,{children:[`Development in the `,c.jsx(n.code,{children:`dxt-ui`}),` ecosystem is engineered for seamless, deep integration with Artificial Intelligence (LLM) agents. The project features a complete AI infrastructure that extends far beyond generic code completion prompts.`]}),`
`,c.jsx(n.p,{children:`The core concept relies on automatically provisioning structured, machine-readable data to AI agents before code generation begins. Every package across the monorepo contains machine-readable rules, contracts, and localized memory that aggregate into a unified global context.`}),`
`,c.jsx(n.h2,{id:`challenges-of-standard-ai-development`,children:`Challenges of Standard AI Development`}),`
`,c.jsx(n.p,{children:`Employing AI without specialized infrastructure introduces several major risks:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lack of Project Context.`}),` The AI lacks up-to-date knowledge about project architecture, design system primitives, SCSS tokens, and naming conventions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Data Distortion and Hallucinations.`}),` Without precise type contracts and verified utility definitions, generated code frequently contains nonexistent methods or obsolete signatures.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tool and Vendor Lock-in.`}),` Instructions and rules are often tightly bound to specific editor formats (e.g., `,c.jsx(n.code,{children:`.cursorrules`}),` or Claude Projects). Changing assistants or IDEs requires re-configuring everything from scratch.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Inaccessibility of External Libraries (`,c.jsx(n.code,{children:`node_modules`}),`).`]}),` Coding assistants ignore `,c.jsx(n.code,{children:`node_modules`}),` by default due to token context limits. As a result, AI cannot see exported functions, components, or dependency types, leading to invented signatures.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Manual Context Gathering.`}),` Developers must manually attach dozens of source files to explain component architecture to the agent.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Context Loss Across Sessions.`}),` Architectural decisions, bug fixes, and constraints discussed in one task are lost in subsequent conversations.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The objective of AIDD architecture in `,c.jsx(n.code,{children:`dxt-ui`}),` is to eliminate these risks by scoping agent responsibilities and providing a deterministic, predictable, and platform-agnostic context.`]}),`
`,c.jsx(n.h2,{id:`core-principles-of-the-approach`,children:`Core Principles of the Approach`}),`
`,c.jsxs(n.p,{children:[`AIDD is grounded in `,c.jsx(n.strong,{children:`deterministic context management`}),` and mandatory preliminary study before a single line of code is produced. The central backbone and single source of truth for all AI agents is the consolidated `,c.jsx(n.code,{children:`ai-prompt.md`}),` file.`]}),`
`,c.jsx(n.p,{children:`Key architectural principles:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Single Source of Truth`}),`
Instead of fragmented instructions and manual copy-pasting, the agent receives a centralized machine-readable `,c.jsx(n.code,{children:`ai-prompt.md`}),` file automatically assembled from contracts, documentation, and rules across all monorepo packages and `,c.jsx(n.code,{children:`node_modules`}),` dependencies.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Mandatory Deep Study (Chronological Guard)`}),`
Agents are strictly forbidden from writing code or presenting blind implementation plans. A mandatory chronological reading sequence is enforced:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Read local package memory (`,c.jsx(n.code,{children:`ai-memory.md`}),`);`]}),`
`,c.jsxs(n.li,{children:[`Study the global prompt (`,c.jsx(n.code,{children:`ai-prompt.md`}),`) and requirements for utilized libraries (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(n.code,{children:`@dxtmisha/styles`}),`, `,c.jsx(n.code,{children:`@dxtmisha/functional`}),`, etc.);`]}),`
`,c.jsxs(n.li,{children:[`Target-study specialized type contracts (`,c.jsx(n.code,{children:`ai-types.md`}),`), internal standards (`,c.jsx(n.code,{children:`ai-developer.md`}),`), and domain rules (`,c.jsx(n.code,{children:`ai-resources/`}),`) only for relevant packages;`]}),`
`,c.jsx(n.li,{children:`Read target source files completely before modifying them.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Contract-Based Development & Zero Hallucinations`}),`
AI strictly relies on actual exports from `,c.jsx(n.code,{children:`ai-types.md`}),` and registered dependencies in `,c.jsx(n.code,{children:`package.json`}),`. Inventing nonexistent methods or parameters is prohibited. Generated code is complete, strictly typed, and "Copy-Paste Ready" without placeholders.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Strict Scope Lock`}),`
The agent operates strictly and only on what was explicitly requested, never stepping outside component or package boundaries. Unsolicited refactoring, configuration changes, or unrequested build script executions are strictly forbidden.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Decentralized Rules & Experience Retention`}),`
Rules and architectural patterns are documented at the individual package level, while the local workspace memory mechanism (`,c.jsx(n.code,{children:`ai-memory.md`}),`) captures crucial developer directions to prevent recurring mistakes across sessions.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Mandatory Final Self-Audit`}),`
Before completing any task, the agent must perform a line-by-line self-audit of all modified code to verify 100% compliance with all `,c.jsx(n.code,{children:`ai-prompt.md`}),` standards.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`prompt-formulation-comparison-without-aidd-vs-with-aidd`,children:`Prompt Formulation Comparison: Without AIDD vs With AIDD`}),`
`,c.jsxs(n.p,{children:[`Below is a direct comparison of developer task prompts when working with artificial intelligence under the standard approach versus within the `,c.jsx(n.code,{children:`dxt-ui`}),` AIDD ecosystem.`]}),`
`,c.jsx(n.h3,{id:`request-without-aidd-infrastructure-standard-approach`,children:`Request WITHOUT AIDD Infrastructure (Standard Approach)`}),`
`,c.jsx(n.p,{children:`Developers must repeatedly craft massive prompts, manually copy dozens of code fragments, and reiterate architectural guidelines:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`"Build a Vue 3 notification banner component D1Notification.
ATTENTION: strictly use <script setup lang="ts">, never use any!
Type all props via TypeScript interfaces, make strict interfaces for emits as well.
Use BEM naming for classes, root class d1-notification.
Here are SCSS mixins from our @dxtmisha/styles package (pastes 200 lines of SCSS).
Here is our color tokens list (pastes JSON). No inline styles!
For logic management use the constructor from @dxtmisha/constructor (pastes 150 lines of code).
Don't forget the skeleton state! Here are the skeleton rules (pastes another file).
And remember: the icon offset must be sm, not md, as you mistakenly did last time!
For showing notifications use useSnackbar from functional, here is its signature..."
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Result:`}),` Massive token consumption, context drift, high hallucination risk, constant bugs, and manual refactoring.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`request-with-aidd-infrastructure-dxt-ui-ecosystem`,children:`Request WITH AIDD Infrastructure (dxt-ui Ecosystem)`}),`
`,c.jsxs(n.p,{children:[`Thanks to automated generation of `,c.jsx(n.code,{children:`ai-prompt.md`}),`, `,c.jsx(n.code,{children:`ai-types.md`}),`, `,c.jsx(n.code,{children:`ai-resources/`}),`, and local workspace `,c.jsx(n.code,{children:`ai-memory.md`}),`, developers express tasks concisely in a single sentence:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`"Create the D1Notification component in package @dxtmisha/d1"
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Result:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`The AI agent automatically knows all BEM, SCSS, and Vue Style Guide standards from `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[`The AI agent automatically retrieves local constraints and preferences from `,c.jsx(n.code,{children:`packages/d1/ai-memory.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[`The AI agent opens `,c.jsx(n.code,{children:`ai-resources/colors-and-palettes.md`}),` and `,c.jsx(n.code,{children:`ai-resources/skeleton.md`}),` on-demand based on triggers from `,c.jsx(n.code,{children:`Mandatory Rules`}),`.`]}),`
`,c.jsx(n.li,{children:`The AI agent generates clean, strictly typed, and "Copy-Paste Ready" code.`}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Effortless Course Correction:`}),` Even if the model makes an occasional mistake, fixing it is vastly simpler and faster: you no longer need to re-explain the whole architecture or paste library code — a concise one-sentence hint or "Remember: ..." command is enough for the agent to adjust immediately and lock the lesson into memory for future tasks.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`scaling--evolution-static-context-vs-mcp`,children:`Scaling & Evolution: Static Context vs MCP`}),`
`,c.jsxs(n.p,{children:[`As a design system expands and dozens of internal packages are linked, a natural architectural trade-off emerges between the size of the aggregated `,c.jsx(n.code,{children:`ai-prompt.md`}),` and the context window capacity of modern LLMs.`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-ui`}),` ecosystem supports two complementary models of context delivery:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`1. Static Markdown Contracts (Current Foundation):`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Strengths:`}),` Zero barrier to entry, 100% reliability, no requirement to manage background server processes, and native support across all developer environments (Antigravity, Cursor, Windsurf, Claude Code, GitHub Copilot).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Application:`}),` Best suited for the vast majority of product teams, ensuring deterministic agent behavior with minimal tooling overhead.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`2. Dynamic Model Context Protocol (MCP):`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Strengths:`}),` Intelligent on-demand resource queries. The assistant queries specialized types, tokens, or rules strictly at tool invocation time, saving prompt tokens in enterprise-scale monorepos.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Out-of-the-Box Readiness:`}),` `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` concurrently compiles resource manifests `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),` and `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),`. The codebase is thus pre-configured to support local MCP servers without needing to rewrite metadata generation pipelines.`]}),`
`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};