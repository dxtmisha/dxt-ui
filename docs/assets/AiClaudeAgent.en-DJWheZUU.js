import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiClaudeAgent - Claude Agent SDK Provider Orchestrator`}),`
`,c.jsx(t.h1,{id:`aiclaudeagent-class`,children:`AiClaudeAgent Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiClaudeAgent`}),` class integrates `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` with the Vercel AI SDK v4 (`,c.jsx(t.code,{children:`LanguageModel`}),`) contract. It lazily imports the optional SDK peer dependency and supports both `,c.jsx(t.code,{children:`doGenerate()`}),` and `,c.jsx(t.code,{children:`doStream()`}),` through the SDK `,c.jsx(t.code,{children:`query()`}),` async iterator.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Optional SDK Import`}),` — dynamically imports `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` on first use, deduplicates concurrent imports, validates the `,c.jsx(t.code,{children:`query`}),` export, and routes missing/invalid exports to `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Non-Destructive Options & Safe Environment Merging`}),` — merges base `,c.jsx(t.code,{children:`config.options.providerOptions.claudeAgent`}),` with per-call `,c.jsx(t.code,{children:`callOptions.providerOptions.claudeAgent`}),` (skipping `,c.jsx(t.code,{children:`undefined`}),` overrides), deep-merges sanitized `,c.jsx(t.code,{children:`env`}),` maps (blocking `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`), and maps `,c.jsx(t.code,{children:`apiKey`}),` exclusively to `,c.jsx(t.code,{children:`env.ANTHROPIC_API_KEY`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Cancellation & Abort Lifecycle`}),` — links caller `,c.jsx(t.code,{children:`abortSignal`}),` and custom `,c.jsx(t.code,{children:`abortController`}),` into a managed `,c.jsx(t.code,{children:`AbortController`}),` passed to `,c.jsx(t.code,{children:`query()`}),`, immediately aborting the agent session and marking `,c.jsx(t.code,{children:`AiStreamWriter`}),` closed on `,c.jsx(t.code,{children:`ReadableStream.cancel()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Consistent Error & Token Accounting`}),` — normalizes Anthropic prompt-cache token metrics via `,c.jsx(t.code,{children:`AiClaudeCliParser`}),` and reports failed terminal `,c.jsx(t.code,{children:`result`}),` messages via `,c.jsx(t.code,{children:`ErrorCenter`}),` in both generation and streaming modes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Direct HTTP(S) URL Forwarding`}),` — declares `,c.jsx(t.code,{children:`supportedUrls`}),` (`,c.jsx(t.code,{children:`/^https?:\\/\\//i`}),`) for direct URL serialization via `,c.jsx(t.code,{children:`AiCliPrompt`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiClaudeAgent(config?: AiConfigOptions)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config?: AiConfigOptions`}),` — optional base client configuration (including `,c.jsx(t.code,{children:`key`}),` and `,c.jsx(t.code,{children:`options.providerOptions.claudeAgent`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`manager-accessors`,children:`Manager Accessors`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParser(): AiClaudeCliParser`}),` — Lazily initializes and returns the `,c.jsx(t.code,{children:`AiClaudeCliParser`}),` instance used for usage and result normalization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiCliPrompt`}),` — Lazily initializes and returns the `,c.jsx(t.code,{children:`AiCliPrompt`}),` prompt serializer.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`provider--model-creation`,children:`Provider & Model Creation`}),`
`,c.jsx(t.h4,{id:`createfactory`,children:c.jsx(t.code,{children:`createFactory`})}),`
`,c.jsxs(t.p,{children:[`Lazily imports `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` and returns a callable `,c.jsx(t.code,{children:`AiProviderFactory`}),` (`,c.jsx(t.code,{children:`(modelId: string) => AiCliLanguageModel`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Provider factory function compatible with `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const agent = new AiClaudeAgent({
  key: process.env.ANTHROPIC_API_KEY,
  options: {
    providerOptions: {
      claudeAgent: { cwd: '/workspace/app', permissionMode: 'acceptEdits' }
    }
  }
})

const factory = await agent.createFactory()
const model = factory('claude-sonnet-4-5')
`})}),`
`,c.jsx(t.h4,{id:`createmodel`,children:c.jsx(t.code,{children:`createModel`})}),`
`,c.jsxs(t.p,{children:[`Creates a Vercel AI SDK v4 compatible `,c.jsx(t.code,{children:`LanguageModel`}),` bound to the specified model identifier.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId?: string | null`}),` — Optional target model identifier (falls back to `,c.jsx(t.code,{children:`'default'`}),` when omitted, `,c.jsx(t.code,{children:`null`}),`, empty, or whitespace-only).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` — Vercel AI SDK v4 `,c.jsx(t.code,{children:`LanguageModel`}),` instance supporting `,c.jsx(t.code,{children:`doGenerate()`}),` and `,c.jsx(t.code,{children:`doStream()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeAgent } from '@dxtmisha/ai'

AiProviders.add('claude-agent', aiProviderClaudeAgent)

const ai = new AiSingle({
  provider: 'claude-agent',
  key: process.env.ANTHROPIC_API_KEY,
  model: 'claude-sonnet-4-5',
  options: {
    providerOptions: {
      claudeAgent: {
        cwd: process.cwd(),
        permissionMode: 'default',
        maxTurns: 5
      }
    }
  }
})

const reply = await ai.generate('Inspect repository structure.', false)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};