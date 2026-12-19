import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/2. AI/9. AI Interaction`}),`
`,c.jsx(n.h1,{id:`ai-interaction--priority-hierarchy`,children:`AI Interaction & Priority Hierarchy`}),`
`,c.jsxs(n.p,{children:[`The AIDD architecture in `,c.jsx(n.code,{children:`dxt-ui`}),` is designed for maximum clarity, predictability, and token efficiency when interacting with AI coding assistants.`]}),`
`,c.jsx(n.p,{children:`Instead of dumping the entire monorepo codebase into the model's context window, it employs a multi-layered lazy loading strategy coupled with a strict priority hierarchy.`}),`
`,c.jsx(n.h2,{id:`multi-layered-context-loading-strategy`,children:`Multi-Layered Context Loading Strategy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Layer 1: Overview Context (Session Start)`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Only `,c.jsx(n.code,{children:`ai-prompt.md`}),` is loaded initially.`]}),`
`,c.jsxs(n.li,{children:[`The AI acquires overarching engineering rules (AI Code Promise, Vue Style Guide) and high-level profiles of all libraries (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(n.code,{children:`@dxtmisha/styles`}),`, `,c.jsx(n.code,{children:`@dxtmisha/functional`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.em,{children:`Purpose:`}),` The AI understands the full ecosystem capabilities without saturating context memory with minute implementation details.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Layer 2: In-Depth Context On-Demand`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-types.md`})}),` — Detailed TypeScript specifications (loaded strictly when calling package methods or verifying signatures).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-developer.md`})}),` — Internal package standards (loaded strictly when editing the package's internal code).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-resources/*.md`})}),` — Domain regulations (loaded when triggered by the `,c.jsx(n.code,{children:`## Mandatory Rules`}),` block).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-screenshot/`})}),` — Visual screenshots and DOM/CSS (loaded when styling and building UI interfaces).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Layer 3: Local Workspace Memory`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-memory.md`})}),` — Dynamic constraints, rules, and learnings captured specifically within the current package.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`priority-chain`,children:`Priority Chain`}),`
`,c.jsx(n.p,{children:`When resolving conflicts between different documentation files, the AI follows a strict precedence order:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`1. `,c.jsx(n.code,{children:`ai-memory.md`}),` (Highest Local Priority)`]}),` — Local package experience and explicit developer instructions supersede all other rules.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`2. `,c.jsx(n.code,{children:`ai-instruction.md`}),` (Highest Global Priority)`]}),` — Project-level directives in the monorepo root overriding base system conventions.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`3. `,c.jsx(n.code,{children:`ai-developer.md`})]}),` — Approved package-level engineering standards and checklists.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`4. `,c.jsx(n.code,{children:`ai-resources/*.md`})]}),` — Domain-specific technical standards (e.g., colors, borders, elevation, API reference).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`5. `,c.jsx(n.code,{children:`ai-prompt.md`})]}),` — Base global principles (AI Code Promise, Vue Guide) and package overview cards.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`6. `,c.jsx(n.code,{children:`ai-types.md`})]}),` — TypeScript signatures and code contracts.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`practical-interaction-scenarios`,children:`Practical Interaction Scenarios`}),`
`,c.jsx(n.h3,{id:`scenario-1-developing-a-component-in-dxtmishad1`,children:`Scenario 1: Developing a Component in @dxtmisha/d1`}),`
`,c.jsxs(n.p,{children:[`Developer task: `,c.jsx(n.em,{children:`"Create the D1Badge component in package @dxtmisha/d1."`})]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`1. Start:`}),` The AI reads `,c.jsx(n.code,{children:`ai-prompt.md`}),` and locates the `,c.jsx(n.code,{children:`@dxtmisha/d1`}),` package entry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`2. Studying Standards:`}),` The agent opens `,c.jsx(n.code,{children:`packages/d1/ai-developer.md`}),` to review file structure and `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` integration patterns.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`3. Checking Memory:`}),` The agent opens `,c.jsx(n.code,{children:`packages/d1/ai-memory.md`}),` to verify local conventions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`4. Checking Mandatory Rules:`}),` The agent checks `,c.jsx(n.code,{children:`## Mandatory Rules`}),` in `,c.jsx(n.code,{children:`ai-description.md`}),`, reading `,c.jsx(n.code,{children:`ai-resources/colors-and-palettes.md`}),` and `,c.jsx(n.code,{children:`ai-resources/rounded.md`}),` for proper token resolution.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`5. Implementation:`}),` The component is built in strict accordance with the guidelines from all four documents.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`scenario-2-consuming-a-library-in-an-application`,children:`Scenario 2: Consuming a Library in an Application`}),`
`,c.jsxs(n.p,{children:[`Developer task: `,c.jsx(n.em,{children:`"Implement a cached HTTP client with error center handling."`})]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`1. Start:`}),` The AI reads the project's root `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`2. Detecting Dependency:`}),` In the library summary, it finds `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),` (`,c.jsx(n.em,{children:`"HTTP client, state storage, i18n localization, ErrorCenter"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`3. Trigger Evaluation:`}),` The trigger states: `,c.jsx(n.em,{children:`"Study when working with HTTP requests, API caching, or ErrorCenter"`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`4. Loading Types:`}),` The AI opens `,c.jsx(n.code,{children:`node_modules/@dxtmisha/functional-basic/ai-types.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`5. Accurate Code Generation:`}),` The AI identifies the `,c.jsx(n.code,{children:`ApiFetch`}),` class, `,c.jsx(n.code,{children:`get()`}),` / `,c.jsx(n.code,{children:`post()`}),` methods, and `,c.jsx(n.code,{children:`ErrorCenter`}),`, producing 100% accurate calls without hallucinations.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`scenario-3-enforcing-a-project-directive-via-ai-instructionmd`,children:`Scenario 3: Enforcing a Project Directive via ai-instruction.md`}),`
`,c.jsx(n.p,{children:`A lead engineer introduces an urgent rule across all packages:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`An `,c.jsx(n.code,{children:`ai-instruction.md`}),` file is created in the repository root.`]}),`
`,c.jsxs(n.li,{children:[`The command `,c.jsx(n.code,{children:`npm run prompt`}),` is executed.`]}),`
`,c.jsxs(n.li,{children:[`The script embeds the directive into the `,c.jsx(n.code,{children:`High-Priority Directives`}),` section of `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[`From that moment, any AI assistant reading `,c.jsx(n.code,{children:`ai-prompt.md`}),` immediately applies the rule across the entire monorepo.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`interaction-matrix`,children:`Interaction Matrix`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Adding a new method or export`}),` ➔ Run `,c.jsx(n.code,{children:`npm run types`}),` ➔ Updates `,c.jsx(n.code,{children:`ai-types.md`}),` and `,c.jsx(n.code,{children:`ai-description.md`}),` ➔ Run `,c.jsx(n.code,{children:`npm run prompt`}),` ➔ Updates global `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Adding a new domain rule`}),` ➔ Create file in `,c.jsx(n.code,{children:`ai-resources/`}),` ➔ Run `,c.jsx(n.code,{children:`npm run types`}),` ➔ Run `,c.jsx(n.code,{children:`npm run prompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Correcting AI behavior in chat`}),` ➔ Use trigger "Remember" ➔ AI appends rule to `,c.jsx(n.code,{children:`ai-memory.md`}),` without requiring project rebuilds.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};