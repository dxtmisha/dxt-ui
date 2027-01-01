import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Tìm kiếm & RegExp/getExp - Tạo cấu trúc RegExp với chuỗi đã đánh dấu (escaped)`}),`
`,c.jsx(t.h1,{id:`getexp`,children:c.jsx(t.code,{children:`getExp`})}),`
`,c.jsxs(t.p,{children:[`Tiện ích này tạo ra một đối tượng `,c.jsx(t.code,{children:`RegExp`}),` từ một chuỗi mẫu bằng cách thực hiện "thoát" (escape) tất cả các ký tự đặc biệt của biểu thức chính quy bên trong giá trị đầu vào (chẳng hạn như `,c.jsx(t.code,{children:`-`}),` `,c.jsx(t.code,{children:`.`}),` `,c.jsx(t.code,{children:`*`}),` `,c.jsx(t.code,{children:`+`}),` `,c.jsx(t.code,{children:`?`}),` `,c.jsx(t.code,{children:`^`}),` `,c.jsx(t.code,{children:`$`}),` `,c.jsx(t.code,{children:`{`}),` `,c.jsx(t.code,{children:`}`}),` `,c.jsx(t.code,{children:`(`}),` `,c.jsx(t.code,{children:`)`}),` `,c.jsx(t.code,{children:`|`}),` `,c.jsx(t.code,{children:`[`}),` `,c.jsx(t.code,{children:`]`}),` `,c.jsx(t.code,{children:`\\`}),` `,c.jsx(t.code,{children:`/`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Điều này rất cần thiết khi chuỗi tìm kiếm đến từ người dùng hoặc chứa các ký tự có thể phá vỡ một biểu thức chính quy. Hàm cho phép bạn chỉ định các cờ (flags) cho `,c.jsx(t.code,{children:`RegExp`}),` cũng như một chuỗi mẫu nơi đoạn văn bản đã "escape" sẽ thay thế token `,c.jsx(t.code,{children:`:value`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Chỉ `,c.jsx(t.code,{children:`value`}),` được escape; `,c.jsx(t.code,{children:`pattern`}),` vẫn là mẫu biểu thức chính quy. Cờ hoặc mẫu không hợp lệ gây ra `,c.jsx(t.code,{children:`SyntaxError`}),` chuẩn từ constructor `,c.jsx(t.code,{children:`RegExp`}),`. Mỗi lần gọi tạo một instance riêng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — (tuỳ chọn) Giá trị đích cần chuyển thành chuỗi và escape.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`flags?: string`}),` — (tuỳ chọn) Các cờ cấu hình (ví dụ: `,c.jsx(t.code,{children:`'ig'`}),`). Mặc định là `,c.jsx(t.code,{children:`'ig'`}),` (không phân biệt chữ hoa/thường và tìm toàn cục).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pattern?: string`}),` — (tuỳ chọn) Chuỗi mẫu biểu thức chính quy. Mặc định chỉ là `,c.jsx(t.code,{children:`':value'`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`RegExp`}),` — Đối tượng biểu thức chính quy.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getExp } from '@dxtmisha/functional-basic'

// Tìm kiếm cơ bản
const basicExpression = getExp('user.name')
console.log(basicExpression) // /user\\.name/gi  (dấu chấm đã được escape)

// Tìm kiếm với cờ và chuỗi mẫu tuỳ chỉnh (ví dụ: "bắt đầu bằng")
const prefixExpression = getExp('query[1]', 'i', '^:value.*')
console.log(prefixExpression) // /^query\\[1\\].*/i
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};