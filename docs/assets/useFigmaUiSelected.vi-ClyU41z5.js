import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/figma-ref/Composables/useFigmaUiSelected - Quản lý các frame được chọn trong UI`}),`
`,c.jsx(r.h1,{id:`usefigmauiselected`,children:c.jsx(r.code,{children:`useFigmaUiSelected`})}),`
`,c.jsx(r.p,{children:`Một composable để quản lý và quan sát danh sách các định danh frame được người dùng chọn trong giao diện của plugin. Nó cung cấp các công cụ để kiểm tra trạng thái lựa chọn và chuyển đổi các lựa chọn.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Trả về:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`selected: ComputedRef<string[]>`}),` — Một tham chiếu được tính toán đến danh sách các ID frame được chọn.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`loading: ComputedRef<boolean>`}),` — Một cờ phản hồi cho biết liệu danh sách lựa chọn có đang được lấy hay không.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`isSelected(id: string): ComputedRef<boolean>`}),` — Một hàm hỗ trợ trả về một giá trị logic được tính toán cho biết liệu một frame cụ thể có được chọn hay không.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`toggleSelected(id: string, selected: boolean): void`}),` — Một hàm để thêm hoặc xóa một frame khỏi danh sách lựa chọn.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useFigmaUiSelected } from '@dxtmisha/figma-ref'

const { selected, isSelected, toggleSelected } = useFigmaUiSelected()

// Kiểm tra xem một frame có được chọn không
const active = isSelected('1:123')

// Chuyển đổi trạng thái lựa chọn
toggleSelected('1:123', !active.value)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};