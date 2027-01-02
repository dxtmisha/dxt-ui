import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/aiProviderQwen - Qwen Provider Factory`}),`
`,c.jsx(t.h1,{id:`aiproviderqwen`,children:c.jsx(t.code,{children:`aiProviderQwen`})}),`
`,c.jsxs(t.p,{children:[`Lazy provider wrapper for `,c.jsx(t.strong,{children:`Qwen (Alibaba Cloud DashScope)`}),` via `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` Chat Completions API. Dynamically imports `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` at runtime, configures `,c.jsx(t.code,{children:`createOpenAI`}),` with `,c.jsx(t.code,{children:`name: 'qwen'`}),` and the DashScope OpenAI-compatible base URL, isolates API key resolution to `,c.jsx(t.code,{children:`DASHSCOPE_API_KEY`}),` / `,c.jsx(t.code,{children:`QWEN_API_KEY`}),` (never falling back to `,c.jsx(t.code,{children:`OPENAI_API_KEY`}),`), and returns a `,c.jsx(t.code,{children:`LanguageModel`}),` factory routed through `,c.jsx(t.code,{children:`.chat(modelId)`}),`.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Lazily loads `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` using dynamic `,c.jsx(t.code,{children:`import()`}),`, keeping it an optional peer dependency until actually invoked.`]}),`
`,c.jsxs(t.li,{children:[`Extracts `,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, and `,c.jsx(t.code,{children:`headers`}),` from `,c.jsx(t.code,{children:`options`}),` via `,c.jsx(t.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Initializes `,c.jsx(t.code,{children:`createOpenAI(...)`}),` with `,c.jsx(t.code,{children:`name: 'qwen'`}),` and defaults `,c.jsx(t.code,{children:`baseURL`}),` to `,c.jsx(t.code,{children:`'https://dashscope-intl.aliyuncs.com/compatible-mode/v1'`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Uses `,c.jsx(t.code,{children:`options.key`}),` when provided; otherwise passes an SSR-safe lazy resolver that reads and trims `,c.jsx(t.code,{children:`process.env.DASHSCOPE_API_KEY`}),` (falling back to `,c.jsx(t.code,{children:`process.env.QWEN_API_KEY`}),`) and throws a clear error when missing, preventing accidental `,c.jsx(t.code,{children:`OPENAI_API_KEY`}),` fallback.`]}),`
`,c.jsxs(t.li,{children:[`Returns an `,c.jsx(t.code,{children:`AiProviderFactory`}),` delegating every `,c.jsx(t.code,{children:`modelId`}),` to `,c.jsx(t.code,{children:`provider.chat(modelId)`}),` (Chat Completions API).`]}),`
`,c.jsxs(t.li,{children:[`If `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` cannot be loaded, reports the failure through `,c.jsx(t.code,{children:`ErrorCenter`}),` and throws `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),`) with an installation hint, keeping the original error as `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Qwen (DashScope) API key (falls back to `,c.jsx(t.code,{children:`DASHSCOPE_API_KEY`}),`, then `,c.jsx(t.code,{children:`QWEN_API_KEY`}),` when omitted or empty; throws an error if none is set).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Optional custom DashScope/Qwen-compatible API base URL (defaults to `,c.jsx(t.code,{children:`'https://dashscope-intl.aliyuncs.com/compatible-mode/v1'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Optional custom HTTP headers.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized Qwen provider factory.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderQwen } from '@dxtmisha/ai'

// Explicit key with default international DashScope base URL
const factory = await aiProviderQwen({
  key: process.env.DASHSCOPE_API_KEY
})

const plusModel = factory('qwen-plus')
const maxModel = factory('qwen-max')

// Or resolve DASHSCOPE_API_KEY / QWEN_API_KEY automatically from the environment
const envFactory = await aiProviderQwen()

// Mainland China DashScope endpoint override
const cnFactory = await aiProviderQwen({
  baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1'
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};