import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/roundDecimal - Làm tròn sai số dấu phẩy động theo độ chính xác tham chiếu`}),`
`,c.jsx(n.h1,{id:`rounddecimal`,children:c.jsx(n.code,{children:`roundDecimal`})}),`
`,c.jsxs(n.p,{children:[`Làm tròn số dấu phẩy động theo độ chính xác thập phân tối đa của các toán hạng tham chiếu để loại bỏ sai số số học IEEE-754 (như `,c.jsx(n.code,{children:`0.1 + 0.2 === 0.30000000000000004`}),`). Hỗ trợ ký hiệu khoa học, chuẩn hóa `,c.jsx(n.code,{children:`-0`}),` thành `,c.jsx(n.code,{children:`0`}),`, giới hạn độ chính xác tối đa 15 chữ số và an toàn cho SSR.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: number`}),` — Giá trị số cần làm tròn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`...referenceValues: readonly (number | undefined)[]`}),` — Các toán hạng tham chiếu dùng để xác định số chữ số thập phân mục tiêu (bỏ qua `,c.jsx(n.code,{children:`undefined`}),` và giá trị không hữu hạn).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`number`}),` — Số hữu hạn đã làm tròn (chuẩn hóa `,c.jsx(n.code,{children:`-0`}),` thành `,c.jsx(n.code,{children:`0`}),`), hoặc giá trị gốc nếu không hữu hạn.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { roundDecimal } from '@dxtmisha/functional-basic'

roundDecimal(0.1 + 0.2, 0.1, 0.2) // 0.3
roundDecimal(0.3 - 0.1, 0.3, 0.1) // 0.2
roundDecimal(0.1 - 0.1, 0.1, 0.1) // 0
roundDecimal(1.005 + 0.01, 1.005, 0.01) // 1.015
roundDecimal(1e-7 + 1e-7, 1e-7, 1e-7) // 2e-7
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};