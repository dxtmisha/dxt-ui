import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/1. Initialization & Seeding`}),`
`,c.jsx(t.h1,{id:`initialization--seeding`,children:`Initialization & Seeding`}),`
`,c.jsxs(t.p,{children:[`Before handling requests, `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` initializes error causes, database connections, password hashing, and default system records (created origins, permissions, roles, and the initial administrator user).`]}),`
`,c.jsxs(t.h2,{id:`quick-start-with-initcmsapi`,children:[`Quick Start with `,c.jsx(t.code,{children:`initCmsApi`})]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`initCmsApi`}),` is the main entry point for bootstrapping the CMS backend on server startup:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { initCmsApi } from '@dxtmisha/cms-api'

const seeded = await initCmsApi({
  connectionString: process.env.DATABASE_URL
})
`})}),`
`,c.jsxs(t.h3,{id:`what-initcmsapi-does`,children:[`What `,c.jsx(t.code,{children:`initCmsApi`}),` does`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Registers CMS error causes via `,c.jsx(t.code,{children:`registerCmsErrorCauses()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Initializes the PostgreSQL connection via `,c.jsx(t.code,{children:`CmsDbInstance`}),` (when `,c.jsx(t.code,{children:`connectionString`}),` or configuration is provided).`]}),`
`,c.jsxs(t.li,{children:[`Configures `,c.jsx(t.code,{children:`CmsAuth`}),` defaults when `,c.jsx(t.code,{children:`authConfig`}),` is passed.`]}),`
`,c.jsxs(t.li,{children:[`Seeds baseline records idempotently via `,c.jsx(t.code,{children:`seedCmsDatabase()`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsCreatedOrigins()`}),` — default origins (`,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`admin`}),`, etc.)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsPermissions()`}),` — baseline CMS permissions`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsRoles()`}),` — baseline roles and role-permission relations`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsAdminUser()`}),` — initial administrator account with assigned roles`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`idempotent-seeding-utilities`,children:`Idempotent Seeding Utilities`}),`
`,c.jsx(t.p,{children:`You can also invoke individual seeders when building custom setup scripts:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsByCode`}),` — inserts or updates records by unique `,c.jsx(t.code,{children:`code`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsRelationByCode`}),` — links entities in junction tables by `,c.jsx(t.code,{children:`code`})]}),`
`]}),`
`,c.jsx(t.h2,{id:`password-hashing-configuration`,children:`Password Hashing Configuration`}),`
`,c.jsxs(t.p,{children:[`Use `,c.jsx(t.code,{children:`CmsPassword.init(hashFn, verifyFn)`}),` to plug in your runtime password hashing library (e.g., `,c.jsx(t.code,{children:`argon2`}),`, `,c.jsx(t.code,{children:`bcrypt`}),`, or `,c.jsx(t.code,{children:`scrypt`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.init(
  async (password) => await hashPassword(password),
  async (password, hash) => await verifyPassword(password, hash)
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};