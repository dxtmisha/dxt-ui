import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Functions/toAiProviderSettings - Extract Provider SDK Settings`}),`
`,c.jsx(n.h1,{id:`toaiprovidersettings`,children:c.jsx(n.code,{children:`toAiProviderSettings`})}),`
`,c.jsxs(n.p,{children:[`Extracts standard `,c.jsx(n.strong,{children:`Vercel AI SDK`}),` provider initialization settings (`,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),`) from `,c.jsx(n.code,{children:`AiConfigOptions`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Maps `,c.jsx(n.code,{children:`options.key`}),` to `,c.jsx(n.code,{children:`apiKey`}),` and `,c.jsx(n.code,{children:`options.baseURL`}),` to `,c.jsx(n.code,{children:`baseURL`}),` only when they are non-empty strings (omitting empty or undefined values so provider SDKs can fall back to environment variables).`]}),`
`,c.jsxs(n.li,{children:[`Shallow-clones `,c.jsx(n.code,{children:`options.headers`}),` (`,c.jsx(n.code,{children:`{ ...options.headers }`}),`) when provided to prevent accidental mutation of the caller's object.`]}),`
`,c.jsxs(n.li,{children:[`Returns an empty object `,c.jsx(n.code,{children:`{}`}),` when `,c.jsx(n.code,{children:`options`}),` is omitted or contains no relevant fields.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Provider API key (mapped to `,c.jsx(n.code,{children:`apiKey`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Custom API endpoint base URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Custom HTTP request headers.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiProviderSettings`}),` — Normalized provider SDK settings object:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiKey?: string`}),` — Extracted API key (present only when `,c.jsx(n.code,{children:`options.key`}),` is non-empty).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Extracted base URL (present only when `,c.jsx(n.code,{children:`options.baseURL`}),` is non-empty).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Shallow copy of custom HTTP headers (present only when `,c.jsx(n.code,{children:`options.headers`}),` is defined).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toAiProviderSettings } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};