import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/setElementValue - Thiết lập giá trị điều khiển biểu mẫu`}),`
`,c.jsx(n.h1,{id:`setelementvalue`,children:c.jsx(n.code,{children:`setElementValue`})}),`
`,c.jsxs(n.p,{children:[`Thiết lập giá trị cho phần tử điều khiển biểu mẫu HTML gốc được truyền trực tiếp, tìm theo bộ chọn CSS hoặc nhóm trong `,c.jsx(n.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn SSR`}),`: Trả về `,c.jsx(n.code,{children:`false`}),` ngay lập tức khi chạy ngoài môi trường DOM hoặc khi `,c.jsx(n.code,{children:`element`}),` là `,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`RadioNodeList`}),`: Áp dụng đệ quy giá trị cho từng `,c.jsx(n.code,{children:`Element`}),` bên trong `,c.jsx(n.code,{children:`RadioNodeList`}),` (xử lý cả nhóm nút radio lẫn các điều khiển không phải radio dùng chung `,c.jsx(n.code,{children:`name`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Các loại trường nhập liệu`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`checkbox`}),` — gán `,c.jsx(n.code,{children:`Boolean(value)`}),` cho `,c.jsx(n.code,{children:`checked`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`radio`}),` — đặt `,c.jsx(n.code,{children:`checked = true`}),` chỉ khi `,c.jsx(n.code,{children:`value`}),` không phải `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` và khớp với `,c.jsx(n.code,{children:`element.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file`}),` — gán `,c.jsx(n.code,{children:`FileList`}),`, `,c.jsx(n.code,{children:`File`}),` hoặc `,c.jsx(n.code,{children:`File[]`}),` thông qua `,c.jsx(n.code,{children:`createFileList`}),` (tôn trọng thuộc tính `,c.jsx(n.code,{children:`multiple`}),`), xóa `,c.jsx(n.code,{children:`value`}),` về `,c.jsx(n.code,{children:`""`}),` khi nhận `,c.jsx(n.code,{children:`""`}),` / `,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`undefined`}),` / `,c.jsx(n.code,{children:`[]`}),`, và bỏ qua an toàn các đường dẫn chuỗi mà không phát sinh lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`button`}),`, `,c.jsx(n.code,{children:`submit`}),`, `,c.jsx(n.code,{children:`reset`}),`, `,c.jsx(n.code,{children:`image`}),` — bị bỏ qua (trả về `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Tất cả các thẻ `,c.jsx(n.code,{children:`<input>`}),`, `,c.jsx(n.code,{children:`<textarea>`}),` và `,c.jsx(n.code,{children:`<select>`}),` khác — chuyển đổi giá trị an toàn qua `,c.jsx(n.code,{children:`anyToString(value, { isBooleanString: true, trim: false })`}),` (`,c.jsx(n.code,{children:`""`}),` cho `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),`, giữ nguyên khoảng trắng và xử lý đối tượng an toàn).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<Element> | RadioNodeList | null`}),` — Phần tử DOM mục tiêu, bộ chọn CSS hoặc `,c.jsx(n.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị mới cần thiết lập.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu giá trị của ít nhất một điều khiển biểu mẫu được cập nhật, ngược lại `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementValue } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};