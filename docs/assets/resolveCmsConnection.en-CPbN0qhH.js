import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-nitro/Functions/resolveCmsConnection - Connection String Option Normalizer`}),`
`,c.jsx(n.h1,{id:`resolvecmsconnection`,children:c.jsx(n.code,{children:`resolveCmsConnection`})}),`
`,c.jsxs(n.p,{children:[`Normalizes a PostgreSQL connection string into a spreadable option object for `,c.jsx(n.code,{children:`CmsInitOptions`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trimming`}),`: Strips leading and trailing whitespace from non-empty strings and returns `,c.jsx(n.code,{children:`{ connectionString }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Fallback`}),`: Returns `,c.jsx(n.code,{children:`{}`}),` when `,c.jsx(n.code,{children:`connectionString`}),` is omitted, `,c.jsx(n.code,{children:`null`}),`, empty, or whitespace-only so default database connection settings are not overwritten.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string | null`}),` — Raw PostgreSQL connection URI.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Pick<CmsInitOptions, 'connectionString'>`}),` — Object containing `,c.jsx(n.code,{children:`{ connectionString }`}),` or `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { resolveCmsConnection } from '@dxtmisha/cms-nitro'

resolveCmsConnection('  postgres://localhost:5432/cms  ') // { connectionString: 'postgres://localhost:5432/cms' }
resolveCmsConnection('   ') // {}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};