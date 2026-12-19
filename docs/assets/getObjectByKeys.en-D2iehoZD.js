import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Objects/getObjectByKeys - Object by key list`}),`
`,c.jsx(n.h1,{id:`getobjectbykeys`,children:c.jsx(n.code,{children:`getObjectByKeys`})}),`
`,c.jsxs(n.p,{children:[`Creates and returns a new object containing only the own properties (`,c.jsx(n.code,{children:`hasKey`}),`) corresponding to the specified keys from the source object. Prototype pollution keys (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`), non-existent properties, and properties whose value is strictly equal to `,c.jsx(n.code,{children:`undefined`}),` are ignored during copying.`]}),`
`,c.jsxs(n.p,{children:[`Nullish source data or a missing, nullish, or empty key list produces `,c.jsx(n.code,{children:`{}`}),`. Selected values are copied shallowly, preserving references to nested objects and arrays. Symbol keys can be selected explicitly.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T | null`}),` — The source object containing the initial data (where `,c.jsx(n.code,{children:`T extends Record<string, unknown>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keys?: readonly K[] | null`}),` — An array of keys to extract from the source object (where `,c.jsx(n.code,{children:`K extends keyof T`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Pick<T, K>`}),` — A new object containing only the selected own properties whose values are not `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getObjectByKeys } from '@dxtmisha/functional-basic'

const user = {
  id: 1,
  name: 'Ivan',
  role: 'admin',
  age: undefined, // undefined values are skipped
  active: true
}

const result = getObjectByKeys(user, ['id', 'name', 'age'])
console.log(result) // { id: 1, name: 'Ivan' }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};