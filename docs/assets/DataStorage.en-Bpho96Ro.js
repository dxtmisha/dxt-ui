import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/DataStorage - Local and Session Storage Wrapper`}),`
`,c.jsx(n.h1,{id:`datastorage-class`,children:`DataStorage Class`}),`
`,c.jsxs(n.p,{children:[`A versatile class for interacting with the browser's `,c.jsx(n.code,{children:`localStorage`}),` and `,c.jsx(n.code,{children:`sessionStorage`}),`. It features built-in prefixes, cache expiration, memory caching for active instances, and automatic JSON serialization.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DataStorage`}),` is an `,c.jsx(n.strong,{children:`auxiliary class`}),`, designed for low-level interaction with browser storage. In most cases, it is recommended to use higher-level classes like `,c.jsx(n.code,{children:`Cookie`}),` or `,c.jsx(n.code,{children:`Api`}),` for specific data needs.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Serialization`}),` — seamlessly handles JSON parsing and stringifying for stored configurations and objects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Time-based Caching`}),` — allows saving objects with timestamps and respects age constraints during data retrieval.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prefix Management`}),` — uses an application-wide prefix to group storage keys.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Memory Efficiency`}),` — creates singletons for identical keys, avoiding duplicate reads from disk.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Ready`}),` — uses request-specific isolation during server-side rendering to prevent data leaks between parallel requests.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`DataStorage(name, isSession)`}),` constructor.`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsx(n.p,{children:`The class supports the following generic to ensure strict typing of the stored value:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T`}),` — The type of the value being stored.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — the name of the storage key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSession: boolean = false`}),` — whether to use `,c.jsx(n.code,{children:`sessionStorage`}),` (defaults to `,c.jsx(n.code,{children:`localStorage`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DataStorage } from '@dxtmisha/functional-basic'

// 1. Create an instance for localStorage
const settings = new DataStorage('settings')

// 2. Create an instance for sessionStorage
const session = new DataStorage('user_session', true)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`storage-access`,children:`Storage Access`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(defaultValue?: D, cache?: number): DataStorageGet<T, D>`}),` — Returns a current saved value. For missing or expired data, the method uses the supplied default or returns `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value?: T | (() => T)): T | undefined`}),` — Sets or updates the value in the storage mechanism. Passing `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),` deletes the item.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getIndex(): string`}),` — Retrieves the prefixed storage key name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(): this`}),` — Clears the corresponding key from the storage environment and the memory instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update(): this`}),` — Forces the memory instance to synchronize with the current raw data inside the physical Storage APIs.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static setPrefix(newPrefix: string): void`}),` — Changes the global prefix used to construct storage keys. The default prefix is `,c.jsx(n.code,{children:`ui-storage`}),`. Should be called once during application startup.`]}),`
`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`SSR Note`}),`: The prefix is intentionally stored at module level as an application-wide setting across the entire runtime process. In SSR environments, it applies globally to the entire Node.js process rather than being isolated per individual request.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ssr-and-hydration`,children:`SSR and Hydration`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DataStorage`}),` class is fully compatible with Server-Side Rendering (SSR). It uses a special registry to isolate instances between different HTTP requests on the server.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsx(n.p,{children:`On the server, values are held in memory for the current request. Read browser storage after mounting when its contents affect rendered HTML.`}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`using-default-values-and-cache`,children:`Using Default Values and Cache`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const settings = new DataStorage('user_settings')

// Get data, falling back to an empty object if not found
const currentSettings = settings.get({})

// Get data only if it was saved within the last 60 seconds
const cachedItem = settings.get(undefined, 60)
`})}),`
`,c.jsx(n.h3,{id:`manual-synchronization`,children:`Manual Synchronization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const storage = new DataStorage('shared_data')

// ... data might be changed in another tab or part of the app
storage.update() // Sync memory instance with disk
console.log(storage.get())
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};