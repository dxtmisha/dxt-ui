import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Functions/aiProviderAntigravity - Google Antigravity CLI Provider Factory`}),`
`,c.jsx(n.h1,{id:`aiproviderantigravity`,children:c.jsx(n.code,{children:`aiProviderAntigravity`})}),`
`,c.jsxs(n.p,{children:[`Lazy provider wrapper for `,c.jsxs(n.strong,{children:[`Google Antigravity CLI (`,c.jsx(n.code,{children:`agy`}),`)`]}),`. Initializes `,c.jsx(n.code,{children:`AiAntigravityCLI`}),` with `,c.jsx(n.code,{children:`options?.options?.providerOptions`}),` and returns its `,c.jsx(n.strong,{children:`Vercel AI SDK v4`}),` provider factory (`,c.jsx(n.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Instantiates `,c.jsx(n.code,{children:`new AiAntigravityCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Calls `,c.jsx(n.code,{children:`.createFactory()`}),` to return a callable `,c.jsx(n.code,{children:`AiProviderFactory`}),` backed by the local `,c.jsx(n.code,{children:`agy`}),` CLI process.`]}),`
`,c.jsxs(n.li,{children:[`Works out of the box with `,c.jsx(n.code,{children:`AiConfig`}),` / `,c.jsx(n.code,{children:`AiSingle`}),` (as a custom provider function or built-in `,c.jsx(n.code,{children:`'antigravity'`}),` provider) without requiring any external SDK package or API key.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiOptions`}),` — Additional generation options:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiAntigravityCliOptions`}),` — Options forwarded to `,c.jsx(n.code,{children:`AiAntigravityCLI`}),` (e.g. `,c.jsx(n.code,{children:`binary`}),`, `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`timeout`}),`, `,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`extraArgs`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized Antigravity CLI provider factory.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderAntigravity } from '@dxtmisha/ai'

const factory = await aiProviderAntigravity({
  options: {
    providerOptions: {
      cwd: '/path/to/workspace',
      timeout: 60_000
    }
  }
})

const model = factory('gemini-2.5-pro')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};