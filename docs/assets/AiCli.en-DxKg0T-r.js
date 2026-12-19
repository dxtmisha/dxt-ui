import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiCli - Abstract CLI Provider Orchestrator`}),`
`,c.jsx(n.h1,{id:`aicli-class`,children:`AiCli Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiCli`}),` class is the `,c.jsx(n.strong,{children:`abstract provider orchestrator`}),` integrating CLI-based AI tools (`,c.jsx(n.code,{children:`agy`}),`, `,c.jsx(n.code,{children:`claude`}),`, `,c.jsx(n.code,{children:`codex`}),`, `,c.jsx(n.code,{children:`copilot`}),`, `,c.jsx(n.code,{children:`agent`}),`, `,c.jsx(n.code,{children:`gemini`}),`, `,c.jsx(n.code,{children:`opencode`}),`, `,c.jsx(n.code,{children:`qwen`}),`) with the Vercel AI SDK v4 (`,c.jsx(n.code,{children:`LanguageModel`}),`). It lazily composes `,c.jsx(n.code,{children:`AiCliConfig`}),`, `,c.jsx(n.code,{children:`AiCliPrompt`}),`, `,c.jsx(n.code,{children:`AiCliProcess`}),`, `,c.jsx(n.code,{children:`AiCliParser`}),`, `,c.jsx(n.code,{children:`AiCliGenerate`}),`, and `,c.jsx(n.code,{children:`AiCliStream`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Sub-Manager Composition`}),` — instantiates `,c.jsx(n.code,{children:`AiCliPrompt`}),`, `,c.jsx(n.code,{children:`AiCliProcess`}),`, `,c.jsx(n.code,{children:`TParser`}),`, `,c.jsx(n.code,{children:`AiCliGenerate`}),`, and `,c.jsx(n.code,{children:`AiCliStream`}),` strictly on first access.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Native Vercel AI SDK v4 Contract`}),` — produces `,c.jsx(n.code,{children:`specificationVersion: 'v4'`}),` `,c.jsx(n.code,{children:`LanguageModel`}),` instances and callable `,c.jsx(n.code,{children:`AiProviderFactory`}),` functions compatible with `,c.jsx(n.code,{children:`AiSingle`}),`, `,c.jsx(n.code,{children:`AiProviders`}),`, `,c.jsx(n.code,{children:`generateText()`}),`, and `,c.jsx(n.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Direct HTTP(S) URL Forwarding`}),` — declares `,c.jsx(n.code,{children:`supportedUrls: { '*/*': [/^https?:\\/\\//i] }`}),` so remote URLs pass directly into prompt serialization without SDK pre-downloading.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Template Method Extension`}),` — concrete CLI orchestrators only pass a `,c.jsx(n.code,{children:`TConfig`}),` instance to `,c.jsx(n.code,{children:`super(config)`}),` and implement `,c.jsx(n.code,{children:`protected abstract createParser(): TParser`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new ConcreteCli(config: TConfig)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: TConfig`}),` — Provider-specific configuration manager extending `,c.jsx(n.code,{children:`AiCliConfig`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`manager-accessors`,children:`Manager Accessors`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): TConfig`}),` — Returns the CLI configuration manager instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGenerator(): AiCliGenerate`}),` — Lazily initializes and returns the non-streaming `,c.jsx(n.code,{children:`AiCliGenerate`}),` executor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParser(): TParser`}),` — Lazily initializes and returns the provider-specific output parser created via `,c.jsx(n.code,{children:`createParser()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProcessManager(): AiCliProcess`}),` — Lazily initializes and returns the `,c.jsx(n.code,{children:`AiCliProcess`}),` child process manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiCliPrompt`}),` — Lazily initializes and returns the `,c.jsx(n.code,{children:`AiCliPrompt`}),` serializer.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStreamer(): AiCliStream`}),` — Lazily initializes and returns the streaming `,c.jsx(n.code,{children:`AiCliStream`}),` executor.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`provider--model-creation`,children:`Provider & Model Creation`}),`
`,c.jsx(n.h4,{id:`createfactory`,children:c.jsx(n.code,{children:`createFactory`})}),`
`,c.jsxs(n.p,{children:[`Lazily verifies `,c.jsx(n.code,{children:`node:child_process`}),` availability via `,c.jsx(n.code,{children:`ensureSpawn()`}),` and returns a callable `,c.jsx(n.code,{children:`AiProviderFactory`}),` function.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Provider factory function `,c.jsx(n.code,{children:`(modelId: string) => AiCliLanguageModel`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const factory = await cli.createFactory()
const model = factory('model-name')
`})}),`
`,c.jsx(n.h4,{id:`createmodel`,children:c.jsx(n.code,{children:`createModel`})}),`
`,c.jsxs(n.p,{children:[`Creates a Vercel AI SDK v4 `,c.jsx(n.code,{children:`LanguageModel`}),` bound to the specified model identifier (falling back to `,c.jsx(n.code,{children:`'default'`}),` when omitted, `,c.jsx(n.code,{children:`null`}),`, empty, or whitespace-only).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId?: string | null`}),` — Optional target CLI model identifier.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` — Vercel AI SDK v4 `,c.jsx(n.code,{children:`LanguageModel`}),` object.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const model = cli.createModel('model-name')
const result = await model.doGenerate({
  prompt: [{ role: 'user', content: [{ type: 'text', text: 'Hello!' }] }]
})
`})}),`
`,c.jsx(n.h3,{id:`protected-extension-hook`,children:`Protected Extension Hook`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract createParser(): TParser`}),` — Creates and returns the provider-specific `,c.jsx(n.code,{children:`AiCliParser`}),` instance on first parser access.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`extending-aicli`,children:`Extending AiCli`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCli, AiCliConfig, type AiCallOptions } from '@dxtmisha/ai'

class CustomCli extends AiCli<CustomCliConfig, CustomCliParser> {
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new CustomCliConfig(providerOptions))
  }

  protected createParser(): CustomCliParser {
    return new CustomCliParser()
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};