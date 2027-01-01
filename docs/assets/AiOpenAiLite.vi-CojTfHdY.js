import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiOpenAiLite - Lớp OpenAI Rút gọn`}),`
`,c.jsx(t.h1,{id:`lớp-aiopenailite`,children:`Lớp AiOpenAiLite`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`AiOpenAiLite`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiOpenAiLite`}),` là một triển khai gọn nhẹ của `,c.jsx(t.code,{children:`AiAbstract`}),` bao bọc OpenAI SDK. Nó cung cấp hỗ trợ toàn diện cho việc tích lũy ngữ cảnh lời nhắc, chuyển đổi hình ảnh đa phương thức base64 và hoàn thành cuộc hội thoại (chat completion) mạnh mẽ.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ Hợp Đa Phương Thức`}),` — chuyển đổi hình ảnh tích lũy thành cấu trúc URL dữ liệu (`,c.jsx(t.code,{children:`data:mime;base64,data`}),`) theo yêu cầu của giao diện khối `,c.jsx(t.code,{children:`image_url`}),` của OpenAI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý Nội dung theo Cấu trúc`}),` — định dạng cả các văn bản thuần túy và khối hình ảnh thành một danh sách tải trọng người dùng thống nhất trước khi yêu cầu hoàn thành hội thoại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp SDK Tiêu chuẩn`}),` — gọi trực tiếp đến API endpoint `,c.jsx(t.code,{children:`chat.completions.create`}),` và xử lý kết quả trả về một cách an toàn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AiOpenAiLite`}),` yêu cầu truyền thông tin xác thực thủ công thông qua constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — API key cho dịch vụ OpenAI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — Định danh mô hình ban đầu (ví dụ: 'gpt-4o').`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiOpenAiLite(process.env.OPENAI_API_KEY, 'gpt-4o')
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`các-hook-triển-khai-nội-bộ`,children:`Các Hook Triển khai Nội bộ`}),`
`,c.jsxs(t.p,{children:[`Các phương thức protected này triển khai giao diện mở rộng được yêu cầu của `,c.jsx(t.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Khởi tạo thực thể client `,c.jsx(t.code,{children:`OpenAI`}),` bằng cách sử dụng key được cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toImages(): any`}),` — Chuyển đổi `,c.jsx(t.code,{children:`images`}),` đã tích lũy thành mảng cấu trúc `,c.jsx(t.code,{children:`{ type: 'image_url', image_url: { url: ... } }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toContents(): any`}),` — Chuyển đổi nội dung `,c.jsx(t.code,{children:`contents`}),` bổ sung đã tích lũy thành mảng cấu trúc `,c.jsx(t.code,{children:`{ type: 'text', text: content }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Thực hiện lệnh gọi API chat completions và trích xuất nội dung văn bản một cách an toàn từ lựa chọn phản hồi đầu tiên.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};