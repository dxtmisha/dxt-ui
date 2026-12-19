import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Trình duyệt & Web API/writeClipboardData - Ghi văn bản vào bộ nhớ tạm (clipboard)`}),`
`,c.jsx(n.h1,{id:`writeclipboarddata`,children:c.jsx(n.code,{children:`writeClipboardData`})}),`
`,c.jsxs(n.p,{children:[`Ghi một chuỗi văn bản vào bộ nhớ tạm của người dùng trong môi trường DOM. Hàm sử dụng API `,c.jsx(n.code,{children:`navigator.clipboard.writeText(text)`}),` hiện đại, và nếu xảy ra lỗi sẽ chuyển sang phương thức dự phòng sử dụng phần tử `,c.jsx(n.code,{children:`<textarea>`}),` ẩn tạm thời cùng với `,c.jsx(n.code,{children:`document.execCommand('copy')`}),`, đồng thời báo cáo lỗi qua `,c.jsx(n.code,{children:`ErrorCenter`}),` (nhóm `,c.jsx(n.code,{children:`'clipboard'`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text: string`}),` — Văn bản cần ghi.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Promise<void>`}),` — Một promise sẽ hoàn thành sau khi ghi thành công.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { writeClipboardData } from '@dxtmisha/functional-basic'

await writeClipboardData('Văn bản đã sao chép')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};