import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryAiPromptAgents - Đồng bộ ai-prompt vào AGENTS.md`}),`
`,c.jsx(t.h1,{id:`lớp-libraryaipromptagents`,children:`Lớp LibraryAiPromptAgents`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryAiPromptAgents`}),` giữ cho `,c.jsxs(t.strong,{children:[`phần ai-prompt trong `,c.jsx(t.code,{children:`AGENTS.md`})]}),` luôn cập nhật. Phần này được bọc bởi comment đánh dấu kèm mã băm MD5, nên phần còn lại của tệp được giữ nguyên và nội dung không đổi sẽ không bị ghi lại.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new LibraryAiPromptAgents(targetFile?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetFile: string`}),` — tệp cần cập nhật, mặc định `,c.jsx(t.code,{children:`AGENTS.md`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — tạo tệp, cập nhật phần được đánh dấu hoặc thêm vào cuối, chỉ khi nội dung thay đổi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiPromptAgents } from '@dxtmisha/scripts'

new LibraryAiPromptAgents().make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};