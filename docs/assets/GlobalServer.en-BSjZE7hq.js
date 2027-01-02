import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/GlobalServer - Process-Wide Global Data`}),`
`,c.jsx(t.h1,{id:`globalserver-class`,children:`GlobalServer Class`}),`
`,c.jsxs(t.p,{children:[`A static utility class extending `,c.jsx(t.code,{children:`Global`}),` for storing and retrieving process-wide global data shared across all SSR requests. Unlike `,c.jsx(t.code,{children:`Global`}),`, it uses a single shared storage for the entire runtime process rather than per-request `,c.jsx(t.code,{children:`ServerStorage`}),` isolation.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single shared storage on SSR`}),` — Stores one process-wide configuration shared across all incoming SSR requests (independent of `,c.jsx(t.code,{children:`ServerStorage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`One-time initialization`}),` — Inherits `,c.jsx(t.code,{children:`Global.add()`}),`, storing the first non-empty set of own safe properties and ignoring subsequent writes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`No public reset`}),` — Storage is held in a private static field (`,c.jsx(t.code,{children:`#item`}),`) with no `,c.jsx(t.code,{children:`reset()`}),` method, preventing accidental runtime wipes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Static Access`}),` — All methods are static, eliminating the need for instantiation (`,c.jsx(t.code,{children:`new GlobalServer()`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(t.p,{children:`Since the class is static, its methods can be called directly.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GlobalServer } from '@dxtmisha/functional-basic'

// Set once on server startup
GlobalServer.add({
  appVersion: '1.0.0',
  apiBaseUrl: 'https://api.myapp.com'
})

// Shared across all SSR requests
console.log(GlobalServer.get<string>('appVersion')) // '1.0.0'
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<R = unknown, D = undefined>(name: string, defaultValue?: D)`}),` — Returns the own value for the given key from the shared storage, or `,c.jsx(t.code,{children:`defaultValue`}),` (`,c.jsx(t.code,{children:`undefined`}),` by default) if the key is missing or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(data: Record<string, unknown>): void`}),` — Stores the first non-empty set of own enumerable properties, skipping `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, and `,c.jsx(t.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`shared-ssr-scope`,children:`Shared SSR Scope`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`GlobalServer`}),` intentionally bypasses `,c.jsx(t.code,{children:`ServerStorage`}),` so that server-level static configuration initialized once at startup is available to every request without re-initializing it per request.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Security note:`}),` Because the storage is shared across all SSR requests and users, store only public, user-independent configuration (such as app version, public endpoints, or build metadata). Never store per-user data, session tokens, cookies, or PII in `,c.jsx(t.code,{children:`GlobalServer`}),` — use `,c.jsx(t.code,{children:`Global`}),` or `,c.jsx(t.code,{children:`ServerStorage`}),` for request-isolated data.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`server-startup-initialization`,children:`Server Startup Initialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GlobalServer } from '@dxtmisha/functional-basic'

// server.ts (executed once at process startup)
GlobalServer.add({
  environment: 'production',
  publicApiUrl: 'https://api.example.com'
})

// Inside any SSR request handler
const publicApiUrl = GlobalServer.get<string>('publicApiUrl')
`})}),`
`,c.jsxs(t.h3,{id:`using-alongside-global`,children:[`Using Alongside `,c.jsx(t.code,{children:`Global`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Global, GlobalServer } from '@dxtmisha/functional-basic'

// Process-wide (shared across all requests)
GlobalServer.add({ buildId: '2026.12.27' })

// Request-scoped (isolated per SSR request via ServerStorage)
Global.add({ tenantId: 'tenant-a' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};