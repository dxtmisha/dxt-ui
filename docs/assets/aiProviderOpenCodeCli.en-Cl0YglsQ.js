import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/aiProviderOpenCodeCli - OpenCode CLI Provider Factory`}),`
`,c.jsx(t.h1,{id:`aiprovideropencodecli`,children:c.jsx(t.code,{children:`aiProviderOpenCodeCli`})}),`
`,c.jsxs(t.p,{children:[`Lazy provider wrapper for `,c.jsxs(t.strong,{children:[`OpenCode CLI (`,c.jsx(t.code,{children:`opencode`}),`)`]}),`. Initializes `,c.jsx(t.code,{children:`AiOpenCodeCLI`}),` with `,c.jsx(t.code,{children:`options?.options?.providerOptions`}),` and returns its `,c.jsx(t.strong,{children:`Vercel AI SDK v4`}),` provider factory (`,c.jsx(t.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Instantiates `,c.jsx(t.code,{children:`new AiOpenCodeCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Calls `,c.jsx(t.code,{children:`.createFactory()`}),`, which lazily verifies `,c.jsx(t.code,{children:`node:child_process`}),` availability and returns a callable `,c.jsx(t.code,{children:`AiProviderFactory`}),` backed by the local `,c.jsx(t.code,{children:`opencode run --format json`}),` CLI process.`]}),`
`,c.jsxs(t.li,{children:[`Works seamlessly with `,c.jsx(t.code,{children:`AiProviders.add('opencode-cli', aiProviderOpenCodeCli)`}),` and `,c.jsx(t.code,{children:`AiSingle`}),` / `,c.jsx(t.code,{children:`AiChat`}),` clients, or directly with Vercel AI SDK functions (`,c.jsx(t.code,{children:`generateText`}),`, `,c.jsx(t.code,{children:`streamText`}),`), without requiring an external SDK package or API key.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — Additional generation and provider options:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — Provider-specific options forwarded to `,c.jsx(t.code,{children:`AiOpenCodeCLI`}),` under the `,c.jsx(t.code,{children:`openCodeCli`}),` key:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command?: string`}),` — CLI executable name or path (defaults to `,c.jsx(t.code,{children:`'opencode'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cwd?: string`}),` — Working directory for spawning the CLI process.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`args?: string[]`}),` — Additional CLI arguments appended before `,c.jsx(t.code,{children:`-- <prompt>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`env?: Record<string, string>`}),` — Additional environment variables merged with `,c.jsx(t.code,{children:`process.env`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeoutMs?: number`}),` — Optional process execution timeout in milliseconds (positive finite number).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized OpenCode CLI provider factory.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderOpenCodeCli } from '@dxtmisha/ai'

// Direct usage with Vercel AI SDK
const factory = await aiProviderOpenCodeCli({
  options: {
    providerOptions: {
      openCodeCli: {
        cwd: '/path/to/workspace',
        args: ['--agent', 'plan'],
        timeoutMs: 60_000
      }
    }
  }
})

const model = factory('anthropic/claude-sonnet-4-5')

// Registration with AiProviders and Ai client
AiProviders.add('opencode-cli', aiProviderOpenCodeCli)

const ai = new AiSingle({
  provider: 'opencode-cli',
  model: 'anthropic/claude-sonnet-4-5',
  options: {
    providerOptions: {
      openCodeCli: { cwd: process.cwd() }
    }
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};