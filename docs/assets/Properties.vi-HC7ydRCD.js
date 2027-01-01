import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/Properties - Bộ điều phối Token thiết kế`}),`
`,c.jsx(t.h1,{id:`lớp-properties`,children:`Lớp Properties`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`Properties`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`Properties`}),` là công cụ xử lý cốt lõi của cơ sở hạ tầng token trong hệ thống thiết kế. Nó đóng vai trò là bộ điều phối trung tâm để phối hợp việc tải, hợp nhất cấu trúc và biến đổi đệ quy các định nghĩa thuộc tính thô thành trạng thái cuối cùng đã được phân giải. Bằng cách trừu tượng hóa sự phức tạp của hàng chục quy tắc biến đổi chuyên biệt, nó cung cấp một "nguồn sự thật" ổn định cho tất cả các thành phần và công cụ xây dựng.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quy trình xử lý đa giai đoạn`}),` — Thực thi các bộ biến đổi chuyên biệt để thay thế, sao chép, kéo và liên kết các token thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất cấu trúc`}),` — Phân giải và hợp nhất một cách thông minh các cài đặt, giá trị mặc định toàn cầu và các ghi đè (overrides) dành riêng cho thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý bộ nhớ đệm tăng dần`}),` — Sử dụng `,c.jsx(t.code,{children:`PropertiesCache`}),` để lưu trữ kết quả đã xử lý, cải thiện đáng kể hiệu suất xây dựng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tổng hợp SCSS`}),` — Biên dịch các token đã phân giải thành định dạng SCSS có cấu trúc để sử dụng trực tiếp trong các lớp tạo kiểu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Siêu dữ liệu tối ưu cho AI`}),` — Chuẩn bị các cấu trúc thuộc tính dễ dàng tiêu thụ bởi các công cụ tài liệu và trình tạo dựa trên AI.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Khởi tạo bộ điều phối để bắt đầu xử lý ngay lập tức các token được định nghĩa trong cấu hình dự án.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const engine = new Properties()
const tokens = engine.get() // Trả về PropertiesItems đã được xử lý đầy đủ
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`truy-cập-dữ-liệu`,children:`Truy cập dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): PropertiesItems`}),` — Trả về container cốt lõi chứa tất cả các token thiết kế đã xử lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getScss(): string`}),` — Trả về biểu diễn SCSS đã biên dịch của bộ token hiện tại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`quy-trình-xử-lý-token-the-token-processing-pipeline`,children:`Quy trình xử lý Token (The Token Processing Pipeline)`}),`
`,c.jsxs(t.p,{children:[`Khi được khởi tạo, `,c.jsx(t.code,{children:`Properties`}),` điều phối một luồng biến đổi đa lớp toàn diện:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thu thập nguồn`}),`: Nó đọc và hợp nhất dữ liệu thô từ `,c.jsx(t.code,{children:`PropertiesSettings`}),`, `,c.jsx(t.code,{children:`PropertiesMain`}),` và các tệp JSON bên ngoài.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa cơ bản`}),`: Kích hoạt các biến đổi nền tảng:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thay thế (Replacement)`}),`: Phân giải các mẫu alias.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải bảng màu (Palette Resolution)`}),`: Tiêm các giá trị bảng màu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sao chép & Tổng hợp thuộc tính con`}),`: Xử lý các bản sao thuộc tính phức tạp.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Biến đổi nâng cao`}),`: Thực thi logic cấp cao cho:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải thành phần`}),`: Ánh xạ các thuộc tính vào các cấu trúc thành phần cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ánh xạ Trạng thái & Lớp (State & Class Mapping)`}),`: Tạo siêu dữ liệu cho các trạng thái UI (hover, active) và các lớp BEM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tổng hợp Media & Animation`}),`: Phân giải các điểm dừng (breakpoints) phản hồi và các token chuyển động.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tối ưu hóa & Làm sạch`}),`: Sắp xếp các thuộc tính, xử lý các bản trùng lặp và loại bỏ các nút trống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu trữ`}),`: Kết quả cuối cùng được lưu vào `,c.jsx(t.code,{children:`PropertiesCache`}),` bằng một mã hash duy nhất dựa trên cấu hình thiết kế hiện tại.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};