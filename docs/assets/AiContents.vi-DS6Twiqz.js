import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiContents - Trình quản lý nội dung văn bản`}),`
`,c.jsx(n.h1,{id:`lớp-aicontents`,children:`Lớp AiContents`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiContents`}),` quản lý các khối nội dung văn bản tích lũy cho yêu cầu `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`reset`}),`) và chuyển đổi chúng thành mảng `,c.jsx(n.code,{children:`TextPart[]`}),` của Vercel AI SDK cho tin nhắn người dùng đa phương thức.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tính bất biến phòng vệ`}),` — `,c.jsx(n.code,{children:`get()`}),` trả về bản sao nông của mảng nội bộ để các thay đổi bên ngoài không ảnh hưởng đến trạng thái đã lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp Vercel AI SDK`}),` — `,c.jsx(n.code,{children:`toParts()`}),` ánh xạ từng chuỗi đã tích lũy sang đối tượng `,c.jsx(n.code,{children:`TextPart`}),` dạng `,c.jsx(n.code,{children:`{ type: 'text', text }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gọi nối tiếp`}),` — `,c.jsx(n.code,{children:`add()`}),` và `,c.jsx(n.code,{children:`reset()`}),` trả về `,c.jsx(n.code,{children:`this`}),` để viết chuỗi lệnh ngắn gọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn SSR`}),` — trình quản lý nhẹ trong bộ nhớ, không phụ thuộc trình duyệt và không có trạng thái toàn cục.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string[]`}),` — Trả về bản sao nông của danh sách nội dung văn bản đã tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(content: string): this`}),` — Thêm một chuỗi nội dung vào danh sách tích lũy và trả về thực thể hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Xóa toàn bộ nội dung văn bản đã tích lũy và trả về thực thể hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toParts(): TextPart[]`}),` — Chuyển đổi toàn bộ chuỗi đã tích lũy thành các khối `,c.jsx(n.code,{children:`TextPart[]`}),` của Vercel AI SDK (`,c.jsx(n.code,{children:`{ type: 'text', text }`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiContents } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};