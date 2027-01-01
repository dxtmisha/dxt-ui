import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiGoogleCli - Google Gemini AI tự động cấu hình qua CLI`}),`
`,c.jsx(n.h1,{id:`lớp-aigooglecli`,children:`Lớp AiGoogleCli`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`AiGoogleCli`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Một triển khai cấp cao để tương tác với Google Gemini AI thông qua giao diện dòng lệnh (CLI) của hệ thống. Lớp `,c.jsx(n.code,{children:`AiGoogleCli`}),` mở rộng từ `,c.jsx(n.code,{children:`AiGoogleCliLite`}),` và đơn giản hóa quy trình bằng cách tự động tải mã API và mã định danh mô hình được yêu cầu từ cấu hình của dự án (`,c.jsx(n.code,{children:`getConfigAi()`}),`).`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Triển khai này yêu cầu tiện ích CLI `,c.jsx(n.code,{children:`gemini`}),` phải được cài đặt và có thể truy cập được trong đường dẫn hệ thống.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cấu hình Tự động`}),` — không cần khởi tạo thủ công mã khoá hoặc mô hình; nó lấy mọi thứ từ môi trường dự án.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thực thi dựa trên CLI`}),` — tận dụng các lệnh shell để thực hiện các yêu cầu AI, phù hợp cho các môi trường xây dựng cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý Tệp Tạm thời`}),` — tự động xử lý việc tạo và dọn dẹp các tệp lời nhắc tạm thời (`,c.jsx(n.code,{children:`./ai-tmp`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phản hồi Ngắn gọn`}),` — sử dụng các cờ CLI được tối ưu hóa để đảm bảo AI trả về câu trả lời trực tiếp mà không có phần dẫn dắt rườm rà.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiGoogleCli`}),` đã sẵn sàng để sử dụng mà không cần bất kỳ đối số hàm khởi tạo nào.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiGoogleCli()

// Tạo phản hồi bằng các cài đặt được xác định trong dự án
const response = await ai.generate('Tóm tắt các thay đổi trong dự án.')
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`tạo-generation`,children:`Tạo (Generation)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — (Kế thừa) Phân tích đầu vào, quản lý các tệp tạm thời và thực thi lệnh CLI để lấy phản hồi.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — (Kế thừa) Ghi đè mã API thủ công nếu cần thiết.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — (Kế thừa) Chuyển đổi sang ID mô hình khác.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xây-dựng-ngữ-cảnh`,children:`Xây dựng Ngữ cảnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — (Kế thừa) Thiết lập tiền tố văn bản cố định cho các hướng dẫn hệ thống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — (Kế thừa) Thêm một phần văn bản vào yêu cầu tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — (Kế thừa) Xóa tiền tố cố định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — (Kế thừa) Xóa tất cả các phần văn bản đã tích lũy.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hạn-chế`,children:`Hạn chế`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ Đa phương thức`}),` — giống như lớp cơ sở của nó, triển khai này hiện không hỗ trợ đầu vào hình ảnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phụ thuộc Hệ thống`}),` — yêu cầu công cụ CLI `,c.jsx(n.code,{children:`gemini`}),` và các quyền hệ thống tệp phù hợp cho dữ liệu tạm thời.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};