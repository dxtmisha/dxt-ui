import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/seedCmsDatabase - Full CMS Database Seeding`}),`
`,c.jsx(t.h1,{id:`seedcmsdatabase`,children:c.jsx(t.code,{children:`seedCmsDatabase`})}),`
`,c.jsxs(t.p,{children:[`Orchestrates idempotent initialization of all core CMS records in strict dependency order: created origins (`,c.jsx(t.code,{children:`seedCmsCreatedOrigins`}),`), permissions (`,c.jsx(t.code,{children:`seedCmsPermissions`}),`), roles with role-permission links (`,c.jsx(t.code,{children:`seedCmsRoles`}),`), and the default administrator user with role links (`,c.jsx(t.code,{children:`seedCmsAdminUser`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — Typed Drizzle database instance or active transaction executor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsSeedOptions`}),` — Extends or overrides the defaults: `,c.jsx(t.code,{children:`createdOrigins`}),`, `,c.jsx(t.code,{children:`permissions`}),`, `,c.jsx(t.code,{children:`roles`}),`, `,c.jsx(t.code,{children:`adminUser`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsSeedResult>`}),` — Structured object containing persisted `,c.jsx(t.code,{children:`createdOrigins`}),`, `,c.jsx(t.code,{children:`permissions`}),`, `,c.jsx(t.code,{children:`roles`}),`, and `,c.jsx(t.code,{children:`adminUser`}),` (without `,c.jsx(t.code,{children:`passwordHash`}),`).`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { seedCmsDatabase } from '@dxtmisha/cms-api'

const result = await db.transaction(async (tx) => {
  return await seedCmsDatabase(tx)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};