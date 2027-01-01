import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/aiProviderOpenRouter - OpenRouter Provider Factory`}),`
`,c.jsx(n.h1,{id:`aiprovideropenrouter`,children:c.jsx(n.code,{children:`aiProviderOpenRouter`})}),`
`,c.jsxs(n.p,{children:[`Lazy provider wrapper for `,c.jsx(n.strong,{children:`OpenRouter`}),` via the `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` Chat Completions API. Dynamically imports `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` at runtime, initializes `,c.jsx(n.code,{children:`createOpenAI`}),` with `,c.jsx(n.code,{children:`name: 'openrouter'`}),` and the OpenRouter base URL, isolates API key resolution strictly to `,c.jsx(n.code,{children:`OPENROUTER_API_KEY`}),`, and returns a `,c.jsx(n.code,{children:`LanguageModel`}),` factory backed by `,c.jsx(n.code,{children:`provider.chat(modelId)`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Lazily loads `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` using dynamic `,c.jsx(n.code,{children:`import()`}),`, keeping it an optional peer dependency until actually invoked.`]}),`
`,c.jsxs(n.li,{children:[`Extracts `,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, and cloned `,c.jsx(n.code,{children:`headers`}),` from `,c.jsx(n.code,{children:`options`}),` via `,c.jsx(n.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Configures `,c.jsx(n.code,{children:`createOpenAI(...)`}),` with `,c.jsx(n.code,{children:`name: 'openrouter'`}),` and defaults `,c.jsx(n.code,{children:`baseURL`}),` to `,c.jsx(n.code,{children:`'https://openrouter.ai/api/v1'`}),` when omitted or empty.`]}),`
`,c.jsxs(n.li,{children:[`When `,c.jsx(n.code,{children:`options.key`}),` is omitted or empty, passes an SSR-safe lazy `,c.jsx(n.code,{children:`apiKey`}),` resolver that reads and trims `,c.jsx(n.code,{children:`process.env.OPENROUTER_API_KEY`}),` and throws a clear error if missing — `,c.jsxs(n.strong,{children:[`never falling back to `,c.jsx(n.code,{children:`OPENAI_API_KEY`})]}),`.`]}),`
`,c.jsxs(n.li,{children:[`Returns `,c.jsx(n.code,{children:`(modelId: string) => provider.chat(modelId)`}),` so requests target OpenRouter's Chat Completions endpoint.`]}),`
`,c.jsxs(n.li,{children:[`If `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` cannot be loaded, reports the failure through `,c.jsx(n.code,{children:`ErrorCenter`}),` and throws `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(n.code,{children:`code: 'sdkUnavailable'`}),`) with an installation hint, keeping the original error as `,c.jsx(n.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — OpenRouter API key (lazily falls back to `,c.jsx(n.code,{children:`OPENROUTER_API_KEY`}),` when omitted).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Optional custom OpenRouter-compatible API base URL (defaults to `,c.jsx(n.code,{children:`'https://openrouter.ai/api/v1'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Optional custom HTTP headers (e.g. `,c.jsx(n.code,{children:`HTTP-Referer`}),`, `,c.jsx(n.code,{children:`X-Title`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized OpenRouter provider factory.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderOpenRouter } from '@dxtmisha/ai'

const factory = await aiProviderOpenRouter({
  key: process.env.OPENROUTER_API_KEY,
  headers: {
    'HTTP-Referer': 'https://example.com',
    'X-Title': 'My App'
  }
})

const model = factory('anthropic/claude-sonnet-4')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};