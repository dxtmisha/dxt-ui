import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/figma-code/Classes/FigmaClientStorage - Working with client storage`}),`
`,c.jsxs(n.h1,{id:`class-figmaclientstorage`,children:[`Class `,c.jsx(n.code,{children:`FigmaClientStorage`})]}),`
`,c.jsxs(n.p,{children:[`A high-level wrapper for Figma's `,c.jsx(n.code,{children:`clientStorage`}),` API. It provides a convenient interface for persistent data storage on the user's machine, supporting caching, default values, and automatic data management.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Singleton Access`}),` — Use `,c.jsx(n.code,{children:`getInstance()`}),` to ensure consistent access to the same storage key across different parts of the plugin.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Default Values`}),` — The `,c.jsx(n.code,{children:`get()`}),` method can accept a default value or an asynchronous function to initialize the storage if it's empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Support`}),` — Integrates with `,c.jsx(n.code,{children:`FigmaStorageData`}),` to manage data freshness and minimize redundant API calls.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Access an instance using the static `,c.jsx(n.code,{children:`getInstance()`}),` method.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaClientStorage } from '@dxtmisha/figma-code'

// Get instance for 'user-settings'
const storage = FigmaClientStorage.getInstance<object>('user-settings')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`data-access`,children:`Data Access`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Retrieves data from the storage. If the storage is empty and a default value is provided, it sets and returns that value.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T | (() => T | Promise<T>)`}),` — (Optional) A value or function to initialize storage if no data is found.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<T | undefined>`}),` — The stored value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const theme = await storage.get('light')
`})}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsx(n.p,{children:`Updates the data in the storage.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | (() => T | Promise<T>)`}),` — The new value or a function that returns it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<T | undefined>`}),` — The newly set value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await storage.set('dark')
`})}),`
`,c.jsx(n.h4,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsx(n.p,{children:`Deletes the data associated with the storage key.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — The current instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await storage.remove()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsx(n.p,{children:`Static method to reset the registry of all cached storage instances.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`FigmaClientStorage.reset()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};