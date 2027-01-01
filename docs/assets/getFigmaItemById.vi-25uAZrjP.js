import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/figma-code/Functions/getFigmaItemById - Lấy phần tử Figma bằng ID`}),`
`,l.jsx(n.h1,{id:`getfigmaitembyid`,children:l.jsx(n.code,{children:`getFigmaItemById`})}),`
`,l.jsxs(n.p,{children:[`Một tiện ích bất đồng bộ để lấy một node Figma bằng ID của nó và bọc nó trong một thực thể lớp `,l.jsx(n.code,{children:`FigmaItem`}),`. Điều này giúp đơn giản hóa các tương tác tiếp theo với node, chẳng hạn như kiểm tra kiểu, quản lý lựa chọn hoặc xuất dữ liệu.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id?: string`}),` — Định danh (ID) của node Figma.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`Promise<FigmaItem | undefined>`}),` — Một thực thể `,l.jsx(n.code,{children:`FigmaItem`}),` bọc node, hoặc `,l.jsx(n.code,{children:`undefined`}),` nếu không tìm thấy node.`]}),`
`,l.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,l.jsx(n.h3,{id:`figmaitem`,children:`FigmaItem`}),`
`,l.jsx(n.p,{children:`Một lớp bọc cho các node Figma cung cấp các phương thức cấp cao để:`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[`Kiểm tra kiểu node (`,l.jsx(n.code,{children:`isFrame()`}),`, `,l.jsx(n.code,{children:`isText()`}),`, v.v.).`]}),`
`,l.jsx(n.li,{children:`Truy cập các node cha và con.`}),`
`,l.jsx(n.li,{children:`Xuất dữ liệu sang nhiều định dạng khác nhau.`}),`
`,l.jsx(n.li,{children:`Quản lý lựa chọn và tiêu điểm khung nhìn (viewport).`}),`
`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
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
`})]})}function r(e={}){let{wrapper:n}={...i(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(o,{...e})}):o(e)}var l;function u(){return(u=e((()=>{l=t(),n(),a()})))()}u();export{r as default};