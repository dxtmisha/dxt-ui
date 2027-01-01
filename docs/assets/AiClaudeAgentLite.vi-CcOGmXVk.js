import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiClaudeAgentLite - Lớp Claude Agent SDK Rút gọn`}),`
`,c.jsx(n.h1,{id:`lớp-aiclaudeagentlite`,children:`Lớp AiClaudeAgentLite`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`AiClaudeAgentLite`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiClaudeAgentLite`}),` là một triển khai gọn nhẹ của `,c.jsx(n.code,{children:`AiAbstract`}),` sử dụng `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` để tương tác với Claude trong `,c.jsx(n.strong,{children:`Chế độ Tác nhân`}),` (Agent Mode). Trong chế độ tác nhân, Claude có thể chạy các tác vụ bằng cách sử dụng vòng lặp gọi công cụ tương tác, quản lý môi trường cục bộ và thực hiện các chỉnh sửa tệp tin phức tạp.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vòng lặp Tác nhân`}),` — sử dụng vòng lặp tạo `,c.jsx(n.code,{children:`query`}),` tương tác từ Agent SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động Chấp nhận Chỉnh sửa`}),` — được cấu hình mặc định với `,c.jsx(n.code,{children:`permissionMode: 'acceptEdits'`}),` và `,c.jsx(n.code,{children:`allowDangerouslySkipPermissions: true`}),` để cho phép thao tác trực tiếp, tự động trên các tệp tin cục bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý Lỗi Tốt`}),` — bao bọc các vòng lặp thực thi trong các khối try-catch và báo cáo lỗi qua `,c.jsx(n.code,{children:`console.error`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AiClaudeAgentLite`}),` yêu cầu truyền thông tin xác thực thủ công thông qua constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — API key cho dịch vụ Anthropic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — Định danh mô hình ban đầu.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const agent = new AiClaudeAgentLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`các-hook-triển-khai-nội-bộ`,children:`Các Hook Triển khai Nội bộ`}),`
`,c.jsxs(n.p,{children:[`Các phương thức protected này triển khai giao diện mở rộng được yêu cầu của `,c.jsx(n.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Thiết lập `,c.jsx(n.code,{children:`this.ai`}),` thành một đối tượng trống để đáp ứng hợp đồng khởi tạo cơ sở.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toImages(): any`}),` — Trả về một mảng trống `,c.jsx(n.code,{children:`[]`}),` (xử lý hình ảnh hiện đang bị bỏ qua hoặc ủy quyền trong chế độ tác nhân).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toContents(): any`}),` — Định dạng và nối các hướng dẫn văn bản `,c.jsx(n.code,{children:`contents`}),` đã tích lũy bằng cách sử dụng dòng trống đôi `,c.jsx(n.code,{children:`\\n\\n`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Điều phối trình tạo `,c.jsx(n.code,{children:`query`}),` của Agent SDK, lắng nghe các tin nhắn truyền trực tuyến, nắm bắt kết quả `,c.jsx(n.code,{children:`result`}),` thành công và trả về dưới dạng chuỗi văn bản.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};