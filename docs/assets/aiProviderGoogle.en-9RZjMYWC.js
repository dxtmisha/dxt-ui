import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/aiProviderGoogle - Google AI Gemini Provider Factory`}),`
`,c.jsx(n.h1,{id:`aiprovidergoogle`,children:c.jsx(n.code,{children:`aiProviderGoogle`})}),`
`,c.jsxs(n.p,{children:[`Lazy provider wrapper for `,c.jsx(n.strong,{children:`Google AI (Gemini)`}),` via `,c.jsx(n.code,{children:`@ai-sdk/google`}),`. Dynamically imports `,c.jsx(n.code,{children:`@ai-sdk/google`}),` at runtime and initializes `,c.jsx(n.code,{children:`createGoogleGenerativeAI`}),` with normalized settings extracted by `,c.jsx(n.code,{children:`toAiProviderSettings`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Lazily loads `,c.jsx(n.code,{children:`@ai-sdk/google`}),` using dynamic `,c.jsx(n.code,{children:`import()`}),`, keeping it an optional peer dependency until actually invoked.`]}),`
`,c.jsxs(n.li,{children:[`Extracts `,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, and `,c.jsx(n.code,{children:`headers`}),` from `,c.jsx(n.code,{children:`options`}),` via `,c.jsx(n.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Initializes and returns the `,c.jsx(n.code,{children:`AiProviderFactory`}),` created by `,c.jsx(n.code,{children:`createGoogleGenerativeAI(...)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`If `,c.jsx(n.code,{children:`@ai-sdk/google`}),` cannot be loaded, reports the failure through `,c.jsx(n.code,{children:`ErrorCenter`}),` and throws `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(n.code,{children:`code: 'sdkUnavailable'`}),`) with an installation hint, keeping the original error as `,c.jsx(n.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Google Generative AI API key (falls back to `,c.jsx(n.code,{children:`GOOGLE_GENERATIVE_AI_API_KEY`}),` when omitted).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Optional custom Google AI API base URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Optional custom HTTP headers.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized Google AI provider factory.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderGoogle } from '@dxtmisha/ai'

const factory = await aiProviderGoogle({
  key: process.env.GOOGLE_GENERATIVE_AI_API_KEY
})

const model = factory('gemini-2.5-pro')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};