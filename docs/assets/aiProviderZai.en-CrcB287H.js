import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/aiProviderZai - Z.ai Provider Factory`}),`
`,c.jsx(n.h1,{id:`aiproviderzai`,children:c.jsx(n.code,{children:`aiProviderZai`})}),`
`,c.jsxs(n.p,{children:[`Lazy provider wrapper for `,c.jsx(n.strong,{children:`Z.ai (GLM / Zhipu)`}),` via `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` Chat Completions API. Dynamically imports `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` at runtime, configures `,c.jsx(n.code,{children:`createOpenAI`}),` with `,c.jsx(n.code,{children:`name: 'zai'`}),` and the Z.ai base URL, isolates API key resolution to `,c.jsx(n.code,{children:`ZAI_API_KEY`}),` or `,c.jsx(n.code,{children:`ZHIPU_API_KEY`}),` (never falling back to `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),`), and returns a `,c.jsx(n.code,{children:`LanguageModel`}),` factory routed through `,c.jsx(n.code,{children:`.chat(modelId)`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Lazily loads `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` using dynamic `,c.jsx(n.code,{children:`import()`}),`, keeping it an optional peer dependency until actually invoked.`]}),`
`,c.jsxs(n.li,{children:[`Extracts `,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, and `,c.jsx(n.code,{children:`headers`}),` from `,c.jsx(n.code,{children:`options`}),` via `,c.jsx(n.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Initializes `,c.jsx(n.code,{children:`createOpenAI(...)`}),` with `,c.jsx(n.code,{children:`name: 'zai'`}),` and defaults `,c.jsx(n.code,{children:`baseURL`}),` to `,c.jsx(n.code,{children:`'https://api.z.ai/api/paas/v4'`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Uses `,c.jsx(n.code,{children:`options.key`}),` when provided; otherwise passes an SSR-safe lazy resolver that reads and trims `,c.jsx(n.code,{children:`process.env.ZAI_API_KEY`}),` (falling back to `,c.jsx(n.code,{children:`process.env.ZHIPU_API_KEY`}),`) and throws a clear error when neither is set, preventing accidental `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),` fallback.`]}),`
`,c.jsxs(n.li,{children:[`Returns an `,c.jsx(n.code,{children:`AiProviderFactory`}),` delegating every `,c.jsx(n.code,{children:`modelId`}),` to `,c.jsx(n.code,{children:`provider.chat(modelId)`}),` (Chat Completions API).`]}),`
`,c.jsxs(n.li,{children:[`If `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` cannot be loaded, reports the failure through `,c.jsx(n.code,{children:`ErrorCenter`}),` and throws `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(n.code,{children:`code: 'sdkUnavailable'`}),`) with an installation hint, keeping the original error as `,c.jsx(n.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Z.ai API key (falls back to `,c.jsx(n.code,{children:`ZAI_API_KEY`}),`, then `,c.jsx(n.code,{children:`ZHIPU_API_KEY`}),` when omitted or empty; throws an error if none is set).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Optional custom Z.ai / Zhipu OpenAI-compatible API base URL (defaults to `,c.jsx(n.code,{children:`'https://api.z.ai/api/paas/v4'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Optional custom HTTP headers.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized Z.ai provider factory.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderZai } from '@dxtmisha/ai'

// Explicit key with default Z.ai base URL
const factory = await aiProviderZai({
  key: process.env.ZAI_API_KEY
})

const mainModel = factory('glm-4.5')
const airModel = factory('glm-4.5-air')

// Or resolve ZAI_API_KEY / ZHIPU_API_KEY automatically from the environment
const envFactory = await aiProviderZai({
  baseURL: 'https://open.bigmodel.cn/api/paas/v4'
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};