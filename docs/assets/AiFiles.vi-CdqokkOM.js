import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiFiles - Trình quản lý tệp đính kèm`}),`
`,c.jsx(n.h1,{id:`lớp-aifiles`,children:`Lớp AiFiles`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiFiles<TItem extends AiFileItem = AiFileItem>`}),` quản lý danh sách tệp đính kèm tích lũy cho yêu cầu `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`reset`}),`) và chuyển đổi chúng thành các khối `,c.jsx(n.code,{children:`FilePart[]`}),` của Vercel AI SDK thông qua `,c.jsx(n.code,{children:`toAiFileParts`}),`. Đây cũng là lớp cơ sở cho `,c.jsx(n.code,{children:`AiImages`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểu phần tử tổng quát (Generic)`}),` — tham số hóa bằng `,c.jsx(n.code,{children:`TItem extends AiFileItem = AiFileItem`}),` để các lớp con chuyên biệt (như `,c.jsx(n.code,{children:`AiImages`}),`) giữ nguyên kiểu phần tử chính xác.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tính bất biến phòng vệ`}),` — sao chép đối tượng phần tử khi gọi `,c.jsx(n.code,{children:`add()`}),` và trả về bản sao mới trong `,c.jsx(n.code,{children:`get()`}),`, ngăn chặn biến đổi trạng thái từ bên ngoài.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp Vercel AI SDK`}),` — ủy quyền chuyển đổi cho `,c.jsx(n.code,{children:`toAiFileParts`}),`, xử lý an toàn cả tệp dạng `,c.jsx(n.code,{children:`url`}),` và `,c.jsx(n.code,{children:`base64`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gọi nối tiếp & an toàn SSR`}),` — `,c.jsx(n.code,{children:`add()`}),` và `,c.jsx(n.code,{children:`reset()`}),` trả về `,c.jsx(n.code,{children:`this`}),`; hoàn toàn đẳng cấu và không phụ thuộc API trình duyệt.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): TItem[]`}),` — Trả về bản sao nông của danh sách tệp đã tích lũy kèm bản sao của từng phần tử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file: TItem): this`}),` — Thêm bản sao của phần tử tệp vào danh sách tích lũy và trả về thực thể hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Xóa toàn bộ danh sách tệp đã tích lũy và trả về thực thể hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toParts(): FilePart[]`}),` — Chuyển đổi toàn bộ tệp đã tích lũy thành các khối `,c.jsx(n.code,{children:`FilePart[]`}),` của Vercel AI SDK bằng `,c.jsx(n.code,{children:`toAiFileParts`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiFiles } from '@dxtmisha/ai'

const files = new AiFiles()

files
  .add({ mime: 'application/pdf', filename: 'spec.pdf', base64: 'JVBERi0xLjQ=' })
  .add({ mime: 'text/plain', url: 'https://example.com/notes.txt' })

console.log(files.get())
console.log(files.toParts())

files.reset()
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aifileitem`,children:`AiFileItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — Kiểu MIME của tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filename?: string`}),` — Tên tệp tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64?: string`}),` — Chuỗi tệp mã hóa base64.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — Chuỗi URL tệp.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};