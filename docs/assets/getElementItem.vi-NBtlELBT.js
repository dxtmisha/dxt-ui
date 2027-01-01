import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/getElementItem - Lấy giá trị thuộc tính phần tử`}),`
`,c.jsx(t.h1,{id:`getelementitem`,children:c.jsx(t.code,{children:`getElementItem`})}),`
`,c.jsxs(t.p,{children:[`Trả về giá trị thuộc tính của phần tử DOM, kể cả SVG (ví dụ: `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`className`}),` hoặc thuộc tính tùy chỉnh). Nếu truyền đối tượng `,c.jsx(t.code,{children:`window`}),`, tiện ích sẽ chuyển đổi thành `,c.jsx(t.code,{children:`document.body`}),` trong môi trường DOM thông qua `,c.jsx(t.code,{children:`getElement`}),`. Nếu không tìm thấy phần tử hoặc giá trị thuộc tính là `,c.jsx(t.code,{children:`null`}),` hay `,c.jsx(t.code,{children:`undefined`}),`, tiện ích trả về `,c.jsx(t.code,{children:`defaultValue`}),` (mặc định là `,c.jsx(t.code,{children:`undefined`}),`). Các giá trị `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),` và `,c.jsx(t.code,{children:`''`}),` được giữ nguyên.`]}),`
`,c.jsxs(t.p,{children:[`Nếu bỏ qua khóa thuộc tính hoặc truyền `,c.jsx(t.code,{children:`null`}),`, hàm trả về giá trị dự phòng. Bộ chọn CSS không hợp lệ vẫn phát sinh lỗi tìm kiếm gốc.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Một chuỗi bộ chọn CSS, phần tử DOM có sẵn, `,c.jsx(t.code,{children:`window`}),` (được chuyển đổi thành `,c.jsx(t.code,{children:`document.body`}),`) hoặc `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property?: K | string | number | null`}),` — Tên hoặc chỉ số thuộc tính (khóa) của phần tử cần đọc, hoặc `,c.jsx(t.code,{children:`null`}),` để trả về giá trị dự phòng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: D`}),` — Giá trị dự phòng sẽ được trả về nếu không tìm thấy thuộc tính.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`ElementResolved<E>[K] | D`}),` — Giá trị của thuộc tính được yêu cầu hoặc `,c.jsx(t.code,{children:`defaultValue`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getElementItem } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
input.type = 'text'
input.id = 'my-input'

// Lấy ID
const elementId = getElementItem(input, 'id')
console.log(elementId) // 'my-input'

// Nếu thiếu thuộc tính và chúng ta cung cấp một fallback
const testValue = getElementItem('.non-existent', 'id', 'fallback-id')
console.log(testValue) // 'fallback-id'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};