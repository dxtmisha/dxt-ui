import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isDomData - Xác minh môi trường URL dữ liệu`}),`
`,c.jsx(t.h1,{id:`isdomdata`,children:c.jsx(t.code,{children:`isDomData`})}),`
`,c.jsxs(t.p,{children:[`Một tiện ích đơn giản thực hiện công việc xác minh xem bối cảnh thực thi mã hiện thời có được hoạt động trên một đường dẫn (`,c.jsx(t.code,{children:`location.href`}),`) gắn theo tiền tố `,c.jsx(t.code,{children:`data:`}),` hay không. Hàm này thực sự hữu ích nhằm cô lập các khung lập trình có sử dụng luồng dữ liệu liên quan đến mã inline qua data URI hoặc trên các khu vực hộp cát (sandbox) riêng biệt như `,c.jsx(t.code,{children:`iframe`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),`
Hàm này không tiếp nhận bất kỳ đối số nào.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu nguồn dẫu nối URL toàn cục của tài liệu (document) bắt đầu bằng nhãn `,c.jsx(t.code,{children:`data:`}),`, và lấy giá trị `,c.jsx(t.code,{children:`false`}),` đối với những trường hợp khác.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isDomData } from '@dxtmisha/functional-basic'

// Nếu mã thực thi độc lập trên trang thuần 'https://example.com'
console.log(isDomData()) // false

// Nếu mã phân mảnh trên khối đóng gói 'data:text/html,...'
console.log(isDomData()) // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};