import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiOpenAiLite - Lớp OpenAI Rút gọn`}),`
`,c.jsx(n.h1,{id:`lớp-aiopenailite`,children:`Lớp AiOpenAiLite`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`AiOpenAiLite`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiOpenAiLite`}),` là một triển khai gọn nhẹ của `,c.jsx(n.code,{children:`AiAbstract`}),` bao bọc OpenAI SDK. Nó cung cấp hỗ trợ toàn diện cho việc tích lũy ngữ cảnh lời nhắc, chuyển đổi hình ảnh đa phương thức base64 và hoàn thành cuộc hội thoại (chat completion) mạnh mẽ.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ Hợp Đa Phương Thức`}),` — chuyển đổi hình ảnh tích lũy thành cấu trúc URL dữ liệu (`,c.jsx(n.code,{children:`data:mime;base64,data`}),`) theo yêu cầu của giao diện khối `,c.jsx(n.code,{children:`image_url`}),` của OpenAI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý Nội dung theo Cấu trúc`}),` — định dạng cả các văn bản thuần túy và khối hình ảnh thành một danh sách tải trọng người dùng thống nhất trước khi yêu cầu hoàn thành hội thoại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp SDK Tiêu chuẩn`}),` — gọi trực tiếp đến API endpoint `,c.jsx(n.code,{children:`chat.completions.create`}),` và xử lý kết quả trả về một cách an toàn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AiOpenAiLite`}),` yêu cầu truyền thông tin xác thực thủ công thông qua constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — API key cho dịch vụ OpenAI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — Định danh mô hình ban đầu (ví dụ: 'gpt-4o').`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiOpenAiLite(process.env.OPENAI_API_KEY, 'gpt-4o')
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`các-hook-triển-khai-nội-bộ`,children:`Các Hook Triển khai Nội bộ`}),`
`,c.jsxs(n.p,{children:[`Các phương thức protected này triển khai giao diện mở rộng được yêu cầu của `,c.jsx(n.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Khởi tạo thực thể client `,c.jsx(n.code,{children:`OpenAI`}),` bằng cách sử dụng key được cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toImages(): any`}),` — Chuyển đổi `,c.jsx(n.code,{children:`images`}),` đã tích lũy thành mảng cấu trúc `,c.jsx(n.code,{children:`{ type: 'image_url', image_url: { url: ... } }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toContents(): any`}),` — Chuyển đổi nội dung `,c.jsx(n.code,{children:`contents`}),` bổ sung đã tích lũy thành mảng cấu trúc `,c.jsx(n.code,{children:`{ type: 'text', text: content }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Thực hiện lệnh gọi API chat completions và trích xuất nội dung văn bản một cách an toàn từ lựa chọn phản hồi đầu tiên.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};