import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/RegistryInstance - Global Registry Instance`}),`
`,c.jsx(t.h1,{id:`registryinstance-class`,children:`RegistryInstance Class`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`RegistryInstance`}),` stores and executes prioritized entries grouped by `,c.jsx(t.code,{children:`group`}),` and uniquely identified by `,c.jsx(t.code,{children:`id`}),`. Each entry can hold arbitrary `,c.jsx(t.code,{children:`data`}),`, an optional `,c.jsx(t.code,{children:`isActive`}),` predicate (defaults to `,c.jsx(t.code,{children:`true`}),`), a numeric `,c.jsx(t.code,{children:`priority`}),` (defaults to `,c.jsx(t.code,{children:`500`}),`), and an optional `,c.jsx(t.code,{children:`execute`}),` callback that receives the entry's `,c.jsx(t.code,{children:`data`}),`.`]}),`
`,c.jsxs(t.p,{children:[`You can create independent `,c.jsx(t.code,{children:`RegistryInstance`}),` objects when isolated registries are needed, or use the static `,c.jsx(t.code,{children:`Registry`}),` facade for a single process-wide instance.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unique IDs & Grouping`}),` — look up, execute, or remove entries by unique `,c.jsx(t.code,{children:`id`}),` or by `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Priority Ordering`}),` — entries are sorted by descending `,c.jsx(t.code,{children:`priority`}),` (higher value runs first); equal priorities preserve insertion order.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Activity Checks`}),` — `,c.jsx(t.code,{children:`isActive(data)`}),` is evaluated on read and execution (omitting it treats the entry as active).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chainable API`}),` — mutating methods return `,c.jsx(t.code,{children:`this`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To create an instance, call `,c.jsx(t.code,{children:`new RegistryInstance(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items?: ReadonlyArray<RegistryItem<unknown, unknown>>`}),` — optional initial list of registry entries.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { RegistryInstance } from '@dxtmisha/functional-basic'

const registry = new RegistryInstance([
  {
    id: 'feature-analytics',
    group: 'analytics',
    priority: 100,
    data: { provider: 'ga' },
    execute: data => console.log('Init:', data?.provider)
  }
])
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`verification--access`,children:`Verification & Access`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(id: RegistryId): boolean`}),` — Checks whether an entry exists and is currently active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(id: RegistryId, includeInactive?: boolean): boolean`}),` — Checks whether an entry with `,c.jsx(t.code,{children:`id`}),` exists (includes inactive entries by default; `,c.jsx(t.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasGroup(group: RegistryGroup, includeInactive?: boolean): boolean`}),` — Checks whether any entry exists for `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RegistryId, includeInactive?: boolean): RegistryItem<Data, Result> | undefined`}),` — Returns the entry matching `,c.jsx(t.code,{children:`id`}),` (active-only by default).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RegistryGroup, includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Returns matching entries in `,c.jsx(t.code,{children:`group`}),` sorted by descending priority.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Returns a shallow copy of entries sorted by descending priority.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`registration--cleanup`,children:`Registration & Cleanup`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): this`}),` — Adds a new entry or replaces the existing entry with the same `,c.jsx(t.code,{children:`id`}),`, then re-sorts by priority.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: RegistryChangeCallback): this`}),` — Registers a callback invoked on every actual change (`,c.jsx(t.code,{children:`'add' | 'addList' | 'remove' | 'removeByGroup' | 'reset'`}),`); duplicate references are ignored.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): this`}),` / `,c.jsx(t.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): this`}),` — Adds multiple homogeneous or heterogeneous entries, replacing matching `,c.jsx(t.code,{children:`id`}),`s, and sorts once after all updates.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(id: RegistryId): this`}),` — Removes the entry with the given `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeByGroup(group: RegistryGroup): this`}),` — Removes all entries in the given `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: RegistryChangeCallback): this`}),` — Unregisters a previously registered change callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Removes all entries from the registry while keeping registered change callbacks.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`execution`,children:`Execution`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Invokes `,c.jsx(t.code,{children:`item.execute(item.data)`}),` if the entry exists, is active, and defines `,c.jsx(t.code,{children:`execute`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Invokes `,c.jsx(t.code,{children:`item.execute(item.data)`}),` for all active executable entries in `,c.jsx(t.code,{children:`group`}),` in descending priority order and returns their results.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`registryitem`,children:`RegistryItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: RegistryId`}),` — required unique entry identifier (`,c.jsx(t.code,{children:`string`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: RegistryGroup`}),` — required group identifier (`,c.jsx(t.code,{children:`string`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive?: (data?: Data) => boolean`}),` — optional active check (defaults to `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`priority?: number`}),` — optional numeric priority (defaults to `,c.jsx(t.code,{children:`500`}),`, higher runs first).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Data`}),` — optional arbitrary payload passed to `,c.jsx(t.code,{children:`isActive`}),` and `,c.jsx(t.code,{children:`execute`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`execute?: (data?: Data) => Result`}),` — optional execution callback receiving `,c.jsx(t.code,{children:`data`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};