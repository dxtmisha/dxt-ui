import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Global - Global Data`}),`
`,c.jsx(n.h1,{id:`global-class`,children:`Global Class`}),`
`,c.jsxs(n.p,{children:[`A static utility class for storing and retrieving application-wide global data. The first non-empty configuration sets the top-level keys. Individual values are available through `,c.jsx(n.code,{children:`get()`}),`, and nested objects are returned by reference.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`One-time initialization`}),` — `,c.jsx(n.code,{children:`add()`}),` stores the first non-empty set of safe properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR isolation`}),` — Data is stored via `,c.jsx(n.code,{children:`ServerStorage`}),`, ensuring per-request isolation on the server.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`No state management`}),` — Intended purely for static configuration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static Access`}),` — all methods are static, eliminating the need for instantiation (`,c.jsx(n.code,{children:`new Global()`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(n.p,{children:`Since the class is static, its methods can be called directly.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Global } from '@dxtmisha/functional-basic'

// Set once (e.g., on application load)
Global.add({
  apiUrl: 'https://api.myapp.com',
  appName: 'My Application'
})

// Retrieve value by key
console.log(Global.get('apiUrl')) // 'https://api.myapp.com'
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<R = unknown, D = undefined>(name: string, defaultValue?: D)`}),` — Returns the own value for the given key, or `,c.jsx(n.code,{children:`defaultValue`}),` (`,c.jsx(n.code,{children:`undefined`}),` by default) if the key is missing or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(data: Record<string, unknown>): void`}),` — Stores the first non-empty set of own enumerable properties, skipping `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, and `,c.jsx(n.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`retrieving-data`,children:`Retrieving Data`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Global } from '@dxtmisha/functional-basic'

const apiUrl = Global.get<string>('apiUrl')
console.log(apiUrl) // 'https://api.myapp.com'

const flags = Global.get<Record<string, boolean>>('featureFlags')
console.log(flags?.darkMode ?? false)
`})}),`
`,c.jsx(n.h3,{id:`initialization-on-app-start`,children:`Initialization on App Start`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// main.ts (executed once before mounting the app)
Global.add(window.__SERVER_DATA__ ?? {})

// Anywhere else in the code
const serverId = Global.get('serverId')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};