import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/seedCmsAdminUser - Default Administrator Seeding`}),`
`,c.jsx(n.h1,{id:`seedcmsadminuser`,children:c.jsx(n.code,{children:`seedCmsAdminUser`})}),`
`,c.jsxs(n.p,{children:[`Idempotently seeds the default CMS administrator account (`,c.jsx(n.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`) into the `,c.jsx(n.code,{children:`users`}),` table with `,c.jsx(n.code,{children:`onConflictDoNothing({ target: users.email })`}),`, loads the persisted public record excluding `,c.jsx(n.code,{children:`passwordHash`}),`, and assigns the configured default roles (`,c.jsx(n.code,{children:`super_admin`}),`) through `,c.jsx(n.code,{children:`seedCmsRelationByCode`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Extracts `,c.jsx(n.code,{children:`roles`}),` (`,c.jsx(n.code,{children:`roleCodes`}),`) and user insert columns from `,c.jsx(n.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Inserts the default administrator user into `,c.jsx(n.code,{children:`users`}),` using `,c.jsx(n.code,{children:`.onConflictDoNothing({ target: users.email })`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Selects public columns (`,c.jsx(n.code,{children:`USER_PUBLIC_COLUMNS`}),`, excluding `,c.jsx(n.code,{children:`passwordHash`}),`) for that email from `,c.jsx(n.code,{children:`users`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Links the resolved user ID with `,c.jsx(n.code,{children:`roleCodes`}),` in `,c.jsx(n.code,{children:`userRoles`}),` via `,c.jsx(n.code,{children:`seedCmsRelationByCode`}),` when the user record exists.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — Typed Drizzle database instance or active transaction executor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`customAdminUser?: CmsAdminUserSeed | false`}),` — Custom administrator account instead of `,c.jsx(n.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`; pass `,c.jsx(n.code,{children:`false`}),` to skip seeding.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsUserPublic | undefined>`}),` — Public administrator user record without `,c.jsx(n.code,{children:`passwordHash`}),`, or `,c.jsx(n.code,{children:`undefined`}),` if no record was returned.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsAdminUser } from '@dxtmisha/cms-api'

const adminUser = await db.transaction(async (tx) => {
  return await seedCmsAdminUser(tx)
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};