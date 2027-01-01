import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiAntigravityCliLite - Lớp Google Antigravity AI CLI tinh gọn`}),`
`,c.jsx(t.h1,{id:`lớp-aiantigravityclilite`,children:`Lớp AiAntigravityCliLite`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`AiAntigravityCliLite`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Triển khai tinh gọn chuyên biệt của `,c.jsx(t.code,{children:`AiAbstract`}),` để tương tác với Google Antigravity AI thông qua tiện ích dòng lệnh (`,c.jsx(t.code,{children:`agy`}),`).`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Triển khai này yêu cầu tiện ích `,c.jsx(t.code,{children:`agy`}),` CLI được cài đặt và có thể truy cập trong biến môi trường PATH của hệ thống.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`đặc-điểm-nổi-bật`,children:`Đặc điểm nổi bật`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi CLI trực tiếp`}),` — thực hiện các yêu cầu thông qua `,c.jsx(t.code,{children:`execFile`}),` (`,c.jsx(t.code,{children:`node:child_process`}),`) mà không cần vỏ hệ thống trung gian.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý ngữ cảnh lớn`}),` — ghi dữ liệu lời nhắc lớn vào các tệp tạm thời bằng `,c.jsx(t.code,{children:`ApiTmp`}),`, vượt qua giới hạn độ dài tham số dòng lệnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động dọn dẹp tài nguyên`}),` — đảm bảo các tệp lời nhắc tạm thời được xóa ngay sau khi nhận kết quả hoặc khi gặp lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chế độ YOLO`}),` — tự động áp dụng cờ `,c.jsx(t.code,{children:`--yolo`}),` và chỉ thị xuất mã nguồn trực tiếp mà không có hội thoại mở đầu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Khởi tạo `,c.jsx(t.code,{children:`AiAntigravityCliLite`}),` bằng cách truyền khóa API, mã mô hình và cấu hình tùy chọn qua hàm dựng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — Khóa API (được truyền vào tiến trình CLI qua biến môi trường).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — Mã định danh mô hình cho Antigravity CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config?: Record<string, any>`}),` — Bản ghi cấu hình tùy chọn.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiAntigravityCliLite('KHOA_API_CUA_BAN', 'gemini-3.7-flash')

// Tạo phản hồi
const response = await ai.generate('Phân tích kiến trúc của gói.')
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`tạo-nội-dung`,children:`Tạo nội dung`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — Phương thức thực thi chính. Biên dịch ngữ cảnh tích lũy vào các tệp tạm, chạy lệnh `,c.jsx(t.code,{children:`agy`}),` và trả về kết quả.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — Cập nhật khóa API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — Chuyển đổi mã định danh mô hình đang hoạt động.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xây-dựng-ngữ-cảnh`,children:`Xây dựng ngữ cảnh`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — Thiết lập tiền tố lời nhắc hệ thống cố định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — Thêm một đoạn văn bản vào ngữ cảnh tích lũy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — Xóa tiền tố lời nhắc cố định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — Xóa tất cả các phần văn bản đã tích lũy.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`giới-hạn`,children:`Giới hạn`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hình ảnh`}),` — các tệp hình ảnh đính kèm hiện bị bỏ qua trong chế độ thực thi CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Môi trường`}),` — yêu cầu tệp thực thi `,c.jsx(t.code,{children:`agy`}),` có trong PATH của hệ thống.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};