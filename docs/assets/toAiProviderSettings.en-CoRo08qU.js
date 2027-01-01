import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/toAiProviderSettings - Extract Provider SDK Settings`}),`
`,c.jsx(t.h1,{id:`toaiprovidersettings`,children:c.jsx(t.code,{children:`toAiProviderSettings`})}),`
`,c.jsxs(t.p,{children:[`Extracts standard `,c.jsx(t.strong,{children:`Vercel AI SDK`}),` provider initialization settings (`,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, `,c.jsx(t.code,{children:`headers`}),`) from `,c.jsx(t.code,{children:`AiConfigOptions`}),`.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Maps `,c.jsx(t.code,{children:`options.key`}),` to `,c.jsx(t.code,{children:`apiKey`}),` and `,c.jsx(t.code,{children:`options.baseURL`}),` to `,c.jsx(t.code,{children:`baseURL`}),` only when they are non-empty strings (omitting empty or undefined values so provider SDKs can fall back to environment variables).`]}),`
`,c.jsxs(t.li,{children:[`Shallow-clones `,c.jsx(t.code,{children:`options.headers`}),` (`,c.jsx(t.code,{children:`{ ...options.headers }`}),`) when provided to prevent accidental mutation of the caller's object.`]}),`
`,c.jsxs(t.li,{children:[`Returns an empty object `,c.jsx(t.code,{children:`{}`}),` when `,c.jsx(t.code,{children:`options`}),` is omitted or contains no relevant fields.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Provider API key (mapped to `,c.jsx(t.code,{children:`apiKey`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Custom API endpoint base URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Custom HTTP request headers.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiProviderSettings`}),` — Normalized provider SDK settings object:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiKey?: string`}),` — Extracted API key (present only when `,c.jsx(t.code,{children:`options.key`}),` is non-empty).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Extracted base URL (present only when `,c.jsx(t.code,{children:`options.baseURL`}),` is non-empty).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Shallow copy of custom HTTP headers (present only when `,c.jsx(t.code,{children:`options.headers`}),` is defined).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toAiProviderSettings } from '@dxtmisha/ai'

const settings = toAiProviderSettings({
  key: 'sk-example',
  baseURL: 'https://api.example.com/v1',
  headers: { 'X-App': 'dxt-ui' }
})

// {
//   apiKey: 'sk-example',
//   baseURL: 'https://api.example.com/v1',
//   headers: { 'X-App': 'dxt-ui' }
// }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};