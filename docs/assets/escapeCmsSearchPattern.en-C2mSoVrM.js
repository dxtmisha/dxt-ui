import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/escapeCmsSearchPattern - SQL Search Escaping`}),`
`,c.jsx(t.h1,{id:`escapecmssearchpattern`,children:c.jsx(t.code,{children:`escapeCmsSearchPattern`})}),`
`,c.jsxs(t.p,{children:[`Escapes PostgreSQL `,c.jsx(t.code,{children:`LIKE`}),` / `,c.jsx(t.code,{children:`ILIKE`}),` special wildcard and escape characters (`,c.jsx(t.code,{children:`\\`}),`, `,c.jsx(t.code,{children:`%`}),`, and `,c.jsx(t.code,{children:`_`}),`) in a single regular-expression pass (`,c.jsx(t.code,{children:`REGEXP_SEARCH_PATTERN`}),`). Prevents user-supplied search queries from injecting unintended wildcard patterns when constructing `,c.jsx(t.code,{children:`%pattern%`}),` database predicates in `,c.jsx(t.code,{children:`CmsDbListSearchAbstract`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — Raw search term to escape.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — Escaped string safe to wrap with `,c.jsx(t.code,{children:`%...%`}),` inside `,c.jsx(t.code,{children:`ILIKE`}),` / `,c.jsx(t.code,{children:`LIKE`}),` queries.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { escapeCmsSearchPattern } from '@dxtmisha/cms-api'

escapeCmsSearchPattern('100%_test\\\\')
// '100\\\\%\\\\_test\\\\\\\\'

escapeCmsSearchPattern('plain-text')
// 'plain-text'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};