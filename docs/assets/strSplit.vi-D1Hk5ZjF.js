import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/strSplit - Chia chuỗi hỗ trợ giới hạn (phong cách PHP)`}),`
`,c.jsx(n.h1,{id:`strsplit`,children:c.jsx(n.code,{children:`strSplit`})}),`
`,c.jsxs(n.p,{children:[`Chia một chuỗi thành một mảng các chuỗi con bằng cách sử dụng dấu phân cách được chỉ định. Khác với `,c.jsx(n.code,{children:`String.prototype.split`}),` tiêu chuẩn, khi chỉ định giới hạn (limit), phần còn lại của chuỗi sẽ được giữ lại trong phần tử cuối cùng của mảng (tương tự như hàm `,c.jsx(n.code,{children:`explode`}),` trong PHP).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị đầu vào cần chuyển thành chuỗi và chia tách.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`separator: string = ''`}),` — Chuỗi phân cách (mặc định là `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — Số lượng phần tử tối đa. Nếu có nhiều phần tử hơn giới hạn, phần tử cuối cùng sẽ chứa toàn bộ phần còn lại của chuỗi.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string[]`}),` — Một mảng các chuỗi con.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { strSplit } from '@dxtmisha/functional-basic'

// Không có giới hạn
strSplit('a.b.c.d', '.') // ['a', 'b', 'c', 'd']

// Với giới hạn 2
strSplit('a.b.c.d', '.', 2) // ['a', 'b.c.d']

// Với giá trị là số
strSplit(123.456, '.') // ['123', '456']
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};