import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/aiProviderOpenRouter - OpenRouter Provider Factory`}),`
`,c.jsx(t.h1,{id:`aiprovideropenrouter`,children:c.jsx(t.code,{children:`aiProviderOpenRouter`})}),`
`,c.jsxs(t.p,{children:[`Lazy provider wrapper for `,c.jsx(t.strong,{children:`OpenRouter`}),` via the `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` Chat Completions API. Dynamically imports `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` at runtime, initializes `,c.jsx(t.code,{children:`createOpenAI`}),` with `,c.jsx(t.code,{children:`name: 'openrouter'`}),` and the OpenRouter base URL, isolates API key resolution strictly to `,c.jsx(t.code,{children:`OPENROUTER_API_KEY`}),`, and returns a `,c.jsx(t.code,{children:`LanguageModel`}),` factory backed by `,c.jsx(t.code,{children:`provider.chat(modelId)`}),`.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Lazily loads `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` using dynamic `,c.jsx(t.code,{children:`import()`}),`, keeping it an optional peer dependency until actually invoked.`]}),`
`,c.jsxs(t.li,{children:[`Extracts `,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, and cloned `,c.jsx(t.code,{children:`headers`}),` from `,c.jsx(t.code,{children:`options`}),` via `,c.jsx(t.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Configures `,c.jsx(t.code,{children:`createOpenAI(...)`}),` with `,c.jsx(t.code,{children:`name: 'openrouter'`}),` and defaults `,c.jsx(t.code,{children:`baseURL`}),` to `,c.jsx(t.code,{children:`'https://openrouter.ai/api/v1'`}),` when omitted or empty.`]}),`
`,c.jsxs(t.li,{children:[`When `,c.jsx(t.code,{children:`options.key`}),` is omitted or empty, passes an SSR-safe lazy `,c.jsx(t.code,{children:`apiKey`}),` resolver that reads and trims `,c.jsx(t.code,{children:`process.env.OPENROUTER_API_KEY`}),` and throws a clear error if missing — `,c.jsxs(t.strong,{children:[`never falling back to `,c.jsx(t.code,{children:`OPENAI_API_KEY`})]}),`.`]}),`
`,c.jsxs(t.li,{children:[`Returns `,c.jsx(t.code,{children:`(modelId: string) => provider.chat(modelId)`}),` so requests target OpenRouter's Chat Completions endpoint.`]}),`
`,c.jsxs(t.li,{children:[`If `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` cannot be loaded, reports the failure through `,c.jsx(t.code,{children:`ErrorCenter`}),` and throws `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),`) with an installation hint, keeping the original error as `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — OpenRouter API key (lazily falls back to `,c.jsx(t.code,{children:`OPENROUTER_API_KEY`}),` when omitted).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Optional custom OpenRouter-compatible API base URL (defaults to `,c.jsx(t.code,{children:`'https://openrouter.ai/api/v1'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Optional custom HTTP headers (e.g. `,c.jsx(t.code,{children:`HTTP-Referer`}),`, `,c.jsx(t.code,{children:`X-Title`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized OpenRouter provider factory.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderOpenRouter } from '@dxtmisha/ai'

const factory = await aiProviderOpenRouter({
  key: process.env.OPENROUTER_API_KEY,
  headers: {
    'HTTP-Referer': 'https://example.com',
    'X-Title': 'My App'
  }
})

const model = factory('anthropic/claude-sonnet-4')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};