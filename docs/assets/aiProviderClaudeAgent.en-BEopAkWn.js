import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Functions/aiProviderClaudeAgent - Claude Agent SDK Provider Factory`}),`
`,c.jsx(n.h1,{id:`aiproviderclaudeagent`,children:c.jsx(n.code,{children:`aiProviderClaudeAgent`})}),`
`,c.jsxs(n.p,{children:[`Lazy provider wrapper for `,c.jsx(n.strong,{children:`Claude Agent SDK`}),` (`,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),`). Instantiates `,c.jsx(n.code,{children:`AiClaudeAgent`}),` with `,c.jsx(n.code,{children:`AiConfigOptions`}),` and returns its `,c.jsx(n.strong,{children:`Vercel AI SDK v4`}),` provider factory (`,c.jsx(n.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Creates an isolated `,c.jsx(n.code,{children:`AiClaudeAgent(options)`}),` instance per invocation and delegates to `,c.jsx(n.code,{children:`createFactory()`}),`, ensuring zero shared mutable state across calls or SSR requests.`]}),`
`,c.jsxs(n.li,{children:[`Lazily loads `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` using dynamic `,c.jsx(n.code,{children:`import()`}),`, keeping it an optional peer dependency until actually invoked.`]}),`
`,c.jsxs(n.li,{children:[`Validates the exported `,c.jsx(n.code,{children:`query`}),` function (routing invalid or missing exports through `,c.jsx(n.code,{children:`ErrorCenter`}),`) and returns a callable `,c.jsx(n.code,{children:`AiProviderFactory`}),` supporting both `,c.jsx(n.code,{children:`doGenerate()`}),` and `,c.jsx(n.code,{children:`doStream()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Maps `,c.jsx(n.code,{children:`options.key`}),` (or `,c.jsx(n.code,{children:`options.providerOptions.claudeAgent.apiKey`}),`) to `,c.jsx(n.code,{children:`env.ANTHROPIC_API_KEY`}),`, safely merges `,c.jsx(n.code,{children:`providerOptions.claudeAgent`}),` with per-call overrides, and strips prototype-polluting keys from custom `,c.jsx(n.code,{children:`env`}),` maps.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Optional client configuration options:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Optional Anthropic API key forwarded to `,c.jsx(n.code,{children:`env.ANTHROPIC_API_KEY`}),` (falls back to `,c.jsx(n.code,{children:`process.env.ANTHROPIC_API_KEY`}),` when omitted).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — Optional call settings, including `,c.jsx(n.code,{children:`providerOptions.claudeAgent`}),` (`,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`env`}),`, `,c.jsx(n.code,{children:`permissionMode`}),`, `,c.jsx(n.code,{children:`allowDangerouslySkipPermissions`}),`, `,c.jsx(n.code,{children:`maxTurns`}),`, `,c.jsx(n.code,{children:`allowedTools`}),`, `,c.jsx(n.code,{children:`disallowedTools`}),`, etc.).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise resolving to the initialized Claude Agent SDK provider factory (`,c.jsx(n.code,{children:`(modelId: string) => LanguageModel`}),`).`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeAgent } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};