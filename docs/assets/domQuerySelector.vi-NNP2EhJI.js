import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/domQuerySelector - Chọn phần tử DOM`}),`
`,c.jsx(t.h1,{id:`domqueryselector`,children:c.jsx(t.code,{children:`domQuerySelector`})}),`
`,c.jsx(t.p,{children:`Tìm và trả về phần tử HTML đầu tiên khớp với bộ chọn (selector) CSS được chỉ định.`}),`
`,c.jsxs(t.p,{children:[`Hàm kiểm tra sự hiện diện của môi trường trình duyệt (DOM) bằng `,c.jsx(t.code,{children:`isDomRuntime()`}),`. Nếu mã đang chạy trên máy chủ (SSR) hoặc DOM không khả dụng, hàm sẽ trả về `,c.jsx(t.code,{children:`undefined`}),` một cách an toàn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectors: string`}),` — Chuỗi chứa một hoặc nhiều bộ chọn CSS để tìm kiếm.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`E | undefined`}),` — Phần tử đầu tiên được tìm thấy, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không có phần tử nào khớp hoặc DOM không khả dụng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { domQuerySelector } from '@dxtmisha/functional-basic'

// Tìm theo class
const btn = domQuerySelector('.submit-button')

// Tìm theo ID
const header = domQuerySelector('#main-header')

if (btn) {
  btn.textContent = 'Gửi'
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};