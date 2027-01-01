import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/seedCmsCreatedOrigins - Default Created Origins Seeding`}),`
`,c.jsx(t.h1,{id:`seedcmscreatedorigins`,children:c.jsx(t.code,{children:`seedCmsCreatedOrigins`})}),`
`,c.jsxs(t.p,{children:[`Idempotently seeds the default CMS created origin records (`,c.jsx(t.code,{children:`CMS_DEFAULT_CREATED_ORIGINS`}),`: `,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`admin`}),`, `,c.jsx(t.code,{children:`user`}),`, `,c.jsx(t.code,{children:`web`}),`, `,c.jsx(t.code,{children:`api`}),`) into the `,c.jsx(t.code,{children:`created_origins`}),` table via `,c.jsx(t.code,{children:`seedCmsByCode`}),` and returns the persisted rows.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — Typed Drizzle database instance or active transaction executor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`customOrigins?: readonly CmsNewCreatedOrigin[]`}),` — Optional custom records that extend or override the defaults.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsCreatedOrigin[]>`}),` — List of persisted created origin records.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { seedCmsCreatedOrigins } from '@dxtmisha/cms-api'

const origins = await seedCmsCreatedOrigins(db)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};