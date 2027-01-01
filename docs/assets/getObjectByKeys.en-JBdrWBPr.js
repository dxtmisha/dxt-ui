import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/getObjectByKeys - Object by key list`}),`
`,c.jsx(t.h1,{id:`getobjectbykeys`,children:c.jsx(t.code,{children:`getObjectByKeys`})}),`
`,c.jsxs(t.p,{children:[`Creates and returns a new object containing only the own properties (`,c.jsx(t.code,{children:`hasKey`}),`) corresponding to the specified keys from the source object. Prototype pollution keys (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`), non-existent properties, and properties whose value is strictly equal to `,c.jsx(t.code,{children:`undefined`}),` are ignored during copying.`]}),`
`,c.jsxs(t.p,{children:[`Nullish source data or a missing, nullish, or empty key list produces `,c.jsx(t.code,{children:`{}`}),`. Selected values are copied shallowly, preserving references to nested objects and arrays. Symbol keys can be selected explicitly.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T | null`}),` — The source object containing the initial data (where `,c.jsx(t.code,{children:`T extends Record<string, unknown>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keys?: readonly K[] | null`}),` — An array of keys to extract from the source object (where `,c.jsx(t.code,{children:`K extends keyof T`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Pick<T, K>`}),` — A new object containing only the selected own properties whose values are not `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getObjectByKeys } from '@dxtmisha/functional-basic'

const user = {
  id: 1,
  name: 'Ivan',
  role: 'admin',
  age: undefined, // undefined values are skipped
  active: true
}

const result = getObjectByKeys(user, ['id', 'name', 'age'])
console.log(result) // { id: 1, name: 'Ivan' }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};