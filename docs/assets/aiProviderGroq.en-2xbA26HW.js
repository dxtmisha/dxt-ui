import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/aiProviderGroq - Groq Provider Factory`}),`
`,c.jsx(n.h1,{id:`aiprovidergroq`,children:c.jsx(n.code,{children:`aiProviderGroq`})}),`
`,c.jsxs(n.p,{children:[`Lazy provider wrapper for `,c.jsx(n.strong,{children:`Groq`}),` via `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` Chat Completions API. Dynamically imports `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` at runtime, initializes `,c.jsx(n.code,{children:`createOpenAI`}),` with normalized settings extracted by `,c.jsx(n.code,{children:`toAiProviderSettings`}),` (defaulting `,c.jsx(n.code,{children:`baseURL`}),` to `,c.jsx(n.code,{children:`https://api.groq.com/openai/v1`}),` and `,c.jsx(n.code,{children:`name`}),` to `,c.jsx(n.code,{children:`'groq'`}),`), and returns a `,c.jsx(n.code,{children:`LanguageModel`}),` factory delegating to `,c.jsx(n.code,{children:`.chat(modelId)`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Lazily loads `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` using dynamic `,c.jsx(n.code,{children:`import()`}),`, keeping it an optional peer dependency until actually invoked.`]}),`
`,c.jsxs(n.li,{children:[`Extracts `,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, and `,c.jsx(n.code,{children:`headers`}),` from `,c.jsx(n.code,{children:`options`}),` via `,c.jsx(n.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Sets the provider identifier `,c.jsx(n.code,{children:`name: 'groq'`}),` and defaults `,c.jsx(n.code,{children:`baseURL`}),` to `,c.jsx(n.code,{children:`https://api.groq.com/openai/v1`}),` when omitted or empty.`]}),`
`,c.jsxs(n.li,{children:[`Uses `,c.jsx(n.code,{children:`options.key`}),` when explicitly provided; otherwise lazily resolves `,c.jsx(n.code,{children:`process.env.GROQ_API_KEY`}),` (trimmed, SSR-safe) and throws an explicit error when missing — never falling back to `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Returns an `,c.jsx(n.code,{children:`AiProviderFactory`}),` that creates models via `,c.jsx(n.code,{children:`provider.chat(modelId)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`If `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` cannot be loaded, reports the failure through `,c.jsx(n.code,{children:`ErrorCenter`}),` and throws `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(n.code,{children:`code: 'sdkUnavailable'`}),`) with an installation hint, keeping the original error as `,c.jsx(n.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Groq API key (lazily resolved from `,c.jsx(n.code,{children:`GROQ_API_KEY`}),` when omitted).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Optional custom Groq-compatible API base URL (defaults to `,c.jsx(n.code,{children:`https://api.groq.com/openai/v1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Optional custom HTTP headers.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized Groq provider factory.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderGroq } from '@dxtmisha/ai'

const factory = await aiProviderGroq({
  key: process.env.GROQ_API_KEY
})

const model = factory('llama-3.3-70b-versatile')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};