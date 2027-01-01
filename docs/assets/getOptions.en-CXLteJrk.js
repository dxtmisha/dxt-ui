import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/getOptions - Get request options`}),`
`,c.jsx(r.h1,{id:`getoptions`,children:c.jsx(r.code,{children:`getOptions`})}),`
`,c.jsxs(r.p,{children:[`Returns the request options. If the provided option is a string, it returns an object with the `,c.jsx(r.code,{children:`method`}),` field equal to that string. If an object is passed, it returns the object itself. If no parameter is provided, it returns an empty object.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`options?: ApiOptions | ApiMethod`}),` — Request options, HTTP method string, or `,c.jsx(r.code,{children:`ApiMethodItem`}),` enum value.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`RefOrNormal<ApiFetch>`}),` — Options for the `,c.jsx(r.code,{children:`ApiFetch`}),` request.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getOptions } from '@dxtmisha/functional'

console.log(getOptions('POST')) // { method: 'POST' }
console.log(getOptions({ method: 'GET', cache: 60 })) // { method: 'GET', cache: 60 }
console.log(getOptions()) // {}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};