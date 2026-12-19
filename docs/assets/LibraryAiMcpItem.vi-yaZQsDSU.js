import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/LibraryAiMcpItem - Trình xử lý tài nguyên MCP cho gói đơn lẻ`}),`
`,c.jsx(n.h1,{id:`lớp-libraryaimcpitem`,children:`Lớp LibraryAiMcpItem`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LibraryAiMcpItem`}),` đại diện cho một phần tử gói riêng lẻ trong quá trình tạo tệp kê khai MCP toàn cầu và quản lý việc phát hiện cũng như đọc các tệp cấu hình `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra tệp cấu hình`}),` — Kiểm tra sự tồn tại của tệp `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),` trong thư mục gói mục tiêu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đọc dữ liệu an toàn`}),` — Đọc và xác thực mảng định nghĩa tài nguyên MCP.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ phân đoạn đường dẫn`}),` — Xử lý các phân đoạn đường dẫn để đảm bảo tương thích đa nền tảng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string[]`}),` — `,c.jsxs(n.em,{children:[`(tùy chọn, mặc định `,c.jsx(n.code,{children:`[]`}),`)`]}),` Các phân đoạn đường dẫn đến thư mục gói.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiMcpItem } from '@dxtmisha/scripts'

const item = new LibraryAiMcpItem(['packages', 'core'])
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`ismcp-boolean`,children:c.jsx(n.code,{children:`isMcp(): boolean`})}),`
`,c.jsxs(n.p,{children:[`Trả về `,c.jsx(n.code,{children:`true`}),` nếu tệp `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),` tồn tại trong thư mục gói.`]}),`
`,c.jsx(n.h3,{id:`make-recordstring-any--undefined`,children:c.jsx(n.code,{children:`make(): Record<string, any>[] | undefined`})}),`
`,c.jsxs(n.p,{children:[`Đọc và trả về danh sách định nghĩa tài nguyên MCP hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiMcpItem } from '@dxtmisha/scripts'

const item = new LibraryAiMcpItem(['packages', 'core'])

if (item.isMcp()) {
  const resources = item.make()
  console.log(resources)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};