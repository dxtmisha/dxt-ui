import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/getObjectNoUndefined - Remove properties with an exception value`}),`
`,c.jsx(t.h1,{id:`getobjectnoundefined`,children:c.jsx(t.code,{children:`getObjectNoUndefined`})}),`
`,c.jsxs(t.p,{children:[`Creates and returns a new object containing the own enumerable string-keyed properties whose values do not match the exception value. By default, the exception value is `,c.jsx(t.code,{children:`undefined`}),`. `,c.jsx(t.code,{children:`NaN`}),` matches `,c.jsx(t.code,{children:`NaN`}),`; positive and negative zero are treated as equal.`]}),`
`,c.jsx(t.p,{children:`This function is useful for cleaning up data before sending it to a server or for object normalization. When an array is passed, its indices will be converted into string keys in the resulting object.`}),`
`,c.jsxs(t.p,{children:[`The reserved keys `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, and `,c.jsx(t.code,{children:`prototype`}),` are always excluded to protect the result prototype. Omitted, nullish, or non-object input produces an empty ordinary object. Filtering is shallow and preserves nested references.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T`}),` — The source value; objects and readonly arrays are supported.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exception?: unknown`}),` — (Optional) The value used as criteria for removal (compared via `,c.jsx(t.code,{children:`Object.is`}),` and strict inequality). Defaults to `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`R`}),` — A new object without reserved keys or matching values. By default, arrays infer `,c.jsx(t.code,{children:`Record<number, V>`}),`, record inputs retain `,c.jsx(t.code,{children:`T`}),`, and other inputs infer `,c.jsx(t.code,{children:`Record<PropertyKey, unknown>`}),`. The result is always an object, including for array input.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getObjectNoUndefined } from '@dxtmisha/functional-basic'

const user = {
  name: 'John',
  age: 25,
  description: undefined, // Will be removed automatically (by default)
  status: 'guest'
}

console.log(getObjectNoUndefined(user)) 
// { name: 'John', age: 25, status: 'guest' }

// Remove all properties mapped to the value 'guest'
console.log(getObjectNoUndefined(user, 'guest'))
// { name: 'John', age: 25, description: undefined }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};