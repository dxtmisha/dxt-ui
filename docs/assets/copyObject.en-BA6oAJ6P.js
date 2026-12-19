import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Objects/copyObject - Copy an object`}),`
`,l.jsx(n.h1,{id:`copyobject`,children:l.jsx(n.code,{children:`copyObject`})}),`
`,l.jsx(n.p,{children:`Creates a deep copy of an object for independent data management. The goal of the method is to obtain a completely separate instance of the data to prevent unintended mutations in the original object.`}),`
`,l.jsxs(n.p,{children:[`Under the hood, the function uses the native `,l.jsx(n.code,{children:`structuredClone`}),` API when available, and automatically falls back to `,l.jsx(n.code,{children:`JSON.parse(JSON.stringify(value))`}),` if `,l.jsx(n.code,{children:`structuredClone`}),` is not supported or fails (e.g., when the object contains non-cloneable properties).`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value: T`}),` — The object or array to be copied.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`T`}),` — A copy of the value. If cloning and JSON serialization both fail, the function returns the original value.`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { copyObject } from '@dxtmisha/functional-basic'

const original = { 
name: 'John', 
age: 30,
details: { role: 'admin' }
}

const copy = copyObject(original)
// copy is a completely new object for independent management
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};