import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/domQuerySelectorAll - Chọn các phần tử DOM`}),`
`,c.jsx(r.h1,{id:`domqueryselectorall`,children:c.jsx(r.code,{children:`domQuerySelectorAll`})}),`
`,c.jsxs(r.p,{children:[`Tìm và trả về một danh sách tất cả các phần tử HTML khớp với bộ chọn CSS được chỉ định. Kết quả trả về là một `,c.jsx(r.code,{children:`NodeList`}),` tĩnh (không tự động cập nhật).`]}),`
`,c.jsxs(r.p,{children:[`Hàm kiểm tra sự tồn tại của môi trường trình duyệt (DOM) thông qua `,c.jsx(r.code,{children:`isDomRuntime()`}),`. Nếu được thực thi trên máy chủ hoặc môi trường không có DOM, hàm sẽ trả về `,c.jsx(r.code,{children:`undefined`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`selectors: string`}),` — Một chuỗi chứa một hoặc nhiều bộ chọn để tìm kiếm.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`NodeListOf<E> | undefined`}),` — Một tập hợp các phần tử khớp (có thể là một mảng rỗng nếu không tìm thấy), hoặc `,c.jsx(r.code,{children:`undefined`}),` nếu không có quyền truy cập DOM.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { domQuerySelectorAll } from '@dxtmisha/functional-basic'

// Tìm tất cả phần tử có class nhất định
const items = domQuerySelectorAll('.list-item')

if (items) {
  items.forEach(item => {
    item.classList.add('active')
  })
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};