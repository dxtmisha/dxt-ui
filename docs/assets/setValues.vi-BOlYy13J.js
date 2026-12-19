import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/setValues - Quản lý danh sách các giá trị đã chọn`}),`
`,c.jsx(n.h1,{id:`setvalues`,children:c.jsx(n.code,{children:`setValues`})}),`
`,c.jsx(n.p,{children:`Xử lý việc cập nhật các giá trị đã chọn dựa trên chế độ lựa chọn (đơn hoặc đa). Cho phép thêm, xóa hoặc thay thế các giá trị với sự hỗ trợ của các ràng buộc về số lượng phần tử tối đa.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected?: T | T[] | null`}),` — Các giá trị hiện đang được chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — Giá trị mới cần xử lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: SetValuesOptions`}),` — Một đối tượng chứa các thiết lập:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`multiple?: boolean`}),` — Chế độ đa lựa chọn (mặc định là `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxlength?: number`}),` — Số lượng phần tử tối đa cho chế độ đa lựa chọn (mặc định là `,c.jsx(n.code,{children:`0`}),` — không giới hạn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`alwaysChange?: boolean`}),` — Cờ ép buộc thay thế giá trị (mặc định là `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`notEmpty?: boolean`}),` — Ngăn không cho danh sách bị xóa sạch hoàn toàn (mặc định là `,c.jsx(n.code,{children:`false`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`T | T[] | undefined`}),` — Trạng thái mới của các giá trị đã chọn.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setValues } from '@dxtmisha/functional-basic'

// Lựa chọn đơn
console.log(setValues(1, 2)) // 2

// Đa lựa chọn (bật/tắt)
let list = [1, 2]
list = setValues(list, 2, { multiple: true }) // [1] (xóa giá trị đang tồn tại)
list = setValues(list, 3, { multiple: true }) // [1, 3] (thêm giá trị mới)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};