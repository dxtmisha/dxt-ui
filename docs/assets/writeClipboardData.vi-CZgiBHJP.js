import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Trình duyệt & Web API/writeClipboardData - Ghi văn bản vào bộ nhớ tạm (clipboard)`}),`
`,c.jsx(t.h1,{id:`writeclipboarddata`,children:c.jsx(t.code,{children:`writeClipboardData`})}),`
`,c.jsxs(t.p,{children:[`Ghi một chuỗi văn bản vào bộ nhớ tạm của người dùng trong môi trường DOM. Hàm sử dụng API `,c.jsx(t.code,{children:`navigator.clipboard.writeText(text)`}),` hiện đại, và nếu xảy ra lỗi sẽ chuyển sang phương thức dự phòng sử dụng phần tử `,c.jsx(t.code,{children:`<textarea>`}),` ẩn tạm thời cùng với `,c.jsx(t.code,{children:`document.execCommand('copy')`}),`, đồng thời báo cáo lỗi qua `,c.jsx(t.code,{children:`ErrorCenter`}),` (nhóm `,c.jsx(t.code,{children:`'clipboard'`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text: string`}),` — Văn bản cần ghi.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu văn bản đã được ghi vào bộ nhớ tạm (bằng một trong hai cách); `,c.jsx(t.code,{children:`false`}),` nếu cả hai cách đều thất bại hoặc mã chạy ngoài trình duyệt. Promise không bị reject khi bộ nhớ tạm gặp lỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { writeClipboardData } from '@dxtmisha/functional-basic'

await writeClipboardData('Văn bản đã sao chép')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};