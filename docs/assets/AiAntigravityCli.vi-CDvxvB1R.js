import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiAntigravityCli - Google Antigravity AI tự động cấu hình qua CLI`}),`
`,c.jsx(t.h1,{id:`lớp-aiantigravitycli`,children:`Lớp AiAntigravityCli`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`AiAntigravityCli`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Triển khai cấp cao để tương tác với Google Antigravity AI thông qua giao diện dòng lệnh (`,c.jsx(t.code,{children:`agy`}),`). Lớp `,c.jsx(t.code,{children:`AiAntigravityCli`}),` mở rộng từ `,c.jsx(t.code,{children:`AiAntigravityCliLite`}),` và đơn giản hóa quy trình bằng cách tự động tải khóa API và mã định danh mô hình từ cấu hình dự án (`,c.jsx(t.code,{children:`getConfigAi()`}),`).`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Triển khai này yêu cầu tiện ích dòng lệnh `,c.jsx(t.code,{children:`agy`}),` đã được cài đặt và có thể truy cập trong biến môi trường PATH của hệ thống.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`đặc-điểm-nổi-bật`,children:`Đặc điểm nổi bật`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cấu hình tự động`}),` — không cần khởi tạo thủ công; các tham số được lấy trực tiếp từ cấu hình dự án (`,c.jsx(t.code,{children:`design.config.json`}),` / `,c.jsx(t.code,{children:`design.config.local.json`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi CLI trực tiếp`}),` — gọi trực tiếp `,c.jsx(t.code,{children:`agy`}),` mà không qua vỏ hệ thống (shell) để thực thi an toàn và đáng tin cậy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý tệp tạm thời`}),` — tự động xử lý việc tạo và dọn dẹp các tệp lời nhắc tạm thời (`,c.jsx(t.code,{children:`ApiTmp`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kết quả ngắn gọn`}),` — áp dụng cờ `,c.jsx(t.code,{children:`--yolo`}),` và chỉ thị xuất kết quả thuần túy mà không có hội thoại mở đầu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiAntigravityCli`}),` sẵn sàng sử dụng mà không cần bất kỳ tham số nào trong hàm dựng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiAntigravityCli()

// Tạo phản hồi bằng các cài đặt của dự án
const response = await ai.generate('Tạo giao diện TypeScript cho component.')
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`tạo-nội-dung`,children:`Tạo nội dung`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — (Kế thừa) Phân tích dữ liệu đầu vào, quản lý tệp tạm và thực thi lệnh CLI `,c.jsx(t.code,{children:`agy`}),` để nhận kết quả.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — (Kế thừa) Cho phép ghi đè khóa API theo cách thủ công khi cần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — (Kế thừa) Chuyển đổi mã định danh mô hình đang hoạt động.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xây-dựng-ngữ-cảnh`,children:`Xây dựng ngữ cảnh`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — (Kế thừa) Thiết lập tiền tố văn bản cố định (chỉ thị hệ thống).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — (Kế thừa) Thêm một phần văn bản vào yêu cầu tích lũy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — (Kế thừa) Xóa tiền tố lời nhắc cố định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — (Kế thừa) Xóa tất cả các phần văn bản đã tích lũy.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`giới-hạn`,children:`Giới hạn`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ đa phương thức`}),` — triển khai CLI này hiện không hỗ trợ dữ liệu đầu vào là hình ảnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phụ thuộc hệ thống`}),` — yêu cầu công cụ dòng lệnh `,c.jsx(t.code,{children:`agy`}),` có sẵn trong biến môi trường PATH.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};