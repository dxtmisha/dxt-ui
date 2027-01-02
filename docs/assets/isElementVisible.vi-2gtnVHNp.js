import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/isElementVisible - Kiểm tra xem phần tử có hiển thị không`}),`
`,c.jsx(t.h1,{id:`iselementvisible`,children:c.jsx(t.code,{children:`isElementVisible`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem một phần tử có hiển thị hay không (không bị ẩn bởi CSS và có trong DOM).
Một phần tử có thể nằm ngoài màn hình và vẫn được coi là hiển thị.`}),`
`,c.jsxs(t.p,{children:[`Khi được trình duyệt hỗ trợ, hàm dùng `,c.jsx(t.code,{children:`checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })`}),` gốc. Nếu không, nhánh dự phòng kiểm tra `,c.jsx(t.code,{children:`display`}),`, `,c.jsx(t.code,{children:`visibility`}),`, `,c.jsx(t.code,{children:`opacity`}),` được tính của phần tử, kích thước layout khi có và `,c.jsx(t.code,{children:`opacity: 0`}),` của các phần tử cha thông thường theo `,c.jsx(t.code,{children:`parentElement`}),`. Opacity dương của phần tử cha, như `,c.jsx(t.code,{children:`0.5`}),`, vẫn cho phép hiển thị. `,c.jsx(t.code,{children:`visibility: visible`}),` của phần tử con có thể ghi đè `,c.jsx(t.code,{children:`visibility: hidden`}),` của phần tử cha, nên hàm không loại bỏ vô điều kiện theo visibility của cha.`]}),`
`,c.jsxs(t.p,{children:[`Nhánh dự phòng duyệt các phần tử cha theo `,c.jsx(t.code,{children:`parentElement`}),`. Việc đi qua slot và shadow host thuộc phạm vi kiểm tra gốc của trình duyệt. Khi không có môi trường DOM, không có phần tử đích hoặc phần tử không còn kết nối với DOM, kết quả là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — bộ chọn, Element, Window (được chuyển thành `,c.jsx(t.code,{children:`document.body`}),`) hoặc null.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu phần tử có hiển thị, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isElementVisible } from '@dxtmisha/functional-basic'

const div = document.createElement('div')
document.body.appendChild(div)
console.log(isElementVisible(div)) // true

div.style.display = 'none'
console.log(isElementVisible(div)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};