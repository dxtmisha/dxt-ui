import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/copyObjectLite - Shallow copy an object`}),`
`,c.jsx(t.h1,{id:`copyobjectlite`,children:c.jsx(t.code,{children:`copyObjectLite`})}),`
`,c.jsxs(t.p,{children:[`Creates a shallow copy of a simple object using object spread. It can optionally merge additional properties from the second argument `,c.jsx(t.code,{children:`source`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Own enumerable properties, including symbols and `,c.jsx(t.code,{children:`__proto__`}),`, are copied as data without changing the result's standard `,c.jsx(t.code,{children:`Object.prototype`}),` prototype.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsx(t.p,{children:`Because this is a shallow copy, nested objects and arrays will be copied by reference, not by value.`}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | null`}),` — The object to be copied.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`source?: Record<PropertyKey, unknown> | null`}),` — Additional properties to merge with the base `,c.jsx(t.code,{children:`value`}),`. Properties from `,c.jsx(t.code,{children:`source`}),` will overwrite those from `,c.jsx(t.code,{children:`value`}),` if their keys match.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`R`}),` (defaults to `,c.jsx(t.code,{children:`T`}),`) — A new shallow copy of the object.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { copyObjectLite } from '@dxtmisha/functional-basic'

const original = { a: 1, b: { c: 2 } }

// Simple shallow copy
const copy = copyObjectLite(original)
console.log(copy.b === original.b) // true (references the same nested object)

// Copy with additional properties merged
const merged = copyObjectLite(original, { a: 10, d: 4 })
console.log(merged) // { a: 10, b: { c: 2 }, d: 4 }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};