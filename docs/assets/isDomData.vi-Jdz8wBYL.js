import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isDomData - Xác minh môi trường URL dữ liệu`}),`
`,c.jsx(r.h1,{id:`isdomdata`,children:c.jsx(r.code,{children:`isDomData`})}),`
`,c.jsxs(r.p,{children:[`Một tiện ích đơn giản thực hiện công việc xác minh xem bối cảnh thực thi mã hiện thời có được hoạt động trên một đường dẫn (`,c.jsx(r.code,{children:`location.href`}),`) gắn theo tiền tố `,c.jsx(r.code,{children:`data:`}),` hay không. Hàm này thực sự hữu ích nhằm cô lập các khung lập trình có sử dụng luồng dữ liệu liên quan đến mã inline qua data URI hoặc trên các khu vực hộp cát (sandbox) riêng biệt như `,c.jsx(r.code,{children:`iframe`}),`.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Tham số:`}),`
Hàm này không tiếp nhận bất kỳ đối số nào.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`boolean`}),` — Trả về `,c.jsx(r.code,{children:`true`}),` nếu nguồn dẫu nối URL toàn cục của tài liệu (document) bắt đầu bằng nhãn `,c.jsx(r.code,{children:`data:`}),`, và lấy giá trị `,c.jsx(r.code,{children:`false`}),` đối với những trường hợp khác.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { isDomData } from '@dxtmisha/functional-basic'

// Nếu mã thực thi độc lập trên trang thuần 'https://example.com'
console.log(isDomData()) // false

// Nếu mã phân mảnh trên khối đóng gói 'data:text/html,...'
console.log(isDomData()) // true
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};