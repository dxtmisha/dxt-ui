import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useQueryRef - Quản lý Query parameters`}),`
`,c.jsx(n.h1,{id:`usequeryref`,children:c.jsx(n.code,{children:`useQueryRef`})}),`
`,c.jsx(n.p,{children:`Một composable để làm việc với các tham số truy vấn URL (GET parameters). Nó cho phép tạo các biến phản ứng tự động đồng bộ hóa với một khóa cụ thể trong chuỗi truy vấn.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên khóa trong query string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T | (() => T)`}),` — Giá trị mặc định nếu khóa không tồn tại trong query string.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Trả về (`,c.jsx(n.code,{children:`ShallowRef<T>`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Một tham chiếu phản ứng đến giá trị trong các tham số truy vấn.`}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useQueryRef } from '@dxtmisha/functional'

// Tạo tham chiếu đến giá trị 'step' trong query parameters của URL
const step = useQueryRef('step', '1')

// Cập nhật giá trị (tự động cập nhật URL: ?step=2)
step.value = '2'

// Nếu người dùng thay đổi query parameter thủ công hoặc qua lịch sử trình duyệt,
// step.value sẽ được cập nhật tự động.
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};