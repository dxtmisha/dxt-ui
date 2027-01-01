import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignStructure - Component Data Resolution Engine`}),`
`,c.jsx(t.h1,{id:`designstructure-class`,children:`DesignStructure Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`DesignStructure`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignStructure`}),` class is the foundational data resolver for design system components. It orchestrates the reading, caching, and processing of structured component data, including properties, CSS class hierarchies, and style tokens. It acts as an abstraction layer between raw configuration files and the template transformation engines.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Data Access`}),` — Provides a centralized API to retrieve all metadata associated with a specific component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Intelligent Caching`}),` — Utilizes `,c.jsx(t.code,{children:`PropertiesCache`}),` to avoid redundant file system operations and speed up multi-component processing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Subclass Mapping`}),` — Resolves complex CSS class hierarchies for recursive component structures.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Style Token Exposure`}),` — Extracts and formats design tokens into a format ready for SCSS generation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Naming Convention Orchestration`}),` — Standardizes component, design, and file naming across the entire building process.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`To initialize a structure resolver, provide the component's identifier. The class will automatically link it to the current project's design configuration.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component?: string`}),` — The identifier for the component (e.g., `,c.jsx(t.code,{children:`'button'`}),`, `,c.jsx(t.code,{children:`'list'`}),`). Defaults to `,c.jsx(t.code,{children:`'component'`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const structure = new DesignStructure('button')
const properties = structure.get()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`data-acquisition`,children:`Data Acquisition`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): DesignStructureList`}),` — Retrieves the full list of component properties and metadata, with caching.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getClasses(): DesignStructureClassesList`}),` — Resolves the hierarchy of CSS classes for the component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStyles(): string[]`}),` — Returns the formatted style tokens derived from the component's structure.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`naming--identity`,children:`Naming & Identity`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesign(): string`}),` — Returns the current design system identifier (e.g., `,c.jsx(t.code,{children:`'misha'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesignFirst(): string`}),` — Returns the design identifier formatted with an uppercase first letter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentName(): string`}),` — Returns the raw component name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentNameFirst(): string`}),` — Returns the component name with an uppercase first letter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFullComponentName(): string`}),` — Combines design and component names (e.g., `,c.jsx(t.code,{children:`'MishaButton'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFileName(): string`}),` — Returns the standardized filename for the component's implementation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPathName(): string`}),` — Returns the unique identifier for cache keys and system paths.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-resolution-pipeline`,children:`The Resolution Pipeline`}),`
`,c.jsxs(t.p,{children:[`When data is requested (e.g., via `,c.jsx(t.code,{children:`get()`}),` or `,c.jsx(t.code,{children:`getClasses()`}),`), the class triggers a modular resolution process:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Validation`}),`: It first checks if the processed data already exists in the `,c.jsx(t.code,{children:`PropertiesCache`}),` under a key generated by `,c.jsx(t.code,{children:`getPathName()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Modular Delegation`}),`: If data is missing from cache, it delegates the heavy lifting to specialized "Read" classes:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`DesignStructureRead`}),`: Handles the extraction of properties and values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`DesignStructureClasses`}),`: Manages the construction of class trees.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`DesignStructureStyles`}),`: Processes tokens into style strings.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Persistance`}),`: The resolved data is stored back into the cache to enhance performance for subsequent calls during the same build cycle.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`integration-with-template-engines`,children:`Integration with Template Engines`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DesignStructure`}),` provides the "Source of Truth" for classes like `,c.jsx(t.code,{children:`DesignReplace`}),`. By standardizing how names and paths are resolved, it ensures that every generated file (Vue, TS, SCSS) uses consistent identifiers and maintains correct relative path references across the workspace.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};