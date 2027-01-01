import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/RegistryRef - Reactive Global Registry`}),`
`,c.jsx(t.h1,{id:`registryref-class`,children:`RegistryRef Class`}),`
`,c.jsxs(t.p,{children:[`Static reactive facade over the global `,c.jsx(t.code,{children:`Registry`}),` from `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),`. It subscribes once to `,c.jsx(t.code,{children:`Registry.addCallback(...)`}),` using a single shared version counter so every returned `,c.jsx(t.code,{children:`ComputedRef`}),` updates automatically on registry mutations without leaking per-request SSR listeners.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Reactivity`}),` — any `,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`addList`}),`, `,c.jsx(t.code,{children:`remove`}),`, `,c.jsx(t.code,{children:`removeByGroup`}),`, or `,c.jsx(t.code,{children:`reset`}),` on `,c.jsx(t.code,{children:`Registry`}),` (or `,c.jsx(t.code,{children:`RegistryRef`}),`) refreshes all dependent computed projections and watchers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reactive Arguments`}),` — `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`group`}),`, and `,c.jsx(t.code,{children:`includeInactive`}),` accept either plain values or Vue refs (`,c.jsx(t.code,{children:`RefOrNormal`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single Shared Subscription`}),` — subscribes once process-wide, matching `,c.jsx(t.code,{children:`Registry`}),`'s SSR lifecycle.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero Nested Computed Option`}),` — use `,c.jsx(t.code,{children:`RegistryRef.getVersion().value`}),` inside an existing `,c.jsx(t.code,{children:`computed()`}),` or `,c.jsx(t.code,{children:`watch()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Registry, RegistryRef } from '@dxtmisha/functional'

const theme = RegistryRef.get<{ mode: string }>('theme')
const settings = RegistryRef.getByGroup('settings')

Registry.add({
  id: 'theme',
  group: 'settings',
  data: { mode: 'dark' }
})

theme.value?.data?.mode // 'dark'
settings.value.length // 1
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`reactive-reads`,children:`Reactive Reads`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(id: RefOrNormal<RegistryId>): ComputedRef<boolean>`}),` — Returns a computed active flag for `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(id: RefOrNormal<RegistryId>, includeInactive?: RefOrNormal<boolean>): ComputedRef<boolean>`}),` — Returns a computed existence flag (`,c.jsx(t.code,{children:`includeInactive = true`}),` by default).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasGroup(group: RefOrNormal<RegistryGroup>, includeInactive?: RefOrNormal<boolean>): ComputedRef<boolean>`}),` — Returns a computed flag indicating whether entries exist for `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RefOrNormal<RegistryId>, includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result> | undefined>`}),` — Returns a computed entry matching `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RefOrNormal<RegistryGroup>, includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result>[]>`}),` — Returns a computed list of entries in `,c.jsx(t.code,{children:`group`}),` sorted by descending priority.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result>[]>`}),` — Returns a computed shallow copy of entries sorted by descending priority.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getVersion(): Readonly<ShallowRef<number>>`}),` — Returns the shared read-only mutation version ref.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`registration-cleanup--execution`,children:`Registration, Cleanup & Execution`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): void`}),` — Adds or replaces an entry in `,c.jsx(t.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: RegistryChangeCallback): void`}),` — Registers a change listener callback on `,c.jsx(t.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): void`}),` / `,c.jsx(t.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void`}),` — Adds multiple homogeneous or heterogeneous entries to `,c.jsx(t.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(id: RegistryId): void`}),` — Removes an entry by `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeByGroup(group: RegistryGroup): void`}),` — Removes all entries in `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: RegistryChangeCallback): void`}),` — Unregisters a change listener callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Removes all entries from `,c.jsx(t.code,{children:`Registry`}),` while keeping registered callbacks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Executes the active entry matching `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Executes all active entries in `,c.jsx(t.code,{children:`group`}),` in descending priority order.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};