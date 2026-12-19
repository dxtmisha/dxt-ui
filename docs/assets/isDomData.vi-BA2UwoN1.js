import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isDomData - Xác minh môi trường URL dữ liệu`}),`
`,c.jsx(n.h1,{id:`isdomdata`,children:c.jsx(n.code,{children:`isDomData`})}),`
`,c.jsxs(n.p,{children:[`Một tiện ích đơn giản thực hiện công việc xác minh xem bối cảnh thực thi mã hiện thời có được hoạt động trên một đường dẫn (`,c.jsx(n.code,{children:`location.href`}),`) gắn theo tiền tố `,c.jsx(n.code,{children:`data:`}),` hay không. Hàm này thực sự hữu ích nhằm cô lập các khung lập trình có sử dụng luồng dữ liệu liên quan đến mã inline qua data URI hoặc trên các khu vực hộp cát (sandbox) riêng biệt như `,c.jsx(n.code,{children:`iframe`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),`
Hàm này không tiếp nhận bất kỳ đối số nào.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu nguồn dẫu nối URL toàn cục của tài liệu (document) bắt đầu bằng nhãn `,c.jsx(n.code,{children:`data:`}),`, và lấy giá trị `,c.jsx(n.code,{children:`false`}),` đối với những trường hợp khác.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isDomData } from '@dxtmisha/functional-basic'

// Nếu mã thực thi độc lập trên trang thuần 'https://example.com'
console.log(isDomData()) // false

// Nếu mã phân mảnh trên khối đóng gói 'data:text/html,...'
console.log(isDomData()) // true
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};