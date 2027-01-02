import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiGoogleCliLite - Google Gemini AI qua CLI`}),`
`,c.jsx(t.h1,{id:`lớp-aigoogleclilite`,children:`Lớp AiGoogleCliLite`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`AiGoogleCliLite`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Một triển khai chuyên biệt của lớp `,c.jsx(t.code,{children:`AiAbstract`}),` tương tác với Google Gemini AI thông qua giao diện dòng lệnh (CLI) của hệ thống. Cách tiếp cận này hữu ích trong các môi trường mà việc tích hợp trực tiếp SDK không được ưu tiên hoặc khi các công cụ CLI hiện có được tận dụng.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Triển khai này yêu cầu tiện ích CLI `,c.jsx(t.code,{children:`gemini`}),` phải được cài đặt và có thể truy cập được trong đường dẫn hệ thống.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quy trình làm việc qua CLI`}),` — thực hiện các yêu cầu bằng cách chạy trực tiếp CLI `,c.jsx(t.code,{children:`gemini`}),` với mảng đối số qua `,c.jsx(t.code,{children:`execFile`}),`, không qua shell hệ thống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý Lời nhắc Lớn`}),` — tự động tạo các tệp tạm thời để chuyển nội dung lời nhắc lớn cho CLI, tránh các giới hạn về độ dài dòng lệnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi Sạch sẽ`}),` — quản lý bộ lưu trữ tạm thời của riêng nó (`,c.jsx(t.code,{children:`./ai-tmp`}),`) và thực hiện dọn dẹp sau mỗi yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chế độ YOLO`}),` — thực thi các lệnh với các cờ đầu ra nghiêm ngặt để đảm bảo kết quả ngắn gọn và không có các nội dung thừa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Khởi tạo `,c.jsx(t.code,{children:`AiGoogleCliLite`}),` bằng mã API và mô hình dự định của bạn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — mã API Google AI của bạn (được chuyển đến CLI qua các biến môi trường).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — mã định danh mô hình cho Gemini CLI.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiGoogleCliLite('YOUR_API_KEY', 'gemini-1.5-flash')

// Tạo phản hồi
const response = await ai.generate('Kiểm tra đoạn mã này.')
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`tạo-generation`,children:`Tạo (Generation)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — phương thức chính để tương tác. Nó biên dịch ngữ cảnh vào các tệp tạm thời, thực thi lệnh CLI và trả về đầu ra đã được cắt tỉa.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — cập nhật mã API cho các cuộc gọi CLI tiếp theo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — chuyển đổi ID mô hình hoạt động.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xây-dựng-ngữ-cảnh`,children:`Xây dựng Ngữ cảnh`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — thiết lập tiền tố văn bản cố định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — thêm một phần văn bản vào lời nhắc tích lũy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — xóa tiền tố cố định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — xóa tất cả các phần văn bản đã tích lũy.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hạn-chế`,children:`Hạn chế`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hình ảnh`}),` — hiện tại, triển khai CLI không hỗ trợ truyền hình ảnh (`,c.jsx(t.code,{children:`addImage`}),` sẽ không có tác dụng đối với việc tạo).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Môi trường`}),` — dựa trên tính khả dụng của hàm `,c.jsx(t.code,{children:`execFile`}),` và hệ thống tệp cho lưu trữ tạm thời.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};