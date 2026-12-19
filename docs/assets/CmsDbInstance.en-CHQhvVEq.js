import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbInstance - Database Instance Lifecycle`}),`
`,c.jsx(n.h1,{id:`cmsdbinstance-class`,children:`CmsDbInstance Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbInstance`}),` class manages a lazily created CMS Drizzle PostgreSQL database instance and its full connection lifecycle in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. It creates the underlying `,c.jsx(n.code,{children:`postgres`}),` client via `,c.jsx(n.code,{children:`CmsDbQuery.create()`}),` on first access, caches the instance for subsequent queries, and safely shuts down connections when the connection URI changes or when `,c.jsx(n.code,{children:`close()`}),` is called.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Initialization`}),` — defers opening the PostgreSQL connection until the first `,c.jsx(n.code,{children:`get()`}),` call, avoiding unused connections at module load time.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Deferred Configuration`}),` — accepts an optional `,c.jsx(n.code,{children:`connectionString`}),` in the constructor or later via chainable `,c.jsx(n.code,{children:`setConnectionString()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe URI Reconnection`}),` — changing `,c.jsx(n.code,{children:`connectionString`}),` detaches and closes the previous client in the background (without unhandled promise rejections) and recreates a fresh instance on the next `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Concurrent Close Barrier`}),` — tracks in-flight shutdowns via an internal barrier promise so concurrent or sequential `,c.jsx(n.code,{children:`close()`}),` calls wait for all detached clients to finish closing cleanly.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Credential-Safe Error Routing`}),` — reports missing/blank connection strings and client shutdown errors through `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` (`,c.jsx(n.code,{children:`group: 'cms-db'`}),`, `,c.jsx(n.code,{children:`code: 'connection'`}),`) without leaking credentials into error payloads.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Instance Isolation`}),` — stores state strictly per instance, allowing independent database managers in tests or multi-database setups.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h4,{id:`new-cmsdbinstance`,children:c.jsx(n.code,{children:`new CmsDbInstance`})}),`
`,c.jsxs(n.p,{children:[`Creates a new CMS database instance manager without opening a network connection until `,c.jsx(n.code,{children:`get()`}),` is called.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string`}),` — Optional PostgreSQL connection URI.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsDbInstance`}),` — New database instance manager.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbInstance } from '@dxtmisha/cms-api'

const dbInstance = new CmsDbInstance('postgres://user:password@localhost:5432/cms')
`})}),`
`,c.jsx(n.h3,{id:`state--access`,children:`State & Access`}),`
`,c.jsx(n.h4,{id:`has`,children:c.jsx(n.code,{children:`has`})}),`
`,c.jsx(n.p,{children:`Checks whether the managed Drizzle database instance has already been created and cached.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if initialized and currently cached, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (!dbInstance.has()) {
  console.log('Database connection has not been opened yet')
}
`})}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Returns the cached CMS Drizzle database instance, creating it lazily via `,c.jsx(n.code,{children:`CmsDbQuery.create(connectionString)`}),` on first access. Throws an `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`group: 'cms-db'`}),`, `,c.jsx(n.code,{children:`code: 'connection'`}),`) when `,c.jsx(n.code,{children:`connectionString`}),` is missing or blank (`,c.jsx(n.code,{children:`!isFilled(connectionString)`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsDb`}),` — Typed Drizzle PostgreSQL database instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbInstance } from '@dxtmisha/cms-api'

const dbInstance = new CmsDbInstance(process.env.DATABASE_URL)
const database = dbInstance.get()
`})}),`
`,c.jsx(n.h3,{id:`configuration--lifecycle`,children:`Configuration & Lifecycle`}),`
`,c.jsx(n.h4,{id:`setconnectionstring`,children:c.jsx(n.code,{children:`setConnectionString`})}),`
`,c.jsx(n.p,{children:`Updates the PostgreSQL connection URI. When the URI differs from the current value, detaches and closes any active cached instance in the background without throwing unhandled rejections. Calling with the exact same URI preserves the existing cached instance.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string`}),` — New PostgreSQL connection URI, or `,c.jsx(n.code,{children:`undefined`}),` to clear configuration.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`CmsDbInstance`}),` instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const dbInstance = new CmsDbInstance()
  .setConnectionString('postgres://user:password@localhost:5432/cms')

const database = dbInstance.get()
`})}),`
`,c.jsx(n.h4,{id:`close`,children:c.jsx(n.code,{children:`close`})}),`
`,c.jsxs(n.p,{children:[`Closes the underlying PostgreSQL client (`,c.jsx(n.code,{children:`$client.end()`}),`) for the currently cached instance and waits for any in-flight background closes triggered earlier (e.g., via `,c.jsx(n.code,{children:`setConnectionString()`}),` or concurrent `,c.jsx(n.code,{children:`close()`}),` calls). Routes client shutdown failures through `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` with `,c.jsx(n.code,{children:`group: 'cms-db'`}),`, `,c.jsx(n.code,{children:`code: 'connection'`}),`, and the original `,c.jsx(n.code,{children:`Error.cause`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),` — Resolves once the active and any previously detached client connections have finished closing.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await dbInstance.close()
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsdb`,children:`CmsDb`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`PostgresJsDatabase<typeof cmsSchema> & { $client?: Sql }`}),` — Typed Drizzle PostgreSQL database instance bound to `,c.jsx(n.code,{children:`cmsSchema`}),`, optionally exposing the underlying `,c.jsx(n.code,{children:`postgres.js`}),` client for graceful shutdown via `,c.jsx(n.code,{children:`$client.end()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`connection-lifecycle--concurrency`,children:`Connection Lifecycle & Concurrency`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsDbInstance`}),` guarantees deterministic shutdown semantics during rapid reconfigurations and concurrent teardown:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Immediate Detachment`}),`: `,c.jsx(n.code,{children:`close()`}),` clears `,c.jsx(n.code,{children:`this.instance = undefined`}),` synchronously before awaiting `,c.jsx(n.code,{children:`$client.end()`}),`, so concurrent `,c.jsx(n.code,{children:`close()`}),` calls do not invoke `,c.jsx(n.code,{children:`end()`}),` twice on the same client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Parallel Close & Drain Barrier`}),`: If a previous client is still closing in the background after `,c.jsx(n.code,{children:`setConnectionString()`}),`, a new `,c.jsx(n.code,{children:`close()`}),` starts closing the newly created client immediately in parallel and tracks both via an internal settled barrier until every client has finished closing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Failure Recovery`}),`: If `,c.jsx(n.code,{children:`CmsDbQuery.create()`}),` throws during `,c.jsx(n.code,{children:`get()`}),`, no broken instance is cached, allowing immediate recovery after setting a valid connection URI.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};