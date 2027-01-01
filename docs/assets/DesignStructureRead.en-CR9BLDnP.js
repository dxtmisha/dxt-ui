import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignStructureRead - Property Dependency Resolver`}),`
`,c.jsx(t.h1,{id:`designstructureread-class`,children:`DesignStructureRead Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`DesignStructureRead`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignStructureRead`}),` class is the primary parser for resolving dependencies and states between component properties. It transforms raw design system tokens into a structured list of properties, identifying which items should be exposed as public props and which represent internal interactive states or linked CSS class dependencies.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`State Discovery`}),` — Identifies property tokens defined as interactive states (e.g., `,c.jsx(t.code,{children:`:hover`}),`, `,c.jsx(t.code,{children:`:active`}),`) and builds their dependency chains.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Link Class Resolution`}),` — Detects and resolves references to external component classes to maintain BEM hierarchy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Value Compilation`}),` — Aggregates all possible values for a property, including those derived from nested state structures, to generate accurate TypeScript unions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prop Validation`}),` — Filters and validates which property tokens are eligible for export as public component properties based on system rules.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Independant Value Synthesis`}),` — Automatically injects boolean flags for properties that lack explicit value tokens but require state tracking.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`To initialize the property reader, provide the base component name. The class will automatically resolve the component's metadata via its parent abstraction and trigger the multi-stage parsing pipeline.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` — The identifier of the component to analyze (e.g., `,c.jsx(t.code,{children:`'input'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const reader = new DesignStructureRead('button')
const structureList = reader.get()
const states = reader.getStates()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): DesignStructureList`}),` — Returns the fully resolved linear list of component properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStates(): DesignStructureStateList`}),` — Returns the hierarchical list of states and their associated property dependencies.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-parsing-pipeline`,children:`The Parsing Pipeline`}),`
`,c.jsxs(t.p,{children:[`Upon construction, `,c.jsx(t.code,{children:`DesignStructureRead`}),` executes a series of transformations to build the final data model:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`State Mapping (`,c.jsx(t.code,{children:`makeState`}),`)`]}),`: Recursively traverses the property tree to isolate tokens marked as `,c.jsx(t.code,{children:`state`}),` or `,c.jsx(t.code,{children:`linkClass`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Main Structure Initialization (`,c.jsx(t.code,{children:`makeMain`}),`)`]}),`: Creates the base entry for each identified prop, normalizing names and metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Base Value Extraction (`,c.jsx(t.code,{children:`makeValue`}),`)`]}),`: Resolves the direct immediate values assigned to each property.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Value Expansion (`,c.jsx(t.code,{children:`makeValueAll`}),`)`]}),`: Aggregates values from all possible interactive states to ensure the property API covers every logical case.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Deduplication (`,c.jsx(t.code,{children:`makeValueUnique`}),`)`]}),`: Normalizes the value lists, removing duplicates and ensuring boolean fallbacks exist where necessary.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`handling-linked-classes`,children:`Handling Linked Classes`}),`
`,c.jsxs(t.p,{children:[`Special logic is applied when a property references another component class (`,c.jsx(t.code,{children:`linkClass`}),`). The resolver:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Identifies the reference`}),`: Locates the specific variable link in the global design metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Naming Transformation`}),`: Converts the reference into a standardized BEM class name (e.g., `,c.jsx(t.code,{children:`theme-button--primary`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Resolution`}),`: Triggers a sub-parsing cycle for the linked component to ensure its properties and states are accounted for in the primary component's dependency tree.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};