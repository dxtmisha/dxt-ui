import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Functions/toAiFileParts - Chuyển đổi tệp sang FilePart[]`}),`
`,c.jsx(n.h1,{id:`toaifileparts`,children:c.jsx(n.code,{children:`toAiFileParts`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi danh sách chỉ đọc các mục `,c.jsx(n.code,{children:`AiFileItem`}),` (tệp hoặc hình ảnh xác định bằng `,c.jsx(n.code,{children:`url`}),` hoặc `,c.jsx(n.code,{children:`base64`}),`) thành mảng khối `,c.jsx(n.code,{children:`FilePart[]`}),` của Vercel AI SDK dùng cho tin nhắn người dùng đa phương thức.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Trả về `,c.jsx(n.code,{children:`[]`}),` ngay lập tức khi danh sách đầu vào rỗng.`]}),`
`,c.jsxs(n.li,{children:[`Khi có `,c.jsx(n.code,{children:`url`}),`, cắt khoảng trắng thừa và phân tích thành đối tượng `,c.jsx(n.code,{children:`URL`}),`. Nếu URL không hợp lệ, ghi nhận lỗi qua `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'ai-files'`}),`, `,c.jsx(n.code,{children:`code: 'invalidUrl'`}),`) và tự động chuyển sang `,c.jsx(n.code,{children:`base64`}),` (nếu có) hoặc bỏ qua mục lỗi.`]}),`
`,c.jsxs(n.li,{children:[`Khi `,c.jsx(n.code,{children:`base64`}),` được cung cấp (`,c.jsx(n.code,{children:`!== undefined`}),`), ủy quyền cho `,c.jsx(n.code,{children:`parseAiDataUrl`}),` để tách chuỗi base64 `,c.jsx(n.code,{children:`data:<mime>[;<param>...];base64,<payload>`}),` theo `,c.jsx(n.strong,{children:`RFC 2397`}),` (hỗ trợ tham số kiểu MIME như `,c.jsx(n.code,{children:`;charset=utf-8`}),`, không phân biệt chữ hoa/thường cho `,c.jsx(n.code,{children:`data:`}),` / `,c.jsx(n.code,{children:`;base64,`}),`, cắt khoảng trắng ở hai đầu, dữ liệu nhiều dòng RFC 2045 và dự phòng về `,c.jsx(n.code,{children:`mime`}),` khi MIME nhúng rỗng). Các chuỗi thô hoặc không khớp sẽ được đưa thẳng vào `,c.jsx(n.code,{children:`FilePart`}),` cùng `,c.jsx(n.code,{children:`mime`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Chỉ đính kèm `,c.jsx(n.code,{children:`filename`}),` khi có giá trị không rỗng.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: readonly AiFileItem[]`}),` — Danh sách tệp hoặc hình ảnh cần chuyển đổi:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — Kiểu MIME của tệp (ví dụ: `,c.jsx(n.code,{children:`'application/pdf'`}),`, `,c.jsx(n.code,{children:`'image/png'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filename?: string`}),` — Tên tệp tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64?: string`}),` — Nội dung base64 thô hoặc base64 `,c.jsx(n.code,{children:`data:`}),` URL theo chuẩn RFC 2397.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — Chuỗi URL của tệp (ưu tiên hơn `,c.jsx(n.code,{children:`base64`}),` khi hợp lệ).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FilePart[]`}),` — Mảng các phần tệp chuẩn hóa của Vercel AI SDK (`,c.jsx(n.code,{children:`{ type: 'file', mediaType, data, filename? }`}),`).`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toAiFileParts } from '@dxtmisha/ai'

const parts = toAiFileParts([
  { mime: 'application/pdf', filename: 'spec.pdf', base64: 'JVBERi0xLjQ=' },
  { mime: 'application/octet-stream', base64: 'data:text/plain;charset=utf-8;base64,SGVsbG8=' },
  { mime: 'text/plain', url: 'https://example.com/notes.txt' }
])

// [
//   { type: 'file', mediaType: 'application/pdf', filename: 'spec.pdf', data: 'JVBERi0xLjQ=' },
//   { type: 'file', mediaType: 'text/plain', data: 'SGVsbG8=' },
//   { type: 'file', mediaType: 'text/plain', data: URL('https://example.com/notes.txt') }
// ]
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};