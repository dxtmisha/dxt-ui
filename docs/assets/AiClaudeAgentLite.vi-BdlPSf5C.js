import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiClaudeAgentLite - Lớp Claude Agent SDK Rút gọn`}),`
`,c.jsx(t.h1,{id:`lớp-aiclaudeagentlite`,children:`Lớp AiClaudeAgentLite`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`AiClaudeAgentLite`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiClaudeAgentLite`}),` là một triển khai gọn nhẹ của `,c.jsx(t.code,{children:`AiAbstract`}),` sử dụng `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` để tương tác với Claude trong `,c.jsx(t.strong,{children:`Chế độ Tác nhân`}),` (Agent Mode). Trong chế độ tác nhân, Claude có thể chạy các tác vụ bằng cách sử dụng vòng lặp gọi công cụ tương tác, quản lý môi trường cục bộ và thực hiện các chỉnh sửa tệp tin phức tạp.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vòng lặp Tác nhân`}),` — sử dụng vòng lặp tạo `,c.jsx(t.code,{children:`query`}),` tương tác từ Agent SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động Chấp nhận Chỉnh sửa`}),` — được cấu hình mặc định với `,c.jsx(t.code,{children:`permissionMode: 'acceptEdits'`}),` và `,c.jsx(t.code,{children:`allowDangerouslySkipPermissions: true`}),` để cho phép thao tác trực tiếp, tự động trên các tệp tin cục bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý Lỗi Tốt`}),` — bao bọc các vòng lặp thực thi trong các khối try-catch và báo cáo lỗi qua `,c.jsx(t.code,{children:`console.error`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AiClaudeAgentLite`}),` yêu cầu truyền thông tin xác thực thủ công thông qua constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — API key cho dịch vụ Anthropic.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — Định danh mô hình ban đầu.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const agent = new AiClaudeAgentLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`các-hook-triển-khai-nội-bộ`,children:`Các Hook Triển khai Nội bộ`}),`
`,c.jsxs(t.p,{children:[`Các phương thức protected này triển khai giao diện mở rộng được yêu cầu của `,c.jsx(t.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Thiết lập `,c.jsx(t.code,{children:`this.ai`}),` thành một đối tượng trống để đáp ứng hợp đồng khởi tạo cơ sở.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toImages(): any`}),` — Trả về một mảng trống `,c.jsx(t.code,{children:`[]`}),` (xử lý hình ảnh hiện đang bị bỏ qua hoặc ủy quyền trong chế độ tác nhân).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toContents(): any`}),` — Định dạng và nối các hướng dẫn văn bản `,c.jsx(t.code,{children:`contents`}),` đã tích lũy bằng cách sử dụng dòng trống đôi `,c.jsx(t.code,{children:`\\n\\n`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Điều phối trình tạo `,c.jsx(t.code,{children:`query`}),` của Agent SDK, lắng nghe các tin nhắn truyền trực tuyến, nắm bắt kết quả `,c.jsx(t.code,{children:`result`}),` thành công và trả về dưới dạng chuỗi văn bản.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};