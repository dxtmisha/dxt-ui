import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Functions/toRefItem - Chuẩn hóa Ref phản ứng`}),`
`,c.jsx(n.h1,{id:`torefitem`,children:c.jsx(n.code,{children:`toRefItem`})}),`
`,c.jsxs(n.p,{children:[`Một hàm tiện ích đảm bảo một giá trị là một `,c.jsx(n.code,{children:`Ref`}),` phản ứng. Nếu đầu vào đã là một `,c.jsx(n.code,{children:`Ref`}),`, nó sẽ được trả về nguyên trạng. Nếu đầu vào là một giá trị thông thường, nó sẽ được bao bọc trong một `,c.jsx(n.code,{children:`Ref`}),` mới. Điều này hữu ích cho các hàm mong đợi một tham chiếu phản ứng làm đối số.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: RefOrNormal<T>`}),` — Một biến phản ứng (`,c.jsx(n.code,{children:`Ref`}),`) hoặc một giá trị thông thường.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Ref<T>`}),` — Một `,c.jsx(n.code,{children:`Ref`}),` phản ứng chứa giá trị.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { toRefItem } from '@dxtmisha/functional'

const existingRef = ref(10)
const ordinaryValue = 20

const normalized1 = toRefItem(existingRef)   // Trả về ref gốc
const normalized2 = toRefItem(ordinaryValue) // Trả về ref(20) mới

console.log(normalized1.value) // 10
console.log(normalized2.value) // 20
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};