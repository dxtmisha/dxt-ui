import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/intersectKey - Giao thoa đối tượng theo khóa`}),`
`,c.jsx(t.h1,{id:`intersectkey`,children:c.jsx(t.code,{children:`intersectKey`})}),`
`,c.jsxs(t.p,{children:[`Phân tích hai đối tượng hoặc mảng và trả về một đối tượng thường mới với các khóa chung giữa `,c.jsx(t.code,{children:`data`}),` và thuộc tính riêng của `,c.jsx(t.code,{children:`comparison`}),` (kiểm tra bằng `,c.jsx(t.code,{children:`hasKey`}),`). Giá trị được lấy từ `,c.jsx(t.code,{children:`data`}),`. Đối tượng được duyệt theo khóa chuỗi riêng có thể liệt kê, còn mảng theo chỉ số. Thuộc tính kế thừa của `,c.jsx(t.code,{children:`comparison`}),`, chẳng hạn phương thức mảng, không được khớp.`]}),`
`,c.jsxs(t.p,{children:[`Các khóa `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),` và `,c.jsx(t.code,{children:`prototype`}),` luôn bị loại, kể cả khi cả hai đầu vào đều có các khóa này dưới dạng thuộc tính riêng. Điều này ngăn việc sao chép `,c.jsx(t.code,{children:`__proto__`}),` làm đổi prototype của kết quả. Các khóa riêng khác như `,c.jsx(t.code,{children:`toString`}),` và `,c.jsx(t.code,{children:`valueOf`}),` vẫn được hỗ trợ. Giá trị được sao chép nông, bao gồm cả `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:`Hàm này rất hiệu quả trong việc hỗ trợ lọc bỏ các trường dư thừa từ payload khi tra soát chéo với một cấu trúc object mẫu an toàn.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T | null`}),` — Record hoặc mảng có thể thay đổi/readonly cung cấp giá trị nguồn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`comparison?: C | null`}),` — Record hoặc mảng có thể thay đổi/readonly có các khóa riêng cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
Một đối tượng thường mới, không bao giờ là mảng. Đầu vào bị thiếu hoặc nullish trả về `,c.jsx(t.code,{children:`{}`}),`. Ràng buộc generic chấp nhận record và mảng readonly; giá trị nguyên thủy vẫn nằm ngoài hợp đồng TypeScript.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data`}),` là mảng: `,c.jsx(t.code,{children:`Partial<Record<number, T[number]>>`}),`, không có phương thức mảng hay `,c.jsx(t.code,{children:`length`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data`}),` là record và `,c.jsx(t.code,{children:`comparison`}),` là mảng: `,c.jsx(t.code,{children:`Partial<Pick<T, Extract<keyof T, keyof C>>>`}),`, vì thuộc tính có thể được kế thừa thay vì là thuộc tính riêng của mảng.`]}),`
`,c.jsxs(t.li,{children:[`Cả hai là record: `,c.jsx(t.code,{children:`Pick<T, Extract<keyof T, keyof C>>`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { intersectKey } from '@dxtmisha/functional-basic'

const inputData = { id: 1, name: 'John', age: 30, _internalToken: 'xyz' }
const allowedSchema = { id: null, name: null, role: null }

// Chỉ giữ lại những trường từ inputData mà xuất hiện trong allowedSchema
const result = intersectKey(inputData, allowedSchema)
console.log(result) // { id: 1, name: 'John' }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};