import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Ngày & Giờ/secondToTime - Chuyển đổi giây sang chuỗi thời gian`}),`
`,c.jsx(n.h1,{id:`secondtotime`,children:c.jsx(n.code,{children:`secondToTime`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi số giây được cung cấp thành chuỗi định dạng thời gian `,c.jsx(n.code,{children:`MM:SS`}),` (hoặc `,c.jsx(n.code,{children:`HH:MM:SS`}),` nếu bật tham số `,c.jsx(n.code,{children:`hasHour`}),`). Phần thập phân của giây được cắt bỏ an toàn.`]}),`
`,c.jsxs(n.p,{children:[`Nếu giá trị số giây nhỏ hơn hoặc bằng 0, hoặc không được cung cấp, hàm sẽ trả về giá trị mặc định (`,c.jsx(n.code,{children:`00:00`}),`, hoặc `,c.jsx(n.code,{children:`00:00:00`}),` khi `,c.jsx(n.code,{children:`hasHour = true`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`second?: number | string | null`}),` — Tổng số giây (hỗ trợ số nguyên, số thực và chuỗi biểu diễn số).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasHour?: boolean`}),` — Cờ bắt buộc định dạng có giờ (`,c.jsx(n.code,{children:`HH:MM:SS`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — Chuỗi thời gian đã định dạng (ví dụ: `,c.jsx(n.code,{children:`02:05`}),` hoặc `,c.jsx(n.code,{children:`01:01:05`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { secondToTime } from '@dxtmisha/functional-basic'

console.log(secondToTime(125)) // '02:05'
console.log(secondToTime(65.4)) // '01:05' (phần thập phân bị cắt bỏ)
console.log(secondToTime(3665, true)) // '01:01:05'
console.log(secondToTime(125, true)) // '00:02:05'
console.log(secondToTime(0, true)) // '00:00:00'
console.log(secondToTime(undefined)) // '00:00'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};