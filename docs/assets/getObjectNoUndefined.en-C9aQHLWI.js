import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Objects/getObjectNoUndefined - Remove properties with an exception value`}),`
`,c.jsx(n.h1,{id:`getobjectnoundefined`,children:c.jsx(n.code,{children:`getObjectNoUndefined`})}),`
`,c.jsxs(n.p,{children:[`Creates and returns a new object containing the own enumerable string-keyed properties whose values do not match the exception value. By default, the exception value is `,c.jsx(n.code,{children:`undefined`}),`. `,c.jsx(n.code,{children:`NaN`}),` matches `,c.jsx(n.code,{children:`NaN`}),`; positive and negative zero are treated as equal.`]}),`
`,c.jsx(n.p,{children:`This function is useful for cleaning up data before sending it to a server or for object normalization. When an array is passed, its indices will be converted into string keys in the resulting object.`}),`
`,c.jsxs(n.p,{children:[`The reserved keys `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, and `,c.jsx(n.code,{children:`prototype`}),` are always excluded to protect the result prototype. Omitted, nullish, or non-object input produces an empty ordinary object. Filtering is shallow and preserves nested references.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T`}),` — The source value; objects and readonly arrays are supported.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exception?: unknown`}),` — (Optional) The value used as criteria for removal (compared via `,c.jsx(n.code,{children:`Object.is`}),` and strict inequality). Defaults to `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`R`}),` — A new object without reserved keys or matching values. By default, arrays infer `,c.jsx(n.code,{children:`Record<number, V>`}),`, record inputs retain `,c.jsx(n.code,{children:`T`}),`, and other inputs infer `,c.jsx(n.code,{children:`Record<PropertyKey, unknown>`}),`. The result is always an object, including for array input.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getObjectNoUndefined } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};