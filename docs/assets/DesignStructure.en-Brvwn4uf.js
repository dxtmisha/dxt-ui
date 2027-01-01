import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignStructure - Component Data Resolution Engine`}),`
`,c.jsx(n.h1,{id:`designstructure-class`,children:`DesignStructure Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`DesignStructure`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignStructure`}),` class is the foundational data resolver for design system components. It orchestrates the reading, caching, and processing of structured component data, including properties, CSS class hierarchies, and style tokens. It acts as an abstraction layer between raw configuration files and the template transformation engines.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Data Access`}),` — Provides a centralized API to retrieve all metadata associated with a specific component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intelligent Caching`}),` — Utilizes `,c.jsx(n.code,{children:`PropertiesCache`}),` to avoid redundant file system operations and speed up multi-component processing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Subclass Mapping`}),` — Resolves complex CSS class hierarchies for recursive component structures.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Style Token Exposure`}),` — Extracts and formats design tokens into a format ready for SCSS generation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Naming Convention Orchestration`}),` — Standardizes component, design, and file naming across the entire building process.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`To initialize a structure resolver, provide the component's identifier. The class will automatically link it to the current project's design configuration.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component?: string`}),` — The identifier for the component (e.g., `,c.jsx(n.code,{children:`'button'`}),`, `,c.jsx(n.code,{children:`'list'`}),`). Defaults to `,c.jsx(n.code,{children:`'component'`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const structure = new DesignStructure('button')
const properties = structure.get()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`data-acquisition`,children:`Data Acquisition`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): DesignStructureList`}),` — Retrieves the full list of component properties and metadata, with caching.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getClasses(): DesignStructureClassesList`}),` — Resolves the hierarchy of CSS classes for the component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStyles(): string[]`}),` — Returns the formatted style tokens derived from the component's structure.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`naming--identity`,children:`Naming & Identity`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesign(): string`}),` — Returns the current design system identifier (e.g., `,c.jsx(n.code,{children:`'misha'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesignFirst(): string`}),` — Returns the design identifier formatted with an uppercase first letter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentName(): string`}),` — Returns the raw component name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentNameFirst(): string`}),` — Returns the component name with an uppercase first letter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFullComponentName(): string`}),` — Combines design and component names (e.g., `,c.jsx(n.code,{children:`'MishaButton'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFileName(): string`}),` — Returns the standardized filename for the component's implementation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPathName(): string`}),` — Returns the unique identifier for cache keys and system paths.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-resolution-pipeline`,children:`The Resolution Pipeline`}),`
`,c.jsxs(n.p,{children:[`When data is requested (e.g., via `,c.jsx(n.code,{children:`get()`}),` or `,c.jsx(n.code,{children:`getClasses()`}),`), the class triggers a modular resolution process:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Validation`}),`: It first checks if the processed data already exists in the `,c.jsx(n.code,{children:`PropertiesCache`}),` under a key generated by `,c.jsx(n.code,{children:`getPathName()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Modular Delegation`}),`: If data is missing from cache, it delegates the heavy lifting to specialized "Read" classes:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`DesignStructureRead`}),`: Handles the extraction of properties and values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`DesignStructureClasses`}),`: Manages the construction of class trees.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`DesignStructureStyles`}),`: Processes tokens into style strings.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Persistance`}),`: The resolved data is stored back into the cache to enhance performance for subsequent calls during the same build cycle.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`integration-with-template-engines`,children:`Integration with Template Engines`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DesignStructure`}),` provides the "Source of Truth" for classes like `,c.jsx(n.code,{children:`DesignReplace`}),`. By standardizing how names and paths are resolved, it ensures that every generated file (Vue, TS, SCSS) uses consistent identifiers and maintains correct relative path references across the workspace.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};