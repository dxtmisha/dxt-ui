import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/parseAiDataUrl - Phân tích Base64 Data URL`}),`
`,c.jsx(t.h1,{id:`parseaidataurl`,children:c.jsx(t.code,{children:`parseAiDataUrl`})}),`
`,c.jsxs(t.p,{children:[`Phân tích một base64 `,c.jsx(t.code,{children:`data:`}),` URL theo chuẩn RFC 2397 (`,c.jsx(t.code,{children:`data:<mime>[;<param>...];base64,<payload>`}),`) thành kiểu MIME đã trích xuất và chuỗi dữ liệu base64 thô. Trả về `,c.jsx(t.code,{children:`undefined`}),` khi đầu vào không phải là một base64 data URL hợp lệ và khác rỗng.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Cắt bỏ khoảng trắng đầu và cuối chuỗi đầu vào và trả về `,c.jsx(t.code,{children:`undefined`}),` ngay lập tức nếu chuỗi rỗng.`]}),`
`,c.jsxs(t.li,{children:[`Khớp lược đồ `,c.jsx(t.code,{children:`data:`}),` và thẻ `,c.jsx(t.code,{children:`;base64,`}),` `,c.jsx(t.strong,{children:`không phân biệt chữ hoa/thường`}),` (`,c.jsx(t.code,{children:`DATA:`}),`, `,c.jsx(t.code,{children:`;BASE64,`}),`), hỗ trợ các tham số kiểu MIME tùy chọn theo RFC 2397 (như `,c.jsx(t.code,{children:`;charset=utf-8`}),`) trước `,c.jsx(t.code,{children:`;base64,`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Giữ nguyên `,c.jsx(t.strong,{children:`dữ liệu base64 nhiều dòng theo RFC 2045`}),` (`,c.jsx(t.code,{children:`\\r\\n`}),` / `,c.jsx(t.code,{children:`\\n`}),`) đồng thời cắt bỏ khoảng trắng thừa ở hai đầu payload; trả về `,c.jsx(t.code,{children:`undefined`}),` nếu payload rỗng hoặc chỉ chứa khoảng trắng.`]}),`
`,c.jsxs(t.li,{children:[`Cắt khoảng trắng ở kiểu MIME đã trích xuất và bỏ hoàn toàn thuộc tính `,c.jsx(t.code,{children:`mime`}),` khi phần MIME rỗng hoặc chỉ gồm khoảng trắng (ví dụ: `,c.jsx(t.code,{children:`data:;base64,...`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — Chuỗi data URL cần phân tích.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiParsedDataUrl | undefined`}),` — Đối tượng chứa các thành phần đã phân tích hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu chuỗi không khớp base64 data URL hợp lệ khác rỗng:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime?: string`}),` — Kiểu MIME đã trích xuất nếu có và không rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64: string`}),` — Dữ liệu base64 thô không kèm tiền tố `,c.jsx(t.code,{children:`data:`}),` URL.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { parseAiDataUrl } from '@dxtmisha/ai'

parseAiDataUrl('data:image/png;base64,iVBORw0KGgo=')
// { mime: 'image/png', base64: 'iVBORw0KGgo=' }

parseAiDataUrl('data:text/plain;charset=utf-8;base64,SGVsbG8=')
// { mime: 'text/plain', base64: 'SGVsbG8=' }

parseAiDataUrl('data:;base64,SGVsbG8=')
// { base64: 'SGVsbG8=' }

parseAiDataUrl('https://example.com/image.png')
// undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};