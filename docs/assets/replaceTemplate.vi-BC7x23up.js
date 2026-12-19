import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/replaceTemplate - Thay thế giá trị vào chuỗi mẫu`}),`
`,c.jsx(n.h1,{id:`replacetemplate`,children:c.jsx(n.code,{children:`replaceTemplate`})}),`
`,c.jsxs(n.p,{children:[`Phiên bản tạo mẫu đơn giản hóa cho một kiểu thay thế duy nhất — các điểm đánh dấu có dạng `,c.jsx(n.code,{children:`[pattern]`}),`. Khác với hàm `,c.jsx(n.code,{children:`applyTemplate`}),` toàn diện vốn hỗ trợ thẻ khối (`,c.jsx(n.code,{children:`[tag]nội dung[/tag]`}),`) và macro danh sách theo vị trí (`,c.jsx(n.code,{children:`%d`}),`..`,c.jsx(n.code,{children:`%v`}),`), `,c.jsx(n.code,{children:`replaceTemplate`}),` tập trung vào việc thay thế nhanh chóng, trực tiếp các giá trị và kết quả hàm từ một từ điển khóa.`]}),`
`,c.jsx(n.p,{children:`Nếu giá trị của điểm đánh dấu là một hàm, hàm đó sẽ tự động được gọi và kết quả của nó sẽ được chèn an toàn vào chuỗi mà không làm thay đổi các ký tự thay thế đặc biệt.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — Chuỗi mẫu chứa các điểm đánh dấu (ví dụ: `,c.jsx(n.code,{children:`[name]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaces?: Record<string, FunctionOr<string | number | boolean | null | undefined>> | null`}),` — Một đối tượng chứa dữ liệu thay thế, trong đó khóa là tên của điểm đánh dấu bên trong ngoặc vuông, và giá trị là chuỗi, số, giá trị boolean hoặc một hàm trả về giá trị.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — Một chuỗi mới với các giá trị đã được thay thế.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { replaceTemplate } from '@dxtmisha/functional-basic'

const template = 'Xin chào, [name]! Trang: [page]. Số dư của bạn: [balance].'
const data = {
  name: 'John',
  page: 1,
  balance: () => '$100' // Hàm được thực thi trong quá trình thay thế, ký tự $ được bảo toàn
}

console.log(replaceTemplate(template, data)) 
// 'Xin chào, John! Trang: 1. Số dư của bạn: $100.'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};