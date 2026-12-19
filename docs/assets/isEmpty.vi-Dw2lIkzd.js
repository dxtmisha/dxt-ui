import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isEmpty - Kiểm tra null, undefined hoặc chuỗi rỗng`}),`
`,c.jsx(n.h1,{id:`isempty`,children:c.jsx(n.code,{children:`isEmpty`})}),`
`,c.jsxs(n.p,{children:[`Hàm kiểm tra chặt chẽ (TypeScript type guard) xác định xem một giá trị có đúng bằng `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` hoặc chuỗi rỗng (`,c.jsx(n.code,{children:`''`}),`) hay không.`]}),`
`,c.jsxs(n.p,{children:[`Khác với phép kiểm tra truthy thông thường (`,c.jsx(n.code,{children:`!value`}),` làm mất số `,c.jsx(n.code,{children:`0`}),` và `,c.jsx(n.code,{children:`false`}),`) hoặc `,c.jsx(n.code,{children:`isFilled()`}),` (coi các đối tượng không có thuộc tính liệt kê riêng như `,c.jsx(n.code,{children:`Blob`}),`, `,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`ArrayBuffer`}),` là rỗng), `,c.jsx(n.code,{children:`isEmpty()`}),` chỉ kiểm tra đúng `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` và `,c.jsx(n.code,{children:`''`}),`, giữ nguyên giá trị số `,c.jsx(n.code,{children:`0`}),`, boolean và dữ liệu tệp nhị phân.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị bất kỳ cần kiểm tra (tùy chọn).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`value is Undefined | ''`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi giá trị là `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` hoặc `,c.jsx(n.code,{children:`''`}),`, thu hẹp kiểu trong TypeScript xuống `,c.jsx(n.code,{children:`null | undefined | ''`}),` (và loại trừ chúng ở nhánh `,c.jsx(n.code,{children:`else`}),`).`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isEmpty } from '@dxtmisha/functional-basic'

isEmpty(undefined) // true
isEmpty(null) // true
isEmpty('') // true

// Số 0, boolean, khoảng trắng và đối tượng nhị phân trả về false
isEmpty(0) // false
isEmpty(false) // false
isEmpty(' ') // false
isEmpty(new Blob(['data'])) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};