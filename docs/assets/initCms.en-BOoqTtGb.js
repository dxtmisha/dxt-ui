import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/initCms - CMS Runtime Initialization`}),`
`,c.jsx(n.h1,{id:`initcms`,children:c.jsx(n.code,{children:`initCms`})}),`
`,c.jsxs(n.p,{children:[`Initializes core CMS runtime infrastructure in strict startup order: registers CMS error cause definitions via `,c.jsx(n.code,{children:`registerCmsErrorCauses`}),`, applies optional custom password provider listeners (`,c.jsx(n.code,{children:`CmsPassword.init`}),`) and database connection URI (`,c.jsx(n.code,{children:`useCmsDb().setCmsDbConnectionString`}),`), resolves the database executor, and idempotently seeds default CMS records via `,c.jsx(n.code,{children:`seedCmsDatabase`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Calls `,c.jsx(n.code,{children:`registerCmsErrorCauses(options.errorCenter, options.causes)`}),` so structured error messages are registered before any database checks execute.`]}),`
`,c.jsxs(n.li,{children:[`When `,c.jsx(n.code,{children:`options.password`}),` is provided, configures custom password hashing/verification handlers via `,c.jsx(n.code,{children:`CmsPassword.init(options.password.hash, options.password.verify)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`When `,c.jsx(n.code,{children:`options.connectionString`}),` is defined, updates the shared connection URI via `,c.jsx(n.code,{children:`useCmsDb().setCmsDbConnectionString(options.connectionString)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Uses `,c.jsx(n.code,{children:`options.database`}),` when provided, or resolves the shared instance lazily via `,c.jsx(n.code,{children:`useCmsDb().getCmsDb()`}),`, then executes `,c.jsx(n.code,{children:`await seedCmsDatabase(database)`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsInitOptions`}),` — Optional initialization configuration:`,`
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
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsSeedResult>`}),` — Structured seed result containing `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),`, and `,c.jsx(n.code,{children:`adminUser`}),`.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import argon2 from 'argon2'
import { initCms } from '@dxtmisha/cms-api'

// Initialize with custom connection string and Argon2 password provider
const result = await initCms({
  connectionString: process.env.DATABASE_URL,
  password: {
    hash: password => argon2.hash(password),
    verify: (password, hash) => argon2.verify(hash, password)
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};