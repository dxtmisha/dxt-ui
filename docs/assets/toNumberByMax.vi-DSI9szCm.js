import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Số & Toán học/toNumberByMax - Chuyển đổi sang số với giới hạn tối đa`}),`
`,c.jsx(n.h1,{id:`tonumberbymax`,children:c.jsx(n.code,{children:`toNumberByMax`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi giá trị đầu vào thành một số và nếu giá trị đó vượt quá mức tối đa được chỉ định, hàm sẽ trả về một chuỗi có ký hiệu `,c.jsx(n.code,{children:`+`}),` ở cuối. Hàm cũng hỗ trợ thực hiện định dạng cục bộ cho kết quả.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: NumberOrString | null`}),` — Giá trị đầu vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max?: NumberOrString | null`}),` — Giá trị tối đa cho phép.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`formatting?: boolean`}),` — Cờ bật định dạng thông qua `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`language?: string`}),` — Mã ngôn ngữ để định dạng (ví dụ: `,c.jsx(n.code,{children:`'vi-VN'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string | number`}),` — Một chuỗi đã được định dạng (ví dụ: `,c.jsx(n.code,{children:`'99+'`}),`) hoặc một số.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toNumberByMax } from '@dxtmisha/functional-basic'

console.log(toNumberByMax(150, 99)) // '99+'
console.log(toNumberByMax(50, 99)) // 50
console.log(toNumberByMax(1000, 500, true, 'vi-VN')) // '500+'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};