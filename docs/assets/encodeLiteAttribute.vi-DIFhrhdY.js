import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/encodeLiteAttribute - Mã hóa các ký tự HTML cơ bản`}),`
`,c.jsx(t.h1,{id:`encodeliteattribute`,children:c.jsx(t.code,{children:`encodeLiteAttribute`})}),`
`,c.jsxs(t.p,{children:[`Mã hóa các ký tự đặc biệt cơ bản của HTML trong chuỗi (`,c.jsx(t.code,{children:`<`}),`, `,c.jsx(t.code,{children:`>`}),`, `,c.jsx(t.code,{children:`&`}),`) thành các thực thể HTML tương ứng (`,c.jsx(t.code,{children:`&lt;`}),`, `,c.jsx(t.code,{children:`&gt;`}),`, `,c.jsx(t.code,{children:`&amp;`}),`), đồng thời giữ nguyên dấu ngoặc kép và ngoặc đơn (`,c.jsx(t.code,{children:`"`}),` và `,c.jsx(t.code,{children:`'`}),`). Thường được sử dụng cho thẻ tiêu đề HTML (`,c.jsx(t.code,{children:`<title>`}),`), mô tả meta và định dạng văn bản nhẹ.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Lưu ý:`}),` Hàm này chủ đích KHÔNG mã hóa dấu ngoặc kép và ngoặc đơn (`,c.jsx(t.code,{children:`"`}),` và `,c.jsx(t.code,{children:`'`}),`). Để mã hóa dữ liệu đầu vào của người dùng bên trong các thuộc tính HTML, hãy sử dụng `,c.jsx(t.code,{children:`encodeAttribute`}),` để ngăn chặn lỗ hổng chèn thuộc tính.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tính-năng-chính`,children:`Tính năng chính:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo toàn dấu ngoặc kép`}),`: Giữ nguyên dấu nháy đơn (`,c.jsx(t.code,{children:`'`}),`), dấu nháy kép (`,c.jsx(t.code,{children:`"`}),`) và dấu backtick (`,c.jsx(t.code,{children:"`"}),`), lý tưởng cho tiêu đề trang và hiển thị văn bản tự nhiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hiệu suất cao (Fast-Path)`}),`: Sử dụng kiểm tra nhanh trước khi thay thế chuỗi, trả về chuỗi gốc ngay lập tức nếu không tìm thấy ký tự đặc biệt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ép kiểu an toàn & Null-safety`}),`: Xử lý an toàn chuỗi, số (bao gồm cả `,c.jsx(t.code,{children:`0`}),` và số âm), `,c.jsx(t.code,{children:`null`}),` và `,c.jsx(t.code,{children:`undefined`}),` mà không ném ra ngoại lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ Unicode & Dấu tiếng Việt`}),`: Bảo toàn văn bản tiếng Việt có dấu, chữ Cyrillic, CJK và emoji mà không bị hỏng ký tự.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: unknown`}),` — Giá trị cần mã hóa. Được chuyển đổi bằng `,c.jsx(t.code,{children:`String`}),` trước khi mã hóa; `,c.jsx(t.code,{children:`null`}),` và `,c.jsx(t.code,{children:`undefined`}),` trở thành chuỗi rỗng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string`}),` — Chuỗi đã được mã hóa, hoặc chuỗi rỗng `,c.jsx(t.code,{children:`''`}),` nếu đầu vào là `,c.jsx(t.code,{children:`null`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { encodeLiteAttribute } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};