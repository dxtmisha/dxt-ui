import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-nitro/Functions/initCmsNitro - Nitro CMS Core Initializer`}),`
`,c.jsx(t.h1,{id:`initcmsnitro`,children:c.jsx(t.code,{children:`initCmsNitro`})}),`
`,c.jsxs(t.p,{children:[`Normalizes Nitro CMS plugin options and delegates runtime initialization and database seeding to `,c.jsx(t.code,{children:`initCmsApi`}),` from `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Option Normalization`}),`: Delegates `,c.jsx(t.code,{children:`connectionString`}),` normalization to `,c.jsx(t.code,{children:`resolveCmsConnection(connectionString)`}),`, omitting empty or whitespace-only strings so existing connection defaults are preserved.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Core Initialization`}),`: Invokes `,c.jsx(t.code,{children:`await initCmsApi(...)`}),` to register CMS error causes, configure providers (`,c.jsx(t.code,{children:`password`}),`, `,c.jsx(t.code,{children:`file`}),`, `,c.jsx(t.code,{children:`storage`}),`, `,c.jsx(t.code,{children:`auth`}),`, `,c.jsx(t.code,{children:`database`}),`), and idempotently seed default CMS database records.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsApiInitOptions`}),` — Optional CMS initialization configuration.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsNitroInitResult>`}),` — Seeded created origins, permissions, roles, and administrator user.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initCmsNitro } from '@dxtmisha/cms-nitro'

const result = await initCmsNitro({
  connectionString: process.env.DATABASE_URL,
  auth: {
    cookieOptions: { secure: false }
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};