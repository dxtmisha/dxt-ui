import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/getObjectOrNone - Safe object return`}),`
`,c.jsx(r.h1,{id:`getobjectornone`,children:c.jsx(r.code,{children:`getObjectOrNone`})}),`
`,c.jsxs(r.p,{children:[`A utility that returns a non-array object unchanged, preserving its reference. Empty objects, objects with a null prototype, and class instances such as `,c.jsx(r.code,{children:`Date`}),` are accepted. Arrays, functions, primitives, null, undefined, and an omitted argument produce a new empty object `,c.jsx(r.code,{children:`{}`}),` on each call.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: T`}),` — Any value, usually expected to be an object.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`ObjectOrNoneReturn<T>`}),` — Preserves `,c.jsx(r.code,{children:`T & Record<string, unknown>`}),` for non-array object inputs. Arrays, functions, primitives, nullish values, and an omitted argument use `,c.jsx(r.code,{children:`Record<string, unknown>`}),`, so methods of a rejected input are not exposed as callable methods of the result. Union inputs retain both the preserved-object and fallback possibilities. At runtime, the result is the original non-array object or a new empty object `,c.jsx(r.code,{children:`{}`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getObjectOrNone } from '@dxtmisha/functional-basic'

// Successful object return
console.log(getObjectOrNone({ name: 'Admin' })) // { name: 'Admin' }

// Arrays are not considered plain objects, returns {}
console.log(getObjectOrNone([1, 2, 3])) // {}

// Primitives and null return {}
console.log(getObjectOrNone(null)) // {}
console.log(getObjectOrNone('a string')) // {}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};