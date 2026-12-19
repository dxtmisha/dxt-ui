import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/splice - Sao chép và hợp nhất thuộc tính vào đối tượng`}),`
`,c.jsx(n.h1,{id:`splice`,children:c.jsx(n.code,{children:`splice`})}),`
`,c.jsxs(n.p,{children:[`Sao chép và hợp nhất đệ quy các thuộc tính có thể liệt kê (enumerable own properties) từ đối tượng thay thế vào đối tượng đích. Hỗ trợ thay thế trực tiếp tại vị trí khóa hoặc giá trị phần tử trùng khớp (`,c.jsx(n.code,{children:`indexStart`}),`) trong khi vẫn bảo toàn thứ tự khai báo khóa và mức độ ưu tiên phân tầng (các thuộc tính trước `,c.jsx(n.code,{children:`indexStart`}),` bị ghi đè bởi `,c.jsx(n.code,{children:`replacement`}),`, trong khi các thuộc tính sau `,c.jsx(n.code,{children:`indexStart`}),` sẽ ghi đè ngược lại lên `,c.jsx(n.code,{children:`replacement`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Tích hợp sẵn cơ chế bảo vệ chống `,c.jsx(n.strong,{children:`Prototype Pollution`}),` thông qua `,c.jsx(n.code,{children:`forOwn`}),` (`,c.jsx(n.code,{children:`isPrototypeKey`}),`), tự động lọc bỏ các khóa nguy hiểm (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Cảnh báo:`}),` Phương thức này chỉ dành riêng cho việc xử lý các đối tượng thuần túy dạng JSON (chẳng hạn như dữ liệu nhận qua API hoặc tệp cấu hình); các thực thể lớp dựng sẵn (`,c.jsx(n.code,{children:`Date`}),`, `,c.jsx(n.code,{children:`RegExp`}),`, `,c.jsx(n.code,{children:`Map`}),`, `,c.jsx(n.code,{children:`Set`}),`) và hàm (function) không được hỗ trợ.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`array?: ObjectItem<I> | null`}),` — Đối tượng đích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replacement?: ObjectItem<I> | I | null`}),` — Đối tượng nguồn chứa các thuộc tính thay thế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`indexStart?: string | null`}),` — Khóa hoặc giá trị thuộc tính mà từ đó quá trình thay thế sẽ diễn ra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<I = unknown>`}),` — Kiểu giá trị của các phần tử.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ObjectItem<I>`}),` — Một đối tượng mới sau khi hợp nhất sâu mà không làm thay đổi các đối tượng ban đầu.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { splice } from '@dxtmisha/functional-basic'

const target = { first: 1, middle: 2, last: 3 }
const replacement = { middleNew: 20 }

// Hợp nhất đơn giản khi không có indexStart
console.log(splice(target, replacement))
// { first: 1, middle: 2, last: 3, middleNew: 20 }

// Thay thế trực tiếp tại khóa 'middle' trong khi vẫn giữ nguyên thứ tự các trường
console.log(splice(target, replacement, 'middle'))
// { first: 1, middleNew: 20, last: 3 }

// Mức độ ưu tiên phân tầng: các trường khai báo sau indexStart có độ ưu tiên cao hơn dữ liệu thay thế
const base = {
  theme: 'light',
  anchor: '{link}',
  size: '14px' // Khai báo sau anchor: độ ưu tiên cao nhất
}
const injected = {
  theme: 'dark', // Ghi đè base.theme (trước anchor)
  color: 'blue',
  size: '12px' // Bị ghi đè bởi base.size (sau anchor)
}

console.log(splice(base, injected, 'anchor'))
// { theme: 'dark', color: 'blue', size: '14px' }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};