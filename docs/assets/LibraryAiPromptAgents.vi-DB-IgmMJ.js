import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryAiPromptAgents - Đồng bộ ai-prompt vào AGENTS.md`}),`
`,c.jsx(n.h1,{id:`lớp-libraryaipromptagents`,children:`Lớp LibraryAiPromptAgents`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LibraryAiPromptAgents`}),` giữ cho `,c.jsxs(n.strong,{children:[`phần ai-prompt trong `,c.jsx(n.code,{children:`AGENTS.md`})]}),` luôn cập nhật. Phần này được bọc bởi comment đánh dấu kèm mã băm MD5, nên phần còn lại của tệp được giữ nguyên và nội dung không đổi sẽ không bị ghi lại.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new LibraryAiPromptAgents(targetFile?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetFile: string`}),` — tệp cần cập nhật, mặc định `,c.jsx(n.code,{children:`AGENTS.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — tạo tệp, cập nhật phần được đánh dấu hoặc thêm vào cuối, chỉ khi nội dung thay đổi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiPromptAgents } from '@dxtmisha/scripts'

new LibraryAiPromptAgents().make()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};