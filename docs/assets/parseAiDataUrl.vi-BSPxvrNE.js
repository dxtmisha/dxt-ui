import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Functions/parseAiDataUrl - Phân tích Base64 Data URL`}),`
`,c.jsx(n.h1,{id:`parseaidataurl`,children:c.jsx(n.code,{children:`parseAiDataUrl`})}),`
`,c.jsxs(n.p,{children:[`Phân tích một base64 `,c.jsx(n.code,{children:`data:`}),` URL theo chuẩn RFC 2397 (`,c.jsx(n.code,{children:`data:<mime>[;<param>...];base64,<payload>`}),`) thành kiểu MIME đã trích xuất và chuỗi dữ liệu base64 thô. Trả về `,c.jsx(n.code,{children:`undefined`}),` khi đầu vào không phải là một base64 data URL hợp lệ và khác rỗng.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Cắt bỏ khoảng trắng đầu và cuối chuỗi đầu vào và trả về `,c.jsx(n.code,{children:`undefined`}),` ngay lập tức nếu chuỗi rỗng.`]}),`
`,c.jsxs(n.li,{children:[`Khớp lược đồ `,c.jsx(n.code,{children:`data:`}),` và thẻ `,c.jsx(n.code,{children:`;base64,`}),` `,c.jsx(n.strong,{children:`không phân biệt chữ hoa/thường`}),` (`,c.jsx(n.code,{children:`DATA:`}),`, `,c.jsx(n.code,{children:`;BASE64,`}),`), hỗ trợ các tham số kiểu MIME tùy chọn theo RFC 2397 (như `,c.jsx(n.code,{children:`;charset=utf-8`}),`) trước `,c.jsx(n.code,{children:`;base64,`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Giữ nguyên `,c.jsx(n.strong,{children:`dữ liệu base64 nhiều dòng theo RFC 2045`}),` (`,c.jsx(n.code,{children:`\\r\\n`}),` / `,c.jsx(n.code,{children:`\\n`}),`) đồng thời cắt bỏ khoảng trắng thừa ở hai đầu payload; trả về `,c.jsx(n.code,{children:`undefined`}),` nếu payload rỗng hoặc chỉ chứa khoảng trắng.`]}),`
`,c.jsxs(n.li,{children:[`Cắt khoảng trắng ở kiểu MIME đã trích xuất và bỏ hoàn toàn thuộc tính `,c.jsx(n.code,{children:`mime`}),` khi phần MIME rỗng hoặc chỉ gồm khoảng trắng (ví dụ: `,c.jsx(n.code,{children:`data:;base64,...`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — Chuỗi data URL cần phân tích.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiParsedDataUrl | undefined`}),` — Đối tượng chứa các thành phần đã phân tích hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu chuỗi không khớp base64 data URL hợp lệ khác rỗng:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime?: string`}),` — Kiểu MIME đã trích xuất nếu có và không rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64: string`}),` — Dữ liệu base64 thô không kèm tiền tố `,c.jsx(n.code,{children:`data:`}),` URL.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { parseAiDataUrl } from '@dxtmisha/ai'

parseAiDataUrl('data:image/png;base64,iVBORw0KGgo=')
// { mime: 'image/png', base64: 'iVBORw0KGgo=' }

parseAiDataUrl('data:text/plain;charset=utf-8;base64,SGVsbG8=')
// { mime: 'text/plain', base64: 'SGVsbG8=' }

parseAiDataUrl('data:;base64,SGVsbG8=')
// { base64: 'SGVsbG8=' }

parseAiDataUrl('https://example.com/image.png')
// undefined
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};