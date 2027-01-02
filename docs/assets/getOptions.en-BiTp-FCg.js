import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/getOptions - Get request options`}),`
`,c.jsx(t.h1,{id:`getoptions`,children:c.jsx(t.code,{children:`getOptions`})}),`
`,c.jsxs(t.p,{children:[`Returns the request options. If the provided option is a string, it returns an object with the `,c.jsx(t.code,{children:`method`}),` field equal to that string. If an object is passed, it returns the object itself. If no parameter is provided, it returns an empty object.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ApiOptions | ApiMethod`}),` — Request options, HTTP method string, or `,c.jsx(t.code,{children:`ApiMethodItem`}),` enum value.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`RefOrNormal<ApiFetch>`}),` — Options for the `,c.jsx(t.code,{children:`ApiFetch`}),` request.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getOptions } from '@dxtmisha/functional'

console.log(getOptions('POST')) // { method: 'POST' }
console.log(getOptions({ method: 'GET', cache: 60 })) // { method: 'GET', cache: 60 }
console.log(getOptions()) // {}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};