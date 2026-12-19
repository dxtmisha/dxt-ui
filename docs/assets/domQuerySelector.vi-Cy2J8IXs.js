import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/domQuerySelector - Chọn phần tử DOM`}),`
`,c.jsx(n.h1,{id:`domqueryselector`,children:c.jsx(n.code,{children:`domQuerySelector`})}),`
`,c.jsx(n.p,{children:`Tìm và trả về phần tử HTML đầu tiên khớp với bộ chọn (selector) CSS được chỉ định.`}),`
`,c.jsxs(n.p,{children:[`Hàm kiểm tra sự hiện diện của môi trường trình duyệt (DOM) bằng `,c.jsx(n.code,{children:`isDomRuntime()`}),`. Nếu mã đang chạy trên máy chủ (SSR) hoặc DOM không khả dụng, hàm sẽ trả về `,c.jsx(n.code,{children:`undefined`}),` một cách an toàn.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectors: string`}),` — Chuỗi chứa một hoặc nhiều bộ chọn CSS để tìm kiếm.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`E | undefined`}),` — Phần tử đầu tiên được tìm thấy, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không có phần tử nào khớp hoặc DOM không khả dụng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { domQuerySelector } from '@dxtmisha/functional-basic'

// Tìm theo class
const btn = domQuerySelector('.submit-button')

// Tìm theo ID
const header = domQuerySelector('#main-header')

if (btn) {
  btn.textContent = 'Gửi'
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};