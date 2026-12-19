import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/1. Initialization & Seeding`}),`
`,c.jsx(n.h1,{id:`initialization--seeding`,children:`Initialization & Seeding`}),`
`,c.jsxs(n.p,{children:[`Before handling requests, `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` initializes error causes, database connections, password hashing, and default system records (created origins, permissions, roles, and the initial administrator user).`]}),`
`,c.jsxs(n.h2,{id:`quick-start-with-initcms`,children:[`Quick Start with `,c.jsx(n.code,{children:`initCms`})]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`initCms`}),` is the main entry point for bootstrapping the CMS backend on server startup:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { initCms } from '@dxtmisha/cms-api'

const seeded = await initCms({
  connectionString: process.env.DATABASE_URL
})
`})}),`
`,c.jsxs(n.h3,{id:`what-initcms-does`,children:[`What `,c.jsx(n.code,{children:`initCms`}),` does`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Registers CMS error causes via `,c.jsx(n.code,{children:`registerCmsErrorCauses()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Initializes the PostgreSQL connection via `,c.jsx(n.code,{children:`CmsDbInstance`}),` (when `,c.jsx(n.code,{children:`connectionString`}),` or configuration is provided).`]}),`
`,c.jsxs(n.li,{children:[`Configures `,c.jsx(n.code,{children:`CmsAuth`}),` defaults when `,c.jsx(n.code,{children:`authConfig`}),` is passed.`]}),`
`,c.jsxs(n.li,{children:[`Seeds baseline records idempotently via `,c.jsx(n.code,{children:`seedCmsDatabase()`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsCreatedOrigins()`}),` — default origins (`,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`admin`}),`, etc.)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsPermissions()`}),` — baseline CMS permissions`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsRoles()`}),` — baseline roles and role-permission relations`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsAdminUser()`}),` — initial administrator account with assigned roles`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`idempotent-seeding-utilities`,children:`Idempotent Seeding Utilities`}),`
`,c.jsx(n.p,{children:`You can also invoke individual seeders when building custom setup scripts:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsByCode`}),` — inserts or updates records by unique `,c.jsx(n.code,{children:`code`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsRelationByCode`}),` — links entities in junction tables by `,c.jsx(n.code,{children:`code`})]}),`
`]}),`
`,c.jsx(n.h2,{id:`password-hashing-configuration`,children:`Password Hashing Configuration`}),`
`,c.jsxs(n.p,{children:[`Use `,c.jsx(n.code,{children:`CmsPassword.init(hashFn, verifyFn)`}),` to plug in your runtime password hashing library (e.g., `,c.jsx(n.code,{children:`argon2`}),`, `,c.jsx(n.code,{children:`bcrypt`}),`, or `,c.jsx(n.code,{children:`scrypt`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.init(
  async (password) => await hashPassword(password),
  async (password, hash) => await verifyPassword(password, hash)
)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};