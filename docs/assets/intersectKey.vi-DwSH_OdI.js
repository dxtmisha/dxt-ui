import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/intersectKey - Giao thoa đối tượng theo khóa`}),`
`,c.jsx(n.h1,{id:`intersectkey`,children:c.jsx(n.code,{children:`intersectKey`})}),`
`,c.jsxs(n.p,{children:[`Phân tích hai đối tượng hoặc mảng và trả về một đối tượng thường mới với các khóa chung giữa `,c.jsx(n.code,{children:`data`}),` và thuộc tính riêng của `,c.jsx(n.code,{children:`comparison`}),` (kiểm tra bằng `,c.jsx(n.code,{children:`hasKey`}),`). Giá trị được lấy từ `,c.jsx(n.code,{children:`data`}),`. Đối tượng được duyệt theo khóa chuỗi riêng có thể liệt kê, còn mảng theo chỉ số. Thuộc tính kế thừa của `,c.jsx(n.code,{children:`comparison`}),`, chẳng hạn phương thức mảng, không được khớp.`]}),`
`,c.jsxs(n.p,{children:[`Các khóa `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),` và `,c.jsx(n.code,{children:`prototype`}),` luôn bị loại, kể cả khi cả hai đầu vào đều có các khóa này dưới dạng thuộc tính riêng. Điều này ngăn việc sao chép `,c.jsx(n.code,{children:`__proto__`}),` làm đổi prototype của kết quả. Các khóa riêng khác như `,c.jsx(n.code,{children:`toString`}),` và `,c.jsx(n.code,{children:`valueOf`}),` vẫn được hỗ trợ. Giá trị được sao chép nông, bao gồm cả `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:`Hàm này rất hiệu quả trong việc hỗ trợ lọc bỏ các trường dư thừa từ payload khi tra soát chéo với một cấu trúc object mẫu an toàn.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T | null`}),` — Record hoặc mảng có thể thay đổi/readonly cung cấp giá trị nguồn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`comparison?: C | null`}),` — Record hoặc mảng có thể thay đổi/readonly có các khóa riêng cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
Một đối tượng thường mới, không bao giờ là mảng. Đầu vào bị thiếu hoặc nullish trả về `,c.jsx(n.code,{children:`{}`}),`. Ràng buộc generic chấp nhận record và mảng readonly; giá trị nguyên thủy vẫn nằm ngoài hợp đồng TypeScript.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data`}),` là mảng: `,c.jsx(n.code,{children:`Partial<Record<number, T[number]>>`}),`, không có phương thức mảng hay `,c.jsx(n.code,{children:`length`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data`}),` là record và `,c.jsx(n.code,{children:`comparison`}),` là mảng: `,c.jsx(n.code,{children:`Partial<Pick<T, Extract<keyof T, keyof C>>>`}),`, vì thuộc tính có thể được kế thừa thay vì là thuộc tính riêng của mảng.`]}),`
`,c.jsxs(n.li,{children:[`Cả hai là record: `,c.jsx(n.code,{children:`Pick<T, Extract<keyof T, keyof C>>`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { intersectKey } from '@dxtmisha/functional-basic'

const inputData = { id: 1, name: 'John', age: 30, _internalToken: 'xyz' }
const allowedSchema = { id: null, name: null, role: null }

// Chỉ giữ lại những trường từ inputData mà xuất hiện trong allowedSchema
const result = intersectKey(inputData, allowedSchema)
console.log(result) // { id: 1, name: 'John' }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};