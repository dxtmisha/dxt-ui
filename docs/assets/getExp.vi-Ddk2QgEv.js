import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Tìm kiếm & RegExp/getExp - Tạo cấu trúc RegExp với chuỗi đã đánh dấu (escaped)`}),`
`,c.jsx(n.h1,{id:`getexp`,children:c.jsx(n.code,{children:`getExp`})}),`
`,c.jsxs(n.p,{children:[`Tiện ích này tạo ra một đối tượng `,c.jsx(n.code,{children:`RegExp`}),` từ một chuỗi mẫu bằng cách thực hiện "thoát" (escape) tất cả các ký tự đặc biệt của biểu thức chính quy bên trong giá trị đầu vào (chẳng hạn như `,c.jsx(n.code,{children:`-`}),` `,c.jsx(n.code,{children:`.`}),` `,c.jsx(n.code,{children:`*`}),` `,c.jsx(n.code,{children:`+`}),` `,c.jsx(n.code,{children:`?`}),` `,c.jsx(n.code,{children:`^`}),` `,c.jsx(n.code,{children:`$`}),` `,c.jsx(n.code,{children:`{`}),` `,c.jsx(n.code,{children:`}`}),` `,c.jsx(n.code,{children:`(`}),` `,c.jsx(n.code,{children:`)`}),` `,c.jsx(n.code,{children:`|`}),` `,c.jsx(n.code,{children:`[`}),` `,c.jsx(n.code,{children:`]`}),` `,c.jsx(n.code,{children:`\\`}),` `,c.jsx(n.code,{children:`/`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Điều này rất cần thiết khi chuỗi tìm kiếm đến từ người dùng hoặc chứa các ký tự có thể phá vỡ một biểu thức chính quy. Hàm cho phép bạn chỉ định các cờ (flags) cho `,c.jsx(n.code,{children:`RegExp`}),` cũng như một chuỗi mẫu nơi đoạn văn bản đã "escape" sẽ thay thế token `,c.jsx(n.code,{children:`:value`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Chỉ `,c.jsx(n.code,{children:`value`}),` được escape; `,c.jsx(n.code,{children:`pattern`}),` vẫn là mẫu biểu thức chính quy. Cờ hoặc mẫu không hợp lệ gây ra `,c.jsx(n.code,{children:`SyntaxError`}),` chuẩn từ constructor `,c.jsx(n.code,{children:`RegExp`}),`. Mỗi lần gọi tạo một instance riêng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — (tuỳ chọn) Giá trị đích cần chuyển thành chuỗi và escape.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`flags?: string`}),` — (tuỳ chọn) Các cờ cấu hình (ví dụ: `,c.jsx(n.code,{children:`'ig'`}),`). Mặc định là `,c.jsx(n.code,{children:`'ig'`}),` (không phân biệt chữ hoa/thường và tìm toàn cục).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pattern?: string`}),` — (tuỳ chọn) Chuỗi mẫu biểu thức chính quy. Mặc định chỉ là `,c.jsx(n.code,{children:`':value'`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`RegExp`}),` — Đối tượng biểu thức chính quy.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getExp } from '@dxtmisha/functional-basic'

// Tìm kiếm cơ bản
const basicExpression = getExp('user.name')
console.log(basicExpression) // /user\\.name/gi  (dấu chấm đã được escape)

// Tìm kiếm với cờ và chuỗi mẫu tuỳ chỉnh (ví dụ: "bắt đầu bằng")
const prefixExpression = getExp('query[1]', 'i', '^:value.*')
console.log(prefixExpression) // /^query\\[1\\].*/i
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};