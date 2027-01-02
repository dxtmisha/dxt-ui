import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/intersectKey - Intersect objects by keys`}),`
`,c.jsx(t.h1,{id:`intersectkey`,children:c.jsx(t.code,{children:`intersectKey`})}),`
`,c.jsxs(t.p,{children:[`Analyzes two objects or arrays and returns a new plain object with the keys shared by `,c.jsx(t.code,{children:`data`}),` and the own properties of `,c.jsx(t.code,{children:`comparison`}),` (checked with `,c.jsx(t.code,{children:`hasKey`}),`). Values come from `,c.jsx(t.code,{children:`data`}),`. Objects contribute their own enumerable string keys; arrays contribute their numeric indexes. Inherited properties of `,c.jsx(t.code,{children:`comparison`}),`, such as array methods, do not match.`]}),`
`,c.jsxs(t.p,{children:[`The keys `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, and `,c.jsx(t.code,{children:`prototype`}),` are always excluded, even when both inputs define them as own properties. This prevents copying `,c.jsx(t.code,{children:`__proto__`}),` from changing the result's prototype. Other own keys such as `,c.jsx(t.code,{children:`toString`}),` and `,c.jsx(t.code,{children:`valueOf`}),` remain supported. Values, including `,c.jsx(t.code,{children:`undefined`}),`, are copied shallowly.`]}),`
`,c.jsx(t.p,{children:`This function is highly useful for filtering payload data against an allowed schema footprint or synchronizing partial models.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T | null`}),` — The source record or mutable/readonly array that supplies the values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`comparison?: C | null`}),` — The reference record or mutable/readonly array whose own keys are checked.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
A new plain object; it is never an array. Missing or nullish inputs produce `,c.jsx(t.code,{children:`{}`}),`. Generic constraints admit records and readonly arrays, while primitive inputs remain outside the TypeScript contract.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Array `,c.jsx(t.code,{children:`data`}),`: `,c.jsx(t.code,{children:`Partial<Record<number, T[number]>>`}),`, without array methods or `,c.jsx(t.code,{children:`length`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Record `,c.jsx(t.code,{children:`data`}),` with array `,c.jsx(t.code,{children:`comparison`}),`: `,c.jsx(t.code,{children:`Partial<Pick<T, Extract<keyof T, keyof C>>>`}),`, because a property may be inherited rather than owned by the array.`]}),`
`,c.jsxs(t.li,{children:[`Two records: `,c.jsx(t.code,{children:`Pick<T, Extract<keyof T, keyof C>>`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { intersectKey } from '@dxtmisha/functional-basic'

const inputData = { id: 1, name: 'John', age: 30, _internalToken: 'xyz' }
const allowedSchema = { id: null, name: null, role: null }

// Returns only the keys from inputData that are present in allowedSchema
const result = intersectKey(inputData, allowedSchema)
console.log(result) // { id: 1, name: 'John' }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};