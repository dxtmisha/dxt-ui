import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Tìm kiếm & RegExp/getArrayHighlightMatch - Làm nổi bật kết quả khớp dạng cấu trúc`}),`
`,l.jsx(t.h1,{id:`getarrayhighlightmatch`,children:l.jsx(t.code,{children:`getArrayHighlightMatch`})}),`
`,l.jsxs(t.p,{children:[`Tiện ích để chia một chuỗi thành một mảng các đối tượng để làm nổi bật các kết quả khớp. Mỗi đối tượng chứa `,l.jsx(t.code,{children:`text`}),` và giá trị boolean `,l.jsx(t.code,{children:`isMatch`}),` cho biết đoạn văn bản đó có khớp với truy vấn tìm kiếm hay không. Điều này rất hữu ích cho các UI framework như Vue hoặc React để hiển thị văn bản được làm nổi bật mà không cần dùng `,l.jsx(t.code,{children:`v-html`}),`.`]}),`
`,l.jsxs(t.p,{children:[`Các kết quả khớp có độ dài bằng không được bỏ qua. Với cờ Unicode `,l.jsx(t.code,{children:`u`}),` hoặc `,l.jsx(t.code,{children:`v`}),`, tìm kiếm tiến qua toàn bộ một mã điểm, kể cả emoji, mà không thay đổi trạng thái RegExp đầu vào.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: unknown`}),` — Giá trị hoặc chuỗi ban đầu để xử lý.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`search?: string | RegExp`}),` — Chuỗi tìm kiếm (hỗ trợ tìm kiếm nhiều từ phân tách bằng dấu cách) hoặc biểu thức chính quy.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`HighlightMatchItem[]`}),` (`,l.jsx(t.code,{children:`{ text: string, isMatch: boolean }[]`}),`) — Một mảng các đoạn văn bản với trạng thái khớp.`]}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};