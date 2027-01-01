import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiAntigravityCli - Google Antigravity AI tự động cấu hình qua CLI`}),`
`,c.jsx(n.h1,{id:`lớp-aiantigravitycli`,children:`Lớp AiAntigravityCli`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`AiAntigravityCli`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Triển khai cấp cao để tương tác với Google Antigravity AI thông qua giao diện dòng lệnh (`,c.jsx(n.code,{children:`agy`}),`). Lớp `,c.jsx(n.code,{children:`AiAntigravityCli`}),` mở rộng từ `,c.jsx(n.code,{children:`AiAntigravityCliLite`}),` và đơn giản hóa quy trình bằng cách tự động tải khóa API và mã định danh mô hình từ cấu hình dự án (`,c.jsx(n.code,{children:`getConfigAi()`}),`).`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Triển khai này yêu cầu tiện ích dòng lệnh `,c.jsx(n.code,{children:`agy`}),` đã được cài đặt và có thể truy cập trong biến môi trường PATH của hệ thống.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`đặc-điểm-nổi-bật`,children:`Đặc điểm nổi bật`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cấu hình tự động`}),` — không cần khởi tạo thủ công; các tham số được lấy trực tiếp từ cấu hình dự án (`,c.jsx(n.code,{children:`design.config.json`}),` / `,c.jsx(n.code,{children:`design.config.local.json`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thực thi CLI trực tiếp`}),` — gọi trực tiếp `,c.jsx(n.code,{children:`agy`}),` mà không qua vỏ hệ thống (shell) để thực thi an toàn và đáng tin cậy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý tệp tạm thời`}),` — tự động xử lý việc tạo và dọn dẹp các tệp lời nhắc tạm thời (`,c.jsx(n.code,{children:`ApiTmp`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết quả ngắn gọn`}),` — áp dụng cờ `,c.jsx(n.code,{children:`--yolo`}),` và chỉ thị xuất kết quả thuần túy mà không có hội thoại mở đầu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiAntigravityCli`}),` sẵn sàng sử dụng mà không cần bất kỳ tham số nào trong hàm dựng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiAntigravityCli()

// Tạo phản hồi bằng các cài đặt của dự án
const response = await ai.generate('Tạo giao diện TypeScript cho component.')
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`tạo-nội-dung`,children:`Tạo nội dung`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — (Kế thừa) Phân tích dữ liệu đầu vào, quản lý tệp tạm và thực thi lệnh CLI `,c.jsx(n.code,{children:`agy`}),` để nhận kết quả.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — (Kế thừa) Cho phép ghi đè khóa API theo cách thủ công khi cần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — (Kế thừa) Chuyển đổi mã định danh mô hình đang hoạt động.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xây-dựng-ngữ-cảnh`,children:`Xây dựng ngữ cảnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — (Kế thừa) Thiết lập tiền tố văn bản cố định (chỉ thị hệ thống).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — (Kế thừa) Thêm một phần văn bản vào yêu cầu tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — (Kế thừa) Xóa tiền tố lời nhắc cố định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — (Kế thừa) Xóa tất cả các phần văn bản đã tích lũy.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`giới-hạn`,children:`Giới hạn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ đa phương thức`}),` — triển khai CLI này hiện không hỗ trợ dữ liệu đầu vào là hình ảnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phụ thuộc hệ thống`}),` — yêu cầu công cụ dòng lệnh `,c.jsx(n.code,{children:`agy`}),` có sẵn trong biến môi trường PATH.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};