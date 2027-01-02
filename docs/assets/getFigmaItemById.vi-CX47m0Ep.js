import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/figma-code/Functions/getFigmaItemById - Lấy phần tử Figma bằng ID`}),`
`,l.jsx(t.h1,{id:`getfigmaitembyid`,children:l.jsx(t.code,{children:`getFigmaItemById`})}),`
`,l.jsxs(t.p,{children:[`Một tiện ích bất đồng bộ để lấy một node Figma bằng ID của nó và bọc nó trong một thực thể lớp `,l.jsx(t.code,{children:`FigmaItem`}),`. Điều này giúp đơn giản hóa các tương tác tiếp theo với node, chẳng hạn như kiểm tra kiểu, quản lý lựa chọn hoặc xuất dữ liệu.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id?: string`}),` — Định danh (ID) của node Figma.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`Promise<FigmaItem | undefined>`}),` — Một thực thể `,l.jsx(t.code,{children:`FigmaItem`}),` bọc node, hoặc `,l.jsx(t.code,{children:`undefined`}),` nếu không tìm thấy node.`]}),`
`,l.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,l.jsx(t.h3,{id:`figmaitem`,children:`FigmaItem`}),`
`,l.jsx(t.p,{children:`Một lớp bọc cho các node Figma cung cấp các phương thức cấp cao để:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[`Kiểm tra kiểu node (`,l.jsx(t.code,{children:`isFrame()`}),`, `,l.jsx(t.code,{children:`isText()`}),`, v.v.).`]}),`
`,l.jsx(t.li,{children:`Truy cập các node cha và con.`}),`
`,l.jsx(t.li,{children:`Xuất dữ liệu sang nhiều định dạng khác nhau.`}),`
`,l.jsx(t.li,{children:`Quản lý lựa chọn và tiêu điểm khung nhìn (viewport).`}),`
`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { getFigmaItemById } from '@dxtmisha/figma-code'

async function highlightFrame(frameId: string) {
const item = await getFigmaItemById(frameId)

if (item && item.isFrame()) {
  item.toSelection()
  console.log('Đã chọn frame:', item.getName())
} else {
  console.log('Không tìm thấy frame hoặc node không phải là frame')
}
}
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};