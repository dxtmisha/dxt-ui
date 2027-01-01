import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ServerStorage - Data Isolation in SSR`}),`
`,c.jsx(t.h1,{id:`serverstorage-class`,children:`ServerStorage Class`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ServerStorage`}),` is a mechanism for managing `,c.jsx(t.strong,{children:`isolated global state`}),` in applications with SSR (Server-Side Rendering) support.`]}),`
`,c.jsx(t.p,{children:`The class allows you to work with data as easily as with static variables, but ensures that user data on the server does not intermingle between parallel requests.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Request Isolation`}),` — data on the server is bound to the context of the current human or machine request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hydration`}),` — ability to automatically transfer state from the server to the client via JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Security`}),` — automatic XSS escaping during data transfer.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ServerStorage } from '@dxtmisha/functional-basic'

// Save data with a hydration flag (will be available on the client)
ServerStorage.set('theme', () => 'dark', true)

// Retrieve data
const theme = ServerStorage.get('theme') // 'dark'
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`data-access`,children:`Data Access`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Retrieves a value by key. If it doesn't exist, creates it using the default value factory or direct value.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — unique storage key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: (() => T) | T`}),` — default value or function that returns the default value if not found.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hydration: boolean`}),` — if `,c.jsx(t.code,{children:`true`}),`, the value will be included in the JSON for the client (default: `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reportContextError: boolean`}),` — reports a missing server context by default. Bootstrap code can pass `,c.jsx(t.code,{children:`false`}),` when resolving the error reporter itself.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`T`}),` — stored value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const user = ServerStorage.get('user', () => ({ id: 1, name: 'Alice' }), true)
`})}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsx(t.p,{children:`Saves a value to the storage.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — unique storage key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: (() => T) | T`}),` — value or function that returns the value to save.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hydration: boolean`}),` — if `,c.jsx(t.code,{children:`true`}),`, the value will be included in the JSON for the client (default: `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`storageList?: ServerStorageList`}),` — optional storage list instance.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`T`}),` — saved value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ServerStorage.set('theme', 'dark', true)
`})}),`
`,c.jsx(t.h3,{id:`utility--lifecycle`,children:`Utility & Lifecycle`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(key: string): boolean`}),` — Checks for the existence of a key in the current context.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setErrorStatus(hide: boolean): void`}),` — Sets whether to hide context missing errors in `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(key: string): void`}),` — Removes a value by key from the storage.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Resets the storage, clearing all stored data and the listener. Useful for performing cleanup.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(listener: () => Record<string, unknown> | undefined): typeof ServerStorage`}),` — Initializes the storage with a context listener. On the server, this listener should return an object unique to each request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toString(): string`}),` — Generates an HTML `,c.jsx(t.code,{children:`<script type="application/json">`}),` tag containing all data marked for hydration.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`serverstorageitem`,children:c.jsx(t.code,{children:`ServerStorageItem`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — Stored value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hydration: boolean`}),` — Whether the value is included in client hydration.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`serverstoragelist`,children:c.jsx(t.code,{children:`ServerStorageList`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Record<string, ServerStorageItem>`}),` — Map of server storage items.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`isolation-in-ssr`,children:`Isolation in SSR`}),`
`,c.jsxs(t.p,{children:[`In standard client-side applications, global state belongs to a single user. However, in an SSR environment, one Node.js process handles many concurrent requests simultaneously. To prevent user data from "leaking" between these requests (State Pollution), `,c.jsx(t.code,{children:`ServerStorage`}),` must be correctly isolated.`]}),`
`,c.jsxs(t.p,{children:[`To achieve this, you must initialize `,c.jsx(t.code,{children:`ServerStorage`}),` with the `,c.jsx(t.code,{children:`init`}),` method. This method accepts a listener function that returns a data object unique to the current request context.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsx(t.p,{children:`Important: Correct isolation is critical for security. If not configured, data from one user could be served to another.`}),`
`]}),`
`,c.jsx(t.h3,{id:`nodejs-asynclocalstorage`,children:`Node.js (AsyncLocalStorage)`}),`
`,c.jsxs(t.p,{children:[`The recommended way for Node.js is to use `,c.jsx(t.code,{children:`AsyncLocalStorage`}),` to store context throughout an asynchronous request.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AsyncLocalStorage } from 'node:async_hooks'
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
`,c.jsx(t.h3,{id:`nuxt--nitro`,children:`Nuxt / Nitro`}),`
`,c.jsxs(t.p,{children:[`In Nuxt/Nitro, isolation is managed via the `,c.jsx(t.code,{children:`h3`}),` event context using `,c.jsx(t.code,{children:`useEvent()`}),` within a server plugin.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// server/plugins/server-storage.ts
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
`,c.jsx(t.h2,{id:`hydration-transferring-data-to-client`,children:`Hydration (Transferring Data to Client)`}),`
`,c.jsx(t.p,{children:`Hydration is the process of transferring the application state set on the server to the client. This allows the browser to pick up where the server left off, ensuring consistency and preventing redundant data fetching or "flickering" during page load.`}),`
`,c.jsx(t.h3,{id:`1-identify-data-for-hydration`,children:`1. Identify Data for Hydration`}),`
`,c.jsxs(t.p,{children:[`When using `,c.jsx(t.code,{children:`set()`}),` or `,c.jsx(t.code,{children:`get()`}),`, pass `,c.jsx(t.code,{children:`true`}),` as the third parameter (`,c.jsx(t.code,{children:`hydration`}),`). Only values marked this way will be transferred to the client.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Set on server
ServerStorage.set('userSettings', () => ({ fontSize: 16 }), true)
`})}),`
`,c.jsx(t.h3,{id:`2-injecting-state-into-html`,children:`2. Injecting State into HTML`}),`
`,c.jsxs(t.p,{children:[`On the server, you must call `,c.jsx(t.code,{children:`ServerStorage.toString()`}),` and insert its result into your page template (usually at the very end of the `,c.jsx(t.code,{children:`<body>`}),` tag, before your application scripts).`]}),`
`,c.jsx(t.p,{children:`This method generates a special script tag:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<script id="__ui:server:storage:id__" type="application/json">
  {"userSettings":{"fontSize":16}}
<\/script>
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};