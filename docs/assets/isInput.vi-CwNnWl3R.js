import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isInput - Kiểm tra phần tử đầu vào`}),`
`,c.jsx(n.h1,{id:`isinput`,children:c.jsx(n.code,{children:`isInput`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem một `,c.jsx(n.code,{children:`HTMLElement`}),` có phải là trường nhập liệu (`,c.jsx(n.code,{children:`input`}),`, `,c.jsx(n.code,{children:`textarea`}),`, `,c.jsx(n.code,{children:`select`}),`) hoặc nội dung có thể chỉnh sửa hay không. `,c.jsx(n.code,{children:`contenteditable="false"`}),` không làm phần tử thường trở nên có thể chỉnh sửa; hàm hỗ trợ thuộc tính rỗng, giá trị `,c.jsx(n.code,{children:`"true"`}),` và trạng thái `,c.jsx(n.code,{children:`isContentEditable`}),` của trình duyệt.`]}),`
`,c.jsxs(n.p,{children:[`Trả về `,c.jsx(n.code,{children:`false`}),` khi SSR, với giá trị bất kỳ, nút không phải HTML hoặc phần tử HTML không thể chỉnh sửa. Theo mặc định, thuộc tính `,c.jsx(n.code,{children:`disabled`}),` hoặc `,c.jsx(n.code,{children:`readOnly`}),` có giá trị truthy sẽ loại phần tử. Truyền `,c.jsx(n.code,{children:`true`}),` cho đối số thứ hai chỉ bỏ qua các kiểm tra thuộc tính này, không biến phần tử thường thành trường nhập liệu.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: unknown`}),` — phần tử hoặc giá trị cần kiểm tra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`includeDisabled?: boolean`}),` — (Tùy chọn) nếu `,c.jsx(n.code,{children:`true`}),`, không kiểm tra các thuộc tính `,c.jsx(n.code,{children:`readOnly`}),` và `,c.jsx(n.code,{children:`disabled`}),` (trả về `,c.jsx(n.code,{children:`true`}),` ngay cả đối với các trường nhập liệu bị vô hiệu hóa hoặc chỉ đọc).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` (`,c.jsx(n.code,{children:`element is HTMLElement`}),`) — `,c.jsx(n.code,{children:`true`}),` nếu phần tử là trường nhập liệu hoặc có thể chỉnh sửa, ngược lại là `,c.jsx(n.code,{children:`false`}),`. Đóng vai trò là type guard trong TypeScript giúp thu hẹp kiểu của `,c.jsx(n.code,{children:`element`}),` về `,c.jsx(n.code,{children:`HTMLElement`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isInput } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
isInput(input) // true

const div = document.createElement('div')
isInput(div) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};