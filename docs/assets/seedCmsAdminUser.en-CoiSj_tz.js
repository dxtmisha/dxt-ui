import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/seedCmsAdminUser - Default Administrator Seeding`}),`
`,c.jsx(t.h1,{id:`seedcmsadminuser`,children:c.jsx(t.code,{children:`seedCmsAdminUser`})}),`
`,c.jsxs(t.p,{children:[`Idempotently seeds the default CMS administrator account (`,c.jsx(t.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`) into the `,c.jsx(t.code,{children:`users`}),` table with `,c.jsx(t.code,{children:`onConflictDoNothing({ target: users.email })`}),`, loads the persisted public record excluding `,c.jsx(t.code,{children:`passwordHash`}),`, and assigns the configured default roles (`,c.jsx(t.code,{children:`super_admin`}),`) through `,c.jsx(t.code,{children:`seedCmsRelationByCode`}),`.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Extracts `,c.jsx(t.code,{children:`roles`}),` (`,c.jsx(t.code,{children:`roleCodes`}),`) and user insert columns from `,c.jsx(t.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Inserts the default administrator user into `,c.jsx(t.code,{children:`users`}),` using `,c.jsx(t.code,{children:`.onConflictDoNothing({ target: users.email })`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Selects public columns (`,c.jsx(t.code,{children:`USER_PUBLIC_COLUMNS`}),`, excluding `,c.jsx(t.code,{children:`passwordHash`}),`) for that email from `,c.jsx(t.code,{children:`users`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Links the resolved user ID with `,c.jsx(t.code,{children:`roleCodes`}),` in `,c.jsx(t.code,{children:`userRoles`}),` via `,c.jsx(t.code,{children:`seedCmsRelationByCode`}),` when the user record exists.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — Typed Drizzle database instance or active transaction executor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`customAdminUser?: CmsAdminUserSeed | false`}),` — Custom administrator account instead of `,c.jsx(t.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`; pass `,c.jsx(t.code,{children:`false`}),` to skip seeding.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsUserPublic | undefined>`}),` — Public administrator user record without `,c.jsx(t.code,{children:`passwordHash`}),`, or `,c.jsx(t.code,{children:`undefined`}),` if no record was returned.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { seedCmsAdminUser } from '@dxtmisha/cms-api'

const adminUser = await db.transaction(async (tx) => {
  return await seedCmsAdminUser(tx)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};