import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isElementVisible - Kiểm tra xem phần tử có hiển thị không`}),`
`,c.jsx(n.h1,{id:`iselementvisible`,children:c.jsx(n.code,{children:`isElementVisible`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem một phần tử có hiển thị hay không (không bị ẩn bởi CSS và có trong DOM).
Một phần tử có thể nằm ngoài màn hình và vẫn được coi là hiển thị.`}),`
`,c.jsxs(n.p,{children:[`Khi được trình duyệt hỗ trợ, hàm dùng `,c.jsx(n.code,{children:`checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })`}),` gốc. Nếu không, nhánh dự phòng kiểm tra `,c.jsx(n.code,{children:`display`}),`, `,c.jsx(n.code,{children:`visibility`}),`, `,c.jsx(n.code,{children:`opacity`}),` được tính của phần tử, kích thước layout khi có và `,c.jsx(n.code,{children:`opacity: 0`}),` của các phần tử cha thông thường theo `,c.jsx(n.code,{children:`parentElement`}),`. Opacity dương của phần tử cha, như `,c.jsx(n.code,{children:`0.5`}),`, vẫn cho phép hiển thị. `,c.jsx(n.code,{children:`visibility: visible`}),` của phần tử con có thể ghi đè `,c.jsx(n.code,{children:`visibility: hidden`}),` của phần tử cha, nên hàm không loại bỏ vô điều kiện theo visibility của cha.`]}),`
`,c.jsxs(n.p,{children:[`Nhánh dự phòng duyệt các phần tử cha theo `,c.jsx(n.code,{children:`parentElement`}),`. Việc đi qua slot và shadow host thuộc phạm vi kiểm tra gốc của trình duyệt. Khi không có môi trường DOM, không có phần tử đích hoặc phần tử không còn kết nối với DOM, kết quả là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — bộ chọn, Element, Window (được chuyển thành `,c.jsx(n.code,{children:`document.body`}),`) hoặc null.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu phần tử có hiển thị, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isElementVisible } from '@dxtmisha/functional-basic'

const div = document.createElement('div')
document.body.appendChild(div)
console.log(isElementVisible(div)) // true

div.style.display = 'none'
console.log(isElementVisible(div)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};