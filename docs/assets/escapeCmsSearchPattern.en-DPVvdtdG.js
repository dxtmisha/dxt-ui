import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/escapeCmsSearchPattern - SQL Search Escaping`}),`
`,c.jsx(n.h1,{id:`escapecmssearchpattern`,children:c.jsx(n.code,{children:`escapeCmsSearchPattern`})}),`
`,c.jsxs(n.p,{children:[`Escapes PostgreSQL `,c.jsx(n.code,{children:`LIKE`}),` / `,c.jsx(n.code,{children:`ILIKE`}),` special wildcard and escape characters (`,c.jsx(n.code,{children:`\\`}),`, `,c.jsx(n.code,{children:`%`}),`, and `,c.jsx(n.code,{children:`_`}),`) in a single regular-expression pass (`,c.jsx(n.code,{children:`REGEXP_SEARCH_PATTERN`}),`). Prevents user-supplied search queries from injecting unintended wildcard patterns when constructing `,c.jsx(n.code,{children:`%pattern%`}),` database predicates in `,c.jsx(n.code,{children:`CmsDbListSearchAbstract`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — Raw search term to escape.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — Escaped string safe to wrap with `,c.jsx(n.code,{children:`%...%`}),` inside `,c.jsx(n.code,{children:`ILIKE`}),` / `,c.jsx(n.code,{children:`LIKE`}),` queries.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { escapeCmsSearchPattern } from '@dxtmisha/cms-api'

escapeCmsSearchPattern('100%_test\\\\')
// '100\\\\%\\\\_test\\\\\\\\'

escapeCmsSearchPattern('plain-text')
// 'plain-text'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};