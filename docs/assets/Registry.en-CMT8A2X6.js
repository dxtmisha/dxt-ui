import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Registry - Global Registry (Static)`}),`
`,c.jsx(t.h1,{id:`registry-class`,children:`Registry Class`}),`
`,c.jsxs(t.p,{children:[`A static wrapper for a single process-wide `,c.jsx(t.code,{children:`RegistryInstance`}),` singleton. It stores global application settings and executable entries identified by a unique `,c.jsx(t.code,{children:`id`}),` and grouped by `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.p,{children:[`The registry is `,c.jsx(t.strong,{children:`intentionally shared across the entire server process`}),` (including SSR requests). Do not store user- or request-scoped data in `,c.jsx(t.code,{children:`Registry`}),`; use `,c.jsx(t.code,{children:`ServerStorage`}),` or a dedicated `,c.jsx(t.code,{children:`RegistryInstance`}),` when isolation is required.`]}),`
`,c.jsx(t.h2,{id:`relationship-with-registryinstance`,children:`Relationship with RegistryInstance`}),`
`,c.jsxs(t.p,{children:[`All static methods delegate directly to `,c.jsx(t.code,{children:`Registry.getItem()`}),`, which lazily creates and returns one shared `,c.jsx(t.code,{children:`RegistryInstance`}),`.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`verification--access`,children:`Verification & Access`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(id: RegistryId): boolean`}),` — Checks whether an entry exists and is currently active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(id: RegistryId, includeInactive?: boolean): boolean`}),` — Checks whether an entry with `,c.jsx(t.code,{children:`id`}),` exists (includes inactive entries by default; `,c.jsx(t.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasGroup(group: RegistryGroup, includeInactive?: boolean): boolean`}),` — Checks whether any entry exists for `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RegistryId, includeInactive?: boolean): RegistryItem<Data, Result> | undefined`}),` — Returns an entry by `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RegistryGroup, includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Returns entries in `,c.jsx(t.code,{children:`group`}),` sorted by descending priority.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): RegistryInstance`}),` — Returns the global singleton `,c.jsx(t.code,{children:`RegistryInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Returns a shallow copy of entries sorted by descending priority.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`registration--cleanup`,children:`Registration & Cleanup`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): void`}),` — Adds an entry or replaces an existing entry with the same `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: RegistryChangeCallback): void`}),` — Registers a callback invoked on every actual change (`,c.jsx(t.code,{children:`'add' | 'addList' | 'remove' | 'removeByGroup' | 'reset'`}),`); duplicate references are ignored.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): void`}),` / `,c.jsx(t.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void`}),` — Adds multiple homogeneous or heterogeneous entries, replacing matching `,c.jsx(t.code,{children:`id`}),`s.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(id: RegistryId): void`}),` — Removes the entry with the given `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeByGroup(group: RegistryGroup): void`}),` — Removes all entries in the given `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: RegistryChangeCallback): void`}),` — Unregisters a previously registered change callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Removes all entries from the global registry while keeping registered change callbacks.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`execution`,children:`Execution`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Executes the active entry matching `,c.jsx(t.code,{children:`id`}),` by passing `,c.jsx(t.code,{children:`item.data`}),` to `,c.jsx(t.code,{children:`item.execute`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Executes all active entries in `,c.jsx(t.code,{children:`group`}),` in descending priority order.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Registry } from '@dxtmisha/functional-basic'

Registry.add({
  id: 'theme-default',
  group: 'settings',
  priority: 800,
  data: { mode: 'dark' },
  isActive: data => Boolean(data?.mode),
  execute: data => data?.mode
})

const mode = Registry.execute<string>('theme-default')
const settings = Registry.getByGroup('settings')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};