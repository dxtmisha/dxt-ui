import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiClaudeCli - Lớp Claude CLI`}),`
`,c.jsx(t.h1,{id:`lớp-aiclaudecli`,children:`Lớp AiClaudeCli`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`AiClaudeCli`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiClaudeCli`}),` là một triển khai cụ thể của `,c.jsx(t.code,{children:`AiClaudeCliLite`}),` tích hợp với các cấu hình môi trường của dự án. Nó tự động tải thông tin xác thực bằng cách sử dụng `,c.jsx(t.code,{children:`getConfigAi()`}),` để gọi Claude thông qua terminal shell.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cấu hình Tự động`}),` — tự động tải API key và mô hình từ môi trường dự án bằng cách sử dụng `,c.jsx(t.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo Phản hồi qua Shell`}),` — kế thừa cơ chế CLI runner của `,c.jsx(t.code,{children:`AiClaudeCliLite`}),` để thực thi các lệnh terminal.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiClaudeCli`}),` có thể được khởi tạo trực tiếp mà không cần tham số trong constructor vì nó tự động lấy thông tin xác thực từ môi trường.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiClaudeCli()

// Tạo văn bản thông qua CLI hệ thống
const response = await ai.generate('Viết thuật toán sắp xếp nhanh (quick sort) bằng TypeScript.')
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.p,{children:[`Lớp này không định nghĩa thêm phương thức public nào khác. Nó kế thừa tất cả các phương thức cấu hình và thực thi từ `,c.jsx(t.code,{children:`AiClaudeCliLite`}),` và `,c.jsx(t.code,{children:`AiAbstract`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};