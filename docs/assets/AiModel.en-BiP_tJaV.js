import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiModel - Lazy Language Model Manager`}),`
`,c.jsx(t.h1,{id:`aimodel-class`,children:`AiModel Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiModel`}),` class manages lazy initialization, caching, model switching, and invalidation of a Vercel AI SDK `,c.jsx(t.code,{children:`LanguageModel`}),` instance resolved through `,c.jsx(t.code,{children:`AiProviders`}),`, `,c.jsx(t.code,{children:`AiConfig`}),`, and `,c.jsx(t.code,{children:`AiLogger`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Resolution`}),` — initializes the provider client only on the first `,c.jsx(t.code,{children:`ensure()`}),` call and logs diagnostic details via `,c.jsx(t.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fast Model Switching`}),` — when the provider wrapper returns a factory function (`,c.jsx(t.code,{children:`AiProviderFactory`}),`), `,c.jsx(t.code,{children:`invalidate(false)`}),` switches to the new `,c.jsx(t.code,{children:`model`}),` synchronously without recreating the underlying provider client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Race-Condition & Concurrency Protection`}),` — deduplicates concurrent `,c.jsx(t.code,{children:`ensure()`}),` calls via `,c.jsx(t.code,{children:`initPromise`}),`, reads the latest `,c.jsx(t.code,{children:`config.getModel()`}),` after resolution, and tracks a monotonic invalidation counter (`,c.jsx(t.code,{children:`initVersion`}),`) so invalidated initializations never overwrite newer state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Direct Model & Factory Support`}),` — seamlessly supports wrappers returning either a callable `,c.jsx(t.code,{children:`AiProviderFactory`}),` or a concrete `,c.jsx(t.code,{children:`LanguageModel`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiModel(config: AiConfig, logger: AiLogger)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfig`}),` — AI client configuration manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logger: AiLogger`}),` — Diagnostic logger bound to the same configuration.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): LanguageModel | undefined`}),` — Returns the currently initialized `,c.jsx(t.code,{children:`LanguageModel`}),` instance, or `,c.jsx(t.code,{children:`undefined`}),` if not yet initialized.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ensure(): Promise<LanguageModel | undefined>`}),` — Lazily resolves and caches the `,c.jsx(t.code,{children:`LanguageModel`}),` via `,c.jsx(t.code,{children:`AiProviders.resolve()`}),`, logging initialization metadata on success.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`invalidate(resetClient?: boolean): void`}),` — Resets both `,c.jsx(t.code,{children:`LanguageModel`}),` and cached `,c.jsx(t.code,{children:`providerFactory`}),` when `,c.jsx(t.code,{children:`resetClient`}),` is `,c.jsx(t.code,{children:`true`}),`; otherwise re-invokes the cached factory with the updated `,c.jsx(t.code,{children:`config.getModel()`}),` value.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiConfig, AiLogger, AiModel, AiProviders, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.add('openai', aiProviderOpenAi)

const config = new AiConfig(
  { provider: 'openai', key: process.env.OPENAI_API_KEY, model: 'gpt-4o' },
  resetClient => aiModel.invalidate(resetClient)
)
const aiModel = new AiModel(config, new AiLogger(config))

const model = await aiModel.ensure()
config.setModel('gpt-4.1') // Reuses cached provider factory
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};