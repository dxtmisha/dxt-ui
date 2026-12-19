import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/LibraryAiMcp - Trình tạo module tài nguyên MCP TypeScript`}),`
`,c.jsx(n.h1,{id:`lớp-libraryaimcp`,children:`Lớp LibraryAiMcp`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LibraryAiMcp`}),` chịu trách nhiệm tạo tệp TypeScript (`,c.jsx(n.code,{children:`ai-mcp-all-resources.ts`}),`) chứa các tài nguyên MCP có cấu trúc dựa trên tệp kê khai tổng hợp `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Biên dịch module TypeScript tự động`}),` — Chuyển đổi danh sách tài nguyên JSON thành tệp TypeScript định kiểu nghiêm ngặt với các import động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nhóm theo gói`}),` — Nhóm các tài nguyên theo tên gói npm và tạo các biến có định dạng `,c.jsx(n.code,{children:`mcp<PackageName>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ trình xử lý động`}),` — Đăng ký các trình xử lý bất đồng bộ `,c.jsx(n.code,{children:`read: () => import(...)`}),` cho các tài nguyên văn bản và hình ảnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp ai-prompt.md`}),` — Tự động đưa tệp `,c.jsx(n.code,{children:`ai-prompt.md`}),` gốc vào danh sách tài nguyên MCP toàn cầu nếu tồn tại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`source: PropertiesFilePath | Record<string, unknown>[]`}),` — `,c.jsxs(n.em,{children:[`(tùy chọn, mặc định `,c.jsx(n.code,{children:`UI_FILE_AI_MCP_ALL`}),`)`]}),` Đường dẫn đến tệp JSON tài nguyên hoặc mảng dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileTs: PropertiesFilePath`}),` — `,c.jsxs(n.em,{children:[`(tùy chọn, mặc định `,c.jsx(n.code,{children:`UI_FILE_AI_MCP_ALL_TS`}),`)`]}),` Đường dẫn đến tệp TypeScript đích.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiMcp } from '@dxtmisha/scripts'

const mcp = new LibraryAiMcp()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`getresources-recordstring-unknown`,children:c.jsx(n.code,{children:`getResources(): Record<string, unknown>[]`})}),`
`,c.jsx(n.p,{children:`Trả về mảng các tài nguyên MCP đã phân tích cú pháp.`}),`
`,c.jsx(n.h3,{id:`isprompt-boolean`,children:c.jsx(n.code,{children:`isPrompt(): boolean`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra sự tồn tại của tệp `,c.jsx(n.code,{children:`ai-prompt.md`}),` ở thư mục gốc của dự án.`]}),`
`,c.jsx(n.h3,{id:`make-void`,children:c.jsx(n.code,{children:`make(): void`})}),`
`,c.jsxs(n.p,{children:[`Đọc `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),` và tạo ra `,c.jsx(n.code,{children:`ai-mcp-all-resources.ts`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiMcp } from '@dxtmisha/scripts'

const mcp = new LibraryAiMcp()
mcp.make()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};