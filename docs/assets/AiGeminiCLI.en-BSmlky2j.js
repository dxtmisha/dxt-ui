import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiGeminiCLI - Google Gemini CLI Provider Orchestrator`}),`
`,c.jsx(t.h1,{id:`aigeminicli-class`,children:`AiGeminiCLI Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiGeminiCLI`}),` class extends `,c.jsx(t.code,{children:`AiCli<AiGeminiCliConfig, AiGeminiCliParser>`}),` to integrate Google Gemini CLI (`,c.jsx(t.code,{children:`gemini`}),`) as a native Vercel AI SDK v4 `,c.jsx(t.code,{children:`LanguageModel`}),` provider. It lazily composes `,c.jsx(t.code,{children:`AiGeminiCliConfig`}),`, `,c.jsx(t.code,{children:`AiGeminiCliParser`}),`, `,c.jsx(t.code,{children:`AiCliPrompt`}),`, `,c.jsx(t.code,{children:`AiCliProcess`}),`, `,c.jsx(t.code,{children:`AiCliGenerate`}),`, and `,c.jsx(t.code,{children:`AiCliStream`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Sub-Manager Architecture`}),` — inherits `,c.jsx(t.code,{children:`AiCli`}),` lazy composition so prompt serialization, process management, output parsing, non-streaming generation, and NDJSON streaming managers are created only on demand.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vercel AI SDK v4 Compatibility`}),` — produces `,c.jsx(t.code,{children:`specificationVersion: 'v4'`}),` `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` instances and callable `,c.jsx(t.code,{children:`AiProviderFactory`}),` functions ready for `,c.jsx(t.code,{children:`AiSingle`}),`, `,c.jsx(t.code,{children:`AiProviders`}),`, `,c.jsx(t.code,{children:`generateText()`}),`, and `,c.jsx(t.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`NDJSON Streaming & Multi-Shape Token Usage`}),` — uses `,c.jsx(t.code,{children:`AiGeminiCliConfig`}),` (`,c.jsx(t.code,{children:`--output-format json`}),` / `,c.jsx(t.code,{children:`--output-format stream-json`}),`) and `,c.jsx(t.code,{children:`AiGeminiCliParser`}),` to parse `,c.jsx(t.code,{children:`init`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`error`}),`, and `,c.jsx(t.code,{children:`result`}),` events while normalizing flat `,c.jsx(t.code,{children:`stats`}),`, `,c.jsx(t.code,{children:`stats.tokens`}),`, and `,c.jsx(t.code,{children:`stats.models`}),` token metrics (including cached and reasoning `,c.jsx(t.code,{children:`thoughts`}),` tokens).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Direct HTTP(S) URL Forwarding`}),` — declares `,c.jsx(t.code,{children:`supportedUrls`}),` (`,c.jsx(t.code,{children:`/^https?:\\/\\//i`}),`) so file and image URLs are serialized directly into the CLI prompt without redundant SDK network pre-downloads.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Default CLI Model Fallback`}),` — omitting or passing `,c.jsx(t.code,{children:`null`}),`, empty, or whitespace-only `,c.jsx(t.code,{children:`modelId`}),` automatically uses the configured default `,c.jsx(t.code,{children:`gemini`}),` model (`,c.jsx(t.code,{children:`modelId: 'default'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiGeminiCLI(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — optional provider configuration containing `,c.jsx(t.code,{children:`geminiCli`}),` CLI options (`,c.jsx(t.code,{children:`command`}),`, `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`args`}),`, `,c.jsx(t.code,{children:`env`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`manager-accessors`,children:`Manager Accessors`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): AiGeminiCliConfig`}),` — Returns the `,c.jsx(t.code,{children:`AiGeminiCliConfig`}),` configuration manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGenerator(): AiCliGenerate`}),` — Lazily initializes and returns the non-streaming `,c.jsx(t.code,{children:`AiCliGenerate`}),` executor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParser(): AiGeminiCliParser`}),` — Lazily initializes and returns the `,c.jsx(t.code,{children:`AiGeminiCliParser`}),` output parser.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProcessManager(): AiCliProcess`}),` — Lazily initializes and returns the `,c.jsx(t.code,{children:`AiCliProcess`}),` child process manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiCliPrompt`}),` — Lazily initializes and returns the `,c.jsx(t.code,{children:`AiCliPrompt`}),` prompt serializer.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStreamer(): AiCliStream`}),` — Lazily initializes and returns the streaming `,c.jsx(t.code,{children:`AiCliStream`}),` executor.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`provider--model-creation`,children:`Provider & Model Creation`}),`
`,c.jsx(t.h4,{id:`createfactory`,children:c.jsx(t.code,{children:`createFactory`})}),`
`,c.jsxs(t.p,{children:[`Ensures `,c.jsx(t.code,{children:`node:child_process`}),` is available and returns a callable `,c.jsx(t.code,{children:`AiProviderFactory`}),` (`,c.jsx(t.code,{children:`(modelId: string) => AiCliLanguageModel`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Provider factory function compatible with `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const cli = new AiGeminiCLI({ geminiCli: { cwd: '/workspace/app' } })
const factory = await cli.createFactory()
const model = factory('gemini-2.5-pro')
`})}),`
`,c.jsx(t.h4,{id:`createmodel`,children:c.jsx(t.code,{children:`createModel`})}),`
`,c.jsxs(t.p,{children:[`Creates a Vercel AI SDK v4 `,c.jsx(t.code,{children:`LanguageModel`}),` bound to the given model identifier (lazily initializes `,c.jsx(t.code,{children:`node:child_process`}),` automatically on `,c.jsx(t.code,{children:`doGenerate`}),`/`,c.jsx(t.code,{children:`doStream`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId?: string | null`}),` — Optional target CLI model identifier (falls back to `,c.jsx(t.code,{children:`'default'`}),` when omitted, `,c.jsx(t.code,{children:`null`}),`, empty, or whitespace-only).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` — Vercel AI SDK v4 `,c.jsx(t.code,{children:`LanguageModel`}),` object.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderGeminiCli } from '@dxtmisha/ai'

AiProviders.add('gemini-cli', aiProviderGeminiCli)

const ai = new AiSingle({
  provider: 'gemini-cli',
  model: 'gemini-2.5-pro',
  options: {
    providerOptions: {
      geminiCli: { cwd: process.cwd(), timeoutMs: 60000 }
    }
  }
})

const reply = await ai.generate('Summarize repository structure.', false)
`})}),`
`,c.jsx(t.h3,{id:`protected-extension-hook`,children:`Protected Extension Hook`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected createParser(): AiGeminiCliParser`}),` — Creates and returns a new `,c.jsx(t.code,{children:`AiGeminiCliParser`}),` instance on first `,c.jsx(t.code,{children:`getParser()`}),` call.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};