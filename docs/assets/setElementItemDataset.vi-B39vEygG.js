import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/setElementItemDataset - Thiết lập thuộc tính dataset cho phần tử`}),`
`,c.jsx(t.h1,{id:`setelementitemdataset`,children:c.jsx(t.code,{children:`setElementItemDataset`})}),`
`,c.jsxs(t.p,{children:[`Thiết lập, cập nhật hoặc xóa một khóa `,c.jsx(t.code,{children:`dataset`}),` cụ thể (thuộc tính `,c.jsx(t.code,{children:`data-*`}),`) trên phần tử DOM được tìm thấy theo bộ chọn hoặc truyền trực tiếp, bỏ qua thao tác ghi DOM nếu giá trị hiện tại không thay đổi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Phần tử DOM đích, đối tượng `,c.jsx(t.code,{children:`window`}),` (trỏ tới `,c.jsx(t.code,{children:`document.body`}),`) hoặc bộ chọn CSS (`,c.jsx(t.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string | null`}),` — Khóa `,c.jsx(t.code,{children:`dataset`}),` ở dạng `,c.jsx(t.code,{children:`camelCase`}),`, `,c.jsx(t.code,{children:`kebab-case`}),`, `,c.jsx(t.code,{children:`snake_case`}),` hoặc `,c.jsx(t.code,{children:`dot.case`}),` (tự động chuẩn hóa qua `,c.jsx(t.code,{children:`toCamelCase`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Giá trị `,c.jsx(t.code,{children:`dataset`}),` (chuyển thành chuỗi qua `,c.jsx(t.code,{children:`anyToString`}),` với `,c.jsx(t.code,{children:`isBooleanString: true`}),` và `,c.jsx(t.code,{children:`trim: false`}),`), `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` để xóa, hoặc hàm factory trả về giá trị.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.p,{children:[`Hàm quản lý các thuộc tính `,c.jsx(t.code,{children:`data-*`}),` một cách an toàn thông qua `,c.jsx(t.code,{children:`targetElement.dataset`}),`:`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Đặc điểm:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bỏ qua ghi DOM dư thừa`}),` — So sánh giá trị đã chuẩn hóa (hoặc sự tồn tại trước khi `,c.jsx(t.code,{children:`delete`}),`) với `,c.jsx(t.code,{children:`dataset[datasetKey]`}),` và không thực hiện ghi DOM nếu giá trị không đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động chuẩn hóa khóa`}),` — Chuyển đổi khóa sang `,c.jsx(t.code,{children:`camelCase`}),` bằng `,c.jsx(t.code,{children:`toCamelCase`}),` (`,c.jsx(t.code,{children:`headroom-direction`}),` -> `,c.jsx(t.code,{children:`headroomDirection`}),` -> `,c.jsx(t.code,{children:`data-headroom-direction`}),`) và bỏ qua các khóa rỗng hoặc không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển đổi giá trị linh hoạt`}),` — Chuyển đổi số (bao gồm `,c.jsx(t.code,{children:`0`}),`, số âm, số thực, `,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`), `,c.jsx(t.code,{children:`BigInt`}),`, boolean (`,c.jsx(t.code,{children:`'true'`}),` / `,c.jsx(t.code,{children:`'false'`}),`), mảng, đối tượng, symbol và chuỗi mà không cắt khoảng trắng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xóa khóa gọn gàng`}),` — Truyền `,c.jsx(t.code,{children:`null`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),` (hoặc hàm trả về chúng) sẽ xóa khóa qua `,c.jsx(t.code,{children:`delete dataset[datasetKey]`}),` chỉ khi khóa đó đang tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ hàm Factory`}),` — Các hàm getter được tính toán thông qua `,c.jsx(t.code,{children:`executeFunction`}),` chỉ sau khi xác thực phần tử và khóa thành công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ SSR & Chống Prototype Pollution`}),` — Thoát an toàn khi thiếu `,c.jsx(t.code,{children:`dataset`}),` (bao gồm SSR và phần tử không có `,c.jsx(t.code,{children:`dataset`}),`) và chặn các khóa `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),` cả trước và sau khi chuẩn hóa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementItemDataset } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};