import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiProviders - Provider Registry & Cache (Static)`}),`
`,c.jsx(t.h1,{id:`aiproviders-class`,children:`AiProviders Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiProviders`}),` class is a `,c.jsx(t.strong,{children:`Static Registry & Connection Cache`}),` for lazy AI provider wrapper functions (`,c.jsx(t.code,{children:`AiProviderWrapper`}),`) used with `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` and the Vercel AI SDK. It manages provider registration, deterministic connection-key caching, and automatic cache eviction on provider updates or failed initializations.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Provider Registration`}),` — registers dynamic SDK import wrappers (`,c.jsx(t.code,{children:`aiProviderOpenAi`}),`, `,c.jsx(t.code,{children:`aiProviderClaude`}),`, `,c.jsx(t.code,{children:`aiProviderGoogle`}),`, `,c.jsx(t.code,{children:`aiProviderAntigravity`}),`, or custom wrappers) without eagerly loading unused SDKs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Deterministic Bounded LRU Caching`}),` — caches up to `,c.jsx(t.code,{children:`128`}),` resolved client promises (LRU) by `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`provider`}),`, `,c.jsx(t.code,{children:`key`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, recursively sorted `,c.jsx(t.code,{children:`headers`}),`, and recursively sorted `,c.jsx(t.code,{children:`options.providerOptions`}),` (distinguishing shared DAG objects from circular references).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Failure-Safe Eviction`}),` — automatically removes rejected initialization promises from the cache so subsequent calls retry cleanly.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent Static API`}),` — `,c.jsx(t.code,{children:`add()`}),`, `,c.jsx(t.code,{children:`addList()`}),`, `,c.jsx(t.code,{children:`remove()`}),`, and `,c.jsx(t.code,{children:`reset()`}),` return `,c.jsx(t.code,{children:`AiProviders`}),` for concise setup chains.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`inspection`,children:`Inspection`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.has(name: string): boolean`}),` — Checks whether a provider wrapper is registered under `,c.jsx(t.code,{children:`name`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.get(name: string): AiProviderWrapper | undefined`}),` — Returns the registered provider wrapper function by `,c.jsx(t.code,{children:`name`}),`, if present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.getAll(): AiProviderMap`}),` — Returns a shallow copy record of all registered provider wrappers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.getNames(): string[]`}),` — Returns an array of all registered provider names.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`registration--lifecycle`,children:`Registration & Lifecycle`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.add(name: string, wrapper: AiProviderWrapper): typeof AiProviders`}),` — Adds or replaces a provider wrapper and clears cached instances for that provider.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.addList(wrappers: AiProviderMap): typeof AiProviders`}),` — Registers multiple provider wrappers from a record.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.remove(name: string): typeof AiProviders`}),` — Removes a provider wrapper and clears its cached instances.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.reset(): typeof AiProviders`}),` — Clears all registered wrappers and cached client instances.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`resolution`,children:`Resolution`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.resolve(config: AiConfigOptions): Promise<AiProviderClient | undefined>`}),` — Resolves and caches a provider factory or `,c.jsx(t.code,{children:`LanguageModel`}),` for the given connection configuration, returning `,c.jsx(t.code,{children:`undefined`}),` if `,c.jsx(t.code,{children:`config.provider`}),` is unregistered.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderAntigravity, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  antigravity: aiProviderAntigravity
})

const factory = await AiProviders.resolve({
  provider: 'openai',
  key: process.env.OPENAI_API_KEY
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};