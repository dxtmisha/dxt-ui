import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/inArray - Kiểm tra giá trị có trong mảng`}),`
`,c.jsx(r.h1,{id:`inarray`,children:c.jsx(r.code,{children:`inArray`})}),`
`,c.jsx(r.p,{children:`Kiểm tra xem giá trị có trong mảng hiện tại hay không.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`array: readonly T[]`}),` — mảng để kiểm tra.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: T | null`}),` — giá trị cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`boolean`}),` — `,c.jsx(r.code,{children:`true`}),` nếu giá trị có trong mảng, ngược lại là `,c.jsx(r.code,{children:`false`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { inArray } from '@dxtmisha/functional-basic'

const array = [1, 2, 3]
console.log(inArray(array, 2)) // true
console.log(inArray(array, 4)) // false
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};