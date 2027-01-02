import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/aiProviderGroq - Groq Provider Factory`}),`
`,c.jsx(t.h1,{id:`aiprovidergroq`,children:c.jsx(t.code,{children:`aiProviderGroq`})}),`
`,c.jsxs(t.p,{children:[`Lazy provider wrapper for `,c.jsx(t.strong,{children:`Groq`}),` via `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` Chat Completions API. Dynamically imports `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` at runtime, initializes `,c.jsx(t.code,{children:`createOpenAI`}),` with normalized settings extracted by `,c.jsx(t.code,{children:`toAiProviderSettings`}),` (defaulting `,c.jsx(t.code,{children:`baseURL`}),` to `,c.jsx(t.code,{children:`https://api.groq.com/openai/v1`}),` and `,c.jsx(t.code,{children:`name`}),` to `,c.jsx(t.code,{children:`'groq'`}),`), and returns a `,c.jsx(t.code,{children:`LanguageModel`}),` factory delegating to `,c.jsx(t.code,{children:`.chat(modelId)`}),`.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Lazily loads `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` using dynamic `,c.jsx(t.code,{children:`import()`}),`, keeping it an optional peer dependency until actually invoked.`]}),`
`,c.jsxs(t.li,{children:[`Extracts `,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, and `,c.jsx(t.code,{children:`headers`}),` from `,c.jsx(t.code,{children:`options`}),` via `,c.jsx(t.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Sets the provider identifier `,c.jsx(t.code,{children:`name: 'groq'`}),` and defaults `,c.jsx(t.code,{children:`baseURL`}),` to `,c.jsx(t.code,{children:`https://api.groq.com/openai/v1`}),` when omitted or empty.`]}),`
`,c.jsxs(t.li,{children:[`Uses `,c.jsx(t.code,{children:`options.key`}),` when explicitly provided; otherwise lazily resolves `,c.jsx(t.code,{children:`process.env.GROQ_API_KEY`}),` (trimmed, SSR-safe) and throws an explicit error when missing — never falling back to `,c.jsx(t.code,{children:`OPENAI_API_KEY`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Returns an `,c.jsx(t.code,{children:`AiProviderFactory`}),` that creates models via `,c.jsx(t.code,{children:`provider.chat(modelId)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`If `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` cannot be loaded, reports the failure through `,c.jsx(t.code,{children:`ErrorCenter`}),` and throws `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),`) with an installation hint, keeping the original error as `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Groq API key (lazily resolved from `,c.jsx(t.code,{children:`GROQ_API_KEY`}),` when omitted).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Optional custom Groq-compatible API base URL (defaults to `,c.jsx(t.code,{children:`https://api.groq.com/openai/v1`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Optional custom HTTP headers.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized Groq provider factory.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderGroq } from '@dxtmisha/ai'

const factory = await aiProviderGroq({
  key: process.env.GROQ_API_KEY
})

const model = factory('llama-3.3-70b-versatile')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};