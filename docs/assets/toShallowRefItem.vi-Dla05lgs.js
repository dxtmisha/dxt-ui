import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/toShallowRefItem - Chuẩn hóa ShallowRef phản ứng`}),`
`,c.jsx(t.h1,{id:`toshallowrefitem`,children:c.jsx(t.code,{children:`toShallowRefItem`})}),`
`,c.jsxs(t.p,{children:[`Một hàm tiện ích đảm bảo một giá trị là một biến phản ứng nông `,c.jsx(t.code,{children:`ShallowRef`}),`. Nếu đầu vào đã là một `,c.jsx(t.code,{children:`Ref`}),` hoặc `,c.jsx(t.code,{children:`ShallowRef`}),`, nó sẽ được trả về nguyên trạng. Nếu đầu vào là một giá trị thông thường, nó sẽ được bao bọc trong một `,c.jsx(t.code,{children:`shallowRef`}),` mới mà không tạo proxy sâu cho các thuộc tính đối tượng lồng nhau.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item?: RefOrNormal<T>`}),` — Một biến phản ứng (`,c.jsx(t.code,{children:`Ref`}),`), tham chiếu nông (`,c.jsx(t.code,{children:`ShallowRef`}),`) hoặc một giá trị thông thường.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`ShallowRef<T>`}),` — Một biến phản ứng nông chứa giá trị.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { shallowRef } from 'vue'
import { toShallowRefItem } from '@dxtmisha/functional'

const existingShallow = shallowRef({ count: 1 })
const largeDataset = { items: [1, 2, 3], meta: { total: 3 } }

const normalized1 = toShallowRefItem(existingShallow) // Trả về shallowRef gốc
const normalized2 = toShallowRefItem(largeDataset)    // Trả về shallowRef mới mà không tạo proxy sâu

// Kích hoạt tính phản ứng chỉ xảy ra khi thay thế giá trị gốc .value:
normalized2.value = { items: [1, 2, 3, 4], meta: { total: 4 } }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};