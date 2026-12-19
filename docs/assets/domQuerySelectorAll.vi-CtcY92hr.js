import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/domQuerySelectorAll - Chọn các phần tử DOM`}),`
`,c.jsx(n.h1,{id:`domqueryselectorall`,children:c.jsx(n.code,{children:`domQuerySelectorAll`})}),`
`,c.jsxs(n.p,{children:[`Tìm và trả về một danh sách tất cả các phần tử HTML khớp với bộ chọn CSS được chỉ định. Kết quả trả về là một `,c.jsx(n.code,{children:`NodeList`}),` tĩnh (không tự động cập nhật).`]}),`
`,c.jsxs(n.p,{children:[`Hàm kiểm tra sự tồn tại của môi trường trình duyệt (DOM) thông qua `,c.jsx(n.code,{children:`isDomRuntime()`}),`. Nếu được thực thi trên máy chủ hoặc môi trường không có DOM, hàm sẽ trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectors: string`}),` — Một chuỗi chứa một hoặc nhiều bộ chọn để tìm kiếm.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`NodeListOf<E> | undefined`}),` — Một tập hợp các phần tử khớp (có thể là một mảng rỗng nếu không tìm thấy), hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không có quyền truy cập DOM.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { domQuerySelectorAll } from '@dxtmisha/functional-basic'

// Tìm tất cả phần tử có class nhất định
const items = domQuerySelectorAll('.list-item')

if (items) {
  items.forEach(item => {
    item.classList.add('active')
  })
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};