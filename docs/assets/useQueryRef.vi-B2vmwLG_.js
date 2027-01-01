import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useQueryRef - Quản lý Query parameters`}),`
`,c.jsx(r.h1,{id:`usequeryref`,children:c.jsx(r.code,{children:`useQueryRef`})}),`
`,c.jsx(r.p,{children:`Một composable để làm việc với các tham số truy vấn URL (GET parameters). Nó cho phép tạo các biến phản ứng tự động đồng bộ hóa với một khóa cụ thể trong chuỗi truy vấn.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`name: string`}),` — Tên khóa trong query string.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`defaultValue?: T | (() => T)`}),` — Giá trị mặc định nếu khóa không tồn tại trong query string.`]}),`
`]}),`
`,c.jsx(r.p,{children:c.jsxs(r.strong,{children:[`Trả về (`,c.jsx(r.code,{children:`ShallowRef<T>`}),`):`]})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsx(r.li,{children:`Một tham chiếu phản ứng đến giá trị trong các tham số truy vấn.`}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useQueryRef } from '@dxtmisha/functional'

// Tạo tham chiếu đến giá trị 'step' trong query parameters của URL
const step = useQueryRef('step', '1')

// Cập nhật giá trị (tự động cập nhật URL: ?step=2)
step.value = '2'

// Nếu người dùng thay đổi query parameter thủ công hoặc qua lịch sử trình duyệt,
// step.value sẽ được cập nhật tự động.
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};