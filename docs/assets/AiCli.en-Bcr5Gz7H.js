import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiCli - Abstract CLI Provider Orchestrator`}),`
`,c.jsx(t.h1,{id:`aicli-class`,children:`AiCli Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiCli`}),` class is the `,c.jsx(t.strong,{children:`abstract provider orchestrator`}),` integrating CLI-based AI tools (`,c.jsx(t.code,{children:`agy`}),`, `,c.jsx(t.code,{children:`claude`}),`, `,c.jsx(t.code,{children:`codex`}),`, `,c.jsx(t.code,{children:`copilot`}),`, `,c.jsx(t.code,{children:`agent`}),`, `,c.jsx(t.code,{children:`gemini`}),`, `,c.jsx(t.code,{children:`opencode`}),`, `,c.jsx(t.code,{children:`qwen`}),`) with the Vercel AI SDK v4 (`,c.jsx(t.code,{children:`LanguageModel`}),`). It lazily composes `,c.jsx(t.code,{children:`AiCliConfig`}),`, `,c.jsx(t.code,{children:`AiCliPrompt`}),`, `,c.jsx(t.code,{children:`AiCliProcess`}),`, `,c.jsx(t.code,{children:`AiCliParser`}),`, `,c.jsx(t.code,{children:`AiCliGenerate`}),`, and `,c.jsx(t.code,{children:`AiCliStream`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Sub-Manager Composition`}),` — instantiates `,c.jsx(t.code,{children:`AiCliPrompt`}),`, `,c.jsx(t.code,{children:`AiCliProcess`}),`, `,c.jsx(t.code,{children:`TParser`}),`, `,c.jsx(t.code,{children:`AiCliGenerate`}),`, and `,c.jsx(t.code,{children:`AiCliStream`}),` strictly on first access.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Native Vercel AI SDK v4 Contract`}),` — produces `,c.jsx(t.code,{children:`specificationVersion: 'v4'`}),` `,c.jsx(t.code,{children:`LanguageModel`}),` instances and callable `,c.jsx(t.code,{children:`AiProviderFactory`}),` functions compatible with `,c.jsx(t.code,{children:`AiSingle`}),`, `,c.jsx(t.code,{children:`AiProviders`}),`, `,c.jsx(t.code,{children:`generateText()`}),`, and `,c.jsx(t.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Direct HTTP(S) URL Forwarding`}),` — declares `,c.jsx(t.code,{children:`supportedUrls: { '*/*': [/^https?:\\/\\//i] }`}),` so remote URLs pass directly into prompt serialization without SDK pre-downloading.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Template Method Extension`}),` — concrete CLI orchestrators only pass a `,c.jsx(t.code,{children:`TConfig`}),` instance to `,c.jsx(t.code,{children:`super(config)`}),` and implement `,c.jsx(t.code,{children:`protected abstract createParser(): TParser`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new ConcreteCli(config: TConfig)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: TConfig`}),` — Provider-specific configuration manager extending `,c.jsx(t.code,{children:`AiCliConfig`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`manager-accessors`,children:`Manager Accessors`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): TConfig`}),` — Returns the CLI configuration manager instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGenerator(): AiCliGenerate`}),` — Lazily initializes and returns the non-streaming `,c.jsx(t.code,{children:`AiCliGenerate`}),` executor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParser(): TParser`}),` — Lazily initializes and returns the provider-specific output parser created via `,c.jsx(t.code,{children:`createParser()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProcessManager(): AiCliProcess`}),` — Lazily initializes and returns the `,c.jsx(t.code,{children:`AiCliProcess`}),` child process manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiCliPrompt`}),` — Lazily initializes and returns the `,c.jsx(t.code,{children:`AiCliPrompt`}),` serializer.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStreamer(): AiCliStream`}),` — Lazily initializes and returns the streaming `,c.jsx(t.code,{children:`AiCliStream`}),` executor.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`provider--model-creation`,children:`Provider & Model Creation`}),`
`,c.jsx(t.h4,{id:`createfactory`,children:c.jsx(t.code,{children:`createFactory`})}),`
`,c.jsxs(t.p,{children:[`Lazily verifies `,c.jsx(t.code,{children:`node:child_process`}),` availability via `,c.jsx(t.code,{children:`ensureSpawn()`}),` and returns a callable `,c.jsx(t.code,{children:`AiProviderFactory`}),` function.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Provider factory function `,c.jsx(t.code,{children:`(modelId: string) => AiCliLanguageModel`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const factory = await cli.createFactory()
const model = factory('model-name')
`})}),`
`,c.jsx(t.h4,{id:`createmodel`,children:c.jsx(t.code,{children:`createModel`})}),`
`,c.jsxs(t.p,{children:[`Creates a Vercel AI SDK v4 `,c.jsx(t.code,{children:`LanguageModel`}),` bound to the specified model identifier (falling back to `,c.jsx(t.code,{children:`'default'`}),` when omitted, `,c.jsx(t.code,{children:`null`}),`, empty, or whitespace-only).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId?: string | null`}),` — Optional target CLI model identifier.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` — Vercel AI SDK v4 `,c.jsx(t.code,{children:`LanguageModel`}),` object.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const model = cli.createModel('model-name')
const result = await model.doGenerate({
  prompt: [{ role: 'user', content: [{ type: 'text', text: 'Hello!' }] }]
})
`})}),`
`,c.jsx(t.h3,{id:`protected-extension-hook`,children:`Protected Extension Hook`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract createParser(): TParser`}),` — Creates and returns the provider-specific `,c.jsx(t.code,{children:`AiCliParser`}),` instance on first parser access.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`extending-aicli`,children:`Extending AiCli`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCli, AiCliConfig, type AiCallOptions } from '@dxtmisha/ai'

class CustomCli extends AiCli<CustomCliConfig, CustomCliParser> {
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new CustomCliConfig(providerOptions))
  }

  protected createParser(): CustomCliParser {
    return new CustomCliParser()
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};