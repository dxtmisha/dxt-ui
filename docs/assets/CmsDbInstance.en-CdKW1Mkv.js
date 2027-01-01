import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbInstance - Database Instance Lifecycle`}),`
`,c.jsx(t.h1,{id:`cmsdbinstance-class`,children:`CmsDbInstance Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbInstance`}),` class manages a lazily created CMS Drizzle PostgreSQL database instance and its full connection lifecycle in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. It creates the underlying `,c.jsx(t.code,{children:`postgres`}),` client via `,c.jsx(t.code,{children:`CmsDbQuery.create()`}),` on first access, caches the instance for subsequent queries, and safely shuts down connections when the connection URI changes or when `,c.jsx(t.code,{children:`close()`}),` is called.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Initialization`}),` — defers opening the PostgreSQL connection until the first `,c.jsx(t.code,{children:`get()`}),` call, avoiding unused connections at module load time.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Deferred Configuration`}),` — accepts an optional `,c.jsx(t.code,{children:`connectionString`}),` in the constructor or later via chainable `,c.jsx(t.code,{children:`setConnectionString()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe URI Reconnection`}),` — changing `,c.jsx(t.code,{children:`connectionString`}),` detaches and closes the previous client in the background (without unhandled promise rejections) and recreates a fresh instance on the next `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Concurrent Close Barrier`}),` — tracks in-flight shutdowns via an internal barrier promise so concurrent or sequential `,c.jsx(t.code,{children:`close()`}),` calls wait for all detached clients to finish closing cleanly.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Credential-Safe Error Routing`}),` — reports missing/blank connection strings and client shutdown errors through `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` (`,c.jsx(t.code,{children:`group: 'cms-db'`}),`, `,c.jsx(t.code,{children:`code: 'connection'`}),`) without leaking credentials into error payloads.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Instance Isolation`}),` — stores state strictly per instance, allowing independent database managers in tests or multi-database setups.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h4,{id:`new-cmsdbinstance`,children:c.jsx(t.code,{children:`new CmsDbInstance`})}),`
`,c.jsxs(t.p,{children:[`Creates a new CMS database instance manager without opening a network connection until `,c.jsx(t.code,{children:`get()`}),` is called.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString?: string`}),` — Optional PostgreSQL connection URI.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsDbInstance`}),` — New database instance manager.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbInstance } from '@dxtmisha/cms-api'

const dbInstance = new CmsDbInstance('postgres://user:password@localhost:5432/cms')
`})}),`
`,c.jsx(t.h3,{id:`state--access`,children:`State & Access`}),`
`,c.jsx(t.h4,{id:`has`,children:c.jsx(t.code,{children:`has`})}),`
`,c.jsx(t.p,{children:`Checks whether the managed Drizzle database instance has already been created and cached.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if initialized and currently cached, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (!dbInstance.has()) {
  console.log('Database connection has not been opened yet')
}
`})}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Returns the cached CMS Drizzle database instance, creating it lazily via `,c.jsx(t.code,{children:`CmsDbQuery.create(connectionString)`}),` on first access. Throws an `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'cms-db'`}),`, `,c.jsx(t.code,{children:`code: 'connection'`}),`) when `,c.jsx(t.code,{children:`connectionString`}),` is missing or blank (`,c.jsx(t.code,{children:`!isFilled(connectionString)`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsDb`}),` — Typed Drizzle PostgreSQL database instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbInstance } from '@dxtmisha/cms-api'

const dbInstance = new CmsDbInstance(process.env.DATABASE_URL)
const database = dbInstance.get()
`})}),`
`,c.jsx(t.h3,{id:`configuration--lifecycle`,children:`Configuration & Lifecycle`}),`
`,c.jsx(t.h4,{id:`setconnectionstring`,children:c.jsx(t.code,{children:`setConnectionString`})}),`
`,c.jsx(t.p,{children:`Updates the PostgreSQL connection URI. When the URI differs from the current value, detaches and closes any active cached instance in the background without throwing unhandled rejections. Calling with the exact same URI preserves the existing cached instance.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString?: string`}),` — New PostgreSQL connection URI, or `,c.jsx(t.code,{children:`undefined`}),` to clear configuration.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`CmsDbInstance`}),` instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const dbInstance = new CmsDbInstance()
  .setConnectionString('postgres://user:password@localhost:5432/cms')

const database = dbInstance.get()
`})}),`
`,c.jsx(t.h4,{id:`close`,children:c.jsx(t.code,{children:`close`})}),`
`,c.jsxs(t.p,{children:[`Closes the underlying PostgreSQL client (`,c.jsx(t.code,{children:`$client.end()`}),`) for the currently cached instance and waits for any in-flight background closes triggered earlier (e.g., via `,c.jsx(t.code,{children:`setConnectionString()`}),` or concurrent `,c.jsx(t.code,{children:`close()`}),` calls). Routes client shutdown failures through `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` with `,c.jsx(t.code,{children:`group: 'cms-db'`}),`, `,c.jsx(t.code,{children:`code: 'connection'`}),`, and the original `,c.jsx(t.code,{children:`Error.cause`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),` — Resolves once the active and any previously detached client connections have finished closing.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await dbInstance.close()
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsdb`,children:`CmsDb`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`PostgresJsDatabase<typeof cmsSchema> & { $client?: Sql }`}),` — Typed Drizzle PostgreSQL database instance bound to `,c.jsx(t.code,{children:`cmsSchema`}),`, optionally exposing the underlying `,c.jsx(t.code,{children:`postgres.js`}),` client for graceful shutdown via `,c.jsx(t.code,{children:`$client.end()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`connection-lifecycle--concurrency`,children:`Connection Lifecycle & Concurrency`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsDbInstance`}),` guarantees deterministic shutdown semantics during rapid reconfigurations and concurrent teardown:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Immediate Detachment`}),`: `,c.jsx(t.code,{children:`close()`}),` clears `,c.jsx(t.code,{children:`this.instance = undefined`}),` synchronously before awaiting `,c.jsx(t.code,{children:`$client.end()`}),`, so concurrent `,c.jsx(t.code,{children:`close()`}),` calls do not invoke `,c.jsx(t.code,{children:`end()`}),` twice on the same client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Parallel Close & Drain Barrier`}),`: If a previous client is still closing in the background after `,c.jsx(t.code,{children:`setConnectionString()`}),`, a new `,c.jsx(t.code,{children:`close()`}),` starts closing the newly created client immediately in parallel and tracks both via an internal settled barrier until every client has finished closing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Failure Recovery`}),`: If `,c.jsx(t.code,{children:`CmsDbQuery.create()`}),` throws during `,c.jsx(t.code,{children:`get()`}),`, no broken instance is cached, allowing immediate recovery after setting a valid connection URI.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};