import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/encodeLiteAttribute - Mã hóa các ký tự HTML cơ bản`}),`
`,c.jsx(n.h1,{id:`encodeliteattribute`,children:c.jsx(n.code,{children:`encodeLiteAttribute`})}),`
`,c.jsxs(n.p,{children:[`Mã hóa các ký tự đặc biệt cơ bản của HTML trong chuỗi (`,c.jsx(n.code,{children:`<`}),`, `,c.jsx(n.code,{children:`>`}),`, `,c.jsx(n.code,{children:`&`}),`) thành các thực thể HTML tương ứng (`,c.jsx(n.code,{children:`&lt;`}),`, `,c.jsx(n.code,{children:`&gt;`}),`, `,c.jsx(n.code,{children:`&amp;`}),`), đồng thời giữ nguyên dấu ngoặc kép và ngoặc đơn (`,c.jsx(n.code,{children:`"`}),` và `,c.jsx(n.code,{children:`'`}),`). Thường được sử dụng cho thẻ tiêu đề HTML (`,c.jsx(n.code,{children:`<title>`}),`), mô tả meta và định dạng văn bản nhẹ.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Lưu ý:`}),` Hàm này chủ đích KHÔNG mã hóa dấu ngoặc kép và ngoặc đơn (`,c.jsx(n.code,{children:`"`}),` và `,c.jsx(n.code,{children:`'`}),`). Để mã hóa dữ liệu đầu vào của người dùng bên trong các thuộc tính HTML, hãy sử dụng `,c.jsx(n.code,{children:`encodeAttribute`}),` để ngăn chặn lỗ hổng chèn thuộc tính.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tính-năng-chính`,children:`Tính năng chính:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo toàn dấu ngoặc kép`}),`: Giữ nguyên dấu nháy đơn (`,c.jsx(n.code,{children:`'`}),`), dấu nháy kép (`,c.jsx(n.code,{children:`"`}),`) và dấu backtick (`,c.jsx(n.code,{children:"`"}),`), lý tưởng cho tiêu đề trang và hiển thị văn bản tự nhiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hiệu suất cao (Fast-Path)`}),`: Sử dụng kiểm tra nhanh trước khi thay thế chuỗi, trả về chuỗi gốc ngay lập tức nếu không tìm thấy ký tự đặc biệt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ép kiểu an toàn & Null-safety`}),`: Xử lý an toàn chuỗi, số (bao gồm cả `,c.jsx(n.code,{children:`0`}),` và số âm), `,c.jsx(n.code,{children:`null`}),` và `,c.jsx(n.code,{children:`undefined`}),` mà không ném ra ngoại lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ Unicode & Dấu tiếng Việt`}),`: Bảo toàn văn bản tiếng Việt có dấu, chữ Cyrillic, CJK và emoji mà không bị hỏng ký tự.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: unknown`}),` — Giá trị cần mã hóa. Được chuyển đổi bằng `,c.jsx(n.code,{children:`String`}),` trước khi mã hóa; `,c.jsx(n.code,{children:`null`}),` và `,c.jsx(n.code,{children:`undefined`}),` trở thành chuỗi rỗng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — Chuỗi đã được mã hóa, hoặc chuỗi rỗng `,c.jsx(n.code,{children:`''`}),` nếu đầu vào là `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { encodeLiteAttribute } from '@dxtmisha/functional-basic'

// 1. Bảo toàn dấu ngoặc kép trong tiêu đề trang khi mã hóa ký tự HTML
const title = 'Sách "Chiến tranh & Hòa bình" <Tập 1>'
const encodedTitle = encodeLiteAttribute(title)
console.log(encodedTitle)
// 'Sách "Chiến tranh &amp; Hòa bình" &lt;Tập 1&gt;'

// 2. Xử lý an toàn với số và giá trị rỗng
encodeLiteAttribute(0)         // '0'
encodeLiteAttribute(123)       // '123'
encodeLiteAttribute(null)      // ''
encodeLiteAttribute(undefined) // ''
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};