import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/transformation - Chuyển đổi chuỗi sang kiểu dữ liệu tương ứng`}),`
`,c.jsx(t.h1,{id:`transformation`,children:c.jsx(t.code,{children:`transformation`})}),`
`,c.jsxs(t.p,{children:[`Chuyển đổi một giá trị chuỗi thành kiểu dữ liệu tương ứng (boolean, số, đối tượng/mảng JSON hoặc `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),`). Các chuỗi số trong phạm vi số nguyên an toàn hoặc số thực hữu hạn được chuyển đổi thành số (các số vượt quá giới hạn an toàn được giữ nguyên dạng chuỗi để tránh mất độ chính xác). Lỗi phân tích cú pháp JSON được chuyển qua `,c.jsx(t.code,{children:`ErrorCenter`}),` (thuộc nhóm `,c.jsx(t.code,{children:`'transformation'`}),`). Nếu cờ `,c.jsx(t.code,{children:`isFunctionCheck`}),` được bật và đang chạy trong môi trường DOM, hàm sẽ kiểm tra sự tồn tại của một hàm có tên đó trong đối tượng toàn cục `,c.jsx(t.code,{children:`window`}),`. Các giá trị không phải chuỗi hoặc chuỗi không khớp с bất kỳ quy tắc chuyển đổi nào sẽ được trả về nguyên trạng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Giá trị đầu vào cần chuyển đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFunctionCheck: boolean = false`}),` — Cờ kiểm tra hàm trong đối tượng toàn cục `,c.jsx(t.code,{children:`window`}),` (mặc định là `,c.jsx(t.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`T`}),` — Giá trị đã được chuyển đổi (`,c.jsx(t.code,{children:`T = unknown`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { transformation } from '@dxtmisha/functional-basic'

console.log(transformation('true')) // true
console.log(transformation('12.5')) // 12.5
console.log(transformation('{"a":1}')) // { a: 1 }
console.log(transformation('null')) // null
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};