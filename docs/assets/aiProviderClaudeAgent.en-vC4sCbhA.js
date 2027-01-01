import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/aiProviderClaudeAgent - Claude Agent SDK Provider Factory`}),`
`,c.jsx(t.h1,{id:`aiproviderclaudeagent`,children:c.jsx(t.code,{children:`aiProviderClaudeAgent`})}),`
`,c.jsxs(t.p,{children:[`Lazy provider wrapper for `,c.jsx(t.strong,{children:`Claude Agent SDK`}),` (`,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),`). Instantiates `,c.jsx(t.code,{children:`AiClaudeAgent`}),` with `,c.jsx(t.code,{children:`AiConfigOptions`}),` and returns its `,c.jsx(t.strong,{children:`Vercel AI SDK v4`}),` provider factory (`,c.jsx(t.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Creates an isolated `,c.jsx(t.code,{children:`AiClaudeAgent(options)`}),` instance per invocation and delegates to `,c.jsx(t.code,{children:`createFactory()`}),`, ensuring zero shared mutable state across calls or SSR requests.`]}),`
`,c.jsxs(t.li,{children:[`Lazily loads `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` using dynamic `,c.jsx(t.code,{children:`import()`}),`, keeping it an optional peer dependency until actually invoked.`]}),`
`,c.jsxs(t.li,{children:[`Validates the exported `,c.jsx(t.code,{children:`query`}),` function (routing invalid or missing exports through `,c.jsx(t.code,{children:`ErrorCenter`}),`) and returns a callable `,c.jsx(t.code,{children:`AiProviderFactory`}),` supporting both `,c.jsx(t.code,{children:`doGenerate()`}),` and `,c.jsx(t.code,{children:`doStream()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Maps `,c.jsx(t.code,{children:`options.key`}),` (or `,c.jsx(t.code,{children:`options.providerOptions.claudeAgent.apiKey`}),`) to `,c.jsx(t.code,{children:`env.ANTHROPIC_API_KEY`}),`, safely merges `,c.jsx(t.code,{children:`providerOptions.claudeAgent`}),` with per-call overrides, and strips prototype-polluting keys from custom `,c.jsx(t.code,{children:`env`}),` maps.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Optional Anthropic API key forwarded to `,c.jsx(t.code,{children:`env.ANTHROPIC_API_KEY`}),` (falls back to `,c.jsx(t.code,{children:`process.env.ANTHROPIC_API_KEY`}),` when omitted).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — Optional call settings, including `,c.jsx(t.code,{children:`providerOptions.claudeAgent`}),` (`,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`env`}),`, `,c.jsx(t.code,{children:`permissionMode`}),`, `,c.jsx(t.code,{children:`allowDangerouslySkipPermissions`}),`, `,c.jsx(t.code,{children:`maxTurns`}),`, `,c.jsx(t.code,{children:`allowedTools`}),`, `,c.jsx(t.code,{children:`disallowedTools`}),`, etc.).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized Claude Agent SDK provider factory (`,c.jsx(t.code,{children:`(modelId: string) => LanguageModel`}),`).`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeAgent } from '@dxtmisha/ai'

// Direct factory usage
const factory = await aiProviderClaudeAgent({
  key: process.env.ANTHROPIC_API_KEY,
  options: {
    providerOptions: {
      claudeAgent: {
        cwd: process.cwd(),
        permissionMode: 'acceptEdits',
        maxTurns: 5
      }
    }
  }
})

const model = factory('claude-sonnet-4-5')

// Registering as a lazy provider in AiProviders
AiProviders.add('claude-agent', aiProviderClaudeAgent)

const ai = new AiSingle({
  provider: 'claude-agent',
  key: process.env.ANTHROPIC_API_KEY,
  model: 'claude-sonnet-4-5'
})

const reply = await ai.generate('Inspect repository structure.')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};