import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-types-save - Lưu Định nghĩa Kiểu cho AI`}),`
`,c.jsx(t.h1,{id:`dxt-types-save`,children:`dxt-types-save`}),`
`,c.jsxs(t.p,{children:[`Lệnh `,c.jsx(t.code,{children:`dxt-types-save`}),` biên dịch và lưu các định nghĩa kiểu TypeScript được tối ưu hóa cho AI từ danh sách các tệp đã xử lý trước đó mà không cần gọi lại các mô hình AI. Nó tạo ra các định nghĩa kiểu nhanh chóng, kiểm tra xem hướng dẫn cho nhà phát triển đã tồn tại chưa và biên dịch tài nguyên máy chủ MCP.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu Ngoại Tuyến Nhanh Chóng`}),`: Kết hợp các khai báo đã xử lý từ thư mục `,c.jsx(t.code,{children:`ai-types-list`}),` mà không tốn mã thông báo (token) hoặc gửi yêu cầu mạng tới API AI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khôi Phục Mô Tả Từ Bộ Nhớ Đệm`}),`: Luôn lấy nội dung cho `,c.jsx(t.code,{children:`ai-description.md`}),` từ `,c.jsx(t.code,{children:`ai-types-list/ai-description.md`}),` mà không gọi AI; nếu tệp đệm chưa tồn tại, chạy sinh nội dung bằng AI (nếu đã cấu hình).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Biên Dịch Tài Nguyên MCP`}),`: Chuẩn bị tài nguyên và siêu dữ liệu giao thức MCP (Model Context Protocol).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đọc Danh Sách Đã Xử Lý`}),`: Quét thư mục `,c.jsx(t.code,{children:`ai-types-list`}),` để lấy các định nghĩa kiểu đã chuẩn bị sẵn.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tập Hợp `,c.jsx(t.code,{children:`ai-types.md`})]}),`: Ghép nối và lưu tài liệu tham khảo kiểu TypeScript hoàn chỉnh được tối ưu hóa cho AI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đảm Bảo Mô Tả`}),`: Khôi phục `,c.jsx(t.code,{children:`ai-description.md`}),` từ `,c.jsx(t.code,{children:`ai-types-list/ai-description.md`}),` nếu có trong bộ nhớ đệm, hoặc tạo bằng AI nếu tệp đệm bị thiếu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo Cấu Hình MCP`}),`: Biên dịch tài nguyên MCP thông qua `,c.jsx(t.code,{children:`DesignTypesMcp`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-sử-dụng`,children:`Cách sử dụng`}),`
`,c.jsxs(t.p,{children:[`Chạy trình lưu kiểu thông qua `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--prompts`}),` (`,c.jsx(t.code,{children:`-p`}),`) (Tùy chọn): Thư mục đầu vào chứa các tệp prompt. Mặc định là `,c.jsx(t.code,{children:`ai-resources`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--dir`}),` (`,c.jsx(t.code,{children:`-d`}),`) (Tùy chọn): Thư mục đầu vào chứa các tệp khai báo. Mặc định là thư mục biên dịch tạm thời (`,c.jsx(t.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--dist`}),` (Tùy chọn): Thư mục đầu ra chứa các tệp JavaScript đã biên dịch. Mặc định là `,c.jsx(t.code,{children:`dist`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Chạy `,c.jsx(t.code,{children:`npx dxt-types-save --help`}),` để in ra danh sách đầy đủ các tùy chọn khả dụng.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};