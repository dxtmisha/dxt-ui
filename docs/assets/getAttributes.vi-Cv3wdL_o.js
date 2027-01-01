import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/getAttributes - Lấy thuộc tính phần tử`}),`
`,c.jsx(t.h1,{id:`getattributes`,children:c.jsx(t.code,{children:`getAttributes`})}),`
`,c.jsx(t.p,{children:`Trích xuất tất cả các thuộc tính của phần tử DOM, kể cả SVG, và trả về một đối tượng khóa-giá trị đơn giản. Có thể truyền trực tiếp phần tử hoặc tìm phần tử bằng bộ chọn CSS.`}),`
`,c.jsxs(t.p,{children:[`Hàm sử dụng `,c.jsx(t.code,{children:`getElement`}),` để tìm nút đích. Nếu phần tử không được tìm thấy hoặc đối số trống được truyền vào, nó sẽ trả về một đối tượng rỗng `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Khi truyền `,c.jsx(t.code,{children:`window`}),`, hàm đọc các thuộc tính của `,c.jsx(t.code,{children:`document.body`}),`. Giá trị vẫn là chuỗi, kể cả thuộc tính boolean rỗng; giá trị không tồn tại được biểu diễn bằng `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Một phần tử DOM, đối tượng Window, một chuỗi CSS selector để tìm kiếm phần tử đó, hoặc `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Record<string, string | undefined>`}),` — Một đối tượng trong đó khóa là tên thuộc tính (ví dụ: `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`class`}),`, `,c.jsx(t.code,{children:`data-value`}),`), và giá trị là nội dung của chúng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getAttributes } from '@dxtmisha/functional-basic'

// Giả sử có phần tử: <div id="app" class="container" data-theme="dark"></div>

const attributes = getAttributes('#app')
console.log(attributes)
/*
{
  id: 'app',
  class: 'container',
  'data-theme': 'dark'
}
*/
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};