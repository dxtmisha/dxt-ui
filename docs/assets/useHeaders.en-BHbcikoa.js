import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/nitro-basic/Composables/useHeaders - Get Headers`}),`
`,c.jsx(n.h1,{id:`useheaders`,children:c.jsx(n.code,{children:`useHeaders`})}),`
`,c.jsxs(n.p,{children:[`A composable function that provides access to the API headers of the current request. It can return either the entire `,c.jsx(n.code,{children:`Headers`}),` object or the value of a specific header by its name.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: T`}),` (`,c.jsx(n.code,{children:`T extends string | undefined = undefined`}),`) — Optional header name.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Headers | undefined`}),` — If no name is provided (or `,c.jsx(n.code,{children:`undefined`}),`), returns the entire headers object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | undefined`}),` — If a name is provided, returns the value of that header (or `,c.jsx(n.code,{children:`undefined`}),` if missing or empty).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Usage Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useHeaders } from '@dxtmisha/nitro-basic'

// Get a specific header
const contentType = useHeaders('Content-Type')

// Get all headers
const headers = useHeaders()
if (headers) {
  console.log(headers.get('Authorization'))
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};