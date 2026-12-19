import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/getObjectNoUndefined - Loại bỏ các thuộc tính có giá trị ngoại lệ`}),`
`,c.jsx(n.h1,{id:`getobjectnoundefined`,children:c.jsx(n.code,{children:`getObjectNoUndefined`})}),`
`,c.jsxs(n.p,{children:[`Tạo và trả về một đối tượng mới gồm các thuộc tính riêng có thể liệt kê với khóa chuỗi và giá trị không khớp với giá trị ngoại lệ. Mặc định, giá trị ngoại lệ là `,c.jsx(n.code,{children:`undefined`}),`. `,c.jsx(n.code,{children:`NaN`}),` khớp với `,c.jsx(n.code,{children:`NaN`}),`; số không dương và số không âm được xem là bằng nhau.`]}),`
`,c.jsx(n.p,{children:`Hàm này thường được dùng để dọn dẹp dữ liệu trước khi gửi tới máy chủ hoặc để chuẩn hóa các đối tượng. Khi bạn truyền vào một mảng, các chỉ số của mảng sẽ được chuyển dạng thành khóa (key) kiểu chuỗi trong kết quả trả về.`}),`
`,c.jsxs(n.p,{children:[`Các khóa dành riêng `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),` và `,c.jsx(n.code,{children:`prototype`}),` luôn bị loại bỏ để bảo vệ prototype của kết quả. Đầu vào bị bỏ qua, nullish hoặc không phải đối tượng trả về một đối tượng thông thường rỗng. Hàm lọc nông và giữ nguyên tham chiếu lồng nhau.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T`}),` — Giá trị nguồn; hỗ trợ đối tượng và mảng readonly.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exception?: unknown`}),` — (Tùy chọn) Giá trị sẽ khiến thuộc tính mang nó bị loại bỏ (so sánh qua `,c.jsx(n.code,{children:`Object.is`}),` và so sánh khác nghiêm ngặt). Mặc định là `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`R`}),` — Đối tượng mới không có khóa dành riêng hoặc giá trị khớp. Theo mặc định, mảng suy ra `,c.jsx(n.code,{children:`Record<number, V>`}),`, đối tượng record giữ kiểu `,c.jsx(n.code,{children:`T`}),`, các giá trị khác suy ra `,c.jsx(n.code,{children:`Record<PropertyKey, unknown>`}),`. Kết quả luôn là đối tượng, kể cả khi đầu vào là mảng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getObjectNoUndefined } from '@dxtmisha/functional-basic'

const user = {
  name: 'John',
  age: 25,
  description: undefined, // Sẽ tự động bị xóa (mặc định)
  status: 'guest'
}

console.log(getObjectNoUndefined(user)) 
// { name: 'John', age: 25, status: 'guest' }

// Xóa tất cả các thuộc tính có giá trị bằng 'guest'
console.log(getObjectNoUndefined(user, 'guest'))
// { name: 'John', age: 25, description: undefined }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};