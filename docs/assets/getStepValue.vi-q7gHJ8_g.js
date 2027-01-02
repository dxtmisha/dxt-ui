import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/getStepValue - Tính toán giá trị bước tuyệt đối`}),`
`,c.jsx(t.h1,{id:`getstepvalue`,children:c.jsx(t.code,{children:`getStepValue`})}),`
`,c.jsxs(t.p,{children:[`Tính toán giá trị tuyệt đối của một phần trăm (`,c.jsx(t.code,{children:`1%`}),`) dựa trên toàn bộ phạm vi (sự khác biệt giữa giá trị lớn nhất và nhỏ nhất). Hàm này rất hữu ích để xác định giá trị của thanh trượt hoặc thanh quy trình sẽ thay đổi bao nhiêu đơn vị khi người dùng kéo thay đổi 1%.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min?: number | null`}),` — Giá trị tối thiểu của khoảng. Nếu truyền `,c.jsx(t.code,{children:`undefined`}),` hoặc `,c.jsx(t.code,{children:`null`}),`, nó sẽ dùng `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: number | null`}),` — Giá trị tối đa của khoảng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`number`}),` — Một phần trăm của phạm vi tăng: `,c.jsx(t.code,{children:`(max - min) / 100`}),`. Giá trị tối đa bị bỏ qua hoặc null, NaN hay phạm vi không tăng trả về `,c.jsx(t.code,{children:`0`}),`. Phép tính tuân theo kiểu số JavaScript; phạm vi tăng có hiệu vô hạn trả về `,c.jsx(t.code,{children:`Infinity`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getStepValue } from '@dxtmisha/functional-basic'

// Phạm vi từ 0 tới 500, vậy 1% tương ứng là 5 đơn vị
console.log(getStepValue(0, 500)) // 5

// Phạm vi từ 50 tới 150 (chênh lệch 100), 1% là 1 đơn vị
console.log(getStepValue(50, 150)) // 1
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};