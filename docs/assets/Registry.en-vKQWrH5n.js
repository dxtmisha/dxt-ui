import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Registry - Global Registry (Static)`}),`
`,c.jsx(n.h1,{id:`registry-class`,children:`Registry Class`}),`
`,c.jsxs(n.p,{children:[`A static wrapper for a single process-wide `,c.jsx(n.code,{children:`RegistryInstance`}),` singleton. It stores global application settings and executable entries identified by a unique `,c.jsx(n.code,{children:`id`}),` and grouped by `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.p,{children:[`The registry is `,c.jsx(n.strong,{children:`intentionally shared across the entire server process`}),` (including SSR requests). Do not store user- or request-scoped data in `,c.jsx(n.code,{children:`Registry`}),`; use `,c.jsx(n.code,{children:`ServerStorage`}),` or a dedicated `,c.jsx(n.code,{children:`RegistryInstance`}),` when isolation is required.`]}),`
`,c.jsx(n.h2,{id:`relationship-with-registryinstance`,children:`Relationship with RegistryInstance`}),`
`,c.jsxs(n.p,{children:[`All static methods delegate directly to `,c.jsx(n.code,{children:`Registry.getItem()`}),`, which lazily creates and returns one shared `,c.jsx(n.code,{children:`RegistryInstance`}),`.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`verification--access`,children:`Verification & Access`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(id: RegistryId): boolean`}),` — Checks whether an entry exists and is currently active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(id: RegistryId, includeInactive?: boolean): boolean`}),` — Checks whether an entry with `,c.jsx(n.code,{children:`id`}),` exists (includes inactive entries by default; `,c.jsx(n.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasGroup(group: RegistryGroup, includeInactive?: boolean): boolean`}),` — Checks whether any entry exists for `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RegistryId, includeInactive?: boolean): RegistryItem<Data, Result> | undefined`}),` — Returns an entry by `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RegistryGroup, includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Returns entries in `,c.jsx(n.code,{children:`group`}),` sorted by descending priority.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): RegistryInstance`}),` — Returns the global singleton `,c.jsx(n.code,{children:`RegistryInstance`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Returns a shallow copy of entries sorted by descending priority.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`registration--cleanup`,children:`Registration & Cleanup`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): void`}),` — Adds an entry or replaces an existing entry with the same `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: RegistryChangeCallback): void`}),` — Registers a callback invoked on every actual change (`,c.jsx(n.code,{children:`'add' | 'addList' | 'remove' | 'removeByGroup' | 'reset'`}),`); duplicate references are ignored.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): void`}),` / `,c.jsx(n.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void`}),` — Adds multiple homogeneous or heterogeneous entries, replacing matching `,c.jsx(n.code,{children:`id`}),`s.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(id: RegistryId): void`}),` — Removes the entry with the given `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeByGroup(group: RegistryGroup): void`}),` — Removes all entries in the given `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: RegistryChangeCallback): void`}),` — Unregisters a previously registered change callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Removes all entries from the global registry while keeping registered change callbacks.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`execution`,children:`Execution`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Executes the active entry matching `,c.jsx(n.code,{children:`id`}),` by passing `,c.jsx(n.code,{children:`item.data`}),` to `,c.jsx(n.code,{children:`item.execute`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Executes all active entries in `,c.jsx(n.code,{children:`group`}),` in descending priority order.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Registry } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};