import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-nitro/Functions/initCmsNitro - Nitro CMS Core Initializer`}),`
`,c.jsx(n.h1,{id:`initcmsnitro`,children:c.jsx(n.code,{children:`initCmsNitro`})}),`
`,c.jsxs(n.p,{children:[`Normalizes Nitro CMS plugin options and delegates runtime initialization and database seeding to `,c.jsx(n.code,{children:`initCms`}),` from `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Option Normalization`}),`: Delegates `,c.jsx(n.code,{children:`connectionString`}),` normalization to `,c.jsx(n.code,{children:`resolveCmsConnection(connectionString)`}),`, omitting empty or whitespace-only strings so existing connection defaults are preserved.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Core Initialization`}),`: Invokes `,c.jsx(n.code,{children:`await initCms(...)`}),` to register CMS error causes, configure providers (`,c.jsx(n.code,{children:`password`}),`, `,c.jsx(n.code,{children:`file`}),`, `,c.jsx(n.code,{children:`storage`}),`, `,c.jsx(n.code,{children:`auth`}),`, `,c.jsx(n.code,{children:`database`}),`), and idempotently seed default CMS database records.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsInitOptions`}),` — Optional CMS initialization configuration.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsNitroInitResult>`}),` — Seeded created origins, permissions, roles, and administrator user.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { initCmsNitro } from '@dxtmisha/cms-nitro'

const result = await initCmsNitro({
  connectionString: process.env.DATABASE_URL,
  auth: {
    cookieOptions: { secure: false }
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};