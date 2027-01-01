import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/2. AI/9. AI Interaction`}),`
`,c.jsx(t.h1,{id:`ai-interaction--priority-hierarchy`,children:`AI Interaction & Priority Hierarchy`}),`
`,c.jsxs(t.p,{children:[`The AIDD architecture in `,c.jsx(t.code,{children:`dxt-ui`}),` is designed for maximum clarity, predictability, and token efficiency when interacting with AI coding assistants.`]}),`
`,c.jsx(t.p,{children:`Instead of dumping the entire monorepo codebase into the model's context window, it employs a multi-layered lazy loading strategy coupled with a strict priority hierarchy.`}),`
`,c.jsx(t.h2,{id:`multi-layered-context-loading-strategy`,children:`Multi-Layered Context Loading Strategy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Layer 1: Overview Context (Session Start)`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Only `,c.jsx(t.code,{children:`ai-prompt.md`}),` is loaded initially.`]}),`
`,c.jsxs(t.li,{children:[`The AI acquires overarching engineering rules (AI Code Promise, Vue Style Guide) and high-level profiles of all libraries (`,c.jsx(t.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(t.code,{children:`@dxtmisha/styles`}),`, `,c.jsx(t.code,{children:`@dxtmisha/functional`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.em,{children:`Purpose:`}),` The AI understands the full ecosystem capabilities without saturating context memory with minute implementation details.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Layer 2: In-Depth Context On-Demand`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`ai-types.md`})}),` — Detailed TypeScript specifications (loaded strictly when calling package methods or verifying signatures).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`ai-developer.md`})}),` — Internal package standards (loaded strictly when editing the package's internal code).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`ai-resources/*.md`})}),` — Domain regulations (loaded when triggered by the `,c.jsx(t.code,{children:`## Mandatory Rules`}),` block).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`ai-screenshot/`})}),` — Visual screenshots and DOM/CSS (loaded when styling and building UI interfaces).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Layer 3: Local Workspace Memory`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`ai-memory.md`})}),` — Dynamic constraints, rules, and learnings captured specifically within the current package.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`priority-chain`,children:`Priority Chain`}),`
`,c.jsx(t.p,{children:`When resolving conflicts between different documentation files, the AI follows a strict precedence order:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`1. `,c.jsx(t.code,{children:`ai-memory.md`}),` (Highest Local Priority)`]}),` — Local package experience and explicit developer instructions supersede all other rules.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`2. `,c.jsx(t.code,{children:`ai-instruction.md`}),` (Highest Global Priority)`]}),` — Project-level directives in the monorepo root overriding base system conventions.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`3. `,c.jsx(t.code,{children:`ai-developer.md`})]}),` — Approved package-level engineering standards and checklists.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`4. `,c.jsx(t.code,{children:`ai-resources/*.md`})]}),` — Domain-specific technical standards (e.g., colors, borders, elevation, API reference).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`5. `,c.jsx(t.code,{children:`ai-prompt.md`})]}),` — Base global principles (AI Code Promise, Vue Guide) and package overview cards.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`6. `,c.jsx(t.code,{children:`ai-types.md`})]}),` — TypeScript signatures and code contracts.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`practical-interaction-scenarios`,children:`Practical Interaction Scenarios`}),`
`,c.jsx(t.h3,{id:`scenario-1-developing-a-component-in-dxtmishad1`,children:`Scenario 1: Developing a Component in @dxtmisha/d1`}),`
`,c.jsxs(t.p,{children:[`Developer task: `,c.jsx(t.em,{children:`"Create the D1Badge component in package @dxtmisha/d1."`})]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`1. Start:`}),` The AI reads `,c.jsx(t.code,{children:`ai-prompt.md`}),` and locates the `,c.jsx(t.code,{children:`@dxtmisha/d1`}),` package entry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`2. Studying Standards:`}),` The agent opens `,c.jsx(t.code,{children:`packages/d1/ai-developer.md`}),` to review file structure and `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` integration patterns.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`3. Checking Memory:`}),` The agent opens `,c.jsx(t.code,{children:`packages/d1/ai-memory.md`}),` to verify local conventions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`4. Checking Mandatory Rules:`}),` The agent checks `,c.jsx(t.code,{children:`## Mandatory Rules`}),` in `,c.jsx(t.code,{children:`ai-description.md`}),`, reading `,c.jsx(t.code,{children:`ai-resources/colors-and-palettes.md`}),` and `,c.jsx(t.code,{children:`ai-resources/rounded.md`}),` for proper token resolution.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`5. Implementation:`}),` The component is built in strict accordance with the guidelines from all four documents.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`scenario-2-consuming-a-library-in-an-application`,children:`Scenario 2: Consuming a Library in an Application`}),`
`,c.jsxs(t.p,{children:[`Developer task: `,c.jsx(t.em,{children:`"Implement a cached HTTP client with error center handling."`})]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`1. Start:`}),` The AI reads the project's root `,c.jsx(t.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`2. Detecting Dependency:`}),` In the library summary, it finds `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),` (`,c.jsx(t.em,{children:`"HTTP client, state storage, i18n localization, ErrorCenter"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`3. Trigger Evaluation:`}),` The trigger states: `,c.jsx(t.em,{children:`"Study when working with HTTP requests, API caching, or ErrorCenter"`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`4. Loading Types:`}),` The AI opens `,c.jsx(t.code,{children:`node_modules/@dxtmisha/functional-basic/ai-types.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`5. Accurate Code Generation:`}),` The AI identifies the `,c.jsx(t.code,{children:`ApiFetch`}),` class, `,c.jsx(t.code,{children:`get()`}),` / `,c.jsx(t.code,{children:`post()`}),` methods, and `,c.jsx(t.code,{children:`ErrorCenter`}),`, producing 100% accurate calls without hallucinations.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`scenario-3-enforcing-a-project-directive-via-ai-instructionmd`,children:`Scenario 3: Enforcing a Project Directive via ai-instruction.md`}),`
`,c.jsx(t.p,{children:`A lead engineer introduces an urgent rule across all packages:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`An `,c.jsx(t.code,{children:`ai-instruction.md`}),` file is created in the repository root.`]}),`
`,c.jsxs(t.li,{children:[`The command `,c.jsx(t.code,{children:`npm run prompt`}),` is executed.`]}),`
`,c.jsxs(t.li,{children:[`The script embeds the directive into the `,c.jsx(t.code,{children:`High-Priority Directives`}),` section of `,c.jsx(t.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[`From that moment, any AI assistant reading `,c.jsx(t.code,{children:`ai-prompt.md`}),` immediately applies the rule across the entire monorepo.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`interaction-matrix`,children:`Interaction Matrix`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Adding a new method or export`}),` ➔ Run `,c.jsx(t.code,{children:`npm run types`}),` ➔ Updates `,c.jsx(t.code,{children:`ai-types.md`}),` and `,c.jsx(t.code,{children:`ai-description.md`}),` ➔ Run `,c.jsx(t.code,{children:`npm run prompt`}),` ➔ Updates global `,c.jsx(t.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Adding a new domain rule`}),` ➔ Create file in `,c.jsx(t.code,{children:`ai-resources/`}),` ➔ Run `,c.jsx(t.code,{children:`npm run types`}),` ➔ Run `,c.jsx(t.code,{children:`npm run prompt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Correcting AI behavior in chat`}),` ➔ Use trigger "Remember" ➔ AI appends rule to `,c.jsx(t.code,{children:`ai-memory.md`}),` without requiring project rebuilds.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};