import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiFiles - Trình quản lý tệp đính kèm`}),`
`,c.jsx(t.h1,{id:`lớp-aifiles`,children:`Lớp AiFiles`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiFiles<TItem extends AiFileItem = AiFileItem>`}),` quản lý danh sách tệp đính kèm tích lũy cho yêu cầu `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`reset`}),`) và chuyển đổi chúng thành các khối `,c.jsx(t.code,{children:`FilePart[]`}),` của Vercel AI SDK thông qua `,c.jsx(t.code,{children:`toAiFileParts`}),`. Đây cũng là lớp cơ sở cho `,c.jsx(t.code,{children:`AiImages`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểu phần tử tổng quát (Generic)`}),` — tham số hóa bằng `,c.jsx(t.code,{children:`TItem extends AiFileItem = AiFileItem`}),` để các lớp con chuyên biệt (như `,c.jsx(t.code,{children:`AiImages`}),`) giữ nguyên kiểu phần tử chính xác.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tính bất biến phòng vệ`}),` — sao chép đối tượng phần tử khi gọi `,c.jsx(t.code,{children:`add()`}),` và trả về bản sao mới trong `,c.jsx(t.code,{children:`get()`}),`, ngăn chặn biến đổi trạng thái từ bên ngoài.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp Vercel AI SDK`}),` — ủy quyền chuyển đổi cho `,c.jsx(t.code,{children:`toAiFileParts`}),`, xử lý an toàn cả tệp dạng `,c.jsx(t.code,{children:`url`}),` và `,c.jsx(t.code,{children:`base64`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Gọi nối tiếp & an toàn SSR`}),` — `,c.jsx(t.code,{children:`add()`}),` và `,c.jsx(t.code,{children:`reset()`}),` trả về `,c.jsx(t.code,{children:`this`}),`; hoàn toàn đẳng cấu và không phụ thuộc API trình duyệt.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): TItem[]`}),` — Trả về bản sao nông của danh sách tệp đã tích lũy kèm bản sao của từng phần tử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file: TItem): this`}),` — Thêm bản sao của phần tử tệp vào danh sách tích lũy và trả về thực thể hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Xóa toàn bộ danh sách tệp đã tích lũy và trả về thực thể hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toParts(): FilePart[]`}),` — Chuyển đổi toàn bộ tệp đã tích lũy thành các khối `,c.jsx(t.code,{children:`FilePart[]`}),` của Vercel AI SDK bằng `,c.jsx(t.code,{children:`toAiFileParts`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiFiles } from '@dxtmisha/ai'

const files = new AiFiles()

files
  .add({ mime: 'application/pdf', filename: 'spec.pdf', base64: 'JVBERi0xLjQ=' })
  .add({ mime: 'text/plain', url: 'https://example.com/notes.txt' })

console.log(files.get())
console.log(files.toParts())

files.reset()
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aifileitem`,children:`AiFileItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — Kiểu MIME của tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filename?: string`}),` — Tên tệp tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64?: string`}),` — Chuỗi tệp mã hóa base64.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — Chuỗi URL tệp.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};