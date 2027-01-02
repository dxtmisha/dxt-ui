import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/figma-ref/Composables/useFigmaFrameSelection - Quan sát lựa chọn frame (thông tin đầy đủ)`}),`
`,c.jsx(t.h1,{id:`usefigmaframeselection`,children:c.jsx(t.code,{children:`useFigmaFrameSelection`})}),`
`,c.jsxs(t.p,{children:[`Một composable để truy xuất và quan sát danh sách chi tiết các frame hiện đang được chọn trong Figma. Không giống như `,c.jsx(t.code,{children:`useFigmaUiSelected`}),` (chỉ quản lý ID trong giao diện), composable này cung cấp thông tin đầy đủ về vùng chọn, bao gồm tên và ảnh chụp màn hình, bằng cách lắng nghe các sự kiện `,c.jsx(t.code,{children:`selectionchange`}),` trong Figma.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selection: ComputedRef<UiFigmaFramesList>`}),` — Một tham chiếu được tính toán đến danh sách các frame được chọn (tên, ID và ảnh chụp màn hình).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSelection(id: string): void`}),` — Một phương thức để thay đổi vùng chọn trong Figma sang một phần tử cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: ComputedRef<boolean>`}),` — Một cờ phản hồi cho biết liệu dữ liệu vùng chọn có đang được lấy hay không.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useFigmaFrameSelection } from '@dxtmisha/figma-ref'

const { selection, setSelection, loading } = useFigmaFrameSelection()

// 'selection' cập nhật bất cứ khi nào người dùng thay đổi vùng chọn của họ trong Figma
// 'setSelection' có thể được sử dụng để thay đổi vùng chọn theo chương trình:
setSelection('12:34')
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h4,{id:`uifigmaframesitem`,children:c.jsx(t.code,{children:`UiFigmaFramesItem`})}),`
`,c.jsx(t.p,{children:`Đại diện cho một phần tử frame được đơn giản hóa cho UI.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên của frame.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: string`}),` — Định danh duy nhất của phần tử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image: Uint8Array | string`}),` — Hình ảnh của frame (tùy chọn).`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmaframeslist`,children:c.jsx(t.code,{children:`UiFigmaFramesList`})}),`
`,c.jsxs(t.p,{children:[`Một danh sách các đối tượng `,c.jsx(t.code,{children:`UiFigmaFramesItem`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};