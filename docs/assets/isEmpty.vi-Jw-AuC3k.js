import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isEmpty - Kiểm tra null, undefined hoặc chuỗi rỗng`}),`
`,c.jsx(t.h1,{id:`isempty`,children:c.jsx(t.code,{children:`isEmpty`})}),`
`,c.jsxs(t.p,{children:[`Hàm kiểm tra chặt chẽ (TypeScript type guard) xác định xem một giá trị có đúng bằng `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` hoặc chuỗi rỗng (`,c.jsx(t.code,{children:`''`}),`) hay không.`]}),`
`,c.jsxs(t.p,{children:[`Khác với phép kiểm tra truthy thông thường (`,c.jsx(t.code,{children:`!value`}),` làm mất số `,c.jsx(t.code,{children:`0`}),` và `,c.jsx(t.code,{children:`false`}),`) hoặc `,c.jsx(t.code,{children:`isFilled()`}),` (coi các đối tượng không có thuộc tính liệt kê riêng như `,c.jsx(t.code,{children:`Blob`}),`, `,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`ArrayBuffer`}),` là rỗng), `,c.jsx(t.code,{children:`isEmpty()`}),` chỉ kiểm tra đúng `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` và `,c.jsx(t.code,{children:`''`}),`, giữ nguyên giá trị số `,c.jsx(t.code,{children:`0`}),`, boolean và dữ liệu tệp nhị phân.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Giá trị bất kỳ cần kiểm tra (tùy chọn).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`value is Undefined | ''`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi giá trị là `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` hoặc `,c.jsx(t.code,{children:`''`}),`, thu hẹp kiểu trong TypeScript xuống `,c.jsx(t.code,{children:`null | undefined | ''`}),` (và loại trừ chúng ở nhánh `,c.jsx(t.code,{children:`else`}),`).`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isEmpty } from '@dxtmisha/functional-basic'

isEmpty(undefined) // true
isEmpty(null) // true
isEmpty('') // true

// Số 0, boolean, khoảng trắng và đối tượng nhị phân trả về false
isEmpty(0) // false
isEmpty(false) // false
isEmpty(' ') // false
isEmpty(new Blob(['data'])) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};