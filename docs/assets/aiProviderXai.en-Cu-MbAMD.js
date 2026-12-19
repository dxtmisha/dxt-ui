import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Functions/aiProviderXai - xAI (Grok) Provider Factory`}),`
`,c.jsx(n.h1,{id:`aiproviderxai`,children:c.jsx(n.code,{children:`aiProviderXai`})}),`
`,c.jsxs(n.p,{children:[`Lazy provider wrapper for `,c.jsx(n.strong,{children:`xAI (Grok)`}),` via `,c.jsx(n.code,{children:`@ai-sdk/xai`}),`. Dynamically imports `,c.jsx(n.code,{children:`@ai-sdk/xai`}),` at runtime and initializes `,c.jsx(n.code,{children:`createXai`}),` with normalized settings extracted by `,c.jsx(n.code,{children:`toAiProviderSettings`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Lazily loads `,c.jsx(n.code,{children:`@ai-sdk/xai`}),` using dynamic `,c.jsx(n.code,{children:`import()`}),`, keeping it an optional peer dependency until actually invoked.`]}),`
`,c.jsxs(n.li,{children:[`Extracts `,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, and shallow-cloned `,c.jsx(n.code,{children:`headers`}),` from `,c.jsx(n.code,{children:`options`}),` via `,c.jsx(n.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Initializes and returns the `,c.jsx(n.code,{children:`AiProviderFactory`}),` created by `,c.jsx(n.code,{children:`createXai(...)`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — xAI API key (falls back to `,c.jsx(n.code,{children:`XAI_API_KEY`}),` when omitted).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Optional custom xAI API base URL (defaults to `,c.jsx(n.code,{children:`'https://api.x.ai/v1'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Optional custom HTTP headers.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized xAI provider factory.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderXai } from '@dxtmisha/ai'

const factory = await aiProviderXai({
  key: process.env.XAI_API_KEY,
  baseURL: 'https://api.x.ai/v1'
})

const model = factory('grok-3')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};