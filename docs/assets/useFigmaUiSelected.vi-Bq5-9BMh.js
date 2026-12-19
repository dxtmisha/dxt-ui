import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/figma-ref/Composables/useFigmaUiSelected - Quản lý các frame được chọn trong UI`}),`
`,c.jsx(n.h1,{id:`usefigmauiselected`,children:c.jsx(n.code,{children:`useFigmaUiSelected`})}),`
`,c.jsx(n.p,{children:`Một composable để quản lý và quan sát danh sách các định danh frame được người dùng chọn trong giao diện của plugin. Nó cung cấp các công cụ để kiểm tra trạng thái lựa chọn và chuyển đổi các lựa chọn.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected: ComputedRef<string[]>`}),` — Một tham chiếu được tính toán đến danh sách các ID frame được chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: ComputedRef<boolean>`}),` — Một cờ phản hồi cho biết liệu danh sách lựa chọn có đang được lấy hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelected(id: string): ComputedRef<boolean>`}),` — Một hàm hỗ trợ trả về một giá trị logic được tính toán cho biết liệu một frame cụ thể có được chọn hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toggleSelected(id: string, selected: boolean): void`}),` — Một hàm để thêm hoặc xóa một frame khỏi danh sách lựa chọn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaUiSelected } from '@dxtmisha/figma-ref'

const { selected, isSelected, toggleSelected } = useFigmaUiSelected()

// Kiểm tra xem một frame có được chọn không
const active = isSelected('1:123')

// Chuyển đổi trạng thái lựa chọn
toggleSelected('1:123', !active.value)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};