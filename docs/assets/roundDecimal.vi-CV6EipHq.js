import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/roundDecimal - Làm tròn sai số dấu phẩy động theo độ chính xác tham chiếu`}),`
`,c.jsx(t.h1,{id:`rounddecimal`,children:c.jsx(t.code,{children:`roundDecimal`})}),`
`,c.jsxs(t.p,{children:[`Làm tròn số dấu phẩy động theo độ chính xác thập phân tối đa của các toán hạng tham chiếu để loại bỏ sai số số học IEEE-754 (như `,c.jsx(t.code,{children:`0.1 + 0.2 === 0.30000000000000004`}),`). Hỗ trợ ký hiệu khoa học, chuẩn hóa `,c.jsx(t.code,{children:`-0`}),` thành `,c.jsx(t.code,{children:`0`}),`, giới hạn độ chính xác tối đa 15 chữ số và an toàn cho SSR.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: number`}),` — Giá trị số cần làm tròn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`...referenceValues: readonly (number | undefined)[]`}),` — Các toán hạng tham chiếu dùng để xác định số chữ số thập phân mục tiêu (bỏ qua `,c.jsx(t.code,{children:`undefined`}),` và giá trị không hữu hạn).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`number`}),` — Số hữu hạn đã làm tròn (chuẩn hóa `,c.jsx(t.code,{children:`-0`}),` thành `,c.jsx(t.code,{children:`0`}),`), hoặc giá trị gốc nếu không hữu hạn.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { roundDecimal } from '@dxtmisha/functional-basic'

roundDecimal(0.1 + 0.2, 0.1, 0.2) // 0.3
roundDecimal(0.3 - 0.1, 0.3, 0.1) // 0.2
roundDecimal(0.1 - 0.1, 0.1, 0.1) // 0
roundDecimal(1.005 + 0.01, 1.005, 0.01) // 1.015
roundDecimal(1e-7 + 1e-7, 1e-7, 1e-7) // 2e-7
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};