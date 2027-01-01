import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/copyObject - Copy an object`}),`
`,l.jsx(r.h1,{id:`copyobject`,children:l.jsx(r.code,{children:`copyObject`})}),`
`,l.jsx(r.p,{children:`Creates a deep copy of an object for independent data management. The goal of the method is to obtain a completely separate instance of the data to prevent unintended mutations in the original object.`}),`
`,l.jsxs(r.p,{children:[`Under the hood, the function uses the native `,l.jsx(r.code,{children:`structuredClone`}),` API when available, and automatically falls back to `,l.jsx(r.code,{children:`JSON.parse(JSON.stringify(value))`}),` if `,l.jsx(r.code,{children:`structuredClone`}),` is not supported or fails (e.g., when the object contains non-cloneable properties).`]}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Parameters:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`value: T`}),` — The object or array to be copied.`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Returns:`}),`
`,l.jsx(r.code,{children:`T`}),` — A copy of the value. If cloning and JSON serialization both fail, the function returns the original value.`]}),`
`,l.jsx(r.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { copyObject } from '@dxtmisha/functional-basic'

const original = { 
name: 'John', 
age: 30,
details: { role: 'admin' }
}

const copy = copyObject(original)
// copy is a completely new object for independent management
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};