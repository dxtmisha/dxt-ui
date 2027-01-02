import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/getObjectNoUndefined - Loại bỏ các thuộc tính có giá trị ngoại lệ`}),`
`,c.jsx(t.h1,{id:`getobjectnoundefined`,children:c.jsx(t.code,{children:`getObjectNoUndefined`})}),`
`,c.jsxs(t.p,{children:[`Tạo và trả về một đối tượng mới gồm các thuộc tính riêng có thể liệt kê với khóa chuỗi và giá trị không khớp với giá trị ngoại lệ. Mặc định, giá trị ngoại lệ là `,c.jsx(t.code,{children:`undefined`}),`. `,c.jsx(t.code,{children:`NaN`}),` khớp với `,c.jsx(t.code,{children:`NaN`}),`; số không dương và số không âm được xem là bằng nhau.`]}),`
`,c.jsx(t.p,{children:`Hàm này thường được dùng để dọn dẹp dữ liệu trước khi gửi tới máy chủ hoặc để chuẩn hóa các đối tượng. Khi bạn truyền vào một mảng, các chỉ số của mảng sẽ được chuyển dạng thành khóa (key) kiểu chuỗi trong kết quả trả về.`}),`
`,c.jsxs(t.p,{children:[`Các khóa dành riêng `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),` và `,c.jsx(t.code,{children:`prototype`}),` luôn bị loại bỏ để bảo vệ prototype của kết quả. Đầu vào bị bỏ qua, nullish hoặc không phải đối tượng trả về một đối tượng thông thường rỗng. Hàm lọc nông và giữ nguyên tham chiếu lồng nhau.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T`}),` — Giá trị nguồn; hỗ trợ đối tượng và mảng readonly.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exception?: unknown`}),` — (Tùy chọn) Giá trị sẽ khiến thuộc tính mang nó bị loại bỏ (so sánh qua `,c.jsx(t.code,{children:`Object.is`}),` và so sánh khác nghiêm ngặt). Mặc định là `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`R`}),` — Đối tượng mới không có khóa dành riêng hoặc giá trị khớp. Theo mặc định, mảng suy ra `,c.jsx(t.code,{children:`Record<number, V>`}),`, đối tượng record giữ kiểu `,c.jsx(t.code,{children:`T`}),`, các giá trị khác suy ra `,c.jsx(t.code,{children:`Record<PropertyKey, unknown>`}),`. Kết quả luôn là đối tượng, kể cả khi đầu vào là mảng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getObjectNoUndefined } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};