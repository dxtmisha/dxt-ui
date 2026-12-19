import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/AiClaudeAgent - Lớp Dịch vụ Claude Agent SDK`}),`
`,c.jsx(n.h1,{id:`lớp-aiclaudeagent`,children:`Lớp AiClaudeAgent`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiClaudeAgent`}),` là một triển khai cụ thể của `,c.jsx(n.code,{children:`AiClaudeAgentLite`}),` tích hợp với các cấu hình môi trường của dự án. Nó tự động tải các cấu hình và API key bằng cách sử dụng `,c.jsx(n.code,{children:`getConfigAi()`}),` để khởi tạo Claude trong chế độ tác nhân (agent mode).`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cấu hình Tự động`}),` — tự động tải API key và mô hình mặc định bằng cách sử dụng `,c.jsx(n.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kế thừa các Tính năng Tác nhân`}),` — hỗ trợ tất cả các tính năng của `,c.jsx(n.code,{children:`AiClaudeAgentLite`}),`, bao gồm thực thi truy vấn thông qua Agent SDK, xử lý luồng tin nhắn và chế độ quyền cho phép chỉnh sửa tệp tin.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiClaudeAgent`}),` có thể được khởi tạo trực tiếp mà không cần tham số trong constructor vì nó tự động lấy thông tin xác thực từ môi trường.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiClaudeAgent } from '@dxtmisha/scripts'

const agent = new AiClaudeAgent()

// Tích lũy hướng dẫn/nội dung
agent.addContent('Đảm bảo tất cả các tệp phụ trợ đều nằm trong thư mục utils.')

// Chạy truy vấn trong chế độ tác nhân
const response = await agent.generate('Tối ưu hóa các hàm định dạng bên trong helper.ts.')
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.p,{children:[`Lớp này không định nghĩa thêm phương thức public nào khác. Nó kế thừa tất cả các phương thức cấu hình và thực thi từ `,c.jsx(n.code,{children:`AiClaudeAgentLite`}),` và `,c.jsx(n.code,{children:`AiAbstract`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};