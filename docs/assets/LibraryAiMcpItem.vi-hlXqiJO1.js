import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryAiMcpItem - Trình xử lý tài nguyên MCP cho gói đơn lẻ`}),`
`,c.jsx(t.h1,{id:`lớp-libraryaimcpitem`,children:`Lớp LibraryAiMcpItem`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryAiMcpItem`}),` đại diện cho một phần tử gói riêng lẻ trong quá trình tạo tệp kê khai MCP toàn cầu và quản lý việc phát hiện cũng như đọc các tệp cấu hình `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra tệp cấu hình`}),` — Kiểm tra sự tồn tại của tệp `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),` trong thư mục gói mục tiêu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đọc dữ liệu an toàn`}),` — Đọc và xác thực mảng định nghĩa tài nguyên MCP.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ phân đoạn đường dẫn`}),` — Xử lý các phân đoạn đường dẫn để đảm bảo tương thích đa nền tảng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string[]`}),` — `,c.jsxs(t.em,{children:[`(tùy chọn, mặc định `,c.jsx(t.code,{children:`[]`}),`)`]}),` Các phân đoạn đường dẫn đến thư mục gói.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiMcpItem } from '@dxtmisha/scripts'

const item = new LibraryAiMcpItem(['packages', 'core'])
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`ismcp-boolean`,children:c.jsx(t.code,{children:`isMcp(): boolean`})}),`
`,c.jsxs(t.p,{children:[`Trả về `,c.jsx(t.code,{children:`true`}),` nếu tệp `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),` tồn tại trong thư mục gói.`]}),`
`,c.jsx(t.h3,{id:`make-recordstring-any--undefined`,children:c.jsx(t.code,{children:`make(): Record<string, any>[] | undefined`})}),`
`,c.jsxs(t.p,{children:[`Đọc và trả về danh sách định nghĩa tài nguyên MCP hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiMcpItem } from '@dxtmisha/scripts'

const item = new LibraryAiMcpItem(['packages', 'core'])

if (item.isMcp()) {
  const resources = item.make()
  console.log(resources)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};