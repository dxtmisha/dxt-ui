import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Composables/useCmsDb - Shared Database Instance`}),`
`,c.jsx(n.h1,{id:`usecmsdb`,children:c.jsx(n.code,{children:`useCmsDb`})}),`
`,c.jsxs(n.p,{children:[`Composable that exposes database connection and lifecycle helpers backed by a lazily initialized shared `,c.jsx(n.code,{children:`CmsDbInstance`}),` singleton in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. All calls to `,c.jsx(n.code,{children:`useCmsDb()`}),` within the same Node.js process return handlers bound to the exact same `,c.jsx(n.code,{children:`CmsDbInstance`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Shared Singleton Access`}),` — lazily creates one `,c.jsx(n.code,{children:`CmsDbInstance`}),` on first invocation and shares it across all CMS database handlers (including the default `,c.jsx(n.code,{children:`databaseInstance`}),` parameter in `,c.jsx(n.code,{children:`CmsDbAbstract`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Connection Lifecycle`}),` — does not open a PostgreSQL connection until `,c.jsx(n.code,{children:`getCmsDb()`}),` or `,c.jsx(n.code,{children:`cmsDbInstance.get()`}),` is called.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Lifecycle Helpers`}),` — provides direct functions to configure the connection URI (`,c.jsx(n.code,{children:`setCmsDbConnectionString`}),`), retrieve the Drizzle database (`,c.jsx(n.code,{children:`getCmsDb`}),`), and gracefully shut down the client (`,c.jsx(n.code,{children:`closeCmsDb`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Returns (`,c.jsx(n.code,{children:`UseCmsDbReturn`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cmsDbInstance: CmsDbInstance`}),` — Managed shared `,c.jsx(n.code,{children:`CmsDbInstance`}),` class instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCmsDb: () => CmsDb`}),` — Returns the managed Drizzle PostgreSQL database instance, creating it lazily when needed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCmsDbConnectionString: (connectionString?: string) => void`}),` — Updates the PostgreSQL connection URI on the shared `,c.jsx(n.code,{children:`CmsDbInstance`}),`, closing any previous active client in the background when changed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`closeCmsDb: () => Promise<void>`}),` — Gracefully closes the underlying PostgreSQL client connection and waits for any in-flight closes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useCmsDb } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h2,{id:`architecture`,children:`Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useCmsDb`}),` maintains a module-scoped `,c.jsx(n.code,{children:`CmsDbInstance`}),` reference created on first call. Base classes such as `,c.jsx(n.code,{children:`CmsDbAbstract`}),` default their `,c.jsx(n.code,{children:`databaseInstance`}),` constructor parameter to `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`, while still allowing callers and unit tests to inject isolated `,c.jsx(n.code,{children:`new CmsDbInstance(...)`}),` instances explicitly.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};