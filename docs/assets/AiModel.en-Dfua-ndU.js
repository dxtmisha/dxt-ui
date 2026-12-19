import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiModel - Lazy Language Model Manager`}),`
`,c.jsx(n.h1,{id:`aimodel-class`,children:`AiModel Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiModel`}),` class manages lazy initialization, caching, model switching, and invalidation of a Vercel AI SDK `,c.jsx(n.code,{children:`LanguageModel`}),` instance resolved through `,c.jsx(n.code,{children:`AiProviders`}),`, `,c.jsx(n.code,{children:`AiConfig`}),`, and `,c.jsx(n.code,{children:`AiLogger`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Resolution`}),` — initializes the provider client only on the first `,c.jsx(n.code,{children:`ensure()`}),` call and logs diagnostic details via `,c.jsx(n.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fast Model Switching`}),` — when the provider wrapper returns a factory function (`,c.jsx(n.code,{children:`AiProviderFactory`}),`), `,c.jsx(n.code,{children:`invalidate(false)`}),` switches to the new `,c.jsx(n.code,{children:`model`}),` synchronously without recreating the underlying provider client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Race-Condition & Concurrency Protection`}),` — deduplicates concurrent `,c.jsx(n.code,{children:`ensure()`}),` calls via `,c.jsx(n.code,{children:`initPromise`}),`, reads the latest `,c.jsx(n.code,{children:`config.getModel()`}),` after resolution, and tracks a monotonic invalidation counter (`,c.jsx(n.code,{children:`initVersion`}),`) so invalidated initializations never overwrite newer state.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Direct Model & Factory Support`}),` — seamlessly supports wrappers returning either a callable `,c.jsx(n.code,{children:`AiProviderFactory`}),` or a concrete `,c.jsx(n.code,{children:`LanguageModel`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiModel(config: AiConfig, logger: AiLogger)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfig`}),` — AI client configuration manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logger: AiLogger`}),` — Diagnostic logger bound to the same configuration.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): LanguageModel | undefined`}),` — Returns the currently initialized `,c.jsx(n.code,{children:`LanguageModel`}),` instance, or `,c.jsx(n.code,{children:`undefined`}),` if not yet initialized.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ensure(): Promise<LanguageModel | undefined>`}),` — Lazily resolves and caches the `,c.jsx(n.code,{children:`LanguageModel`}),` via `,c.jsx(n.code,{children:`AiProviders.resolve()`}),`, logging initialization metadata on success.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`invalidate(resetClient?: boolean): void`}),` — Resets both `,c.jsx(n.code,{children:`LanguageModel`}),` and cached `,c.jsx(n.code,{children:`providerFactory`}),` when `,c.jsx(n.code,{children:`resetClient`}),` is `,c.jsx(n.code,{children:`true`}),`; otherwise re-invokes the cached factory with the updated `,c.jsx(n.code,{children:`config.getModel()`}),` value.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiConfig, AiLogger, AiModel, AiProviders, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.add('openai', aiProviderOpenAi)

const config = new AiConfig(
  { provider: 'openai', key: process.env.OPENAI_API_KEY, model: 'gpt-4o' },
  resetClient => aiModel.invalidate(resetClient)
)
const aiModel = new AiModel(config, new AiLogger(config))

const model = await aiModel.ensure()
config.setModel('gpt-4.1') // Reuses cached provider factory
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};