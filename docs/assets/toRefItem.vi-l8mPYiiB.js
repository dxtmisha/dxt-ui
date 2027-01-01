import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/toRefItem - Chuẩn hóa Ref phản ứng`}),`
`,c.jsx(r.h1,{id:`torefitem`,children:c.jsx(r.code,{children:`toRefItem`})}),`
`,c.jsxs(r.p,{children:[`Một hàm tiện ích đảm bảo một giá trị là một `,c.jsx(r.code,{children:`Ref`}),` phản ứng. Nếu đầu vào đã là một `,c.jsx(r.code,{children:`Ref`}),`, nó sẽ được trả về nguyên trạng. Nếu đầu vào là một giá trị thông thường, nó sẽ được bao bọc trong một `,c.jsx(r.code,{children:`Ref`}),` mới. Điều này hữu ích cho các hàm mong đợi một tham chiếu phản ứng làm đối số.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`item: RefOrNormal<T>`}),` — Một biến phản ứng (`,c.jsx(r.code,{children:`Ref`}),`) hoặc một giá trị thông thường.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`Ref<T>`}),` — Một `,c.jsx(r.code,{children:`Ref`}),` phản ứng chứa giá trị.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { toRefItem } from '@dxtmisha/functional'

const existingRef = ref(10)
const ordinaryValue = 20

const normalized1 = toRefItem(existingRef)   // Trả về ref gốc
const normalized2 = toRefItem(ordinaryValue) // Trả về ref(20) mới

console.log(normalized1.value) // 10
console.log(normalized2.value) // 20
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};