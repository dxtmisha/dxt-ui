import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/getStepPercent - Tính toán phần trăm của một bước`}),`
`,c.jsx(t.h1,{id:`getsteppercent`,children:c.jsx(t.code,{children:`getStepPercent`})}),`
`,c.jsx(t.p,{children:`Tính toán xem phần trăm của toàn bộ phạm vi (tính từ giá trị nhỏ nhất đến giá trị lớn nhất) tương ứng với độ dài của một đơn vị (hoặc một bước = 1). Hàm này rất hữu ích khi thiết lập vị trí các thành phần của thanh trượt (slider) hoặc thanh tiến trình tính theo phần trăm.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min?: number | null`}),` — Giá trị tối thiểu của khoảng. Nếu truyền `,c.jsx(t.code,{children:`undefined`}),` hoặc `,c.jsx(t.code,{children:`null`}),`, nó sẽ dùng `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: number | null`}),` — Giá trị tối đa của khoảng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`number`}),` — Phần trăm mà một đơn vị chiếm: `,c.jsx(t.code,{children:`100 / (max - min)`}),`. Giá trị có thể vượt `,c.jsx(t.code,{children:`100`}),` nếu phạm vi nhỏ hơn một đơn vị. Giá trị tối đa bị bỏ qua hoặc null, phạm vi không hợp lệ hay hiệu không hữu hạn trả về `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getStepPercent } from '@dxtmisha/functional-basic'

// Phạm vi từ 0 tới 200, vậy 1 bước sẽ bằng 0.5%
console.log(getStepPercent(0, 200)) // 0.5

// Phạm vi từ 50 tới 150 (chênh lệch 100), bước là 1%
console.log(getStepPercent(50, 150)) // 1
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};