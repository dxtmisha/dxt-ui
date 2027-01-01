import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-code/Classes/FigmaClientStorage - Working with client storage`}),`
`,c.jsxs(t.h1,{id:`class-figmaclientstorage`,children:[`Class `,c.jsx(t.code,{children:`FigmaClientStorage`})]}),`
`,c.jsxs(t.p,{children:[`A high-level wrapper for Figma's `,c.jsx(t.code,{children:`clientStorage`}),` API. It provides a convenient interface for persistent data storage on the user's machine, supporting caching, default values, and automatic data management.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Singleton Access`}),` — Use `,c.jsx(t.code,{children:`getInstance()`}),` to ensure consistent access to the same storage key across different parts of the plugin.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Default Values`}),` — The `,c.jsx(t.code,{children:`get()`}),` method can accept a default value or an asynchronous function to initialize the storage if it's empty.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Support`}),` — Integrates with `,c.jsx(t.code,{children:`FigmaStorageData`}),` to manage data freshness and minimize redundant API calls.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Access an instance using the static `,c.jsx(t.code,{children:`getInstance()`}),` method.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaClientStorage } from '@dxtmisha/figma-code'

// Get instance for 'user-settings'
const storage = FigmaClientStorage.getInstance<object>('user-settings')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`data-access`,children:`Data Access`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Retrieves data from the storage. If the storage is empty and a default value is provided, it sets and returns that value.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T | (() => T | Promise<T>)`}),` — (Optional) A value or function to initialize storage if no data is found.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<T | undefined>`}),` — The stored value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const theme = await storage.get('light')
`})}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsx(t.p,{children:`Updates the data in the storage.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | (() => T | Promise<T>)`}),` — The new value or a function that returns it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<T | undefined>`}),` — The newly set value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await storage.set('dark')
`})}),`
`,c.jsx(t.h4,{id:`remove`,children:c.jsx(t.code,{children:`remove`})}),`
`,c.jsx(t.p,{children:`Deletes the data associated with the storage key.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — The current instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await storage.remove()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsx(t.p,{children:`Static method to reset the registry of all cached storage instances.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`FigmaClientStorage.reset()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};