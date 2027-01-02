import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/initCmsApi - CMS Runtime Initialization`}),`
`,c.jsx(t.h1,{id:`initcmsapi`,children:c.jsx(t.code,{children:`initCmsApi`})}),`
`,c.jsxs(t.p,{children:[`Initializes core CMS runtime infrastructure in strict startup order: registers CMS error cause definitions via `,c.jsx(t.code,{children:`registerCmsErrorCauses`}),`, applies optional custom password provider listeners (`,c.jsx(t.code,{children:`CmsPassword.init`}),`) and database connection URI (`,c.jsx(t.code,{children:`useCmsDb().setCmsDbConnectionString`}),`), resolves the database executor, and idempotently seeds default CMS records via `,c.jsx(t.code,{children:`seedCmsDatabase`}),`.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Calls `,c.jsx(t.code,{children:`registerCmsErrorCauses(options.errorCenter, options.causes)`}),` so structured error messages are registered before any database checks execute.`]}),`
`,c.jsxs(t.li,{children:[`Registers built-in `,c.jsx(t.code,{children:`cms-api`}),` translation dictionaries (`,c.jsx(t.code,{children:`translateList`}),` + English fallback) and optional `,c.jsx(t.code,{children:`options.translateFiles`}),` / `,c.jsx(t.code,{children:`options.translateLocations`}),` via `,c.jsx(t.code,{children:`Translate`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Applies optional providers and configs (`,c.jsx(t.code,{children:`password`}),`, `,c.jsx(t.code,{children:`file`}),`, `,c.jsx(t.code,{children:`email`}),`, `,c.jsx(t.code,{children:`sms`}),`, `,c.jsx(t.code,{children:`storage`}),`, `,c.jsx(t.code,{children:`auth`}),`, `,c.jsx(t.code,{children:`passwordReset`}),`, `,c.jsx(t.code,{children:`connectionString`}),`).`]}),`
`,c.jsxs(t.li,{children:[`When `,c.jsx(t.code,{children:`options.seed === false`}),`, skips database resolution and seeding, returning an empty `,c.jsx(t.code,{children:`CmsSeedResult`}),`. Otherwise resolves `,c.jsx(t.code,{children:`options.database`}),` or `,c.jsx(t.code,{children:`useCmsDb().getCmsDb()`}),` and executes `,c.jsx(t.code,{children:`await seedCmsDatabase(database, seedOptions)`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsApiInitOptions`}),` — Optional initialization configuration:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString?: string`}),` — PostgreSQL connection URI passed to `,c.jsx(t.code,{children:`useCmsDb().setCmsDbConnectionString()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database?: CmsDbExecutor`}),` — Typed Drizzle database instance or active transaction executor (defaults to `,c.jsx(t.code,{children:`useCmsDb().getCmsDb()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenter?: ErrorCenterInstance`}),` — Target `,c.jsx(t.code,{children:`ErrorCenter`}),` instance for registering CMS error causes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`causes?: ErrorCenterCauseList`}),` — Custom error cause list replacing the built-in CMS causes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password?: CmsPasswordInitOptions`}),` — Optional custom password provider settings:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hash?: CmsPasswordHashListener`}),` — Custom password hashing callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`verify?: CmsPasswordVerifyListener`}),` — Custom password verification callback.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateFiles?: TranslateDataFile`}),` — Additional lazy translation file loaders registered after default `,c.jsx(t.code,{children:`cms-api`}),` dictionaries.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateLocations?: Record<string, Record<string, string>>`}),` — Additional synchronous translation dictionaries by locale.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seed?: boolean | CmsSeedOptions`}),` — Controls database seeding: `,c.jsx(t.code,{children:`true`}),` (default) seeds defaults, `,c.jsx(t.code,{children:`false`}),` skips seeding without touching the database, or pass `,c.jsx(t.code,{children:`CmsSeedOptions`}),` (`,c.jsx(t.code,{children:`createdOrigins`}),`, `,c.jsx(t.code,{children:`permissions`}),`, `,c.jsx(t.code,{children:`roles`}),`, `,c.jsx(t.code,{children:`adminUser`}),`) to extend/override defaults.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsSeedResult>`}),` — Structured seed result containing `,c.jsx(t.code,{children:`createdOrigins`}),`, `,c.jsx(t.code,{children:`permissions`}),`, `,c.jsx(t.code,{children:`roles`}),`, and `,c.jsx(t.code,{children:`adminUser`}),`.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import argon2 from 'argon2'
import { initCmsApi } from '@dxtmisha/cms-api'

// Initialize with custom connection string and Argon2 password provider
const result = await initCmsApi({
  connectionString: process.env.DATABASE_URL,
  password: {
    hash: password => argon2.hash(password),
    verify: (password, hash) => argon2.verify(hash, password)
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};