import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/getElement - Truy xuất phần tử HTML`}),`
`,c.jsx(n.h1,{id:`getelement`,children:c.jsx(n.code,{children:`getElement`})}),`
`,c.jsxs(n.p,{children:[`Trả về một `,c.jsx(n.code,{children:`Element`}),` (nút HTML) từ tài liệu. Tiện ích này nhận vào một chuỗi bộ chọn CSS, đối tượng `,c.jsx(n.code,{children:`Window`}),` hoặc một `,c.jsx(n.code,{children:`Element`}),` có sẵn và trả về nút DOM tương ứng nếu được thực thi trong môi trường trình duyệt.`]}),`
`,c.jsx(n.h3,{id:`hành-vi-trong-ssr-và-các-trường-hợp-biên`,children:`Hành vi trong SSR và các trường hợp biên:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuỗi bộ chọn trong SSR`}),`: Trong môi trường không có DOM (kết xuất phía máy chủ Node.js / Nitro SSR), việc truy vấn tài liệu không khả dụng nên hàm sẽ trả về `,c.jsx(n.code,{children:`undefined`}),` một cách an toàn cho mọi chuỗi bộ chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phần tử có sẵn (Unwrapper)`}),`: Khi truyền vào một đối tượng `,c.jsx(n.code,{children:`Element`}),` đã được khởi tạo (HTML, SVG, virtual node hoặc mock trong kiểm thử), hàm sẽ trả về nguyên trạng phần tử đó mà không thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Đối tượng `,c.jsx(n.code,{children:`Window`})]}),`: Khi truyền vào `,c.jsx(n.code,{children:`Window`}),` trong môi trường trình duyệt, hàm sẽ trả về `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Giá trị `,c.jsx(n.code,{children:`null`}),` và `,c.jsx(n.code,{children:`undefined`})]}),`: Khi truyền vào `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`, hàm trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Bộ chọn CSS (ví dụ: `,c.jsx(n.code,{children:`'.btn'`}),`), đối tượng `,c.jsx(n.code,{children:`Window`}),`, hoặc một nút `,c.jsx(n.code,{children:`Element`}),` đã có (HTML, SVG).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`R | undefined`}),` — Nút DOM được tìm thấy hoặc được cung cấp, hoặc `,c.jsx(n.code,{children:`document.body`}),` nếu truyền vào là `,c.jsx(n.code,{children:`Window`}),`. Trả về `,c.jsx(n.code,{children:`undefined`}),` nếu không tìm thấy phần tử hoặc môi trường DOM không khả dụng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getElement } from '@dxtmisha/functional-basic'

// Tìm kiếm theo bộ chọn CSS
const btn = getElement('.submit-btn')

// Truyền vào một phần tử đã có sẵn (trả về chính phần tử đó trong cả DOM và SSR)
const sameBtn = getElement(btn)

// Truyền vào Window trong trình duyệt sẽ trả về document.body
const body = getElement(window)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};