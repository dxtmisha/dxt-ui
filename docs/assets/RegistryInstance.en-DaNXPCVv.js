import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/RegistryInstance - Global Registry Instance`}),`
`,c.jsx(n.h1,{id:`registryinstance-class`,children:`RegistryInstance Class`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`RegistryInstance`}),` stores and executes prioritized entries grouped by `,c.jsx(n.code,{children:`group`}),` and uniquely identified by `,c.jsx(n.code,{children:`id`}),`. Each entry can hold arbitrary `,c.jsx(n.code,{children:`data`}),`, an optional `,c.jsx(n.code,{children:`isActive`}),` predicate (defaults to `,c.jsx(n.code,{children:`true`}),`), a numeric `,c.jsx(n.code,{children:`priority`}),` (defaults to `,c.jsx(n.code,{children:`500`}),`), and an optional `,c.jsx(n.code,{children:`execute`}),` callback that receives the entry's `,c.jsx(n.code,{children:`data`}),`.`]}),`
`,c.jsxs(n.p,{children:[`You can create independent `,c.jsx(n.code,{children:`RegistryInstance`}),` objects when isolated registries are needed, or use the static `,c.jsx(n.code,{children:`Registry`}),` facade for a single process-wide instance.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unique IDs & Grouping`}),` — look up, execute, or remove entries by unique `,c.jsx(n.code,{children:`id`}),` or by `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Priority Ordering`}),` — entries are sorted by descending `,c.jsx(n.code,{children:`priority`}),` (higher value runs first); equal priorities preserve insertion order.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Activity Checks`}),` — `,c.jsx(n.code,{children:`isActive(data)`}),` is evaluated on read and execution (omitting it treats the entry as active).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chainable API`}),` — mutating methods return `,c.jsx(n.code,{children:`this`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To create an instance, call `,c.jsx(n.code,{children:`new RegistryInstance(items)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items?: ReadonlyArray<RegistryItem<unknown, unknown>>`}),` — optional initial list of registry entries.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { RegistryInstance } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`verification--access`,children:`Verification & Access`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(id: RegistryId): boolean`}),` — Checks whether an entry exists and is currently active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(id: RegistryId, includeInactive?: boolean): boolean`}),` — Checks whether an entry with `,c.jsx(n.code,{children:`id`}),` exists (includes inactive entries by default; `,c.jsx(n.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasGroup(group: RegistryGroup, includeInactive?: boolean): boolean`}),` — Checks whether any entry exists for `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RegistryId, includeInactive?: boolean): RegistryItem<Data, Result> | undefined`}),` — Returns the entry matching `,c.jsx(n.code,{children:`id`}),` (active-only by default).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RegistryGroup, includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Returns matching entries in `,c.jsx(n.code,{children:`group`}),` sorted by descending priority.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Returns a shallow copy of entries sorted by descending priority.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`registration--cleanup`,children:`Registration & Cleanup`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): this`}),` — Adds a new entry or replaces the existing entry with the same `,c.jsx(n.code,{children:`id`}),`, then re-sorts by priority.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: RegistryChangeCallback): this`}),` — Registers a callback invoked on every actual change (`,c.jsx(n.code,{children:`'add' | 'addList' | 'remove' | 'removeByGroup' | 'reset'`}),`); duplicate references are ignored.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): this`}),` / `,c.jsx(n.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): this`}),` — Adds multiple homogeneous or heterogeneous entries, replacing matching `,c.jsx(n.code,{children:`id`}),`s, and sorts once after all updates.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(id: RegistryId): this`}),` — Removes the entry with the given `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeByGroup(group: RegistryGroup): this`}),` — Removes all entries in the given `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: RegistryChangeCallback): this`}),` — Unregisters a previously registered change callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Removes all entries from the registry while keeping registered change callbacks.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`execution`,children:`Execution`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Invokes `,c.jsx(n.code,{children:`item.execute(item.data)`}),` if the entry exists, is active, and defines `,c.jsx(n.code,{children:`execute`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Invokes `,c.jsx(n.code,{children:`item.execute(item.data)`}),` for all active executable entries in `,c.jsx(n.code,{children:`group`}),` in descending priority order and returns their results.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`registryitem`,children:`RegistryItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: RegistryId`}),` — required unique entry identifier (`,c.jsx(n.code,{children:`string`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: RegistryGroup`}),` — required group identifier (`,c.jsx(n.code,{children:`string`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive?: (data?: Data) => boolean`}),` — optional active check (defaults to `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`priority?: number`}),` — optional numeric priority (defaults to `,c.jsx(n.code,{children:`500`}),`, higher runs first).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Data`}),` — optional arbitrary payload passed to `,c.jsx(n.code,{children:`isActive`}),` and `,c.jsx(n.code,{children:`execute`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`execute?: (data?: Data) => Result`}),` — optional execution callback receiving `,c.jsx(n.code,{children:`data`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};