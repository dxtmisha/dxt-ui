import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/toShallowRefItem - Chuẩn hóa ShallowRef phản ứng`}),`
`,c.jsx(n.h1,{id:`toshallowrefitem`,children:c.jsx(n.code,{children:`toShallowRefItem`})}),`
`,c.jsxs(n.p,{children:[`Một hàm tiện ích đảm bảo một giá trị là một biến phản ứng nông `,c.jsx(n.code,{children:`ShallowRef`}),`. Nếu đầu vào đã là một `,c.jsx(n.code,{children:`Ref`}),` hoặc `,c.jsx(n.code,{children:`ShallowRef`}),`, nó sẽ được trả về nguyên trạng. Nếu đầu vào là một giá trị thông thường, nó sẽ được bao bọc trong một `,c.jsx(n.code,{children:`shallowRef`}),` mới mà không tạo proxy sâu cho các thuộc tính đối tượng lồng nhau.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item?: RefOrNormal<T>`}),` — Một biến phản ứng (`,c.jsx(n.code,{children:`Ref`}),`), tham chiếu nông (`,c.jsx(n.code,{children:`ShallowRef`}),`) hoặc một giá trị thông thường.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`ShallowRef<T>`}),` — Một biến phản ứng nông chứa giá trị.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { shallowRef } from 'vue'
import { toShallowRefItem } from '@dxtmisha/functional'

const existingShallow = shallowRef({ count: 1 })
const largeDataset = { items: [1, 2, 3], meta: { total: 3 } }

const normalized1 = toShallowRefItem(existingShallow) // Trả về shallowRef gốc
const normalized2 = toShallowRefItem(largeDataset)    // Trả về shallowRef mới mà không tạo proxy sâu

// Kích hoạt tính phản ứng chỉ xảy ra khi thay thế giá trị gốc .value:
normalized2.value = { items: [1, 2, 3, 4], meta: { total: 4 } }
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};