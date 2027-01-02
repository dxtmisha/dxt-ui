import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/aiProviderAntigravity - Google Antigravity CLI Provider Factory`}),`
`,c.jsx(t.h1,{id:`aiproviderantigravity`,children:c.jsx(t.code,{children:`aiProviderAntigravity`})}),`
`,c.jsxs(t.p,{children:[`Lazy provider wrapper for `,c.jsxs(t.strong,{children:[`Google Antigravity CLI (`,c.jsx(t.code,{children:`agy`}),`)`]}),`. Initializes `,c.jsx(t.code,{children:`AiAntigravityCLI`}),` with `,c.jsx(t.code,{children:`options?.options?.providerOptions`}),` and returns its `,c.jsx(t.strong,{children:`Vercel AI SDK v4`}),` provider factory (`,c.jsx(t.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Instantiates `,c.jsx(t.code,{children:`new AiAntigravityCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Calls `,c.jsx(t.code,{children:`.createFactory()`}),` to return a callable `,c.jsx(t.code,{children:`AiProviderFactory`}),` backed by the local `,c.jsx(t.code,{children:`agy`}),` CLI process.`]}),`
`,c.jsxs(t.li,{children:[`Works out of the box with `,c.jsx(t.code,{children:`AiConfig`}),` / `,c.jsx(t.code,{children:`AiSingle`}),` (as a custom provider function or built-in `,c.jsx(t.code,{children:`'antigravity'`}),` provider) without requiring any external SDK package or API key.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiOptions`}),` — Additional generation options:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiAntigravityCliOptions`}),` — Options forwarded to `,c.jsx(t.code,{children:`AiAntigravityCLI`}),` (e.g. `,c.jsx(t.code,{children:`binary`}),`, `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`timeout`}),`, `,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`extraArgs`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized Antigravity CLI provider factory.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderAntigravity } from '@dxtmisha/ai'

const factory = await aiProviderAntigravity({
  options: {
    providerOptions: {
      cwd: '/path/to/workspace',
      timeout: 60_000
    }
  }
})

const model = factory('gemini-2.5-pro')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};