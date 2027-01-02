import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesPath - Path & Environment Resolver`}),`
`,c.jsx(t.h1,{id:`propertiespath-class`,children:`PropertiesPath Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesPath`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesPath`}),` class is a core utility responsible for translating abstract design identities into concrete physical filesystem paths. It manages the directory mapping for both global design tokens and specific component overrides, ensuring that cross-platform path discovery remains consistent. By providing cached traversal methods like `,c.jsx(t.code,{children:`to`}),` and `,c.jsx(t.code,{children:`toAll`}),`, it coordinates the data loading sequence for multi-theme projects, acting as the primary source of environmental truth for the properties engine.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multi-Design Mapping`}),` — Automatically maps an array of design names to their corresponding token and component directories.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cross-Platform Root Discovery`}),` — Leverages `,c.jsx(t.code,{children:`PropertiesFile`}),` to ensure paths are absolute and resolved correctly across different operating systems.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Internal Optimization (Caching)`}),` — Integrated with `,c.jsx(t.code,{children:`PropertiesCache`}),` to minimize redundant filesystem access during complex token transformation pipelines.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Constructor Mode Detection`}),` — Identifies and handles the special `,c.jsx(t.code,{children:`_constructor`}),` design, which serves as the common base for all themes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Data Traversal`}),` — Provides high-level callbacks for processing design files without exposing raw filesystem details.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`PropertiesPath(designs)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`designs: string[]`}),` — a list of design names corresponding to folder names in the project structure.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Define the designs to be managed
const activeDesigns = ['basic', 'constructor', 'premium']

// 2. Create the path resolver instance
const pathResolver = new PropertiesPath(activeDesigns)

// 3. Resolve paths for a specific design
const basicPaths = pathResolver.getPath('basic')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isConstructor(): boolean`}),` — checks if the current environment includes a base constructor design.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesigns(): string[]`}),` — returns the list of design names registered in the instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPath(name): PropertiesPathItem`}),` — retrieves the specific paths (global and component) for a given design.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPaths(): PropertiesPathList`}),` — returns the full registry of design-to-path mappings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(name, design, callback): T`}),` — executes a cached transformation callback for a specific design.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toAll(name, callback): T`}),` — orchestrates a global cached transformation across all registered designs.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-environmental-discovery--caching-flow`,children:`The Environmental Discovery & Caching Flow`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesPath`}),` manages the mapping between high-level logic and physical storage:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Directory Aggregation`}),`: Upon instantiation, the class normalizes design names to kebab-case and uses internal `,c.jsx(t.code,{children:`getDir`}),` logic to synthesize absolute paths to `,c.jsx(t.code,{children:`UI_DIRS_TOKENS`}),` and `,c.jsx(t.code,{children:`UI_DIRS_COMPONENTS`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Design Isolation`}),`: The class distinguishes between standard themes and the `,c.jsx(t.code,{children:`_constructor`}),`. If a design is marked as a constructor, standard directory discovery is bypassed to allow for specialized base-layer processing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cached Transformation`}),`: When `,c.jsx(t.code,{children:`to()`}),` or `,c.jsx(t.code,{children:`toAll()`}),` are called, the class doesn't just return paths—it attempts to retrieve previously processed data from `,c.jsx(t.code,{children:`PropertiesCache`}),`. If a cache miss occurs, the provided callback is executed with the resolved paths, and the new result is transparently stored.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Hierarchy Synthesis`}),`: Through `,c.jsx(t.code,{children:`toAll()`}),`, the class enables the "merge-up" pattern, where tokens from multiple designs (e.g., `,c.jsx(t.code,{children:`constructor`}),` + `,c.jsx(t.code,{children:`basic`}),` + `,c.jsx(t.code,{children:`local-theme`}),`) are fetched in sequence and combined into a single hierarchical structure using `,c.jsx(t.code,{children:`replaceRecursive`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};