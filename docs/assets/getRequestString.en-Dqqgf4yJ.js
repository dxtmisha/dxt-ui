import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Browser & Web API/getRequestString - Build query string`}),`
`,c.jsx(n.h1,{id:`getrequeststring`,children:c.jsx(n.code,{children:`getRequestString`})}),`
`,c.jsxs(n.p,{children:[`Transforms an object or array into a URL-style formatted string (by default, a query string for GET parameters) where keys and values are joined by designated delimiters. Keys are trimmed and URL-encoded via `,c.jsx(n.code,{children:`encodeURIComponent`}),`, values are converted to strings and URL-encoded, nested objects and arrays are recursively serialized using bracket notation (`,c.jsx(n.code,{children:`key[subKey]`}),` or `,c.jsx(n.code,{children:`key[]`}),`), and resulting entries are sorted alphabetically.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: unknown`}),` — The data object or array to convert.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sign?: string`}),` — (Optional) The character linking a key to its value. Defaults to `,c.jsx(n.code,{children:`'='`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`separator?: string`}),` — (Optional) The character separating key-value pairs. Defaults to `,c.jsx(n.code,{children:`'&'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subKey?: string`}),` — (Optional) Parent key prefix used for formatting nested object properties or array elements.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — A formatted and sorted query string (or `,c.jsx(n.code,{children:`''`}),` if `,c.jsx(n.code,{children:`request`}),` is not an object or array).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getRequestString } from '@dxtmisha/functional-basic'

const params = {
  sort: 'desc',
  page: 2,
  search: 'comfortable chair'
}

console.log(getRequestString(params)) 
// 'page=2&search=comfortable%20chair&sort=desc'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};