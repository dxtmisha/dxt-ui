import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/getAttributes - Lấy thuộc tính phần tử`}),`
`,c.jsx(n.h1,{id:`getattributes`,children:c.jsx(n.code,{children:`getAttributes`})}),`
`,c.jsx(n.p,{children:`Trích xuất tất cả các thuộc tính của phần tử DOM, kể cả SVG, và trả về một đối tượng khóa-giá trị đơn giản. Có thể truyền trực tiếp phần tử hoặc tìm phần tử bằng bộ chọn CSS.`}),`
`,c.jsxs(n.p,{children:[`Hàm sử dụng `,c.jsx(n.code,{children:`getElement`}),` để tìm nút đích. Nếu phần tử không được tìm thấy hoặc đối số trống được truyền vào, nó sẽ trả về một đối tượng rỗng `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Khi truyền `,c.jsx(n.code,{children:`window`}),`, hàm đọc các thuộc tính của `,c.jsx(n.code,{children:`document.body`}),`. Giá trị vẫn là chuỗi, kể cả thuộc tính boolean rỗng; giá trị không tồn tại được biểu diễn bằng `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Một phần tử DOM, đối tượng Window, một chuỗi CSS selector để tìm kiếm phần tử đó, hoặc `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Record<string, string | undefined>`}),` — Một đối tượng trong đó khóa là tên thuộc tính (ví dụ: `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`class`}),`, `,c.jsx(n.code,{children:`data-value`}),`), và giá trị là nội dung của chúng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getAttributes } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};