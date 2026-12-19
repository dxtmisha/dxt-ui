import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Functions/aiProviderCursorCli - Cursor Agent CLI Provider Factory`}),`
`,c.jsx(n.h1,{id:`aiprovidercursorcli`,children:c.jsx(n.code,{children:`aiProviderCursorCli`})}),`
`,c.jsxs(n.p,{children:[`Lazy provider wrapper for `,c.jsxs(n.strong,{children:[`Cursor Agent CLI (`,c.jsx(n.code,{children:`agent`}),`)`]}),`. Initializes `,c.jsx(n.code,{children:`AiCursorCLI`}),` with `,c.jsx(n.code,{children:`options?.options?.providerOptions`}),` and returns its `,c.jsx(n.strong,{children:`Vercel AI SDK v4`}),` provider factory (`,c.jsx(n.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Instantiates `,c.jsx(n.code,{children:`new AiCursorCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Calls `,c.jsx(n.code,{children:`.createFactory()`}),`, lazily verifying `,c.jsx(n.code,{children:`node:child_process`}),` (`,c.jsx(n.code,{children:`spawn`}),`) availability and returning a callable `,c.jsx(n.code,{children:`AiProviderFactory`}),` backed by the local `,c.jsx(n.code,{children:`agent`}),` CLI process (`,c.jsx(n.code,{children:`--output-format json`}),` for non-streaming calls and `,c.jsx(n.code,{children:`--output-format stream-json --stream-partial-output`}),` for token-level NDJSON streaming).`]}),`
`,c.jsxs(n.li,{children:[`Registers directly with `,c.jsx(n.code,{children:`AiProviders`}),` (e.g., `,c.jsx(n.code,{children:`AiProviders.add('cursor-cli', aiProviderCursorCli)`}),`) for use with `,c.jsx(n.code,{children:`AiSingle`}),` / `,c.jsx(n.code,{children:`AiChat`}),` or can be called standalone with `,c.jsx(n.code,{children:`generateText()`}),` / `,c.jsx(n.code,{children:`streamText()`}),`, without requiring an external SDK package or API key.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — Additional generation options:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — Provider-specific options containing the `,c.jsx(n.code,{children:`cursorCli`}),` configuration object:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command?: string`}),` — CLI executable name or path (defaults to `,c.jsx(n.code,{children:`'agent'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cwd?: string`}),` — Working directory for spawning the CLI process.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`args?: string[]`}),` — Additional CLI arguments forwarded to `,c.jsx(n.code,{children:`agent`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`env?: Record<string, string>`}),` — Custom environment variables merged with `,c.jsx(n.code,{children:`process.env`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeoutMs?: number`}),` — Execution timeout in milliseconds (positive finite value).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized Cursor Agent CLI provider factory.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderCursorCli } from '@dxtmisha/ai'

// Direct provider factory initialization
const factory = await aiProviderCursorCli({
  options: {
    providerOptions: {
      cursorCli: {
        cwd: '/path/to/workspace',
        args: ['--mode', 'ask'],
        timeoutMs: 60_000
      }
    }
  }
})

const model = factory('gpt-5')

// Registration with AiProviders and Ai client
AiProviders.add('cursor-cli', aiProviderCursorCli)

const ai = new AiSingle({
  provider: 'cursor-cli',
  model: 'gpt-5',
  options: {
    providerOptions: {
      cursorCli: {
        cwd: process.cwd(),
        timeoutMs: 60_000
      }
    }
  }
})

const reply = await ai.generate('Summarize repository architecture.', false)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};