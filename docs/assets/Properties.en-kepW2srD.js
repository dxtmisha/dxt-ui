import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/Properties - Design Token Orchestrator`}),`
`,c.jsx(n.h1,{id:`properties-class`,children:`Properties Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`Properties`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`Properties`}),` class is the core processing engine of the design system's token infrastructure. It acts as a central orchestrator that coordinates the loading, structural merging, and recursive transformation of raw property definitions into a final, resolved state. By abstracting the complexity of dozens of specialized transformation rules, it provides a stable "source of truth" for all components and build tools.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multi-Stage Processing Pipeline`}),` — Executes specialized transformers for replacing, cloning, dragging, and linking design tokens.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Structural Merging`}),` — Intelligently resolves and merges settings, global defaults, and component-specific overrides.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Incremental Cache Management`}),` — Uses `,c.jsx(n.code,{children:`PropertiesCache`}),` to persist processed results, significantly improving build performance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SCSS Synthesis`}),` — Compiles resolved tokens into a structured SCSS format for direct use in styling layers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`AI-Optimized Metadata`}),` — Prepares property structures that are easily consumable by documentation engines and AI-driven generators.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`Initialize the orchestrator to immediately begin processing the tokens defined in the project's configuration.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const engine = new Properties()
const tokens = engine.get() // Returns the fully processed PropertiesItems
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`data-access`,children:`Data Access`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): PropertiesItems`}),` — Returns the core container of all processed design tokens.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getScss(): string`}),` — Returns the compiled SCSS representation of the current token set.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-token-processing-pipeline`,children:`The Token Processing Pipeline`}),`
`,c.jsxs(n.p,{children:[`When instantiated, `,c.jsx(n.code,{children:`Properties`}),` coordinates a comprehensive multi-layered transformation flow:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Source Acquisition`}),`: It reads and merges raw data from `,c.jsx(n.code,{children:`PropertiesSettings`}),`, `,c.jsx(n.code,{children:`PropertiesMain`}),`, and external JSON files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Basic Normalization`}),`: Triggers foundational transformations:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Replacement`}),`: Resolves alias patterns.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Palette Resolution`}),`: Injects color palette values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cloning & Sub-Property Synthesis`}),`: Handles complex property replications.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Advanced Transformation`}),`: Executes high-level logic for:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Component Resolution`}),`: Maps properties to specific component structures.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`State & Class Mapping`}),`: Generates metadata for UI states (hover, active) and BEM classes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Media & Animation Synthesis`}),`: Resolves responsive breakpoints and motion tokens.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Optimization & Cleanup`}),`: Sorts properties, handles duplicates, and purges empty nodes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Persistence`}),`: The final result is stored in the `,c.jsx(n.code,{children:`PropertiesCache`}),` using a unique hash based on the current design configuration.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};