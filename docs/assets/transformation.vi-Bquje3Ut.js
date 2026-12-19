import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/transformation - Chuyển đổi chuỗi sang kiểu dữ liệu tương ứng`}),`
`,c.jsx(n.h1,{id:`transformation`,children:c.jsx(n.code,{children:`transformation`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi một giá trị chuỗi thành kiểu dữ liệu tương ứng (boolean, số, đối tượng/mảng JSON hoặc `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),`). Các chuỗi số trong phạm vi số nguyên an toàn hoặc số thực hữu hạn được chuyển đổi thành số (các số vượt quá giới hạn an toàn được giữ nguyên dạng chuỗi để tránh mất độ chính xác). Lỗi phân tích cú pháp JSON được chuyển qua `,c.jsx(n.code,{children:`ErrorCenter`}),` (thuộc nhóm `,c.jsx(n.code,{children:`'transformation'`}),`). Nếu cờ `,c.jsx(n.code,{children:`isFunctionCheck`}),` được bật và đang chạy trong môi trường DOM, hàm sẽ kiểm tra sự tồn tại của một hàm có tên đó trong đối tượng toàn cục `,c.jsx(n.code,{children:`window`}),`. Các giá trị không phải chuỗi hoặc chuỗi không khớp с bất kỳ quy tắc chuyển đổi nào sẽ được trả về nguyên trạng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị đầu vào cần chuyển đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFunctionCheck: boolean = false`}),` — Cờ kiểm tra hàm trong đối tượng toàn cục `,c.jsx(n.code,{children:`window`}),` (mặc định là `,c.jsx(n.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`T`}),` — Giá trị đã được chuyển đổi (`,c.jsx(n.code,{children:`T = unknown`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { transformation } from '@dxtmisha/functional-basic'

console.log(transformation('true')) // true
console.log(transformation('12.5')) // 12.5
console.log(transformation('{"a":1}')) // { a: 1 }
console.log(transformation('null')) // null
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};