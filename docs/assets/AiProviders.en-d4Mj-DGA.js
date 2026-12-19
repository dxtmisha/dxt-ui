import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiProviders - Provider Registry & Cache (Static)`}),`
`,c.jsx(n.h1,{id:`aiproviders-class`,children:`AiProviders Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiProviders`}),` class is a `,c.jsx(n.strong,{children:`Static Registry & Connection Cache`}),` for lazy AI provider wrapper functions (`,c.jsx(n.code,{children:`AiProviderWrapper`}),`) used with `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` and the Vercel AI SDK. It manages provider registration, deterministic connection-key caching, and automatic cache eviction on provider updates or failed initializations.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Provider Registration`}),` — registers dynamic SDK import wrappers (`,c.jsx(n.code,{children:`aiProviderOpenAi`}),`, `,c.jsx(n.code,{children:`aiProviderClaude`}),`, `,c.jsx(n.code,{children:`aiProviderGoogle`}),`, `,c.jsx(n.code,{children:`aiProviderAntigravity`}),`, or custom wrappers) without eagerly loading unused SDKs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Deterministic Bounded LRU Caching`}),` — caches up to `,c.jsx(n.code,{children:`128`}),` resolved client promises (LRU) by `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`provider`}),`, `,c.jsx(n.code,{children:`key`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, recursively sorted `,c.jsx(n.code,{children:`headers`}),`, and recursively sorted `,c.jsx(n.code,{children:`options.providerOptions`}),` (distinguishing shared DAG objects from circular references).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Failure-Safe Eviction`}),` — automatically removes rejected initialization promises from the cache so subsequent calls retry cleanly.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent Static API`}),` — `,c.jsx(n.code,{children:`add()`}),`, `,c.jsx(n.code,{children:`addList()`}),`, `,c.jsx(n.code,{children:`remove()`}),`, and `,c.jsx(n.code,{children:`reset()`}),` return `,c.jsx(n.code,{children:`AiProviders`}),` for concise setup chains.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`inspection`,children:`Inspection`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.has(name: string): boolean`}),` — Checks whether a provider wrapper is registered under `,c.jsx(n.code,{children:`name`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.get(name: string): AiProviderWrapper | undefined`}),` — Returns the registered provider wrapper function by `,c.jsx(n.code,{children:`name`}),`, if present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.getAll(): AiProviderMap`}),` — Returns a shallow copy record of all registered provider wrappers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.getNames(): string[]`}),` — Returns an array of all registered provider names.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`registration--lifecycle`,children:`Registration & Lifecycle`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.add(name: string, wrapper: AiProviderWrapper): typeof AiProviders`}),` — Adds or replaces a provider wrapper and clears cached instances for that provider.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.addList(wrappers: AiProviderMap): typeof AiProviders`}),` — Registers multiple provider wrappers from a record.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.remove(name: string): typeof AiProviders`}),` — Removes a provider wrapper and clears its cached instances.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.reset(): typeof AiProviders`}),` — Clears all registered wrappers and cached client instances.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`resolution`,children:`Resolution`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.resolve(config: AiConfigOptions): Promise<AiProviderClient | undefined>`}),` — Resolves and caches a provider factory or `,c.jsx(n.code,{children:`LanguageModel`}),` for the given connection configuration, returning `,c.jsx(n.code,{children:`undefined`}),` if `,c.jsx(n.code,{children:`config.provider`}),` is unregistered.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderAntigravity, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  antigravity: aiProviderAntigravity
})

const factory = await AiProviders.resolve({
  provider: 'openai',
  key: process.env.OPENAI_API_KEY
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};