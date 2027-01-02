import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesCache - Persistent Cache Orchestrator`}),`
`,c.jsx(t.h1,{id:`propertiescache-class`,children:`PropertiesCache Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesCache`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesCache`}),` class is a high-performance static utility designed to manage persistent file-based caching for the design system toolchain. It ensures that complex token transformations are only performed when necessary, significantly reducing build times for large-scale projects by tracking file dependencies and maintaining a structured cache hierarchy.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dependency Tracking`}),` — Automatically monitors source file changes and invalidates the cache if any dependency is modified.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hierarchical Storage`}),` — Organizes cached data into a hidden `,c.jsx(t.code,{children:`.cache`}),` directory with specialized sub-folders for different processing steps.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Incremental Builds`}),` — Enables partial re-computation by storing intermediate transformation results.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`System Integrity`}),` — Maintains a `,c.jsx(t.code,{children:`system.json`}),` registry to track cache timestamps and file metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Generic Support`}),` — Provides full TypeScript support for type-safe retrieval of cached data structures.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`As a static class, `,c.jsx(t.code,{children:`PropertiesCache`}),` does not require instantiation. Its methods are accessed directly.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Retrieve data with automatic cache management
const data = PropertiesCache.get(
  ['tokens', 'color'], 
  'palette-cache', 
  () => transformPaletteLogic()
)

// Clear all cached data
PropertiesCache.clear()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`cache-operations`,children:`Cache Operations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T>(path, name, callback, extension): T`}),` — Retrieves data from the cache or regenerates it via the callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read<R>(path): R | undefined`}),` — Reads a file and registers it as a cache dependency.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write<T>(name, value): void`}),` — Saves intermediate processing results to the temporary cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): void`}),` — Recursively deletes the entire cache directory.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-cache-synchronization-flow`,children:`The Cache Synchronization Flow`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesCache`}),` operates through a sophisticated internal lifecycle to ensure data consistency:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Request (`,c.jsx(t.code,{children:`get`}),`)`]}),`: When data is requested, the class first checks for the existence of the physical cache file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`System Validation`}),`: It consults the internal `,c.jsx(t.code,{children:`system`}),` registry to compare the cache's creation timestamp against the modification times of all registered dependency files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Regeneration`}),`: If the file is missing or outdated:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`It pushes the current cache `,c.jsx(t.code,{children:`name`}),` onto an internal `,c.jsx(t.code,{children:`listenerName`}),` stack.`]}),`
`,c.jsxs(t.li,{children:[`Any subsequent file read via `,c.jsx(t.code,{children:`PropertiesCache.read()`}),` during the callback execution is automatically logged as a dependency for this specific cache entry.`]}),`
`,c.jsx(t.li,{children:`The callback result is written to disk.`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Finalization`}),`: After the callback completes, it updates the `,c.jsx(t.code,{children:`system.json`}),` with the new timestamp and dependency list, ensuring the next request remains valid unless a source file changes.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};