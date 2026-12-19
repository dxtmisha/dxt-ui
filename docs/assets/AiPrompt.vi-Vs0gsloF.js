import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiPrompt - Trình quản lý System Prompt`}),`
`,c.jsx(n.h1,{id:`lớp-aiprompt`,children:`Lớp AiPrompt`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiPrompt`}),` quản lý các chỉ dẫn system prompt tích lũy cho yêu cầu `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`reset`}),`, `,c.jsx(n.code,{children:`toSystem`}),`). Lớp nối từng dòng mới và tạo chuỗi `,c.jsx(n.code,{children:`system`}),` đã cắt khoảng trắng (hoặc `,c.jsx(n.code,{children:`undefined`}),` khi rỗng) cho các lời gọi Vercel AI SDK.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xây dựng prompt từng bước`}),` — `,c.jsx(n.code,{children:`add()`}),` nối mỗi chỉ dẫn trên một dòng mới và trả về `,c.jsx(n.code,{children:`this`}),` để gọi nối tiếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Định dạng `,c.jsx(n.code,{children:`system`}),` gọn gàng`]}),` — `,c.jsx(n.code,{children:`toSystem()`}),` cắt khoảng trắng đầu/cuối và trả về `,c.jsx(n.code,{children:`undefined`}),` khi không có nội dung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tái sử dụng linh hoạt`}),` — `,c.jsx(n.code,{children:`reset()`}),` xóa bộ đệm tích lũy để tái sử dụng cùng thực thể cho yêu cầu tiếp theo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không phụ thuộc & an toàn SSR`}),` — trình quản lý chuỗi thuần trong bộ nhớ, không có biến toàn cục trình duyệt hay trạng thái dùng chung.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string`}),` — Trả về chuỗi prompt thô đã tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(prompt: string): this`}),` — Nối `,c.jsx(n.code,{children:"\\n${prompt}"}),` vào bộ đệm prompt và trả về thực thể hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Xóa toàn bộ chuỗi prompt (`,c.jsx(n.code,{children:`''`}),`) và trả về thực thể hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toSystem(): string | undefined`}),` — Trả về chuỗi prompt đã cắt khoảng trắng, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu rỗng hay chỉ chứa khoảng trắng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiPrompt } from '@dxtmisha/ai'

const prompt = new AiPrompt()

prompt
  .add('Bạn là người đánh giá TypeScript nghiêm ngặt.')
  .add('Trả lời ngắn gọn.')

console.log(prompt.toSystem())
// 'Bạn là người đánh giá TypeScript nghiêm ngặt.\\nTrả lời ngắn gọn.'

prompt.reset()
console.log(prompt.toSystem()) // undefined
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};