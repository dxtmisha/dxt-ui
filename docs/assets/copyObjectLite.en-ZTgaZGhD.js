import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Objects/copyObjectLite - Shallow copy an object`}),`
`,c.jsx(n.h1,{id:`copyobjectlite`,children:c.jsx(n.code,{children:`copyObjectLite`})}),`
`,c.jsxs(n.p,{children:[`Creates a shallow copy of a simple object using object spread. It can optionally merge additional properties from the second argument `,c.jsx(n.code,{children:`source`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Own enumerable properties, including symbols and `,c.jsx(n.code,{children:`__proto__`}),`, are copied as data without changing the result's standard `,c.jsx(n.code,{children:`Object.prototype`}),` prototype.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsx(n.p,{children:`Because this is a shallow copy, nested objects and arrays will be copied by reference, not by value.`}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | null`}),` — The object to be copied.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`source?: Record<PropertyKey, unknown> | null`}),` — Additional properties to merge with the base `,c.jsx(n.code,{children:`value`}),`. Properties from `,c.jsx(n.code,{children:`source`}),` will overwrite those from `,c.jsx(n.code,{children:`value`}),` if their keys match.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`R`}),` (defaults to `,c.jsx(n.code,{children:`T`}),`) — A new shallow copy of the object.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { copyObjectLite } from '@dxtmisha/functional-basic'

const original = { a: 1, b: { c: 2 } }

// Simple shallow copy
const copy = copyObjectLite(original)
console.log(copy.b === original.b) // true (references the same nested object)

// Copy with additional properties merged
const merged = copyObjectLite(original, { a: 10, d: 4 })
console.log(merged) // { a: 10, b: { c: 2 }, d: 4 }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};