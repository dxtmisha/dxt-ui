import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/setElementItemAttribute - Thiết lập thuộc tính HTML và ARIA cho phần tử`}),`
`,c.jsx(n.h1,{id:`setelementitemattribute`,children:c.jsx(n.code,{children:`setElementItemAttribute`})}),`
`,c.jsx(n.p,{children:`Thiết lập, chuyển đổi hoặc xóa thuộc tính HTML hoặc ARIA trên phần tử DOM được tìm thấy theo bộ chọn hoặc truyền trực tiếp. Hỗ trợ giá trị boolean (với định dạng WAI-ARIA tự động), chuỗi, số, BigInt và các hàm factory động.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Phần tử DOM đích, đối tượng `,c.jsx(n.code,{children:`window`}),` (trỏ tới `,c.jsx(n.code,{children:`document.body`}),`) hoặc bộ chọn CSS (`,c.jsx(n.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`attribute?: string | null`}),` — Tên thuộc tính cần thiết lập hoặc xóa (tự động chuẩn hóa sang `,c.jsx(n.code,{children:`kebab-case`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị thuộc tính (chuỗi, số, BigInt, boolean, `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` để xóa) hoặc hàm factory.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu thuộc tính đã được xử lý (thiết lập hoặc xóa), `,c.jsx(n.code,{children:`false`}),` nếu phần tử hoặc tên thuộc tính không hợp lệ, hoặc kiểu giá trị không được hỗ trợ.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.p,{children:[`Hàm quản lý thuộc tính một cách an toàn thông qua các phương thức DOM tiêu chuẩn `,c.jsx(n.code,{children:`setAttribute`}),` và `,c.jsx(n.code,{children:`removeAttribute`}),`:`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Đặc điểm:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa kebab-case`}),` — Tự động chuyển đổi tên thuộc tính sang `,c.jsx(n.code,{children:`kebab-case`}),` (`,c.jsx(n.code,{children:`dataTestId`}),` -> `,c.jsx(n.code,{children:`data-test-id`}),`, `,c.jsx(n.code,{children:`ariaHidden`}),` -> `,c.jsx(n.code,{children:`aria-hidden`}),`) và loại bỏ các ký tự không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân biệt Boolean ARIA và HTML`}),` —`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Thuộc tính `,c.jsx(n.code,{children:`aria-*`}),`: giá trị boolean `,c.jsx(n.code,{children:`true`}),` / `,c.jsx(n.code,{children:`false`}),` được định dạng thành chuỗi rõ ràng `,c.jsx(n.code,{children:`"true"`}),` hoặc `,c.jsx(n.code,{children:`"false"`}),` theo tiêu chuẩn WAI-ARIA.`]}),`
`,c.jsxs(n.li,{children:[`Thuộc tính HTML thông thường: giá trị `,c.jsx(n.code,{children:`true`}),` sẽ thiết lập thuộc tính rỗng `,c.jsx(n.code,{children:`""`}),` (ví dụ: `,c.jsx(n.code,{children:`disabled=""`}),`), trong khi `,c.jsx(n.code,{children:`false`}),` sẽ xóa hoàn toàn thuộc tính.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ số và BigInt`}),` — Số nguyên, số thập phân, số không (`,c.jsx(n.code,{children:`0`}),`), số âm và `,c.jsx(n.code,{children:`BigInt`}),` được chuyển đổi thành chuỗi; các giá trị số không hữu hạn (`,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`) bị từ chối.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xóa thuộc tính sạch sẽ`}),` — Truyền `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),` (hoặc hàm trả về chúng) sẽ xóa thuộc tính thông qua `,c.jsx(n.code,{children:`removeAttribute`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ hàm Factory`}),` — Các giá trị được truyền dưới dạng hàm getter sẽ được tự động tính toán thông qua `,c.jsx(n.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ SSR & Chống Prototype Pollution`}),` — Kiểm tra an toàn `,c.jsx(n.code,{children:`isDomRuntime()`}),` và `,c.jsx(n.code,{children:`'setAttribute' in targetElement`}),`. Các thao tác diễn ra trên thuộc tính DOM mà không làm thay đổi prototype của đối tượng JavaScript.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementItemAttribute } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};