import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/GlobalServer - Process-Wide Global Data`}),`
`,c.jsx(n.h1,{id:`globalserver-class`,children:`GlobalServer Class`}),`
`,c.jsxs(n.p,{children:[`A static utility class extending `,c.jsx(n.code,{children:`Global`}),` for storing and retrieving process-wide global data shared across all SSR requests. Unlike `,c.jsx(n.code,{children:`Global`}),`, it uses a single shared storage for the entire runtime process rather than per-request `,c.jsx(n.code,{children:`ServerStorage`}),` isolation.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single shared storage on SSR`}),` — Stores one process-wide configuration shared across all incoming SSR requests (independent of `,c.jsx(n.code,{children:`ServerStorage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`One-time initialization`}),` — Inherits `,c.jsx(n.code,{children:`Global.add()`}),`, storing the first non-empty set of own safe properties and ignoring subsequent writes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`No public reset`}),` — Storage is held in a private static field (`,c.jsx(n.code,{children:`#item`}),`) with no `,c.jsx(n.code,{children:`reset()`}),` method, preventing accidental runtime wipes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static Access`}),` — All methods are static, eliminating the need for instantiation (`,c.jsx(n.code,{children:`new GlobalServer()`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(n.p,{children:`Since the class is static, its methods can be called directly.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GlobalServer } from '@dxtmisha/functional-basic'

// Set once on server startup
GlobalServer.add({
  appVersion: '1.0.0',
  apiBaseUrl: 'https://api.myapp.com'
})

// Shared across all SSR requests
console.log(GlobalServer.get<string>('appVersion')) // '1.0.0'
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<R = unknown, D = undefined>(name: string, defaultValue?: D)`}),` — Returns the own value for the given key from the shared storage, or `,c.jsx(n.code,{children:`defaultValue`}),` (`,c.jsx(n.code,{children:`undefined`}),` by default) if the key is missing or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(data: Record<string, unknown>): void`}),` — Stores the first non-empty set of own enumerable properties, skipping `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, and `,c.jsx(n.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`shared-ssr-scope`,children:`Shared SSR Scope`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`GlobalServer`}),` intentionally bypasses `,c.jsx(n.code,{children:`ServerStorage`}),` so that server-level static configuration initialized once at startup is available to every request without re-initializing it per request.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Security note:`}),` Because the storage is shared across all SSR requests and users, store only public, user-independent configuration (such as app version, public endpoints, or build metadata). Never store per-user data, session tokens, cookies, or PII in `,c.jsx(n.code,{children:`GlobalServer`}),` — use `,c.jsx(n.code,{children:`Global`}),` or `,c.jsx(n.code,{children:`ServerStorage`}),` for request-isolated data.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`server-startup-initialization`,children:`Server Startup Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GlobalServer } from '@dxtmisha/functional-basic'

// server.ts (executed once at process startup)
GlobalServer.add({
  environment: 'production',
  publicApiUrl: 'https://api.example.com'
})

// Inside any SSR request handler
const publicApiUrl = GlobalServer.get<string>('publicApiUrl')
`})}),`
`,c.jsxs(n.h3,{id:`using-alongside-global`,children:[`Using Alongside `,c.jsx(n.code,{children:`Global`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Global, GlobalServer } from '@dxtmisha/functional-basic'

// Process-wide (shared across all requests)
GlobalServer.add({ buildId: '2026.12.27' })

// Request-scoped (isolated per SSR request via ServerStorage)
Global.add({ tenantId: 'tenant-a' })
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};