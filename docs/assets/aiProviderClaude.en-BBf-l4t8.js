import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/aiProviderClaude - Anthropic Claude Provider Factory`}),`
`,c.jsx(t.h1,{id:`aiproviderclaude`,children:c.jsx(t.code,{children:`aiProviderClaude`})}),`
`,c.jsxs(t.p,{children:[`Lazy provider wrapper for `,c.jsx(t.strong,{children:`Anthropic (Claude)`}),` via `,c.jsx(t.code,{children:`@ai-sdk/anthropic`}),`. Dynamically imports `,c.jsx(t.code,{children:`@ai-sdk/anthropic`}),` at runtime and initializes `,c.jsx(t.code,{children:`createAnthropic`}),` with normalized settings extracted by `,c.jsx(t.code,{children:`toAiProviderSettings`}),`.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Lazily loads `,c.jsx(t.code,{children:`@ai-sdk/anthropic`}),` using dynamic `,c.jsx(t.code,{children:`import()`}),`, keeping it an optional peer dependency until actually invoked.`]}),`
`,c.jsxs(t.li,{children:[`Extracts `,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, and `,c.jsx(t.code,{children:`headers`}),` from `,c.jsx(t.code,{children:`options`}),` via `,c.jsx(t.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Initializes and returns the `,c.jsx(t.code,{children:`AiProviderFactory`}),` created by `,c.jsx(t.code,{children:`createAnthropic(...)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`If `,c.jsx(t.code,{children:`@ai-sdk/anthropic`}),` cannot be loaded, reports the failure through `,c.jsx(t.code,{children:`ErrorCenter`}),` and throws `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),`) with an installation hint, keeping the original error as `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Anthropic API key (falls back to `,c.jsx(t.code,{children:`ANTHROPIC_API_KEY`}),` when omitted).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Optional custom Anthropic API base URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Optional custom HTTP headers.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized Anthropic provider factory.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderClaude } from '@dxtmisha/ai'

const factory = await aiProviderClaude({
  key: process.env.ANTHROPIC_API_KEY,
  headers: { 'anthropic-beta': 'prompt-caching-2024-07-31' }
})

const model = factory('claude-sonnet-4-5')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};