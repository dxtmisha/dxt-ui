import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/getElementItem - Lấy giá trị thuộc tính phần tử`}),`
`,c.jsx(n.h1,{id:`getelementitem`,children:c.jsx(n.code,{children:`getElementItem`})}),`
`,c.jsxs(n.p,{children:[`Trả về giá trị thuộc tính của phần tử DOM, kể cả SVG (ví dụ: `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`className`}),` hoặc thuộc tính tùy chỉnh). Nếu truyền đối tượng `,c.jsx(n.code,{children:`window`}),`, tiện ích sẽ chuyển đổi thành `,c.jsx(n.code,{children:`document.body`}),` trong môi trường DOM thông qua `,c.jsx(n.code,{children:`getElement`}),`. Nếu không tìm thấy phần tử hoặc giá trị thuộc tính là `,c.jsx(n.code,{children:`null`}),` hay `,c.jsx(n.code,{children:`undefined`}),`, tiện ích trả về `,c.jsx(n.code,{children:`defaultValue`}),` (mặc định là `,c.jsx(n.code,{children:`undefined`}),`). Các giá trị `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),` và `,c.jsx(n.code,{children:`''`}),` được giữ nguyên.`]}),`
`,c.jsxs(n.p,{children:[`Nếu bỏ qua khóa thuộc tính hoặc truyền `,c.jsx(n.code,{children:`null`}),`, hàm trả về giá trị dự phòng. Bộ chọn CSS không hợp lệ vẫn phát sinh lỗi tìm kiếm gốc.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Một chuỗi bộ chọn CSS, phần tử DOM có sẵn, `,c.jsx(n.code,{children:`window`}),` (được chuyển đổi thành `,c.jsx(n.code,{children:`document.body`}),`) hoặc `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property?: K | string | number | null`}),` — Tên hoặc chỉ số thuộc tính (khóa) của phần tử cần đọc, hoặc `,c.jsx(n.code,{children:`null`}),` để trả về giá trị dự phòng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: D`}),` — Giá trị dự phòng sẽ được trả về nếu không tìm thấy thuộc tính.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`ElementResolved<E>[K] | D`}),` — Giá trị của thuộc tính được yêu cầu hoặc `,c.jsx(n.code,{children:`defaultValue`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getElementItem } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
input.type = 'text'
input.id = 'my-input'

// Lấy ID
const elementId = getElementItem(input, 'id')
console.log(elementId) // 'my-input'

// Nếu thiếu thuộc tính và chúng ta cung cấp một fallback
const testValue = getElementItem('.non-existent', 'id', 'fallback-id')
console.log(testValue) // 'fallback-id'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};