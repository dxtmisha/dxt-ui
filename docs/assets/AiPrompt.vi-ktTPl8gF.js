import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiPrompt - Trình quản lý System Prompt`}),`
`,c.jsx(t.h1,{id:`lớp-aiprompt`,children:`Lớp AiPrompt`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiPrompt`}),` quản lý các chỉ dẫn system prompt tích lũy cho yêu cầu `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`reset`}),`, `,c.jsx(t.code,{children:`toSystem`}),`). Lớp nối từng dòng mới và tạo chuỗi `,c.jsx(t.code,{children:`system`}),` đã cắt khoảng trắng (hoặc `,c.jsx(t.code,{children:`undefined`}),` khi rỗng) cho các lời gọi Vercel AI SDK.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xây dựng prompt từng bước`}),` — `,c.jsx(t.code,{children:`add()`}),` nối mỗi chỉ dẫn trên một dòng mới và trả về `,c.jsx(t.code,{children:`this`}),` để gọi nối tiếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Định dạng `,c.jsx(t.code,{children:`system`}),` gọn gàng`]}),` — `,c.jsx(t.code,{children:`toSystem()`}),` cắt khoảng trắng đầu/cuối và trả về `,c.jsx(t.code,{children:`undefined`}),` khi không có nội dung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tái sử dụng linh hoạt`}),` — `,c.jsx(t.code,{children:`reset()`}),` xóa bộ đệm tích lũy để tái sử dụng cùng thực thể cho yêu cầu tiếp theo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không phụ thuộc & an toàn SSR`}),` — trình quản lý chuỗi thuần trong bộ nhớ, không có biến toàn cục trình duyệt hay trạng thái dùng chung.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string`}),` — Trả về chuỗi prompt thô đã tích lũy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(prompt: string): this`}),` — Nối `,c.jsx(t.code,{children:"\\n${prompt}"}),` vào bộ đệm prompt và trả về thực thể hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Xóa toàn bộ chuỗi prompt (`,c.jsx(t.code,{children:`''`}),`) và trả về thực thể hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toSystem(): string | undefined`}),` — Trả về chuỗi prompt đã cắt khoảng trắng, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu rỗng hay chỉ chứa khoảng trắng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiPrompt } from '@dxtmisha/ai'

const prompt = new AiPrompt()

prompt
  .add('Bạn là người đánh giá TypeScript nghiêm ngặt.')
  .add('Trả lời ngắn gọn.')

console.log(prompt.toSystem())
// 'Bạn là người đánh giá TypeScript nghiêm ngặt.\\nTrả lời ngắn gọn.'

prompt.reset()
console.log(prompt.toSystem()) // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};