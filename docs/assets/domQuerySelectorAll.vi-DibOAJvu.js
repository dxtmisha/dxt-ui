import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/domQuerySelectorAll - Chọn các phần tử DOM`}),`
`,c.jsx(t.h1,{id:`domqueryselectorall`,children:c.jsx(t.code,{children:`domQuerySelectorAll`})}),`
`,c.jsxs(t.p,{children:[`Tìm và trả về một danh sách tất cả các phần tử HTML khớp với bộ chọn CSS được chỉ định. Kết quả trả về là một `,c.jsx(t.code,{children:`NodeList`}),` tĩnh (không tự động cập nhật).`]}),`
`,c.jsxs(t.p,{children:[`Hàm kiểm tra sự tồn tại của môi trường trình duyệt (DOM) thông qua `,c.jsx(t.code,{children:`isDomRuntime()`}),`. Nếu được thực thi trên máy chủ hoặc môi trường không có DOM, hàm sẽ trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectors: string`}),` — Một chuỗi chứa một hoặc nhiều bộ chọn để tìm kiếm.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`NodeListOf<E> | undefined`}),` — Một tập hợp các phần tử khớp (có thể là một mảng rỗng nếu không tìm thấy), hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không có quyền truy cập DOM.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { domQuerySelectorAll } from '@dxtmisha/functional-basic'

// Tìm tất cả phần tử có class nhất định
const items = domQuerySelectorAll('.list-item')

if (items) {
  items.forEach(item => {
    item.classList.add('active')
  })
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};