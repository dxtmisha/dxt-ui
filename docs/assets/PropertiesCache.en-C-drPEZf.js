import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesCache - Persistent Cache Orchestrator`}),`
`,c.jsx(n.h1,{id:`propertiescache-class`,children:`PropertiesCache Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesCache`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesCache`}),` class is a high-performance static utility designed to manage persistent file-based caching for the design system toolchain. It ensures that complex token transformations are only performed when necessary, significantly reducing build times for large-scale projects by tracking file dependencies and maintaining a structured cache hierarchy.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dependency Tracking`}),` — Automatically monitors source file changes and invalidates the cache if any dependency is modified.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hierarchical Storage`}),` — Organizes cached data into a hidden `,c.jsx(n.code,{children:`.cache`}),` directory with specialized sub-folders for different processing steps.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Incremental Builds`}),` — Enables partial re-computation by storing intermediate transformation results.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`System Integrity`}),` — Maintains a `,c.jsx(n.code,{children:`system.json`}),` registry to track cache timestamps and file metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Generic Support`}),` — Provides full TypeScript support for type-safe retrieval of cached data structures.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`As a static class, `,c.jsx(n.code,{children:`PropertiesCache`}),` does not require instantiation. Its methods are accessed directly.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Retrieve data with automatic cache management
const data = PropertiesCache.get(
  ['tokens', 'color'], 
  'palette-cache', 
  () => transformPaletteLogic()
)

// Clear all cached data
PropertiesCache.clear()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`cache-operations`,children:`Cache Operations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T>(path, name, callback, extension): T`}),` — Retrieves data from the cache or regenerates it via the callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read<R>(path): R | undefined`}),` — Reads a file and registers it as a cache dependency.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write<T>(name, value): void`}),` — Saves intermediate processing results to the temporary cache.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): void`}),` — Recursively deletes the entire cache directory.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-cache-synchronization-flow`,children:`The Cache Synchronization Flow`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesCache`}),` operates through a sophisticated internal lifecycle to ensure data consistency:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Request (`,c.jsx(n.code,{children:`get`}),`)`]}),`: When data is requested, the class first checks for the existence of the physical cache file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`System Validation`}),`: It consults the internal `,c.jsx(n.code,{children:`system`}),` registry to compare the cache's creation timestamp against the modification times of all registered dependency files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Regeneration`}),`: If the file is missing or outdated:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`It pushes the current cache `,c.jsx(n.code,{children:`name`}),` onto an internal `,c.jsx(n.code,{children:`listenerName`}),` stack.`]}),`
`,c.jsxs(n.li,{children:[`Any subsequent file read via `,c.jsx(n.code,{children:`PropertiesCache.read()`}),` during the callback execution is automatically logged as a dependency for this specific cache entry.`]}),`
`,c.jsx(n.li,{children:`The callback result is written to disk.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Finalization`}),`: After the callback completes, it updates the `,c.jsx(n.code,{children:`system.json`}),` with the new timestamp and dependency list, ensuring the next request remains valid unless a source file changes.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};