import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isInput - Kiểm tra phần tử đầu vào`}),`
`,c.jsx(t.h1,{id:`isinput`,children:c.jsx(t.code,{children:`isInput`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem một `,c.jsx(t.code,{children:`HTMLElement`}),` có phải là trường nhập liệu (`,c.jsx(t.code,{children:`input`}),`, `,c.jsx(t.code,{children:`textarea`}),`, `,c.jsx(t.code,{children:`select`}),`) hoặc nội dung có thể chỉnh sửa hay không. `,c.jsx(t.code,{children:`contenteditable="false"`}),` không làm phần tử thường trở nên có thể chỉnh sửa; hàm hỗ trợ thuộc tính rỗng, giá trị `,c.jsx(t.code,{children:`"true"`}),` và trạng thái `,c.jsx(t.code,{children:`isContentEditable`}),` của trình duyệt.`]}),`
`,c.jsxs(t.p,{children:[`Trả về `,c.jsx(t.code,{children:`false`}),` khi SSR, với giá trị bất kỳ, nút không phải HTML hoặc phần tử HTML không thể chỉnh sửa. Theo mặc định, thuộc tính `,c.jsx(t.code,{children:`disabled`}),` hoặc `,c.jsx(t.code,{children:`readOnly`}),` có giá trị truthy sẽ loại phần tử. Truyền `,c.jsx(t.code,{children:`true`}),` cho đối số thứ hai chỉ bỏ qua các kiểm tra thuộc tính này, không biến phần tử thường thành trường nhập liệu.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: unknown`}),` — phần tử hoặc giá trị cần kiểm tra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`includeDisabled?: boolean`}),` — (Tùy chọn) nếu `,c.jsx(t.code,{children:`true`}),`, không kiểm tra các thuộc tính `,c.jsx(t.code,{children:`readOnly`}),` và `,c.jsx(t.code,{children:`disabled`}),` (trả về `,c.jsx(t.code,{children:`true`}),` ngay cả đối với các trường nhập liệu bị vô hiệu hóa hoặc chỉ đọc).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` (`,c.jsx(t.code,{children:`element is HTMLElement`}),`) — `,c.jsx(t.code,{children:`true`}),` nếu phần tử là trường nhập liệu hoặc có thể chỉnh sửa, ngược lại là `,c.jsx(t.code,{children:`false`}),`. Đóng vai trò là type guard trong TypeScript giúp thu hẹp kiểu của `,c.jsx(t.code,{children:`element`}),` về `,c.jsx(t.code,{children:`HTMLElement`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isInput } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
isInput(input) // true

const div = document.createElement('div')
isInput(div) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};