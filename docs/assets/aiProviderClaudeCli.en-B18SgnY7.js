import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/aiProviderClaudeCli - Claude Code CLI Provider Factory`}),`
`,c.jsx(t.h1,{id:`aiproviderclaudecli`,children:c.jsx(t.code,{children:`aiProviderClaudeCli`})}),`
`,c.jsxs(t.p,{children:[`Lazy provider wrapper for `,c.jsxs(t.strong,{children:[`Claude Code CLI (`,c.jsx(t.code,{children:`claude`}),`)`]}),`. Initializes `,c.jsx(t.code,{children:`AiClaudeCLI`}),` with `,c.jsx(t.code,{children:`options?.options?.providerOptions`}),` and returns its `,c.jsx(t.strong,{children:`Vercel AI SDK v4`}),` provider factory (`,c.jsx(t.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Instantiates `,c.jsx(t.code,{children:`new AiClaudeCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Calls `,c.jsx(t.code,{children:`.createFactory()`}),`, lazily verifying `,c.jsx(t.code,{children:`node:child_process`}),` (`,c.jsx(t.code,{children:`spawn`}),`) availability and returning a callable `,c.jsx(t.code,{children:`AiProviderFactory`}),` backed by the local `,c.jsx(t.code,{children:`claude`}),` CLI process (`,c.jsx(t.code,{children:`--output-format json`}),` for non-streaming calls and `,c.jsx(t.code,{children:`--output-format stream-json --verbose --include-partial-messages`}),` for token-level NDJSON streaming).`]}),`
`,c.jsxs(t.li,{children:[`Registers directly with `,c.jsx(t.code,{children:`AiProviders`}),` (e.g., `,c.jsx(t.code,{children:`AiProviders.add('claude-cli', aiProviderClaudeCli)`}),`) for use with `,c.jsx(t.code,{children:`AiSingle`}),` / `,c.jsx(t.code,{children:`AiChat`}),` or can be called standalone with `,c.jsx(t.code,{children:`generateText()`}),` / `,c.jsx(t.code,{children:`streamText()`}),`, without requiring an external SDK package or API key.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — Additional generation options:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — Provider-specific options containing the `,c.jsx(t.code,{children:`claudeCli`}),` configuration object:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command?: string`}),` — CLI executable name or path (defaults to `,c.jsx(t.code,{children:`'claude'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cwd?: string`}),` — Working directory for spawning the CLI process.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`args?: string[]`}),` — Additional CLI arguments forwarded to `,c.jsx(t.code,{children:`claude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`env?: Record<string, string>`}),` — Custom environment variables merged with `,c.jsx(t.code,{children:`process.env`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeoutMs?: number`}),` — Execution timeout in milliseconds (positive finite value).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized Claude Code CLI provider factory.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeCli } from '@dxtmisha/ai'

// Direct provider factory initialization
const factory = await aiProviderClaudeCli({
  options: {
    providerOptions: {
      claudeCli: {
        cwd: '/path/to/workspace',
        args: ['--permission-mode', 'plan'],
        timeoutMs: 60_000
      }
    }
  }
})

const model = factory('claude-sonnet-4-5')

// Registration with AiProviders and Ai client
AiProviders.add('claude-cli', aiProviderClaudeCli)

const ai = new AiSingle({
  provider: 'claude-cli',
  model: 'claude-sonnet-4-5',
  options: {
    providerOptions: {
      claudeCli: {
        cwd: process.cwd(),
        timeoutMs: 60_000
      }
    }
  }
})

const reply = await ai.generate('Summarize repository architecture.', false)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};