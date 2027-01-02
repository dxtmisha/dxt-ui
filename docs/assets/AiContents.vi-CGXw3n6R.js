import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiContents - Trình quản lý nội dung văn bản`}),`
`,c.jsx(t.h1,{id:`lớp-aicontents`,children:`Lớp AiContents`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiContents`}),` quản lý các khối nội dung văn bản tích lũy cho yêu cầu `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`reset`}),`) và chuyển đổi chúng thành mảng `,c.jsx(t.code,{children:`TextPart[]`}),` của Vercel AI SDK cho tin nhắn người dùng đa phương thức.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tính bất biến phòng vệ`}),` — `,c.jsx(t.code,{children:`get()`}),` trả về bản sao nông của mảng nội bộ để các thay đổi bên ngoài không ảnh hưởng đến trạng thái đã lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp Vercel AI SDK`}),` — `,c.jsx(t.code,{children:`toParts()`}),` ánh xạ từng chuỗi đã tích lũy sang đối tượng `,c.jsx(t.code,{children:`TextPart`}),` dạng `,c.jsx(t.code,{children:`{ type: 'text', text }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Gọi nối tiếp`}),` — `,c.jsx(t.code,{children:`add()`}),` và `,c.jsx(t.code,{children:`reset()`}),` trả về `,c.jsx(t.code,{children:`this`}),` để viết chuỗi lệnh ngắn gọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn SSR`}),` — trình quản lý nhẹ trong bộ nhớ, không phụ thuộc trình duyệt và không có trạng thái toàn cục.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string[]`}),` — Trả về bản sao nông của danh sách nội dung văn bản đã tích lũy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(content: string): this`}),` — Thêm một chuỗi nội dung vào danh sách tích lũy và trả về thực thể hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Xóa toàn bộ nội dung văn bản đã tích lũy và trả về thực thể hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toParts(): TextPart[]`}),` — Chuyển đổi toàn bộ chuỗi đã tích lũy thành các khối `,c.jsx(t.code,{children:`TextPart[]`}),` của Vercel AI SDK (`,c.jsx(t.code,{children:`{ type: 'text', text }`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiContents } from '@dxtmisha/ai'

const contents = new AiContents()

contents
  .add('Quy tắc dự án: sử dụng TypeScript nghiêm ngặt.')
  .add('Framework mục tiêu: Vue 3.')

console.log(contents.get())
// ['Quy tắc dự án: sử dụng TypeScript nghiêm ngặt.', 'Framework mục tiêu: Vue 3.']

console.log(contents.toParts())
// [
//   { type: 'text', text: 'Quy tắc dự án: sử dụng TypeScript nghiêm ngặt.' },
//   { type: 'text', text: 'Framework mục tiêu: Vue 3.' }
// ]

contents.reset()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};