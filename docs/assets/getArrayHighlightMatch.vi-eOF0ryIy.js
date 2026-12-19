import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Tìm kiếm & RegExp/getArrayHighlightMatch - Làm nổi bật kết quả khớp dạng cấu trúc`}),`
`,l.jsx(n.h1,{id:`getarrayhighlightmatch`,children:l.jsx(n.code,{children:`getArrayHighlightMatch`})}),`
`,l.jsxs(n.p,{children:[`Tiện ích để chia một chuỗi thành một mảng các đối tượng để làm nổi bật các kết quả khớp. Mỗi đối tượng chứa `,l.jsx(n.code,{children:`text`}),` và giá trị boolean `,l.jsx(n.code,{children:`isMatch`}),` cho biết đoạn văn bản đó có khớp với truy vấn tìm kiếm hay không. Điều này rất hữu ích cho các UI framework như Vue hoặc React để hiển thị văn bản được làm nổi bật mà không cần dùng `,l.jsx(n.code,{children:`v-html`}),`.`]}),`
`,l.jsxs(n.p,{children:[`Các kết quả khớp có độ dài bằng không được bỏ qua. Với cờ Unicode `,l.jsx(n.code,{children:`u`}),` hoặc `,l.jsx(n.code,{children:`v`}),`, tìm kiếm tiến qua toàn bộ một mã điểm, kể cả emoji, mà không thay đổi trạng thái RegExp đầu vào.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: unknown`}),` — Giá trị hoặc chuỗi ban đầu để xử lý.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`search?: string | RegExp`}),` — Chuỗi tìm kiếm (hỗ trợ tìm kiếm nhiều từ phân tách bằng dấu cách) hoặc biểu thức chính quy.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`HighlightMatchItem[]`}),` (`,l.jsx(n.code,{children:`{ text: string, isMatch: boolean }[]`}),`) — Một mảng các đoạn văn bản với trạng thái khớp.`]}),`
`,l.jsx(i,{language:`typescript`,code:`
import { getArrayHighlightMatch } from '@dxtmisha/functional-basic'

const result = getArrayHighlightMatch('Xin chào thế giới', 'chào')
/*
[
{ text: 'Xin ', isMatch: false },
{ text: 'chào', isMatch: true },
{ text: ' thế giới', isMatch: false }
]
*/

// Hiển thị segment.text dưới dạng văn bản thuần.
// Dùng segment.isMatch để chọn lớp làm nổi bật.
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};