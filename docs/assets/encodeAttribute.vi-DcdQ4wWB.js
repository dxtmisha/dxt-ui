import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/encodeAttribute - Mã hóa ký tự cho thuộc tính`}),`
`,c.jsx(t.h1,{id:`encodeattribute`,children:c.jsx(t.code,{children:`encodeAttribute`})}),`
`,c.jsxs(t.p,{children:[`Mã hóa các ký tự đặc biệt trong chuỗi (`,c.jsx(t.code,{children:`&`}),`, `,c.jsx(t.code,{children:`<`}),`, `,c.jsx(t.code,{children:`>`}),`, `,c.jsx(t.code,{children:`"`}),`, `,c.jsx(t.code,{children:`'`}),`) thành các thực thể HTML tương ứng (`,c.jsx(t.code,{children:`&amp;`}),`, `,c.jsx(t.code,{children:`&lt;`}),`, `,c.jsx(t.code,{children:`&gt;`}),`, `,c.jsx(t.code,{children:`&quot;`}),`, `,c.jsx(t.code,{children:`&#39;`}),`). Điều này là cần thiết để chèn giá trị động hoặc dữ liệu người dùng vào các thuộc tính HTML một cách an toàn nhằm ngăn chặn các cuộc tấn công XSS và chèn thuộc tính (attribute breakout).`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Mẹo:`}),` Nếu bạn chỉ cần mã hóa các ký tự HTML cơ bản (`,c.jsx(t.code,{children:`<`}),`, `,c.jsx(t.code,{children:`>`}),`, `,c.jsx(t.code,{children:`&`}),`) mà không muốn thay đổi dấu ngoặc kép (ví dụ: bên trong thẻ `,c.jsx(t.code,{children:`<title>`}),` hoặc nội dung văn bản), hãy sử dụng `,c.jsx(t.code,{children:`encodeLiteAttribute`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tính-năng-chính`,children:`Tính năng chính:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ toàn diện cho thuộc tính`}),`: Mã hóa cả dấu ngoặc kép (`,c.jsx(t.code,{children:`"`}),`), dấu ngoặc đơn (`,c.jsx(t.code,{children:`'`}),`), dấu và (`,c.jsx(t.code,{children:`&`}),`) và dấu ngoặc nhọn (`,c.jsx(t.code,{children:`<`}),`, `,c.jsx(t.code,{children:`>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hiệu năng cao (Fast-Path)`}),`: Sử dụng kiểm tra nhanh trước khi thay thế chuỗi, trả về chuỗi gốc ngay lập tức nếu không tìm thấy ký tự đặc biệt, tránh cấp phát bộ nhớ dư thừa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ép kiểu an toàn & Hỗ trợ Nullish`}),`: Xử lý an toàn chuỗi, số (bao gồm `,c.jsx(t.code,{children:`0`}),` và số âm), `,c.jsx(t.code,{children:`null`}),` và `,c.jsx(t.code,{children:`undefined`}),` mà không gây ra lỗi ngoại lệ runtime.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giữ nguyên khoảng trắng`}),`: Không tự động cắt tỉa (trim), giữ nguyên hoàn toàn các khoảng trắng, tab và xuống dòng.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: unknown`}),` — Giá trị có thể chuyển thành chuỗi. Tham số bị bỏ qua, `,c.jsx(t.code,{children:`null`}),` và `,c.jsx(t.code,{children:`undefined`}),` cho chuỗi rỗng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string`}),` — Chuỗi đã được mã hóa, hoặc chuỗi rỗng `,c.jsx(t.code,{children:`''`}),` nếu giá trị là `,c.jsx(t.code,{children:`null`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { encodeAttribute } from '@dxtmisha/functional-basic'

// 1. Ngăn chặn tấn công XSS và thoát thuộc tính
const unsafeInput = '<script>alert("XSS")<\/script>'
const safeAttr = encodeAttribute(unsafeInput)
console.log(safeAttr)
// '&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;'

// Nội suy an toàn vào các thuộc tính HTML
const userInput = '"><img src=x onerror=alert(1)>'
const html = \`<input type="text" name="query" value="\${encodeAttribute(userInput)}">\`
// '<input type="text" name="query" value="&quot;&gt;&lt;img src=x onerror=alert(1)&gt;">'

// 2. Xử lý an toàn số và các giá trị nullish
encodeAttribute(0)         // '0'
encodeAttribute(123)       // '123'
encodeAttribute(null)      // ''
encodeAttribute(undefined) // ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};