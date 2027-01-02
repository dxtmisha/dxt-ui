import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Ngày & Giờ/secondToTime - Chuyển đổi giây sang chuỗi thời gian`}),`
`,c.jsx(t.h1,{id:`secondtotime`,children:c.jsx(t.code,{children:`secondToTime`})}),`
`,c.jsxs(t.p,{children:[`Chuyển đổi số giây được cung cấp thành chuỗi định dạng thời gian `,c.jsx(t.code,{children:`MM:SS`}),` (hoặc `,c.jsx(t.code,{children:`HH:MM:SS`}),` nếu bật tham số `,c.jsx(t.code,{children:`hasHour`}),`). Phần thập phân của giây được cắt bỏ an toàn.`]}),`
`,c.jsxs(t.p,{children:[`Nếu giá trị số giây nhỏ hơn hoặc bằng 0, hoặc không được cung cấp, hàm sẽ trả về giá trị mặc định (`,c.jsx(t.code,{children:`00:00`}),`, hoặc `,c.jsx(t.code,{children:`00:00:00`}),` khi `,c.jsx(t.code,{children:`hasHour = true`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`second?: number | string | null`}),` — Tổng số giây (hỗ trợ số nguyên, số thực và chuỗi biểu diễn số).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasHour?: boolean`}),` — Cờ bắt buộc định dạng có giờ (`,c.jsx(t.code,{children:`HH:MM:SS`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string`}),` — Chuỗi thời gian đã định dạng (ví dụ: `,c.jsx(t.code,{children:`02:05`}),` hoặc `,c.jsx(t.code,{children:`01:01:05`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { secondToTime } from '@dxtmisha/functional-basic'

console.log(secondToTime(125)) // '02:05'
console.log(secondToTime(65.4)) // '01:05' (phần thập phân bị cắt bỏ)
console.log(secondToTime(3665, true)) // '01:01:05'
console.log(secondToTime(125, true)) // '00:02:05'
console.log(secondToTime(0, true)) // '00:00:00'
console.log(secondToTime(undefined)) // '00:00'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};