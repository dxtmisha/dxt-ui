import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryAiMcp - Trình tạo module tài nguyên MCP TypeScript`}),`
`,c.jsx(t.h1,{id:`lớp-libraryaimcp`,children:`Lớp LibraryAiMcp`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryAiMcp`}),` chịu trách nhiệm tạo tệp TypeScript (`,c.jsx(t.code,{children:`ai-mcp-all-resources.ts`}),`) chứa các tài nguyên MCP có cấu trúc dựa trên tệp kê khai tổng hợp `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Biên dịch module TypeScript tự động`}),` — Chuyển đổi danh sách tài nguyên JSON thành tệp TypeScript định kiểu nghiêm ngặt với các import động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nhóm theo gói`}),` — Nhóm các tài nguyên theo tên gói npm và tạo các biến có định dạng `,c.jsx(t.code,{children:`mcp<PackageName>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ trình xử lý động`}),` — Đăng ký các trình xử lý bất đồng bộ `,c.jsx(t.code,{children:`read: () => import(...)`}),` cho các tài nguyên văn bản và hình ảnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp ai-prompt.md`}),` — Tự động đưa tệp `,c.jsx(t.code,{children:`ai-prompt.md`}),` gốc vào danh sách tài nguyên MCP toàn cầu nếu tồn tại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`source: PropertiesFilePath | Record<string, unknown>[]`}),` — `,c.jsxs(t.em,{children:[`(tùy chọn, mặc định `,c.jsx(t.code,{children:`UI_FILE_AI_MCP_ALL`}),`)`]}),` Đường dẫn đến tệp JSON tài nguyên hoặc mảng dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fileTs: PropertiesFilePath`}),` — `,c.jsxs(t.em,{children:[`(tùy chọn, mặc định `,c.jsx(t.code,{children:`UI_FILE_AI_MCP_ALL_TS`}),`)`]}),` Đường dẫn đến tệp TypeScript đích.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiMcp } from '@dxtmisha/scripts'

const mcp = new LibraryAiMcp()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`getresources-recordstring-unknown`,children:c.jsx(t.code,{children:`getResources(): Record<string, unknown>[]`})}),`
`,c.jsx(t.p,{children:`Trả về mảng các tài nguyên MCP đã phân tích cú pháp.`}),`
`,c.jsx(t.h3,{id:`isprompt-boolean`,children:c.jsx(t.code,{children:`isPrompt(): boolean`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra sự tồn tại của tệp `,c.jsx(t.code,{children:`ai-prompt.md`}),` ở thư mục gốc của dự án.`]}),`
`,c.jsx(t.h3,{id:`make-void`,children:c.jsx(t.code,{children:`make(): void`})}),`
`,c.jsxs(t.p,{children:[`Đọc `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),` và tạo ra `,c.jsx(t.code,{children:`ai-mcp-all-resources.ts`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiMcp } from '@dxtmisha/scripts'

const mcp = new LibraryAiMcp()
mcp.make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};