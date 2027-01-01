import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/initCmsApi - CMS Runtime Initialization`}),`
`,c.jsx(n.h1,{id:`initcmsapi`,children:c.jsx(n.code,{children:`initCmsApi`})}),`
`,c.jsxs(n.p,{children:[`Initializes core CMS runtime infrastructure in strict startup order: registers CMS error cause definitions via `,c.jsx(n.code,{children:`registerCmsErrorCauses`}),`, applies optional custom password provider listeners (`,c.jsx(n.code,{children:`CmsPassword.init`}),`) and database connection URI (`,c.jsx(n.code,{children:`useCmsDb().setCmsDbConnectionString`}),`), resolves the database executor, and idempotently seeds default CMS records via `,c.jsx(n.code,{children:`seedCmsDatabase`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Calls `,c.jsx(n.code,{children:`registerCmsErrorCauses(options.errorCenter, options.causes)`}),` so structured error messages are registered before any database checks execute.`]}),`
`,c.jsxs(n.li,{children:[`Registers built-in `,c.jsx(n.code,{children:`cms-api`}),` translation dictionaries (`,c.jsx(n.code,{children:`translateList`}),` + English fallback) and optional `,c.jsx(n.code,{children:`options.translateFiles`}),` / `,c.jsx(n.code,{children:`options.translateLocations`}),` via `,c.jsx(n.code,{children:`Translate`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Applies optional providers and configs (`,c.jsx(n.code,{children:`password`}),`, `,c.jsx(n.code,{children:`file`}),`, `,c.jsx(n.code,{children:`email`}),`, `,c.jsx(n.code,{children:`sms`}),`, `,c.jsx(n.code,{children:`storage`}),`, `,c.jsx(n.code,{children:`auth`}),`, `,c.jsx(n.code,{children:`passwordReset`}),`, `,c.jsx(n.code,{children:`connectionString`}),`).`]}),`
`,c.jsxs(n.li,{children:[`When `,c.jsx(n.code,{children:`options.seed === false`}),`, skips database resolution and seeding, returning an empty `,c.jsx(n.code,{children:`CmsSeedResult`}),`. Otherwise resolves `,c.jsx(n.code,{children:`options.database`}),` or `,c.jsx(n.code,{children:`useCmsDb().getCmsDb()`}),` and executes `,c.jsx(n.code,{children:`await seedCmsDatabase(database, seedOptions)`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsApiInitOptions`}),` — Optional initialization configuration:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string`}),` — PostgreSQL connection URI passed to `,c.jsx(n.code,{children:`useCmsDb().setCmsDbConnectionString()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database?: CmsDbExecutor`}),` — Typed Drizzle database instance or active transaction executor (defaults to `,c.jsx(n.code,{children:`useCmsDb().getCmsDb()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCenter?: ErrorCenterInstance`}),` — Target `,c.jsx(n.code,{children:`ErrorCenter`}),` instance for registering CMS error causes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`causes?: ErrorCenterCauseList`}),` — Custom error cause list replacing the built-in CMS causes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password?: CmsPasswordInitOptions`}),` — Optional custom password provider settings:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hash?: CmsPasswordHashListener`}),` — Custom password hashing callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`verify?: CmsPasswordVerifyListener`}),` — Custom password verification callback.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateFiles?: TranslateDataFile`}),` — Additional lazy translation file loaders registered after default `,c.jsx(n.code,{children:`cms-api`}),` dictionaries.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateLocations?: Record<string, Record<string, string>>`}),` — Additional synchronous translation dictionaries by locale.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seed?: boolean | CmsSeedOptions`}),` — Controls database seeding: `,c.jsx(n.code,{children:`true`}),` (default) seeds defaults, `,c.jsx(n.code,{children:`false`}),` skips seeding without touching the database, or pass `,c.jsx(n.code,{children:`CmsSeedOptions`}),` (`,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),`, `,c.jsx(n.code,{children:`adminUser`}),`) to extend/override defaults.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsSeedResult>`}),` — Structured seed result containing `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),`, and `,c.jsx(n.code,{children:`adminUser`}),`.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import argon2 from 'argon2'
import { initCmsApi } from '@dxtmisha/cms-api'

// Initialize with custom connection string and Argon2 password provider
const result = await initCmsApi({
  connectionString: process.env.DATABASE_URL,
  password: {
    hash: password => argon2.hash(password),
    verify: (password, hash) => argon2.verify(hash, password)
  }
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};