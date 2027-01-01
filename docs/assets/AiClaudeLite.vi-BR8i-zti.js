import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiClaudeLite - Lớp Claude AI Cơ bản Rút gọn`}),`
`,c.jsx(n.h1,{id:`lớp-aiclaudelite`,children:`Lớp AiClaudeLite`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`AiClaudeLite`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiClaudeLite`}),` là một triển khai gọn nhẹ của `,c.jsx(n.code,{children:`AiAbstract`}),` bao bọc Anthropic SDK. Nó cung cấp hỗ trợ cho việc tích lũy ngữ cảnh lời nhắc, đầu vào đa phương thức (hình ảnh) và tạo văn bản mạnh mẽ bằng các mô hình Claude.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ Đa phương thức`}),` — chuyển đổi hình ảnh tích lũy sang định dạng base64 được yêu cầu bởi Anthropic cho các khối nội dung hình ảnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý Nội dung theo Cấu trúc`}),` — định dạng cả văn bản thường và hình ảnh base64 thành nội dung tin nhắn có cấu trúc trước khi thực hiện cuộc gọi yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trích xuất Văn bản`}),` — phân tích mảng khối nội dung trong phản hồi của Anthropic và nối các khối văn bản để trả về kết quả là một chuỗi văn bản sạch.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AiClaudeLite`}),` yêu cầu truyền thông tin xác thực thủ công thông qua constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — API key cho dịch vụ Anthropic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — Định danh mô hình ban đầu (ví dụ: 'claude-3-5-sonnet-20241022').`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiClaudeLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`các-hook-triển-khai-nội-bộ`,children:`Các Hook Triển khai Nội bộ`}),`
`,c.jsxs(n.p,{children:[`Các phương thức protected này triển khai giao diện mở rộng được yêu cầu của `,c.jsx(n.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Khởi tạo thực thể client `,c.jsx(n.code,{children:`Anthropic`}),` bằng cách sử dụng key được cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toImages(): any`}),` — Chuyển đổi `,c.jsx(n.code,{children:`images`}),` đã tích lũy thành mảng cấu trúc `,c.jsx(n.code,{children:`{ type: 'image', source: { ... } }`}),` dành cho Claude.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toContents(): any`}),` — Chuyển đổi nội dung văn bản `,c.jsx(n.code,{children:`contents`}),` bổ sung đã tích lũy thành mảng cấu trúc `,c.jsx(n.code,{children:`{ type: 'text', text: content }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Thực hiện lệnh gọi API `,c.jsx(n.code,{children:`messages.create`}),`, truyền tất cả các khối đã định dạng và phân tích cú pháp phản hồi văn bản.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};