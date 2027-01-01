import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/domQuerySelector - Chọn phần tử DOM`}),`
`,c.jsx(r.h1,{id:`domqueryselector`,children:c.jsx(r.code,{children:`domQuerySelector`})}),`
`,c.jsx(r.p,{children:`Tìm và trả về phần tử HTML đầu tiên khớp với bộ chọn (selector) CSS được chỉ định.`}),`
`,c.jsxs(r.p,{children:[`Hàm kiểm tra sự hiện diện của môi trường trình duyệt (DOM) bằng `,c.jsx(r.code,{children:`isDomRuntime()`}),`. Nếu mã đang chạy trên máy chủ (SSR) hoặc DOM không khả dụng, hàm sẽ trả về `,c.jsx(r.code,{children:`undefined`}),` một cách an toàn.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`selectors: string`}),` — Chuỗi chứa một hoặc nhiều bộ chọn CSS để tìm kiếm.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`E | undefined`}),` — Phần tử đầu tiên được tìm thấy, hoặc `,c.jsx(r.code,{children:`undefined`}),` nếu không có phần tử nào khớp hoặc DOM không khả dụng.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { domQuerySelector } from '@dxtmisha/functional-basic'

// Tìm theo class
const btn = domQuerySelector('.submit-button')

// Tìm theo ID
const header = domQuerySelector('#main-header')

if (btn) {
  btn.textContent = 'Gửi'
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};