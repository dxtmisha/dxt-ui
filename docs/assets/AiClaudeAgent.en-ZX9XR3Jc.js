import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiClaudeAgent - Claude Agent SDK Provider Orchestrator`}),`
`,c.jsx(n.h1,{id:`aiclaudeagent-class`,children:`AiClaudeAgent Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiClaudeAgent`}),` class integrates `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` with the Vercel AI SDK v4 (`,c.jsx(n.code,{children:`LanguageModel`}),`) contract. It lazily imports the optional SDK peer dependency and supports both `,c.jsx(n.code,{children:`doGenerate()`}),` and `,c.jsx(n.code,{children:`doStream()`}),` through the SDK `,c.jsx(n.code,{children:`query()`}),` async iterator.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Optional SDK Import`}),` — dynamically imports `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` on first use, deduplicates concurrent imports, validates the `,c.jsx(n.code,{children:`query`}),` export, and routes missing/invalid exports to `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Non-Destructive Options & Safe Environment Merging`}),` — merges base `,c.jsx(n.code,{children:`config.options.providerOptions.claudeAgent`}),` with per-call `,c.jsx(n.code,{children:`callOptions.providerOptions.claudeAgent`}),` (skipping `,c.jsx(n.code,{children:`undefined`}),` overrides), deep-merges sanitized `,c.jsx(n.code,{children:`env`}),` maps (blocking `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`), and maps `,c.jsx(n.code,{children:`apiKey`}),` exclusively to `,c.jsx(n.code,{children:`env.ANTHROPIC_API_KEY`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Cancellation & Abort Lifecycle`}),` — links caller `,c.jsx(n.code,{children:`abortSignal`}),` and custom `,c.jsx(n.code,{children:`abortController`}),` into a managed `,c.jsx(n.code,{children:`AbortController`}),` passed to `,c.jsx(n.code,{children:`query()`}),`, immediately aborting the agent session and marking `,c.jsx(n.code,{children:`AiStreamWriter`}),` closed on `,c.jsx(n.code,{children:`ReadableStream.cancel()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Consistent Error & Token Accounting`}),` — normalizes Anthropic prompt-cache token metrics via `,c.jsx(n.code,{children:`AiClaudeCliParser`}),` and reports failed terminal `,c.jsx(n.code,{children:`result`}),` messages via `,c.jsx(n.code,{children:`ErrorCenter`}),` in both generation and streaming modes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Direct HTTP(S) URL Forwarding`}),` — declares `,c.jsx(n.code,{children:`supportedUrls`}),` (`,c.jsx(n.code,{children:`/^https?:\\/\\//i`}),`) for direct URL serialization via `,c.jsx(n.code,{children:`AiCliPrompt`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiClaudeAgent(config?: AiConfigOptions)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config?: AiConfigOptions`}),` — optional base client configuration (including `,c.jsx(n.code,{children:`key`}),` and `,c.jsx(n.code,{children:`options.providerOptions.claudeAgent`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`manager-accessors`,children:`Manager Accessors`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParser(): AiClaudeCliParser`}),` — Lazily initializes and returns the `,c.jsx(n.code,{children:`AiClaudeCliParser`}),` instance used for usage and result normalization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiCliPrompt`}),` — Lazily initializes and returns the `,c.jsx(n.code,{children:`AiCliPrompt`}),` prompt serializer.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`provider--model-creation`,children:`Provider & Model Creation`}),`
`,c.jsx(n.h4,{id:`createfactory`,children:c.jsx(n.code,{children:`createFactory`})}),`
`,c.jsxs(n.p,{children:[`Lazily imports `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` and returns a callable `,c.jsx(n.code,{children:`AiProviderFactory`}),` (`,c.jsx(n.code,{children:`(modelId: string) => AiCliLanguageModel`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Provider factory function compatible with `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const agent = new AiClaudeAgent({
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
`,c.jsx(n.h4,{id:`createmodel`,children:c.jsx(n.code,{children:`createModel`})}),`
`,c.jsxs(n.p,{children:[`Creates a Vercel AI SDK v4 compatible `,c.jsx(n.code,{children:`LanguageModel`}),` bound to the specified model identifier.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId?: string | null`}),` — Optional target model identifier (falls back to `,c.jsx(n.code,{children:`'default'`}),` when omitted, `,c.jsx(n.code,{children:`null`}),`, empty, or whitespace-only).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` — Vercel AI SDK v4 `,c.jsx(n.code,{children:`LanguageModel`}),` instance supporting `,c.jsx(n.code,{children:`doGenerate()`}),` and `,c.jsx(n.code,{children:`doStream()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeAgent } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};