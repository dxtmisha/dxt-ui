import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/AiAntigravityCliLite - Lớp Google Antigravity AI CLI tinh gọn`}),`
`,c.jsx(n.h1,{id:`lớp-aiantigravityclilite`,children:`Lớp AiAntigravityCliLite`}),`
`,c.jsxs(n.p,{children:[`Triển khai tinh gọn chuyên biệt của `,c.jsx(n.code,{children:`AiAbstract`}),` để tương tác với Google Antigravity AI thông qua tiện ích dòng lệnh (`,c.jsx(n.code,{children:`agy`}),`).`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Triển khai này yêu cầu tiện ích `,c.jsx(n.code,{children:`agy`}),` CLI được cài đặt và có thể truy cập trong biến môi trường PATH của hệ thống.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`đặc-điểm-nổi-bật`,children:`Đặc điểm nổi bật`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thực thi CLI trực tiếp`}),` — thực hiện các yêu cầu thông qua `,c.jsx(n.code,{children:`execFile`}),` (`,c.jsx(n.code,{children:`node:child_process`}),`) mà không cần vỏ hệ thống trung gian.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý ngữ cảnh lớn`}),` — ghi dữ liệu lời nhắc lớn vào các tệp tạm thời bằng `,c.jsx(n.code,{children:`ApiTmp`}),`, vượt qua giới hạn độ dài tham số dòng lệnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động dọn dẹp tài nguyên`}),` — đảm bảo các tệp lời nhắc tạm thời được xóa ngay sau khi nhận kết quả hoặc khi gặp lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chế độ YOLO`}),` — tự động áp dụng cờ `,c.jsx(n.code,{children:`--yolo`}),` và chỉ thị xuất mã nguồn trực tiếp mà không có hội thoại mở đầu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Khởi tạo `,c.jsx(n.code,{children:`AiAntigravityCliLite`}),` bằng cách truyền khóa API, mã mô hình và cấu hình tùy chọn qua hàm dựng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — Khóa API (được truyền vào tiến trình CLI qua biến môi trường).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — Mã định danh mô hình cho Antigravity CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config?: Record<string, any>`}),` — Bản ghi cấu hình tùy chọn.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiAntigravityCliLite } from '@dxtmisha/scripts'

const ai = new AiAntigravityCliLite('KHOA_API_CUA_BAN', 'gemini-3.7-flash')

// Tạo phản hồi
const response = await ai.generate('Phân tích kiến trúc của gói.')
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`tạo-nội-dung`,children:`Tạo nội dung`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — Phương thức thực thi chính. Biên dịch ngữ cảnh tích lũy vào các tệp tạm, chạy lệnh `,c.jsx(n.code,{children:`agy`}),` và trả về kết quả.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — Cập nhật khóa API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — Chuyển đổi mã định danh mô hình đang hoạt động.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xây-dựng-ngữ-cảnh`,children:`Xây dựng ngữ cảnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — Thiết lập tiền tố lời nhắc hệ thống cố định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — Thêm một đoạn văn bản vào ngữ cảnh tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — Xóa tiền tố lời nhắc cố định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — Xóa tất cả các phần văn bản đã tích lũy.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`giới-hạn`,children:`Giới hạn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hình ảnh`}),` — các tệp hình ảnh đính kèm hiện bị bỏ qua trong chế độ thực thi CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Môi trường`}),` — yêu cầu tệp thực thi `,c.jsx(n.code,{children:`agy`}),` có trong PATH của hệ thống.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};