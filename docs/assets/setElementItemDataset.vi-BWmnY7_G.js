import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/setElementItemDataset - Thiết lập thuộc tính dataset cho phần tử`}),`
`,c.jsx(n.h1,{id:`setelementitemdataset`,children:c.jsx(n.code,{children:`setElementItemDataset`})}),`
`,c.jsxs(n.p,{children:[`Thiết lập, cập nhật hoặc xóa một khóa `,c.jsx(n.code,{children:`dataset`}),` cụ thể (thuộc tính `,c.jsx(n.code,{children:`data-*`}),`) trên phần tử DOM được tìm thấy theo bộ chọn hoặc truyền trực tiếp, bỏ qua thao tác ghi DOM nếu giá trị hiện tại không thay đổi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Phần tử DOM đích, đối tượng `,c.jsx(n.code,{children:`window`}),` (trỏ tới `,c.jsx(n.code,{children:`document.body`}),`) hoặc bộ chọn CSS (`,c.jsx(n.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string | null`}),` — Khóa `,c.jsx(n.code,{children:`dataset`}),` ở dạng `,c.jsx(n.code,{children:`camelCase`}),`, `,c.jsx(n.code,{children:`kebab-case`}),`, `,c.jsx(n.code,{children:`snake_case`}),` hoặc `,c.jsx(n.code,{children:`dot.case`}),` (tự động chuẩn hóa qua `,c.jsx(n.code,{children:`toCamelCase`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị `,c.jsx(n.code,{children:`dataset`}),` (chuyển thành chuỗi qua `,c.jsx(n.code,{children:`anyToString`}),` với `,c.jsx(n.code,{children:`isBooleanString: true`}),` và `,c.jsx(n.code,{children:`trim: false`}),`), `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` để xóa, hoặc hàm factory trả về giá trị.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.p,{children:[`Hàm quản lý các thuộc tính `,c.jsx(n.code,{children:`data-*`}),` một cách an toàn thông qua `,c.jsx(n.code,{children:`targetElement.dataset`}),`:`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Đặc điểm:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bỏ qua ghi DOM dư thừa`}),` — So sánh giá trị đã chuẩn hóa (hoặc sự tồn tại trước khi `,c.jsx(n.code,{children:`delete`}),`) với `,c.jsx(n.code,{children:`dataset[datasetKey]`}),` và không thực hiện ghi DOM nếu giá trị không đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động chuẩn hóa khóa`}),` — Chuyển đổi khóa sang `,c.jsx(n.code,{children:`camelCase`}),` bằng `,c.jsx(n.code,{children:`toCamelCase`}),` (`,c.jsx(n.code,{children:`headroom-direction`}),` -> `,c.jsx(n.code,{children:`headroomDirection`}),` -> `,c.jsx(n.code,{children:`data-headroom-direction`}),`) và bỏ qua các khóa rỗng hoặc không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi giá trị linh hoạt`}),` — Chuyển đổi số (bao gồm `,c.jsx(n.code,{children:`0`}),`, số âm, số thực, `,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`), `,c.jsx(n.code,{children:`BigInt`}),`, boolean (`,c.jsx(n.code,{children:`'true'`}),` / `,c.jsx(n.code,{children:`'false'`}),`), mảng, đối tượng, symbol và chuỗi mà không cắt khoảng trắng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xóa khóa gọn gàng`}),` — Truyền `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),` (hoặc hàm trả về chúng) sẽ xóa khóa qua `,c.jsx(n.code,{children:`delete dataset[datasetKey]`}),` chỉ khi khóa đó đang tồn tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ hàm Factory`}),` — Các hàm getter được tính toán thông qua `,c.jsx(n.code,{children:`executeFunction`}),` chỉ sau khi xác thực phần tử và khóa thành công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ SSR & Chống Prototype Pollution`}),` — Thoát an toàn khi thiếu `,c.jsx(n.code,{children:`dataset`}),` (bao gồm SSR và phần tử không có `,c.jsx(n.code,{children:`dataset`}),`) và chặn các khóa `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),` cả trước và sau khi chuẩn hóa.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementItemDataset } from '@dxtmisha/functional-basic'

// 1. Thiết lập và cập nhật khóa dataset (camelCase hoặc kebab-case)
setElementItemDataset('#header', 'headroom', 'sticky') // data-headroom="sticky"
setElementItemDataset('#header', 'headroom-direction', 'down') // data-headroom-direction="down"

// 2. Giá trị số, boolean và đối tượng
setElementItemDataset(document.body, 'index', 0) // data-index="0"
setElementItemDataset('#card', 'active', true) // data-active="true"
setElementItemDataset('#card', 'meta', { id: 1 }) // data-meta='{"id":1}'

// 3. Xóa khóa bằng null / undefined
setElementItemDataset('#header', 'headroom', null)

// 4. Sử dụng hàm factory
setElementItemDataset('#counter', 'updatedAt', () => Date.now())
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};