import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/aiProviderGoogle - Google AI Gemini Provider Factory`}),`
`,c.jsx(t.h1,{id:`aiprovidergoogle`,children:c.jsx(t.code,{children:`aiProviderGoogle`})}),`
`,c.jsxs(t.p,{children:[`Lazy provider wrapper for `,c.jsx(t.strong,{children:`Google AI (Gemini)`}),` via `,c.jsx(t.code,{children:`@ai-sdk/google`}),`. Dynamically imports `,c.jsx(t.code,{children:`@ai-sdk/google`}),` at runtime and initializes `,c.jsx(t.code,{children:`createGoogleGenerativeAI`}),` with normalized settings extracted by `,c.jsx(t.code,{children:`toAiProviderSettings`}),`.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Lazily loads `,c.jsx(t.code,{children:`@ai-sdk/google`}),` using dynamic `,c.jsx(t.code,{children:`import()`}),`, keeping it an optional peer dependency until actually invoked.`]}),`
`,c.jsxs(t.li,{children:[`Extracts `,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, and `,c.jsx(t.code,{children:`headers`}),` from `,c.jsx(t.code,{children:`options`}),` via `,c.jsx(t.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Initializes and returns the `,c.jsx(t.code,{children:`AiProviderFactory`}),` created by `,c.jsx(t.code,{children:`createGoogleGenerativeAI(...)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`If `,c.jsx(t.code,{children:`@ai-sdk/google`}),` cannot be loaded, reports the failure through `,c.jsx(t.code,{children:`ErrorCenter`}),` and throws `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),`) with an installation hint, keeping the original error as `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Google Generative AI API key (falls back to `,c.jsx(t.code,{children:`GOOGLE_GENERATIVE_AI_API_KEY`}),` when omitted).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Optional custom Google AI API base URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Optional custom HTTP headers.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized Google AI provider factory.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderGoogle } from '@dxtmisha/ai'

const factory = await aiProviderGoogle({
  key: process.env.GOOGLE_GENERATIVE_AI_API_KEY
})

const model = factory('gemini-2.5-pro')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};