import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Ngày & Giờ/toDate - Chuyển đổi giá trị sang đối tượng Date`}),`
`,c.jsx(t.h1,{id:`todate`,children:c.jsx(t.code,{children:`toDate`})}),`
`,c.jsxs(t.p,{children:[`Chuyển đổi giá trị đầu vào (ngày, số hoặc chuỗi) thành đối tượng `,c.jsx(t.code,{children:`Date`}),`. Hỗ trợ nhiều định dạng chuỗi khác nhau, bao gồm các chuỗi giống ISO không có dấu phân cách.`]}),`
`,c.jsxs(t.p,{children:[`Độ lệch múi giờ trong chuỗi được ưu tiên hơn cấu hình `,c.jsx(t.code,{children:`Geo.setTimezone()`}),`. Khi không có cả hai, múi giờ cục bộ tại ngày nhập được áp dụng, có tính đến giờ mùa hè.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | null`}),` — Giá trị đầu vào (`,c.jsx(t.code,{children:`T extends Date | number | string`}),`: đối tượng `,c.jsx(t.code,{children:`Date`}),`, dấu thời gian tính bằng mili giây hoặc chuỗi ngày tháng).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`(T & Date) | Date`}),` — Đối tượng ngày tháng kết quả. Nếu giá trị không được cung cấp hoặc là `,c.jsx(t.code,{children:`null`}),`, ngày hiện tại sẽ được trả về.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toDate } from '@dxtmisha/functional-basic'

console.log(toDate('20231027Z').toISOString()) // '2023-10-27T00:00:00.000Z'
console.log(toDate(1672531200000).toISOString()) // '2023-01-01T00:00:00.000Z'
console.log(toDate('12:00Z').toISOString()) // '2000-01-01T12:00:00.000Z'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};