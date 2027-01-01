import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/setElementValue - Thiết lập giá trị điều khiển biểu mẫu`}),`
`,c.jsx(t.h1,{id:`setelementvalue`,children:c.jsx(t.code,{children:`setElementValue`})}),`
`,c.jsxs(t.p,{children:[`Thiết lập giá trị cho phần tử điều khiển biểu mẫu HTML gốc được truyền trực tiếp, tìm theo bộ chọn CSS hoặc nhóm trong `,c.jsx(t.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn SSR`}),`: Trả về `,c.jsx(t.code,{children:`false`}),` ngay lập tức khi chạy ngoài môi trường DOM hoặc khi `,c.jsx(t.code,{children:`element`}),` là `,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`RadioNodeList`}),`: Áp dụng đệ quy giá trị cho từng `,c.jsx(t.code,{children:`Element`}),` bên trong `,c.jsx(t.code,{children:`RadioNodeList`}),` (xử lý cả nhóm nút radio lẫn các điều khiển không phải radio dùng chung `,c.jsx(t.code,{children:`name`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Các loại trường nhập liệu`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`checkbox`}),` — gán `,c.jsx(t.code,{children:`Boolean(value)`}),` cho `,c.jsx(t.code,{children:`checked`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`radio`}),` — đặt `,c.jsx(t.code,{children:`checked = true`}),` chỉ khi `,c.jsx(t.code,{children:`value`}),` không phải `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` và khớp với `,c.jsx(t.code,{children:`element.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file`}),` — gán `,c.jsx(t.code,{children:`FileList`}),`, `,c.jsx(t.code,{children:`File`}),` hoặc `,c.jsx(t.code,{children:`File[]`}),` thông qua `,c.jsx(t.code,{children:`createFileList`}),` (tôn trọng thuộc tính `,c.jsx(t.code,{children:`multiple`}),`), xóa `,c.jsx(t.code,{children:`value`}),` về `,c.jsx(t.code,{children:`""`}),` khi nhận `,c.jsx(t.code,{children:`""`}),` / `,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`undefined`}),` / `,c.jsx(t.code,{children:`[]`}),`, và bỏ qua an toàn các đường dẫn chuỗi mà không phát sinh lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`button`}),`, `,c.jsx(t.code,{children:`submit`}),`, `,c.jsx(t.code,{children:`reset`}),`, `,c.jsx(t.code,{children:`image`}),` — bị bỏ qua (trả về `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Tất cả các thẻ `,c.jsx(t.code,{children:`<input>`}),`, `,c.jsx(t.code,{children:`<textarea>`}),` và `,c.jsx(t.code,{children:`<select>`}),` khác — chuyển đổi giá trị an toàn qua `,c.jsx(t.code,{children:`anyToString(value, { isBooleanString: true, trim: false })`}),` (`,c.jsx(t.code,{children:`""`}),` cho `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),`, giữ nguyên khoảng trắng và xử lý đối tượng an toàn).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<Element> | RadioNodeList | null`}),` — Phần tử DOM mục tiêu, bộ chọn CSS hoặc `,c.jsx(t.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Giá trị mới cần thiết lập.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu giá trị của ít nhất một điều khiển biểu mẫu được cập nhật, ngược lại `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementValue } from '@dxtmisha/functional-basic'

// Cập nhật trường văn bản và số theo bộ chọn hoặc phần tử
setElementValue('#username', 'alice')
setElementValue(countInput, 0)

// Chuyển đổi trạng thái hộp kiểm
setElementValue(agreeCheckbox, true)

// Cập nhật nhóm radio thông qua RadioNodeList
const tierControls = form.elements.namedItem('tier')
setElementValue(tierControls, 'pro')

// Gán File hoặc xóa trường tệp một cách an toàn
setElementValue(fileInput, new File(['hello'], 'doc.txt', { type: 'text/plain' }))
setElementValue(fileInput, undefined)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};