import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/splice - Sao chép và hợp nhất thuộc tính vào đối tượng`}),`
`,c.jsx(t.h1,{id:`splice`,children:c.jsx(t.code,{children:`splice`})}),`
`,c.jsxs(t.p,{children:[`Sao chép và hợp nhất đệ quy các thuộc tính có thể liệt kê (enumerable own properties) từ đối tượng thay thế vào đối tượng đích. Hỗ trợ thay thế trực tiếp tại vị trí khóa hoặc giá trị phần tử trùng khớp (`,c.jsx(t.code,{children:`indexStart`}),`) trong khi vẫn bảo toàn thứ tự khai báo khóa và mức độ ưu tiên phân tầng (các thuộc tính trước `,c.jsx(t.code,{children:`indexStart`}),` bị ghi đè bởi `,c.jsx(t.code,{children:`replacement`}),`, trong khi các thuộc tính sau `,c.jsx(t.code,{children:`indexStart`}),` sẽ ghi đè ngược lại lên `,c.jsx(t.code,{children:`replacement`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Tích hợp sẵn cơ chế bảo vệ chống `,c.jsx(t.strong,{children:`Prototype Pollution`}),` thông qua `,c.jsx(t.code,{children:`forOwn`}),` (`,c.jsx(t.code,{children:`isPrototypeKey`}),`), tự động lọc bỏ các khóa nguy hiểm (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Cảnh báo:`}),` Phương thức này chỉ dành riêng cho việc xử lý các đối tượng thuần túy dạng JSON (chẳng hạn như dữ liệu nhận qua API hoặc tệp cấu hình); các thực thể lớp dựng sẵn (`,c.jsx(t.code,{children:`Date`}),`, `,c.jsx(t.code,{children:`RegExp`}),`, `,c.jsx(t.code,{children:`Map`}),`, `,c.jsx(t.code,{children:`Set`}),`) và hàm (function) không được hỗ trợ.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`array?: ObjectItem<I> | null`}),` — Đối tượng đích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replacement?: ObjectItem<I> | I | null`}),` — Đối tượng nguồn chứa các thuộc tính thay thế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`indexStart?: string | null`}),` — Khóa hoặc giá trị thuộc tính mà từ đó quá trình thay thế sẽ diễn ra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<I = unknown>`}),` — Kiểu giá trị của các phần tử.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ObjectItem<I>`}),` — Một đối tượng mới sau khi hợp nhất sâu mà không làm thay đổi các đối tượng ban đầu.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { splice } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};