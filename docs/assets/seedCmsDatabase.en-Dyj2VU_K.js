import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/seedCmsDatabase - Full CMS Database Seeding`}),`
`,c.jsx(n.h1,{id:`seedcmsdatabase`,children:c.jsx(n.code,{children:`seedCmsDatabase`})}),`
`,c.jsxs(n.p,{children:[`Orchestrates idempotent initialization of all core CMS records in strict dependency order: created origins (`,c.jsx(n.code,{children:`seedCmsCreatedOrigins`}),`), permissions (`,c.jsx(n.code,{children:`seedCmsPermissions`}),`), roles with role-permission links (`,c.jsx(n.code,{children:`seedCmsRoles`}),`), and the default administrator user with role links (`,c.jsx(n.code,{children:`seedCmsAdminUser`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — Typed Drizzle database instance or active transaction executor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsSeedOptions`}),` — Extends or overrides the defaults: `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),`, `,c.jsx(n.code,{children:`adminUser`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsSeedResult>`}),` — Structured object containing persisted `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),`, and `,c.jsx(n.code,{children:`adminUser`}),` (without `,c.jsx(n.code,{children:`passwordHash`}),`).`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsDatabase } from '@dxtmisha/cms-api'

const result = await db.transaction(async (tx) => {
  return await seedCmsDatabase(tx)
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};