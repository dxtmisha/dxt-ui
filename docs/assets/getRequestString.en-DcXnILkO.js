import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Browser & Web API/getRequestString - Build query string`}),`
`,c.jsx(t.h1,{id:`getrequeststring`,children:c.jsx(t.code,{children:`getRequestString`})}),`
`,c.jsxs(t.p,{children:[`Transforms an object or array into a URL-style formatted string (by default, a query string for GET parameters) where keys and values are joined by designated delimiters. Keys are trimmed and URL-encoded via `,c.jsx(t.code,{children:`encodeURIComponent`}),`, values are converted to strings and URL-encoded, nested objects and arrays are recursively serialized using bracket notation (`,c.jsx(t.code,{children:`key[subKey]`}),` or `,c.jsx(t.code,{children:`key[]`}),`), and resulting entries are sorted alphabetically.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: unknown`}),` — The data object or array to convert.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sign?: string`}),` — (Optional) The character linking a key to its value. Defaults to `,c.jsx(t.code,{children:`'='`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`separator?: string`}),` — (Optional) The character separating key-value pairs. Defaults to `,c.jsx(t.code,{children:`'&'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subKey?: string`}),` — (Optional) Parent key prefix used for formatting nested object properties or array elements.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — A formatted and sorted query string (or `,c.jsx(t.code,{children:`''`}),` if `,c.jsx(t.code,{children:`request`}),` is not an object or array).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getRequestString } from '@dxtmisha/functional-basic'

const params = {
  sort: 'desc',
  page: 2,
  search: 'comfortable chair'
}

console.log(getRequestString(params)) 
// 'page=2&search=comfortable%20chair&sort=desc'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};