import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiGeminiCLI - Google Gemini CLI Provider Orchestrator`}),`
`,c.jsx(n.h1,{id:`aigeminicli-class`,children:`AiGeminiCLI Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiGeminiCLI`}),` class extends `,c.jsx(n.code,{children:`AiCli<AiGeminiCliConfig, AiGeminiCliParser>`}),` to integrate Google Gemini CLI (`,c.jsx(n.code,{children:`gemini`}),`) as a native Vercel AI SDK v4 `,c.jsx(n.code,{children:`LanguageModel`}),` provider. It lazily composes `,c.jsx(n.code,{children:`AiGeminiCliConfig`}),`, `,c.jsx(n.code,{children:`AiGeminiCliParser`}),`, `,c.jsx(n.code,{children:`AiCliPrompt`}),`, `,c.jsx(n.code,{children:`AiCliProcess`}),`, `,c.jsx(n.code,{children:`AiCliGenerate`}),`, and `,c.jsx(n.code,{children:`AiCliStream`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Sub-Manager Architecture`}),` — inherits `,c.jsx(n.code,{children:`AiCli`}),` lazy composition so prompt serialization, process management, output parsing, non-streaming generation, and NDJSON streaming managers are created only on demand.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vercel AI SDK v4 Compatibility`}),` — produces `,c.jsx(n.code,{children:`specificationVersion: 'v4'`}),` `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` instances and callable `,c.jsx(n.code,{children:`AiProviderFactory`}),` functions ready for `,c.jsx(n.code,{children:`AiSingle`}),`, `,c.jsx(n.code,{children:`AiProviders`}),`, `,c.jsx(n.code,{children:`generateText()`}),`, and `,c.jsx(n.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`NDJSON Streaming & Multi-Shape Token Usage`}),` — uses `,c.jsx(n.code,{children:`AiGeminiCliConfig`}),` (`,c.jsx(n.code,{children:`--output-format json`}),` / `,c.jsx(n.code,{children:`--output-format stream-json`}),`) and `,c.jsx(n.code,{children:`AiGeminiCliParser`}),` to parse `,c.jsx(n.code,{children:`init`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`error`}),`, and `,c.jsx(n.code,{children:`result`}),` events while normalizing flat `,c.jsx(n.code,{children:`stats`}),`, `,c.jsx(n.code,{children:`stats.tokens`}),`, and `,c.jsx(n.code,{children:`stats.models`}),` token metrics (including cached and reasoning `,c.jsx(n.code,{children:`thoughts`}),` tokens).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Direct HTTP(S) URL Forwarding`}),` — declares `,c.jsx(n.code,{children:`supportedUrls`}),` (`,c.jsx(n.code,{children:`/^https?:\\/\\//i`}),`) so file and image URLs are serialized directly into the CLI prompt without redundant SDK network pre-downloads.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Default CLI Model Fallback`}),` — omitting or passing `,c.jsx(n.code,{children:`null`}),`, empty, or whitespace-only `,c.jsx(n.code,{children:`modelId`}),` automatically uses the configured default `,c.jsx(n.code,{children:`gemini`}),` model (`,c.jsx(n.code,{children:`modelId: 'default'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiGeminiCLI(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — optional provider configuration containing `,c.jsx(n.code,{children:`geminiCli`}),` CLI options (`,c.jsx(n.code,{children:`command`}),`, `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`args`}),`, `,c.jsx(n.code,{children:`env`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`manager-accessors`,children:`Manager Accessors`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): AiGeminiCliConfig`}),` — Returns the `,c.jsx(n.code,{children:`AiGeminiCliConfig`}),` configuration manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGenerator(): AiCliGenerate`}),` — Lazily initializes and returns the non-streaming `,c.jsx(n.code,{children:`AiCliGenerate`}),` executor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParser(): AiGeminiCliParser`}),` — Lazily initializes and returns the `,c.jsx(n.code,{children:`AiGeminiCliParser`}),` output parser.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProcessManager(): AiCliProcess`}),` — Lazily initializes and returns the `,c.jsx(n.code,{children:`AiCliProcess`}),` child process manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiCliPrompt`}),` — Lazily initializes and returns the `,c.jsx(n.code,{children:`AiCliPrompt`}),` prompt serializer.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStreamer(): AiCliStream`}),` — Lazily initializes and returns the streaming `,c.jsx(n.code,{children:`AiCliStream`}),` executor.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`provider--model-creation`,children:`Provider & Model Creation`}),`
`,c.jsx(n.h4,{id:`createfactory`,children:c.jsx(n.code,{children:`createFactory`})}),`
`,c.jsxs(n.p,{children:[`Ensures `,c.jsx(n.code,{children:`node:child_process`}),` is available and returns a callable `,c.jsx(n.code,{children:`AiProviderFactory`}),` (`,c.jsx(n.code,{children:`(modelId: string) => AiCliLanguageModel`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Provider factory function compatible with `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const cli = new AiGeminiCLI({ geminiCli: { cwd: '/workspace/app' } })
const factory = await cli.createFactory()
const model = factory('gemini-2.5-pro')
`})}),`
`,c.jsx(n.h4,{id:`createmodel`,children:c.jsx(n.code,{children:`createModel`})}),`
`,c.jsxs(n.p,{children:[`Creates a Vercel AI SDK v4 `,c.jsx(n.code,{children:`LanguageModel`}),` bound to the given model identifier (lazily initializes `,c.jsx(n.code,{children:`node:child_process`}),` automatically on `,c.jsx(n.code,{children:`doGenerate`}),`/`,c.jsx(n.code,{children:`doStream`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId?: string | null`}),` — Optional target CLI model identifier (falls back to `,c.jsx(n.code,{children:`'default'`}),` when omitted, `,c.jsx(n.code,{children:`null`}),`, empty, or whitespace-only).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` — Vercel AI SDK v4 `,c.jsx(n.code,{children:`LanguageModel`}),` object.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderGeminiCli } from '@dxtmisha/ai'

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
`,c.jsx(n.h3,{id:`protected-extension-hook`,children:`Protected Extension Hook`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected createParser(): AiGeminiCliParser`}),` — Creates and returns a new `,c.jsx(n.code,{children:`AiGeminiCliParser`}),` instance on first `,c.jsx(n.code,{children:`getParser()`}),` call.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};