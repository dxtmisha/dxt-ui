import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ServerStorage - Data Isolation in SSR`}),`
`,c.jsx(n.h1,{id:`serverstorage-class`,children:`ServerStorage Class`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ServerStorage`}),` is a mechanism for managing `,c.jsx(n.strong,{children:`isolated global state`}),` in applications with SSR (Server-Side Rendering) support.`]}),`
`,c.jsx(n.p,{children:`The class allows you to work with data as easily as with static variables, but ensures that user data on the server does not intermingle between parallel requests.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Request Isolation`}),` — data on the server is bound to the context of the current human or machine request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hydration`}),` — ability to automatically transfer state from the server to the client via JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Security`}),` — automatic XSS escaping during data transfer.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ServerStorage } from '@dxtmisha/functional-basic'

// Save data with a hydration flag (will be available on the client)
ServerStorage.set('theme', () => 'dark', true)

// Retrieve data
const theme = ServerStorage.get('theme') // 'dark'
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`data-access`,children:`Data Access`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Retrieves a value by key. If it doesn't exist, creates it using the default value factory or direct value.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — unique storage key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: (() => T) | T`}),` — default value or function that returns the default value if not found.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hydration: boolean`}),` — if `,c.jsx(n.code,{children:`true`}),`, the value will be included in the JSON for the client (default: `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reportContextError: boolean`}),` — reports a missing server context by default. Bootstrap code can pass `,c.jsx(n.code,{children:`false`}),` when resolving the error reporter itself.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`T`}),` — stored value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const user = ServerStorage.get('user', () => ({ id: 1, name: 'Alice' }), true)
`})}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsx(n.p,{children:`Saves a value to the storage.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — unique storage key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: (() => T) | T`}),` — value or function that returns the value to save.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hydration: boolean`}),` — if `,c.jsx(n.code,{children:`true`}),`, the value will be included in the JSON for the client (default: `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`storageList?: ServerStorageList`}),` — optional storage list instance.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`T`}),` — saved value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ServerStorage.set('theme', 'dark', true)
`})}),`
`,c.jsx(n.h3,{id:`utility--lifecycle`,children:`Utility & Lifecycle`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(key: string): boolean`}),` — Checks for the existence of a key in the current context.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setErrorStatus(hide: boolean): void`}),` — Sets whether to hide context missing errors in `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(key: string): void`}),` — Removes a value by key from the storage.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Resets the storage, clearing all stored data and the listener. Useful for performing cleanup.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(listener: () => Record<string, unknown> | undefined): typeof ServerStorage`}),` — Initializes the storage with a context listener. On the server, this listener should return an object unique to each request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toString(): string`}),` — Generates an HTML `,c.jsx(n.code,{children:`<script type="application/json">`}),` tag containing all data marked for hydration.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`serverstorageitem`,children:c.jsx(n.code,{children:`ServerStorageItem`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — Stored value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hydration: boolean`}),` — Whether the value is included in client hydration.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`serverstoragelist`,children:c.jsx(n.code,{children:`ServerStorageList`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Record<string, ServerStorageItem>`}),` — Map of server storage items.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`isolation-in-ssr`,children:`Isolation in SSR`}),`
`,c.jsxs(n.p,{children:[`In standard client-side applications, global state belongs to a single user. However, in an SSR environment, one Node.js process handles many concurrent requests simultaneously. To prevent user data from "leaking" between these requests (State Pollution), `,c.jsx(n.code,{children:`ServerStorage`}),` must be correctly isolated.`]}),`
`,c.jsxs(n.p,{children:[`To achieve this, you must initialize `,c.jsx(n.code,{children:`ServerStorage`}),` with the `,c.jsx(n.code,{children:`init`}),` method. This method accepts a listener function that returns a data object unique to the current request context.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsx(n.p,{children:`Important: Correct isolation is critical for security. If not configured, data from one user could be served to another.`}),`
`]}),`
`,c.jsx(n.h3,{id:`nodejs-asynclocalstorage`,children:`Node.js (AsyncLocalStorage)`}),`
`,c.jsxs(n.p,{children:[`The recommended way for Node.js is to use `,c.jsx(n.code,{children:`AsyncLocalStorage`}),` to store context throughout an asynchronous request.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AsyncLocalStorage } from 'node:async_hooks'
import { ServerStorage } from '@dxtmisha/functional-basic'

const als = new AsyncLocalStorage<Record<string, unknown>>()

// Initialization
ServerStorage.init(() => als.getStore() || {})

// Usage in server
http.createServer((req, res) => {
  als.run({}, () => {
    // All calls to ServerStorage inside this block will be isolated
    ServerStorage.set('requestId', () => req.id)
  })
})
`})}),`
`,c.jsx(n.h3,{id:`nuxt--nitro`,children:`Nuxt / Nitro`}),`
`,c.jsxs(n.p,{children:[`In Nuxt/Nitro, isolation is managed via the `,c.jsx(n.code,{children:`h3`}),` event context using `,c.jsx(n.code,{children:`useEvent()`}),` within a server plugin.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// server/plugins/server-storage.ts
import { ServerStorage } from '@dxtmisha/functional-basic'

export default defineNitroPlugin(() => {
  ServerStorage.init(() => {
    try {
      return useEvent().context
    } catch {
      return {}
    }
  })
})
`})}),`
`,c.jsx(n.h2,{id:`hydration-transferring-data-to-client`,children:`Hydration (Transferring Data to Client)`}),`
`,c.jsx(n.p,{children:`Hydration is the process of transferring the application state set on the server to the client. This allows the browser to pick up where the server left off, ensuring consistency and preventing redundant data fetching or "flickering" during page load.`}),`
`,c.jsx(n.h3,{id:`1-identify-data-for-hydration`,children:`1. Identify Data for Hydration`}),`
`,c.jsxs(n.p,{children:[`When using `,c.jsx(n.code,{children:`set()`}),` or `,c.jsx(n.code,{children:`get()`}),`, pass `,c.jsx(n.code,{children:`true`}),` as the third parameter (`,c.jsx(n.code,{children:`hydration`}),`). Only values marked this way will be transferred to the client.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Set on server
ServerStorage.set('userSettings', () => ({ fontSize: 16 }), true)
`})}),`
`,c.jsx(n.h3,{id:`2-injecting-state-into-html`,children:`2. Injecting State into HTML`}),`
`,c.jsxs(n.p,{children:[`On the server, you must call `,c.jsx(n.code,{children:`ServerStorage.toString()`}),` and insert its result into your page template (usually at the very end of the `,c.jsx(n.code,{children:`<body>`}),` tag, before your application scripts).`]}),`
`,c.jsx(n.p,{children:`This method generates a special script tag:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<script id="__ui:server:storage:id__" type="application/json">
  {"userSettings":{"fontSize":16}}
<\/script>
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};