import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/toRefItem - Chuẩn hóa Ref phản ứng`}),`
`,c.jsx(t.h1,{id:`torefitem`,children:c.jsx(t.code,{children:`toRefItem`})}),`
`,c.jsxs(t.p,{children:[`Một hàm tiện ích đảm bảo một giá trị là một `,c.jsx(t.code,{children:`Ref`}),` phản ứng. Nếu đầu vào đã là một `,c.jsx(t.code,{children:`Ref`}),`, nó sẽ được trả về nguyên trạng. Nếu đầu vào là một giá trị thông thường, nó sẽ được bao bọc trong một `,c.jsx(t.code,{children:`Ref`}),` mới. Điều này hữu ích cho các hàm mong đợi một tham chiếu phản ứng làm đối số.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: RefOrNormal<T>`}),` — Một biến phản ứng (`,c.jsx(t.code,{children:`Ref`}),`) hoặc một giá trị thông thường.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Ref<T>`}),` — Một `,c.jsx(t.code,{children:`Ref`}),` phản ứng chứa giá trị.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { toRefItem } from '@dxtmisha/functional'

const existingRef = ref(10)
const ordinaryValue = 20

const normalized1 = toRefItem(existingRef)   // Trả về ref gốc
const normalized2 = toRefItem(ordinaryValue) // Trả về ref(20) mới

console.log(normalized1.value) // 10
console.log(normalized2.value) // 20
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};