import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesPath - Path & Environment Resolver`}),`
`,c.jsx(n.h1,{id:`propertiespath-class`,children:`PropertiesPath Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesPath`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesPath`}),` class is a core utility responsible for translating abstract design identities into concrete physical filesystem paths. It manages the directory mapping for both global design tokens and specific component overrides, ensuring that cross-platform path discovery remains consistent. By providing cached traversal methods like `,c.jsx(n.code,{children:`to`}),` and `,c.jsx(n.code,{children:`toAll`}),`, it coordinates the data loading sequence for multi-theme projects, acting as the primary source of environmental truth for the properties engine.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multi-Design Mapping`}),` — Automatically maps an array of design names to their corresponding token and component directories.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cross-Platform Root Discovery`}),` — Leverages `,c.jsx(n.code,{children:`PropertiesFile`}),` to ensure paths are absolute and resolved correctly across different operating systems.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Internal Optimization (Caching)`}),` — Integrated with `,c.jsx(n.code,{children:`PropertiesCache`}),` to minimize redundant filesystem access during complex token transformation pipelines.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Constructor Mode Detection`}),` — Identifies and handles the special `,c.jsx(n.code,{children:`_constructor`}),` design, which serves as the common base for all themes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Data Traversal`}),` — Provides high-level callbacks for processing design files without exposing raw filesystem details.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`PropertiesPath(designs)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`designs: string[]`}),` — a list of design names corresponding to folder names in the project structure.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Define the designs to be managed
const activeDesigns = ['basic', 'constructor', 'premium']

// 2. Create the path resolver instance
const pathResolver = new PropertiesPath(activeDesigns)

// 3. Resolve paths for a specific design
const basicPaths = pathResolver.getPath('basic')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isConstructor(): boolean`}),` — checks if the current environment includes a base constructor design.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesigns(): string[]`}),` — returns the list of design names registered in the instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPath(name): PropertiesPathItem`}),` — retrieves the specific paths (global and component) for a given design.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPaths(): PropertiesPathList`}),` — returns the full registry of design-to-path mappings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(name, design, callback): T`}),` — executes a cached transformation callback for a specific design.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toAll(name, callback): T`}),` — orchestrates a global cached transformation across all registered designs.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-environmental-discovery--caching-flow`,children:`The Environmental Discovery & Caching Flow`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesPath`}),` manages the mapping between high-level logic and physical storage:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Directory Aggregation`}),`: Upon instantiation, the class normalizes design names to kebab-case and uses internal `,c.jsx(n.code,{children:`getDir`}),` logic to synthesize absolute paths to `,c.jsx(n.code,{children:`UI_DIRS_TOKENS`}),` and `,c.jsx(n.code,{children:`UI_DIRS_COMPONENTS`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Design Isolation`}),`: The class distinguishes between standard themes and the `,c.jsx(n.code,{children:`_constructor`}),`. If a design is marked as a constructor, standard directory discovery is bypassed to allow for specialized base-layer processing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cached Transformation`}),`: When `,c.jsx(n.code,{children:`to()`}),` or `,c.jsx(n.code,{children:`toAll()`}),` are called, the class doesn't just return paths—it attempts to retrieve previously processed data from `,c.jsx(n.code,{children:`PropertiesCache`}),`. If a cache miss occurs, the provided callback is executed with the resolved paths, and the new result is transparently stored.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Hierarchy Synthesis`}),`: Through `,c.jsx(n.code,{children:`toAll()`}),`, the class enables the "merge-up" pattern, where tokens from multiple designs (e.g., `,c.jsx(n.code,{children:`constructor`}),` + `,c.jsx(n.code,{children:`basic`}),` + `,c.jsx(n.code,{children:`local-theme`}),`) are fetched in sequence and combined into a single hierarchical structure using `,c.jsx(n.code,{children:`replaceRecursive`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};