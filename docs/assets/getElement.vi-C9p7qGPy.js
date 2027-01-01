import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/getElement - Truy xuất phần tử HTML`}),`
`,c.jsx(t.h1,{id:`getelement`,children:c.jsx(t.code,{children:`getElement`})}),`
`,c.jsxs(t.p,{children:[`Trả về một `,c.jsx(t.code,{children:`Element`}),` (nút HTML) từ tài liệu. Tiện ích này nhận vào một chuỗi bộ chọn CSS, đối tượng `,c.jsx(t.code,{children:`Window`}),` hoặc một `,c.jsx(t.code,{children:`Element`}),` có sẵn và trả về nút DOM tương ứng nếu được thực thi trong môi trường trình duyệt.`]}),`
`,c.jsx(t.h3,{id:`hành-vi-trong-ssr-và-các-trường-hợp-biên`,children:`Hành vi trong SSR và các trường hợp biên:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuỗi bộ chọn trong SSR`}),`: Trong môi trường không có DOM (kết xuất phía máy chủ Node.js / Nitro SSR), việc truy vấn tài liệu không khả dụng nên hàm sẽ trả về `,c.jsx(t.code,{children:`undefined`}),` một cách an toàn cho mọi chuỗi bộ chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phần tử có sẵn (Unwrapper)`}),`: Khi truyền vào một đối tượng `,c.jsx(t.code,{children:`Element`}),` đã được khởi tạo (HTML, SVG, virtual node hoặc mock trong kiểm thử), hàm sẽ trả về nguyên trạng phần tử đó mà không thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Đối tượng `,c.jsx(t.code,{children:`Window`})]}),`: Khi truyền vào `,c.jsx(t.code,{children:`Window`}),` trong môi trường trình duyệt, hàm sẽ trả về `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Giá trị `,c.jsx(t.code,{children:`null`}),` và `,c.jsx(t.code,{children:`undefined`})]}),`: Khi truyền vào `,c.jsx(t.code,{children:`null`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),`, hàm trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Bộ chọn CSS (ví dụ: `,c.jsx(t.code,{children:`'.btn'`}),`), đối tượng `,c.jsx(t.code,{children:`Window`}),`, hoặc một nút `,c.jsx(t.code,{children:`Element`}),` đã có (HTML, SVG).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`R | undefined`}),` — Nút DOM được tìm thấy hoặc được cung cấp, hoặc `,c.jsx(t.code,{children:`document.body`}),` nếu truyền vào là `,c.jsx(t.code,{children:`Window`}),`. Trả về `,c.jsx(t.code,{children:`undefined`}),` nếu không tìm thấy phần tử hoặc môi trường DOM không khả dụng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getElement } from '@dxtmisha/functional-basic'

// Tìm kiếm theo bộ chọn CSS
const btn = getElement('.submit-btn')

// Truyền vào một phần tử đã có sẵn (trả về chính phần tử đó trong cả DOM và SSR)
const sameBtn = getElement(btn)

// Truyền vào Window trong trình duyệt sẽ trả về document.body
const body = getElement(window)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};