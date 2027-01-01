import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignStructureRead - Property Dependency Resolver`}),`
`,c.jsx(n.h1,{id:`designstructureread-class`,children:`DesignStructureRead Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`DesignStructureRead`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignStructureRead`}),` class is the primary parser for resolving dependencies and states between component properties. It transforms raw design system tokens into a structured list of properties, identifying which items should be exposed as public props and which represent internal interactive states or linked CSS class dependencies.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`State Discovery`}),` — Identifies property tokens defined as interactive states (e.g., `,c.jsx(n.code,{children:`:hover`}),`, `,c.jsx(n.code,{children:`:active`}),`) and builds their dependency chains.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Link Class Resolution`}),` — Detects and resolves references to external component classes to maintain BEM hierarchy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Value Compilation`}),` — Aggregates all possible values for a property, including those derived from nested state structures, to generate accurate TypeScript unions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prop Validation`}),` — Filters and validates which property tokens are eligible for export as public component properties based on system rules.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Independant Value Synthesis`}),` — Automatically injects boolean flags for properties that lack explicit value tokens but require state tracking.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`To initialize the property reader, provide the base component name. The class will automatically resolve the component's metadata via its parent abstraction and trigger the multi-stage parsing pipeline.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: string`}),` — The identifier of the component to analyze (e.g., `,c.jsx(n.code,{children:`'input'`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const reader = new DesignStructureRead('button')
const structureList = reader.get()
const states = reader.getStates()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): DesignStructureList`}),` — Returns the fully resolved linear list of component properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStates(): DesignStructureStateList`}),` — Returns the hierarchical list of states and their associated property dependencies.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-parsing-pipeline`,children:`The Parsing Pipeline`}),`
`,c.jsxs(n.p,{children:[`Upon construction, `,c.jsx(n.code,{children:`DesignStructureRead`}),` executes a series of transformations to build the final data model:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`State Mapping (`,c.jsx(n.code,{children:`makeState`}),`)`]}),`: Recursively traverses the property tree to isolate tokens marked as `,c.jsx(n.code,{children:`state`}),` or `,c.jsx(n.code,{children:`linkClass`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Main Structure Initialization (`,c.jsx(n.code,{children:`makeMain`}),`)`]}),`: Creates the base entry for each identified prop, normalizing names and metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Base Value Extraction (`,c.jsx(n.code,{children:`makeValue`}),`)`]}),`: Resolves the direct immediate values assigned to each property.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Value Expansion (`,c.jsx(n.code,{children:`makeValueAll`}),`)`]}),`: Aggregates values from all possible interactive states to ensure the property API covers every logical case.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Deduplication (`,c.jsx(n.code,{children:`makeValueUnique`}),`)`]}),`: Normalizes the value lists, removing duplicates and ensuring boolean fallbacks exist where necessary.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`handling-linked-classes`,children:`Handling Linked Classes`}),`
`,c.jsxs(n.p,{children:[`Special logic is applied when a property references another component class (`,c.jsx(n.code,{children:`linkClass`}),`). The resolver:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Identifies the reference`}),`: Locates the specific variable link in the global design metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Naming Transformation`}),`: Converts the reference into a standardized BEM class name (e.g., `,c.jsx(n.code,{children:`theme-button--primary`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Resolution`}),`: Triggers a sub-parsing cycle for the linked component to ensure its properties and states are accounted for in the primary component's dependency tree.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};