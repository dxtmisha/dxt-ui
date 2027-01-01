import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/toAiFileParts - Chuyển đổi tệp sang FilePart[]`}),`
`,c.jsx(t.h1,{id:`toaifileparts`,children:c.jsx(t.code,{children:`toAiFileParts`})}),`
`,c.jsxs(t.p,{children:[`Chuyển đổi danh sách chỉ đọc các mục `,c.jsx(t.code,{children:`AiFileItem`}),` (tệp hoặc hình ảnh xác định bằng `,c.jsx(t.code,{children:`url`}),` hoặc `,c.jsx(t.code,{children:`base64`}),`) thành mảng khối `,c.jsx(t.code,{children:`FilePart[]`}),` của Vercel AI SDK dùng cho tin nhắn người dùng đa phương thức.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Trả về `,c.jsx(t.code,{children:`[]`}),` ngay lập tức khi danh sách đầu vào rỗng.`]}),`
`,c.jsxs(t.li,{children:[`Khi có `,c.jsx(t.code,{children:`url`}),`, cắt khoảng trắng thừa và phân tích thành đối tượng `,c.jsx(t.code,{children:`URL`}),`. Nếu URL không hợp lệ, ghi nhận lỗi qua `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'ai-files'`}),`, `,c.jsx(t.code,{children:`code: 'invalidUrl'`}),`) và tự động chuyển sang `,c.jsx(t.code,{children:`base64`}),` (nếu có) hoặc bỏ qua mục lỗi.`]}),`
`,c.jsxs(t.li,{children:[`Khi `,c.jsx(t.code,{children:`base64`}),` được cung cấp (`,c.jsx(t.code,{children:`!== undefined`}),`), ủy quyền cho `,c.jsx(t.code,{children:`parseAiDataUrl`}),` để tách chuỗi base64 `,c.jsx(t.code,{children:`data:<mime>[;<param>...];base64,<payload>`}),` theo `,c.jsx(t.strong,{children:`RFC 2397`}),` (hỗ trợ tham số kiểu MIME như `,c.jsx(t.code,{children:`;charset=utf-8`}),`, không phân biệt chữ hoa/thường cho `,c.jsx(t.code,{children:`data:`}),` / `,c.jsx(t.code,{children:`;base64,`}),`, cắt khoảng trắng ở hai đầu, dữ liệu nhiều dòng RFC 2045 và dự phòng về `,c.jsx(t.code,{children:`mime`}),` khi MIME nhúng rỗng). Các chuỗi thô hoặc không khớp sẽ được đưa thẳng vào `,c.jsx(t.code,{children:`FilePart`}),` cùng `,c.jsx(t.code,{children:`mime`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Chỉ đính kèm `,c.jsx(t.code,{children:`filename`}),` khi có giá trị không rỗng.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: readonly AiFileItem[]`}),` — Danh sách tệp hoặc hình ảnh cần chuyển đổi:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — Kiểu MIME của tệp (ví dụ: `,c.jsx(t.code,{children:`'application/pdf'`}),`, `,c.jsx(t.code,{children:`'image/png'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filename?: string`}),` — Tên tệp tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64?: string`}),` — Nội dung base64 thô hoặc base64 `,c.jsx(t.code,{children:`data:`}),` URL theo chuẩn RFC 2397.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — Chuỗi URL của tệp (ưu tiên hơn `,c.jsx(t.code,{children:`base64`}),` khi hợp lệ).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FilePart[]`}),` — Mảng các phần tệp chuẩn hóa của Vercel AI SDK (`,c.jsx(t.code,{children:`{ type: 'file', mediaType, data, filename? }`}),`).`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toAiFileParts } from '@dxtmisha/ai'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};