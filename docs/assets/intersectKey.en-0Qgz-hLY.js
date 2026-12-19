import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Objects/intersectKey - Intersect objects by keys`}),`
`,c.jsx(n.h1,{id:`intersectkey`,children:c.jsx(n.code,{children:`intersectKey`})}),`
`,c.jsxs(n.p,{children:[`Analyzes two objects or arrays and returns a new plain object with the keys shared by `,c.jsx(n.code,{children:`data`}),` and the own properties of `,c.jsx(n.code,{children:`comparison`}),` (checked with `,c.jsx(n.code,{children:`hasKey`}),`). Values come from `,c.jsx(n.code,{children:`data`}),`. Objects contribute their own enumerable string keys; arrays contribute their numeric indexes. Inherited properties of `,c.jsx(n.code,{children:`comparison`}),`, such as array methods, do not match.`]}),`
`,c.jsxs(n.p,{children:[`The keys `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, and `,c.jsx(n.code,{children:`prototype`}),` are always excluded, even when both inputs define them as own properties. This prevents copying `,c.jsx(n.code,{children:`__proto__`}),` from changing the result's prototype. Other own keys such as `,c.jsx(n.code,{children:`toString`}),` and `,c.jsx(n.code,{children:`valueOf`}),` remain supported. Values, including `,c.jsx(n.code,{children:`undefined`}),`, are copied shallowly.`]}),`
`,c.jsx(n.p,{children:`This function is highly useful for filtering payload data against an allowed schema footprint or synchronizing partial models.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T | null`}),` — The source record or mutable/readonly array that supplies the values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`comparison?: C | null`}),` — The reference record or mutable/readonly array whose own keys are checked.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
A new plain object; it is never an array. Missing or nullish inputs produce `,c.jsx(n.code,{children:`{}`}),`. Generic constraints admit records and readonly arrays, while primitive inputs remain outside the TypeScript contract.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Array `,c.jsx(n.code,{children:`data`}),`: `,c.jsx(n.code,{children:`Partial<Record<number, T[number]>>`}),`, without array methods or `,c.jsx(n.code,{children:`length`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Record `,c.jsx(n.code,{children:`data`}),` with array `,c.jsx(n.code,{children:`comparison`}),`: `,c.jsx(n.code,{children:`Partial<Pick<T, Extract<keyof T, keyof C>>>`}),`, because a property may be inherited rather than owned by the array.`]}),`
`,c.jsxs(n.li,{children:[`Two records: `,c.jsx(n.code,{children:`Pick<T, Extract<keyof T, keyof C>>`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { intersectKey } from '@dxtmisha/functional-basic'

const inputData = { id: 1, name: 'John', age: 30, _internalToken: 'xyz' }
const allowedSchema = { id: null, name: null, role: null }

// Returns only the keys from inputData that are present in allowedSchema
const result = intersectKey(inputData, allowedSchema)
console.log(result) // { id: 1, name: 'John' }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};