import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/replaceTemplate - Thay thế giá trị vào chuỗi mẫu`}),`
`,c.jsx(t.h1,{id:`replacetemplate`,children:c.jsx(t.code,{children:`replaceTemplate`})}),`
`,c.jsxs(t.p,{children:[`Phiên bản tạo mẫu đơn giản hóa cho một kiểu thay thế duy nhất — các điểm đánh dấu có dạng `,c.jsx(t.code,{children:`[pattern]`}),`. Khác với hàm `,c.jsx(t.code,{children:`applyTemplate`}),` toàn diện vốn hỗ trợ thẻ khối (`,c.jsx(t.code,{children:`[tag]nội dung[/tag]`}),`) và macro danh sách theo vị trí (`,c.jsx(t.code,{children:`%d`}),`..`,c.jsx(t.code,{children:`%v`}),`), `,c.jsx(t.code,{children:`replaceTemplate`}),` tập trung vào việc thay thế nhanh chóng, trực tiếp các giá trị và kết quả hàm từ một từ điển khóa.`]}),`
`,c.jsx(t.p,{children:`Nếu giá trị của điểm đánh dấu là một hàm, hàm đó sẽ tự động được gọi và kết quả của nó sẽ được chèn an toàn vào chuỗi mà không làm thay đổi các ký tự thay thế đặc biệt.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — Chuỗi mẫu chứa các điểm đánh dấu (ví dụ: `,c.jsx(t.code,{children:`[name]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaces?: Record<string, FunctionOr<string | number | boolean | null | undefined>> | null`}),` — Một đối tượng chứa dữ liệu thay thế, trong đó khóa là tên của điểm đánh dấu bên trong ngoặc vuông, và giá trị là chuỗi, số, giá trị boolean hoặc một hàm trả về giá trị.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string`}),` — Một chuỗi mới với các giá trị đã được thay thế.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { replaceTemplate } from '@dxtmisha/functional-basic'

const template = 'Xin chào, [name]! Trang: [page]. Số dư của bạn: [balance].'
const data = {
  name: 'John',
  page: 1,
  balance: () => '$100' // Hàm được thực thi trong quá trình thay thế, ký tự $ được bảo toàn
}

console.log(replaceTemplate(template, data)) 
// 'Xin chào, John! Trang: 1. Số dư của bạn: $100.'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};