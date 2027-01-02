import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/setValues - Quản lý danh sách các giá trị đã chọn`}),`
`,c.jsx(t.h1,{id:`setvalues`,children:c.jsx(t.code,{children:`setValues`})}),`
`,c.jsx(t.p,{children:`Xử lý việc cập nhật các giá trị đã chọn dựa trên chế độ lựa chọn (đơn hoặc đa). Cho phép thêm, xóa hoặc thay thế các giá trị với sự hỗ trợ của các ràng buộc về số lượng phần tử tối đa.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected?: T | T[] | null`}),` — Các giá trị hiện đang được chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — Giá trị mới cần xử lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: SetValuesOptions`}),` — Một đối tượng chứa các thiết lập:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`multiple?: boolean`}),` — Chế độ đa lựa chọn (mặc định là `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxlength?: number`}),` — Số lượng phần tử tối đa cho chế độ đa lựa chọn (mặc định là `,c.jsx(t.code,{children:`0`}),` — không giới hạn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`alwaysChange?: boolean`}),` — Cờ ép buộc thay thế giá trị (mặc định là `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`notEmpty?: boolean`}),` — Ngăn không cho danh sách bị xóa sạch hoàn toàn (mặc định là `,c.jsx(t.code,{children:`false`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`T | T[] | undefined`}),` — Trạng thái mới của các giá trị đã chọn.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setValues } from '@dxtmisha/functional-basic'

// Lựa chọn đơn
console.log(setValues(1, 2)) // 2

// Đa lựa chọn (bật/tắt)
let list = [1, 2]
list = setValues(list, 2, { multiple: true }) // [1] (xóa giá trị đang tồn tại)
list = setValues(list, 3, { multiple: true }) // [1, 3] (thêm giá trị mới)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};