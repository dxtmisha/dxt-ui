import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Ngày & Giờ/toDate - Chuyển đổi giá trị sang đối tượng Date`}),`
`,c.jsx(n.h1,{id:`todate`,children:c.jsx(n.code,{children:`toDate`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi giá trị đầu vào (ngày, số hoặc chuỗi) thành đối tượng `,c.jsx(n.code,{children:`Date`}),`. Hỗ trợ nhiều định dạng chuỗi khác nhau, bao gồm các chuỗi giống ISO không có dấu phân cách.`]}),`
`,c.jsxs(n.p,{children:[`Độ lệch múi giờ trong chuỗi được ưu tiên hơn cấu hình `,c.jsx(n.code,{children:`Geo.setTimezone()`}),`. Khi không có cả hai, múi giờ cục bộ tại ngày nhập được áp dụng, có tính đến giờ mùa hè.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | null`}),` — Giá trị đầu vào (`,c.jsx(n.code,{children:`T extends Date | number | string`}),`: đối tượng `,c.jsx(n.code,{children:`Date`}),`, dấu thời gian tính bằng mili giây hoặc chuỗi ngày tháng).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`(T & Date) | Date`}),` — Đối tượng ngày tháng kết quả. Nếu giá trị không được cung cấp hoặc là `,c.jsx(n.code,{children:`null`}),`, ngày hiện tại sẽ được trả về.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toDate } from '@dxtmisha/functional-basic'

console.log(toDate('20231027Z').toISOString()) // '2023-10-27T00:00:00.000Z'
console.log(toDate(1672531200000).toISOString()) // '2023-01-01T00:00:00.000Z'
console.log(toDate('12:00Z').toISOString()) // '2000-01-01T12:00:00.000Z'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};