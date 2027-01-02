import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/copyObject - Copy an object`}),`
`,l.jsx(t.h1,{id:`copyobject`,children:l.jsx(t.code,{children:`copyObject`})}),`
`,l.jsx(t.p,{children:`Creates a deep copy of an object for independent data management. The goal of the method is to obtain a completely separate instance of the data to prevent unintended mutations in the original object.`}),`
`,l.jsxs(t.p,{children:[`Under the hood, the function uses the native `,l.jsx(t.code,{children:`structuredClone`}),` API when available, and automatically falls back to `,l.jsx(t.code,{children:`JSON.parse(JSON.stringify(value))`}),` if `,l.jsx(t.code,{children:`structuredClone`}),` is not supported or fails (e.g., when the object contains non-cloneable properties).`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value: T`}),` — The object or array to be copied.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`T`}),` — A copy of the value. If cloning and JSON serialization both fail, the function returns the original value.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { copyObject } from '@dxtmisha/functional-basic'

const original = { 
name: 'John', 
age: 30,
details: { role: 'admin' }
}

const copy = copyObject(original)
// copy is a completely new object for independent management
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};