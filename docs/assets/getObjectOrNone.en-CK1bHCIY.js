import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Objects/getObjectOrNone - Safe object return`}),`
`,c.jsx(n.h1,{id:`getobjectornone`,children:c.jsx(n.code,{children:`getObjectOrNone`})}),`
`,c.jsxs(n.p,{children:[`A utility that returns a non-array object unchanged, preserving its reference. Empty objects, objects with a null prototype, and class instances such as `,c.jsx(n.code,{children:`Date`}),` are accepted. Arrays, functions, primitives, null, undefined, and an omitted argument produce a new empty object `,c.jsx(n.code,{children:`{}`}),` on each call.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T`}),` — Any value, usually expected to be an object.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`ObjectOrNoneReturn<T>`}),` — Preserves `,c.jsx(n.code,{children:`T & Record<string, unknown>`}),` for non-array object inputs. Arrays, functions, primitives, nullish values, and an omitted argument use `,c.jsx(n.code,{children:`Record<string, unknown>`}),`, so methods of a rejected input are not exposed as callable methods of the result. Union inputs retain both the preserved-object and fallback possibilities. At runtime, the result is the original non-array object or a new empty object `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getObjectOrNone } from '@dxtmisha/functional-basic'

// Successful object return
console.log(getObjectOrNone({ name: 'Admin' })) // { name: 'Admin' }

// Arrays are not considered plain objects, returns {}
console.log(getObjectOrNone([1, 2, 3])) // {}

// Primitives and null return {}
console.log(getObjectOrNone(null)) // {}
console.log(getObjectOrNone('a string')) // {}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};