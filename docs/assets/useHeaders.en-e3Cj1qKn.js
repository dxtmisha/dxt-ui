import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/nitro-basic/Composables/useHeaders - Get Headers`}),`
`,c.jsx(t.h1,{id:`useheaders`,children:c.jsx(t.code,{children:`useHeaders`})}),`
`,c.jsxs(t.p,{children:[`A composable function that provides access to the API headers of the current request. It can return either the entire `,c.jsx(t.code,{children:`Headers`}),` object or the value of a specific header by its name.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: T`}),` (`,c.jsx(t.code,{children:`T extends string | undefined = undefined`}),`) — Optional header name.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Headers | undefined`}),` — If no name is provided (or `,c.jsx(t.code,{children:`undefined`}),`), returns the entire headers object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | undefined`}),` — If a name is provided, returns the value of that header (or `,c.jsx(t.code,{children:`undefined`}),` if missing or empty).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Usage Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useHeaders } from '@dxtmisha/nitro-basic'

// Get a specific header
const contentType = useHeaders('Content-Type')

// Get all headers
const headers = useHeaders()
if (headers) {
  console.log(headers.get('Authorization'))
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};