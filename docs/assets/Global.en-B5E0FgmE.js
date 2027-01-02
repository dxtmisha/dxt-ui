import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Global - Global Data`}),`
`,c.jsx(t.h1,{id:`global-class`,children:`Global Class`}),`
`,c.jsxs(t.p,{children:[`A static utility class for storing and retrieving application-wide global data. The first non-empty configuration sets the top-level keys. Individual values are available through `,c.jsx(t.code,{children:`get()`}),`, and nested objects are returned by reference.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`One-time initialization`}),` — `,c.jsx(t.code,{children:`add()`}),` stores the first non-empty set of safe properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR isolation`}),` — Data is stored via `,c.jsx(t.code,{children:`ServerStorage`}),`, ensuring per-request isolation on the server.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`No state management`}),` — Intended purely for static configuration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Static Access`}),` — all methods are static, eliminating the need for instantiation (`,c.jsx(t.code,{children:`new Global()`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(t.p,{children:`Since the class is static, its methods can be called directly.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Global } from '@dxtmisha/functional-basic'

// Set once (e.g., on application load)
Global.add({
  apiUrl: 'https://api.myapp.com',
  appName: 'My Application'
})

// Retrieve value by key
console.log(Global.get('apiUrl')) // 'https://api.myapp.com'
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<R = unknown, D = undefined>(name: string, defaultValue?: D)`}),` — Returns the own value for the given key, or `,c.jsx(t.code,{children:`defaultValue`}),` (`,c.jsx(t.code,{children:`undefined`}),` by default) if the key is missing or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(data: Record<string, unknown>): void`}),` — Stores the first non-empty set of own enumerable properties, skipping `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, and `,c.jsx(t.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`retrieving-data`,children:`Retrieving Data`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Global } from '@dxtmisha/functional-basic'

const apiUrl = Global.get<string>('apiUrl')
console.log(apiUrl) // 'https://api.myapp.com'

const flags = Global.get<Record<string, boolean>>('featureFlags')
console.log(flags?.darkMode ?? false)
`})}),`
`,c.jsx(t.h3,{id:`initialization-on-app-start`,children:`Initialization on App Start`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// main.ts (executed once before mounting the app)
Global.add(window.__SERVER_DATA__ ?? {})

// Anywhere else in the code
const serverId = Global.get('serverId')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};