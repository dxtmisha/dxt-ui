import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/Properties - Design Token Orchestrator`}),`
`,c.jsx(t.h1,{id:`properties-class`,children:`Properties Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`Properties`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Properties`}),` class is the core processing engine of the design system's token infrastructure. It acts as a central orchestrator that coordinates the loading, structural merging, and recursive transformation of raw property definitions into a final, resolved state. By abstracting the complexity of dozens of specialized transformation rules, it provides a stable "source of truth" for all components and build tools.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multi-Stage Processing Pipeline`}),` — Executes specialized transformers for replacing, cloning, dragging, and linking design tokens.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Structural Merging`}),` — Intelligently resolves and merges settings, global defaults, and component-specific overrides.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Incremental Cache Management`}),` — Uses `,c.jsx(t.code,{children:`PropertiesCache`}),` to persist processed results, significantly improving build performance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SCSS Synthesis`}),` — Compiles resolved tokens into a structured SCSS format for direct use in styling layers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AI-Optimized Metadata`}),` — Prepares property structures that are easily consumable by documentation engines and AI-driven generators.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`Initialize the orchestrator to immediately begin processing the tokens defined in the project's configuration.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const engine = new Properties()
const tokens = engine.get() // Returns the fully processed PropertiesItems
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`data-access`,children:`Data Access`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): PropertiesItems`}),` — Returns the core container of all processed design tokens.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getScss(): string`}),` — Returns the compiled SCSS representation of the current token set.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-token-processing-pipeline`,children:`The Token Processing Pipeline`}),`
`,c.jsxs(t.p,{children:[`When instantiated, `,c.jsx(t.code,{children:`Properties`}),` coordinates a comprehensive multi-layered transformation flow:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Source Acquisition`}),`: It reads and merges raw data from `,c.jsx(t.code,{children:`PropertiesSettings`}),`, `,c.jsx(t.code,{children:`PropertiesMain`}),`, and external JSON files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Basic Normalization`}),`: Triggers foundational transformations:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Replacement`}),`: Resolves alias patterns.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Palette Resolution`}),`: Injects color palette values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cloning & Sub-Property Synthesis`}),`: Handles complex property replications.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Advanced Transformation`}),`: Executes high-level logic for:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Component Resolution`}),`: Maps properties to specific component structures.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`State & Class Mapping`}),`: Generates metadata for UI states (hover, active) and BEM classes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Media & Animation Synthesis`}),`: Resolves responsive breakpoints and motion tokens.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Optimization & Cleanup`}),`: Sorts properties, handles duplicates, and purges empty nodes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Persistence`}),`: The final result is stored in the `,c.jsx(t.code,{children:`PropertiesCache`}),` using a unique hash based on the current design configuration.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};