import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/setElementItemAttribute - Thiết lập thuộc tính HTML và ARIA cho phần tử`}),`
`,c.jsx(t.h1,{id:`setelementitemattribute`,children:c.jsx(t.code,{children:`setElementItemAttribute`})}),`
`,c.jsx(t.p,{children:`Thiết lập, chuyển đổi hoặc xóa thuộc tính HTML hoặc ARIA trên phần tử DOM được tìm thấy theo bộ chọn hoặc truyền trực tiếp. Hỗ trợ giá trị boolean (với định dạng WAI-ARIA tự động), chuỗi, số, BigInt và các hàm factory động.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Phần tử DOM đích, đối tượng `,c.jsx(t.code,{children:`window`}),` (trỏ tới `,c.jsx(t.code,{children:`document.body`}),`) hoặc bộ chọn CSS (`,c.jsx(t.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`attribute?: string | null`}),` — Tên thuộc tính cần thiết lập hoặc xóa (tự động chuẩn hóa sang `,c.jsx(t.code,{children:`kebab-case`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Giá trị thuộc tính (chuỗi, số, BigInt, boolean, `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` để xóa) hoặc hàm factory.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu thuộc tính đã được xử lý (thiết lập hoặc xóa), `,c.jsx(t.code,{children:`false`}),` nếu phần tử hoặc tên thuộc tính không hợp lệ, hoặc kiểu giá trị không được hỗ trợ.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.p,{children:[`Hàm quản lý thuộc tính một cách an toàn thông qua các phương thức DOM tiêu chuẩn `,c.jsx(t.code,{children:`setAttribute`}),` và `,c.jsx(t.code,{children:`removeAttribute`}),`:`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Đặc điểm:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa kebab-case`}),` — Tự động chuyển đổi tên thuộc tính sang `,c.jsx(t.code,{children:`kebab-case`}),` (`,c.jsx(t.code,{children:`dataTestId`}),` -> `,c.jsx(t.code,{children:`data-test-id`}),`, `,c.jsx(t.code,{children:`ariaHidden`}),` -> `,c.jsx(t.code,{children:`aria-hidden`}),`) và loại bỏ các ký tự không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân biệt Boolean ARIA và HTML`}),` —`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Thuộc tính `,c.jsx(t.code,{children:`aria-*`}),`: giá trị boolean `,c.jsx(t.code,{children:`true`}),` / `,c.jsx(t.code,{children:`false`}),` được định dạng thành chuỗi rõ ràng `,c.jsx(t.code,{children:`"true"`}),` hoặc `,c.jsx(t.code,{children:`"false"`}),` theo tiêu chuẩn WAI-ARIA.`]}),`
`,c.jsxs(t.li,{children:[`Thuộc tính HTML thông thường: giá trị `,c.jsx(t.code,{children:`true`}),` sẽ thiết lập thuộc tính rỗng `,c.jsx(t.code,{children:`""`}),` (ví dụ: `,c.jsx(t.code,{children:`disabled=""`}),`), trong khi `,c.jsx(t.code,{children:`false`}),` sẽ xóa hoàn toàn thuộc tính.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ số và BigInt`}),` — Số nguyên, số thập phân, số không (`,c.jsx(t.code,{children:`0`}),`), số âm và `,c.jsx(t.code,{children:`BigInt`}),` được chuyển đổi thành chuỗi; các giá trị số không hữu hạn (`,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`) bị từ chối.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xóa thuộc tính sạch sẽ`}),` — Truyền `,c.jsx(t.code,{children:`null`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),` (hoặc hàm trả về chúng) sẽ xóa thuộc tính thông qua `,c.jsx(t.code,{children:`removeAttribute`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ hàm Factory`}),` — Các giá trị được truyền dưới dạng hàm getter sẽ được tự động tính toán thông qua `,c.jsx(t.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ SSR & Chống Prototype Pollution`}),` — Kiểm tra an toàn `,c.jsx(t.code,{children:`isDomRuntime()`}),` và `,c.jsx(t.code,{children:`'setAttribute' in targetElement`}),`. Các thao tác diễn ra trên thuộc tính DOM mà không làm thay đổi prototype của đối tượng JavaScript.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementItemAttribute } from '@dxtmisha/functional-basic'

// 1. Thiết lập data-attribute tùy chỉnh, số và BigInt
setElementItemAttribute('#card', 'data-mode', 'dark')
setElementItemAttribute(document.body, 'data-count', 42)
setElementItemAttribute(document.body, 'data-id', 9007199254740993n)

// 2. Thiết lập thuộc tính ARIA (giá trị boolean sang "true" / "false")
setElementItemAttribute('#modal', 'aria-hidden', false) // aria-hidden="false"
setElementItemAttribute('#dropdown', 'ariaExpanded', true) // aria-expanded="true"

// 3. Thiết lập thuộc tính boolean HTML tiêu chuẩn
setElementItemAttribute('#submit-btn', 'disabled', true) // disabled=""
setElementItemAttribute('#submit-btn', 'disabled', false) // thuộc tính bị xóa

// 4. Xóa thuộc tính bằng null / undefined
setElementItemAttribute('#banner', 'data-loading', null)

// 5. Sử dụng hàm factory
setElementItemAttribute('#counter', 'data-time', () => Date.now())
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};