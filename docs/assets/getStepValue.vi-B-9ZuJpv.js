import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/getStepValue - Tính toán giá trị bước tuyệt đối`}),`
`,c.jsx(n.h1,{id:`getstepvalue`,children:c.jsx(n.code,{children:`getStepValue`})}),`
`,c.jsxs(n.p,{children:[`Tính toán giá trị tuyệt đối của một phần trăm (`,c.jsx(n.code,{children:`1%`}),`) dựa trên toàn bộ phạm vi (sự khác biệt giữa giá trị lớn nhất và nhỏ nhất). Hàm này rất hữu ích để xác định giá trị của thanh trượt hoặc thanh quy trình sẽ thay đổi bao nhiêu đơn vị khi người dùng kéo thay đổi 1%.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min?: number | null`}),` — Giá trị tối thiểu của khoảng. Nếu truyền `,c.jsx(n.code,{children:`undefined`}),` hoặc `,c.jsx(n.code,{children:`null`}),`, nó sẽ dùng `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max?: number | null`}),` — Giá trị tối đa của khoảng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`number`}),` — Một phần trăm của phạm vi tăng: `,c.jsx(n.code,{children:`(max - min) / 100`}),`. Giá trị tối đa bị bỏ qua hoặc null, NaN hay phạm vi không tăng trả về `,c.jsx(n.code,{children:`0`}),`. Phép tính tuân theo kiểu số JavaScript; phạm vi tăng có hiệu vô hạn trả về `,c.jsx(n.code,{children:`Infinity`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getStepValue } from '@dxtmisha/functional-basic'

// Phạm vi từ 0 tới 500, vậy 1% tương ứng là 5 đơn vị
console.log(getStepValue(0, 500)) // 5

// Phạm vi từ 50 tới 150 (chênh lệch 100), 1% là 1 đơn vị
console.log(getStepValue(50, 150)) // 1
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};