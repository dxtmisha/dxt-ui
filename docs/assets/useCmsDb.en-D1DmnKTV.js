import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Composables/useCmsDb - Shared Database Instance`}),`
`,c.jsx(t.h1,{id:`usecmsdb`,children:c.jsx(t.code,{children:`useCmsDb`})}),`
`,c.jsxs(t.p,{children:[`Composable that exposes database connection and lifecycle helpers backed by a lazily initialized shared `,c.jsx(t.code,{children:`CmsDbInstance`}),` singleton in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. All calls to `,c.jsx(t.code,{children:`useCmsDb()`}),` within the same Node.js process return handlers bound to the exact same `,c.jsx(t.code,{children:`CmsDbInstance`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Shared Singleton Access`}),` — lazily creates one `,c.jsx(t.code,{children:`CmsDbInstance`}),` on first invocation and shares it across all CMS database handlers (including the default `,c.jsx(t.code,{children:`databaseInstance`}),` parameter in `,c.jsx(t.code,{children:`CmsDbAbstract`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Connection Lifecycle`}),` — does not open a PostgreSQL connection until `,c.jsx(t.code,{children:`getCmsDb()`}),` or `,c.jsx(t.code,{children:`cmsDbInstance.get()`}),` is called.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Lifecycle Helpers`}),` — provides direct functions to configure the connection URI (`,c.jsx(t.code,{children:`setCmsDbConnectionString`}),`), retrieve the Drizzle database (`,c.jsx(t.code,{children:`getCmsDb`}),`), and gracefully shut down the client (`,c.jsx(t.code,{children:`closeCmsDb`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Returns (`,c.jsx(t.code,{children:`UseCmsDbReturn`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cmsDbInstance: CmsDbInstance`}),` — Managed shared `,c.jsx(t.code,{children:`CmsDbInstance`}),` class instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCmsDb: () => CmsDb`}),` — Returns the managed Drizzle PostgreSQL database instance, creating it lazily when needed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCmsDbConnectionString: (connectionString?: string) => void`}),` — Updates the PostgreSQL connection URI on the shared `,c.jsx(t.code,{children:`CmsDbInstance`}),`, closing any previous active client in the background when changed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`closeCmsDb: () => Promise<void>`}),` — Gracefully closes the underlying PostgreSQL client connection and waits for any in-flight closes.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useCmsDb } from '@dxtmisha/cms-api'

const {
  cmsDbInstance,
  setCmsDbConnectionString,
  getCmsDb,
  closeCmsDb
} = useCmsDb()

// Configure PostgreSQL connection URI at server startup
setCmsDbConnectionString(process.env.DATABASE_URL)

// Lazily acquire the Drizzle database instance
const database = getCmsDb()

// Shut down cleanly on process exit
await closeCmsDb()
`})}),`
`,c.jsx(t.h2,{id:`architecture`,children:`Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`useCmsDb`}),` maintains a module-scoped `,c.jsx(t.code,{children:`CmsDbInstance`}),` reference created on first call. Base classes such as `,c.jsx(t.code,{children:`CmsDbAbstract`}),` default their `,c.jsx(t.code,{children:`databaseInstance`}),` constructor parameter to `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`, while still allowing callers and unit tests to inject isolated `,c.jsx(t.code,{children:`new CmsDbInstance(...)`}),` instances explicitly.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};