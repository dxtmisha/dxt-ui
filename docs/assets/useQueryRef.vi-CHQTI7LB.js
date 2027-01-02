import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useQueryRef - Quản lý Query parameters`}),`
`,c.jsx(t.h1,{id:`usequeryref`,children:c.jsx(t.code,{children:`useQueryRef`})}),`
`,c.jsx(t.p,{children:`Một composable để làm việc với các tham số truy vấn URL (GET parameters). Nó cho phép tạo các biến phản ứng tự động đồng bộ hóa với một khóa cụ thể trong chuỗi truy vấn.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên khóa trong query string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T | (() => T)`}),` — Giá trị mặc định nếu khóa không tồn tại trong query string.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Trả về (`,c.jsx(t.code,{children:`ShallowRef<T>`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Một tham chiếu phản ứng đến giá trị trong các tham số truy vấn.`}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useQueryRef } from '@dxtmisha/functional'

// Tạo tham chiếu đến giá trị 'step' trong query parameters của URL
const step = useQueryRef('step', '1')

// Cập nhật giá trị (tự động cập nhật URL: ?step=2)
step.value = '2'

// Nếu người dùng thay đổi query parameter thủ công hoặc qua lịch sử trình duyệt,
// step.value sẽ được cập nhật tự động.
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};