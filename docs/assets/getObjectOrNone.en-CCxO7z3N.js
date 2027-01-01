import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/getObjectOrNone - Safe object return`}),`
`,c.jsx(t.h1,{id:`getobjectornone`,children:c.jsx(t.code,{children:`getObjectOrNone`})}),`
`,c.jsxs(t.p,{children:[`A utility that returns a non-array object unchanged, preserving its reference. Empty objects, objects with a null prototype, and class instances such as `,c.jsx(t.code,{children:`Date`}),` are accepted. Arrays, functions, primitives, null, undefined, and an omitted argument produce a new empty object `,c.jsx(t.code,{children:`{}`}),` on each call.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T`}),` — Any value, usually expected to be an object.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`ObjectOrNoneReturn<T>`}),` — Preserves `,c.jsx(t.code,{children:`T & Record<string, unknown>`}),` for non-array object inputs. Arrays, functions, primitives, nullish values, and an omitted argument use `,c.jsx(t.code,{children:`Record<string, unknown>`}),`, so methods of a rejected input are not exposed as callable methods of the result. Union inputs retain both the preserved-object and fallback possibilities. At runtime, the result is the original non-array object or a new empty object `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getObjectOrNone } from '@dxtmisha/functional-basic'

// Successful object return
console.log(getObjectOrNone({ name: 'Admin' })) // { name: 'Admin' }

// Arrays are not considered plain objects, returns {}
console.log(getObjectOrNone([1, 2, 3])) // {}

// Primitives and null return {}
console.log(getObjectOrNone(null)) // {}
console.log(getObjectOrNone('a string')) // {}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};