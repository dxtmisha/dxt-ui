import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/encodeAttribute - Mã hóa ký tự cho thuộc tính`}),`
`,c.jsx(n.h1,{id:`encodeattribute`,children:c.jsx(n.code,{children:`encodeAttribute`})}),`
`,c.jsxs(n.p,{children:[`Mã hóa các ký tự đặc biệt trong chuỗi (`,c.jsx(n.code,{children:`&`}),`, `,c.jsx(n.code,{children:`<`}),`, `,c.jsx(n.code,{children:`>`}),`, `,c.jsx(n.code,{children:`"`}),`, `,c.jsx(n.code,{children:`'`}),`) thành các thực thể HTML tương ứng (`,c.jsx(n.code,{children:`&amp;`}),`, `,c.jsx(n.code,{children:`&lt;`}),`, `,c.jsx(n.code,{children:`&gt;`}),`, `,c.jsx(n.code,{children:`&quot;`}),`, `,c.jsx(n.code,{children:`&#39;`}),`). Điều này là cần thiết để chèn giá trị động hoặc dữ liệu người dùng vào các thuộc tính HTML một cách an toàn nhằm ngăn chặn các cuộc tấn công XSS và chèn thuộc tính (attribute breakout).`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Mẹo:`}),` Nếu bạn chỉ cần mã hóa các ký tự HTML cơ bản (`,c.jsx(n.code,{children:`<`}),`, `,c.jsx(n.code,{children:`>`}),`, `,c.jsx(n.code,{children:`&`}),`) mà không muốn thay đổi dấu ngoặc kép (ví dụ: bên trong thẻ `,c.jsx(n.code,{children:`<title>`}),` hoặc nội dung văn bản), hãy sử dụng `,c.jsx(n.code,{children:`encodeLiteAttribute`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tính-năng-chính`,children:`Tính năng chính:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ toàn diện cho thuộc tính`}),`: Mã hóa cả dấu ngoặc kép (`,c.jsx(n.code,{children:`"`}),`), dấu ngoặc đơn (`,c.jsx(n.code,{children:`'`}),`), dấu và (`,c.jsx(n.code,{children:`&`}),`) và dấu ngoặc nhọn (`,c.jsx(n.code,{children:`<`}),`, `,c.jsx(n.code,{children:`>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hiệu năng cao (Fast-Path)`}),`: Sử dụng kiểm tra nhanh trước khi thay thế chuỗi, trả về chuỗi gốc ngay lập tức nếu không tìm thấy ký tự đặc biệt, tránh cấp phát bộ nhớ dư thừa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ép kiểu an toàn & Hỗ trợ Nullish`}),`: Xử lý an toàn chuỗi, số (bao gồm `,c.jsx(n.code,{children:`0`}),` và số âm), `,c.jsx(n.code,{children:`null`}),` và `,c.jsx(n.code,{children:`undefined`}),` mà không gây ra lỗi ngoại lệ runtime.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giữ nguyên khoảng trắng`}),`: Không tự động cắt tỉa (trim), giữ nguyên hoàn toàn các khoảng trắng, tab và xuống dòng.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: unknown`}),` — Giá trị có thể chuyển thành chuỗi. Tham số bị bỏ qua, `,c.jsx(n.code,{children:`null`}),` và `,c.jsx(n.code,{children:`undefined`}),` cho chuỗi rỗng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — Chuỗi đã được mã hóa, hoặc chuỗi rỗng `,c.jsx(n.code,{children:`''`}),` nếu giá trị là `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { encodeAttribute } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};