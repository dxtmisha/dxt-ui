import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/figma-ref/Composables/useFigmaFrameSelection - Quan sát lựa chọn frame (thông tin đầy đủ)`}),`
`,c.jsx(n.h1,{id:`usefigmaframeselection`,children:c.jsx(n.code,{children:`useFigmaFrameSelection`})}),`
`,c.jsxs(n.p,{children:[`Một composable để truy xuất và quan sát danh sách chi tiết các frame hiện đang được chọn trong Figma. Không giống như `,c.jsx(n.code,{children:`useFigmaUiSelected`}),` (chỉ quản lý ID trong giao diện), composable này cung cấp thông tin đầy đủ về vùng chọn, bao gồm tên và ảnh chụp màn hình, bằng cách lắng nghe các sự kiện `,c.jsx(n.code,{children:`selectionchange`}),` trong Figma.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selection: ComputedRef<UiFigmaFramesList>`}),` — Một tham chiếu được tính toán đến danh sách các frame được chọn (tên, ID và ảnh chụp màn hình).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSelection(id: string): void`}),` — Một phương thức để thay đổi vùng chọn trong Figma sang một phần tử cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: ComputedRef<boolean>`}),` — Một cờ phản hồi cho biết liệu dữ liệu vùng chọn có đang được lấy hay không.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaFrameSelection } from '@dxtmisha/figma-ref'

const { selection, setSelection, loading } = useFigmaFrameSelection()

// 'selection' cập nhật bất cứ khi nào người dùng thay đổi vùng chọn của họ trong Figma
// 'setSelection' có thể được sử dụng để thay đổi vùng chọn theo chương trình:
setSelection('12:34')
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h4,{id:`uifigmaframesitem`,children:c.jsx(n.code,{children:`UiFigmaFramesItem`})}),`
`,c.jsx(n.p,{children:`Đại diện cho một phần tử frame được đơn giản hóa cho UI.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên của frame.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string`}),` — Định danh duy nhất của phần tử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image: Uint8Array | string`}),` — Hình ảnh của frame (tùy chọn).`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmaframeslist`,children:c.jsx(n.code,{children:`UiFigmaFramesList`})}),`
`,c.jsxs(n.p,{children:[`Một danh sách các đối tượng `,c.jsx(n.code,{children:`UiFigmaFramesItem`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};