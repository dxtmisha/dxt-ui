import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-nitro/Functions/resolveCmsConnection - Connection String Option Normalizer`}),`
`,c.jsx(t.h1,{id:`resolvecmsconnection`,children:c.jsx(t.code,{children:`resolveCmsConnection`})}),`
`,c.jsxs(t.p,{children:[`Normalizes a PostgreSQL connection string into a spreadable option object for `,c.jsx(t.code,{children:`CmsApiInitOptions`}),`.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trimming`}),`: Strips leading and trailing whitespace from non-empty strings and returns `,c.jsx(t.code,{children:`{ connectionString }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Fallback`}),`: Returns `,c.jsx(t.code,{children:`{}`}),` when `,c.jsx(t.code,{children:`connectionString`}),` is omitted, `,c.jsx(t.code,{children:`null`}),`, empty, or whitespace-only so default database connection settings are not overwritten.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString?: string | null`}),` — Raw PostgreSQL connection URI.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Pick<CmsApiInitOptions, 'connectionString'>`}),` — Object containing `,c.jsx(t.code,{children:`{ connectionString }`}),` or `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { resolveCmsConnection } from '@dxtmisha/cms-nitro'

resolveCmsConnection('  postgres://localhost:5432/cms  ') // { connectionString: 'postgres://localhost:5432/cms' }
resolveCmsConnection('   ') // {}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};