import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/2. AI/# About the Approach`}),`
`,c.jsx(t.h1,{id:`concept-of-ai-driven-development-aidd`,children:`Concept of AI-Driven Development (AIDD)`}),`
`,c.jsxs(t.p,{children:[`Development in the `,c.jsx(t.code,{children:`dxt-ui`}),` ecosystem is engineered for seamless, deep integration with Artificial Intelligence (LLM) agents. The project features a complete AI infrastructure that extends far beyond generic code completion prompts.`]}),`
`,c.jsx(t.p,{children:`The core concept relies on automatically provisioning structured, machine-readable data to AI agents before code generation begins. Every package across the monorepo contains machine-readable rules, contracts, and localized memory that aggregate into a unified global context.`}),`
`,c.jsx(t.h2,{id:`challenges-of-standard-ai-development`,children:`Challenges of Standard AI Development`}),`
`,c.jsx(t.p,{children:`Employing AI without specialized infrastructure introduces several major risks:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lack of Project Context.`}),` The AI lacks up-to-date knowledge about project architecture, design system primitives, SCSS tokens, and naming conventions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Distortion and Hallucinations.`}),` Without precise type contracts and verified utility definitions, generated code frequently contains nonexistent methods or obsolete signatures.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tool and Vendor Lock-in.`}),` Instructions and rules are often tightly bound to specific editor formats (e.g., `,c.jsx(t.code,{children:`.cursorrules`}),` or Claude Projects). Changing assistants or IDEs requires re-configuring everything from scratch.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Inaccessibility of External Libraries (`,c.jsx(t.code,{children:`node_modules`}),`).`]}),` Coding assistants ignore `,c.jsx(t.code,{children:`node_modules`}),` by default due to token context limits. As a result, AI cannot see exported functions, components, or dependency types, leading to invented signatures.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Manual Context Gathering.`}),` Developers must manually attach dozens of source files to explain component architecture to the agent.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Context Loss Across Sessions.`}),` Architectural decisions, bug fixes, and constraints discussed in one task are lost in subsequent conversations.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The objective of AIDD architecture in `,c.jsx(t.code,{children:`dxt-ui`}),` is to eliminate these risks by scoping agent responsibilities and providing a deterministic, predictable, and platform-agnostic context.`]}),`
`,c.jsx(t.h2,{id:`core-principles-of-the-approach`,children:`Core Principles of the Approach`}),`
`,c.jsxs(t.p,{children:[`AIDD is grounded in `,c.jsx(t.strong,{children:`deterministic context management`}),` and mandatory preliminary study before a single line of code is produced. The central backbone and single source of truth for all AI agents is the consolidated `,c.jsx(t.code,{children:`ai-prompt.md`}),` file.`]}),`
`,c.jsx(t.p,{children:`Key architectural principles:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Single Source of Truth`}),`
Instead of fragmented instructions and manual copy-pasting, the agent receives a centralized machine-readable `,c.jsx(t.code,{children:`ai-prompt.md`}),` file automatically assembled from contracts, documentation, and rules across all monorepo packages and `,c.jsx(t.code,{children:`node_modules`}),` dependencies.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Mandatory Deep Study (Chronological Guard)`}),`
Agents are strictly forbidden from writing code or presenting blind implementation plans. A mandatory chronological reading sequence is enforced:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Read local package memory (`,c.jsx(t.code,{children:`ai-memory.md`}),`);`]}),`
`,c.jsxs(t.li,{children:[`Study the global prompt (`,c.jsx(t.code,{children:`ai-prompt.md`}),`) and requirements for utilized libraries (`,c.jsx(t.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(t.code,{children:`@dxtmisha/styles`}),`, `,c.jsx(t.code,{children:`@dxtmisha/functional`}),`, etc.);`]}),`
`,c.jsxs(t.li,{children:[`Target-study specialized type contracts (`,c.jsx(t.code,{children:`ai-types.md`}),`), internal standards (`,c.jsx(t.code,{children:`ai-developer.md`}),`), and domain rules (`,c.jsx(t.code,{children:`ai-resources/`}),`) only for relevant packages;`]}),`
`,c.jsx(t.li,{children:`Read target source files completely before modifying them.`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Contract-Based Development & Zero Hallucinations`}),`
AI strictly relies on actual exports from `,c.jsx(t.code,{children:`ai-types.md`}),` and registered dependencies in `,c.jsx(t.code,{children:`package.json`}),`. Inventing nonexistent methods or parameters is prohibited. Generated code is complete, strictly typed, and "Copy-Paste Ready" without placeholders.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Strict Scope Lock`}),`
The agent operates strictly and only on what was explicitly requested, never stepping outside component or package boundaries. Unsolicited refactoring, configuration changes, or unrequested build script executions are strictly forbidden.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Decentralized Rules & Experience Retention`}),`
Rules and architectural patterns are documented at the individual package level, while the local workspace memory mechanism (`,c.jsx(t.code,{children:`ai-memory.md`}),`) captures crucial developer directions to prevent recurring mistakes across sessions.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Mandatory Final Self-Audit`}),`
Before completing any task, the agent must perform a line-by-line self-audit of all modified code to verify 100% compliance with all `,c.jsx(t.code,{children:`ai-prompt.md`}),` standards.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`prompt-formulation-comparison-without-aidd-vs-with-aidd`,children:`Prompt Formulation Comparison: Without AIDD vs With AIDD`}),`
`,c.jsxs(t.p,{children:[`Below is a direct comparison of developer task prompts when working with artificial intelligence under the standard approach versus within the `,c.jsx(t.code,{children:`dxt-ui`}),` AIDD ecosystem.`]}),`
`,c.jsx(t.h3,{id:`request-without-aidd-infrastructure-standard-approach`,children:`Request WITHOUT AIDD Infrastructure (Standard Approach)`}),`
`,c.jsx(t.p,{children:`Developers must repeatedly craft massive prompts, manually copy dozens of code fragments, and reiterate architectural guidelines:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`"Build a Vue 3 notification banner component D1Notification.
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
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Result:`}),` Massive token consumption, context drift, high hallucination risk, constant bugs, and manual refactoring.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`request-with-aidd-infrastructure-dxt-ui-ecosystem`,children:`Request WITH AIDD Infrastructure (dxt-ui Ecosystem)`}),`
`,c.jsxs(t.p,{children:[`Thanks to automated generation of `,c.jsx(t.code,{children:`ai-prompt.md`}),`, `,c.jsx(t.code,{children:`ai-types.md`}),`, `,c.jsx(t.code,{children:`ai-resources/`}),`, and local workspace `,c.jsx(t.code,{children:`ai-memory.md`}),`, developers express tasks concisely in a single sentence:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`"Create the D1Notification component in package @dxtmisha/d1"
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Result:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`The AI agent automatically knows all BEM, SCSS, and Vue Style Guide standards from `,c.jsx(t.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[`The AI agent automatically retrieves local constraints and preferences from `,c.jsx(t.code,{children:`packages/d1/ai-memory.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[`The AI agent opens `,c.jsx(t.code,{children:`ai-resources/colors-and-palettes.md`}),` and `,c.jsx(t.code,{children:`ai-resources/skeleton.md`}),` on-demand based on triggers from `,c.jsx(t.code,{children:`Mandatory Rules`}),`.`]}),`
`,c.jsx(t.li,{children:`The AI agent generates clean, strictly typed, and "Copy-Paste Ready" code.`}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Effortless Course Correction:`}),` Even if the model makes an occasional mistake, fixing it is vastly simpler and faster: you no longer need to re-explain the whole architecture or paste library code — a concise one-sentence hint or "Remember: ..." command is enough for the agent to adjust immediately and lock the lesson into memory for future tasks.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`scaling--evolution-static-context-vs-mcp`,children:`Scaling & Evolution: Static Context vs MCP`}),`
`,c.jsxs(t.p,{children:[`As a design system expands and dozens of internal packages are linked, a natural architectural trade-off emerges between the size of the aggregated `,c.jsx(t.code,{children:`ai-prompt.md`}),` and the context window capacity of modern LLMs.`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-ui`}),` ecosystem supports two complementary models of context delivery:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`1. Static Markdown Contracts (Current Foundation):`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Strengths:`}),` Zero barrier to entry, 100% reliability, no requirement to manage background server processes, and native support across all developer environments (Antigravity, Cursor, Windsurf, Claude Code, GitHub Copilot).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Application:`}),` Best suited for the vast majority of product teams, ensuring deterministic agent behavior with minimal tooling overhead.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`2. Dynamic Model Context Protocol (MCP):`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Strengths:`}),` Intelligent on-demand resource queries. The assistant queries specialized types, tokens, or rules strictly at tool invocation time, saving prompt tokens in enterprise-scale monorepos.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Out-of-the-Box Readiness:`}),` `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` concurrently compiles resource manifests `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),` and `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),`. The codebase is thus pre-configured to support local MCP servers without needing to rewrite metadata generation pipelines.`]}),`
`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};