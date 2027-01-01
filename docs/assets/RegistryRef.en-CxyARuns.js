import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/RegistryRef - Reactive Global Registry`}),`
`,c.jsx(n.h1,{id:`registryref-class`,children:`RegistryRef Class`}),`
`,c.jsxs(n.p,{children:[`Static reactive facade over the global `,c.jsx(n.code,{children:`Registry`}),` from `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`. It subscribes once to `,c.jsx(n.code,{children:`Registry.addCallback(...)`}),` using a single shared version counter so every returned `,c.jsx(n.code,{children:`ComputedRef`}),` updates automatically on registry mutations without leaking per-request SSR listeners.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Reactivity`}),` — any `,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`addList`}),`, `,c.jsx(n.code,{children:`remove`}),`, `,c.jsx(n.code,{children:`removeByGroup`}),`, or `,c.jsx(n.code,{children:`reset`}),` on `,c.jsx(n.code,{children:`Registry`}),` (or `,c.jsx(n.code,{children:`RegistryRef`}),`) refreshes all dependent computed projections and watchers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reactive Arguments`}),` — `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`group`}),`, and `,c.jsx(n.code,{children:`includeInactive`}),` accept either plain values or Vue refs (`,c.jsx(n.code,{children:`RefOrNormal`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single Shared Subscription`}),` — subscribes once process-wide, matching `,c.jsx(n.code,{children:`Registry`}),`'s SSR lifecycle.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Nested Computed Option`}),` — use `,c.jsx(n.code,{children:`RegistryRef.getVersion().value`}),` inside an existing `,c.jsx(n.code,{children:`computed()`}),` or `,c.jsx(n.code,{children:`watch()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Registry, RegistryRef } from '@dxtmisha/functional'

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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`reactive-reads`,children:`Reactive Reads`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(id: RefOrNormal<RegistryId>): ComputedRef<boolean>`}),` — Returns a computed active flag for `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(id: RefOrNormal<RegistryId>, includeInactive?: RefOrNormal<boolean>): ComputedRef<boolean>`}),` — Returns a computed existence flag (`,c.jsx(n.code,{children:`includeInactive = true`}),` by default).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasGroup(group: RefOrNormal<RegistryGroup>, includeInactive?: RefOrNormal<boolean>): ComputedRef<boolean>`}),` — Returns a computed flag indicating whether entries exist for `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RefOrNormal<RegistryId>, includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result> | undefined>`}),` — Returns a computed entry matching `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RefOrNormal<RegistryGroup>, includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result>[]>`}),` — Returns a computed list of entries in `,c.jsx(n.code,{children:`group`}),` sorted by descending priority.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result>[]>`}),` — Returns a computed shallow copy of entries sorted by descending priority.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getVersion(): Readonly<ShallowRef<number>>`}),` — Returns the shared read-only mutation version ref.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`registration-cleanup--execution`,children:`Registration, Cleanup & Execution`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): void`}),` — Adds or replaces an entry in `,c.jsx(n.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: RegistryChangeCallback): void`}),` — Registers a change listener callback on `,c.jsx(n.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): void`}),` / `,c.jsx(n.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void`}),` — Adds multiple homogeneous or heterogeneous entries to `,c.jsx(n.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(id: RegistryId): void`}),` — Removes an entry by `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeByGroup(group: RegistryGroup): void`}),` — Removes all entries in `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: RegistryChangeCallback): void`}),` — Unregisters a change listener callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Removes all entries from `,c.jsx(n.code,{children:`Registry`}),` while keeping registered callbacks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Executes the active entry matching `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Executes all active entries in `,c.jsx(n.code,{children:`group`}),` in descending priority order.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};