import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-types-save - Lưu Định nghĩa Kiểu cho AI`}),`
`,c.jsx(n.h1,{id:`dxt-types-save`,children:`dxt-types-save`}),`
`,c.jsxs(n.p,{children:[`Lệnh `,c.jsx(n.code,{children:`dxt-types-save`}),` biên dịch và lưu các định nghĩa kiểu TypeScript được tối ưu hóa cho AI từ danh sách các tệp đã xử lý trước đó mà không cần gọi lại các mô hình AI. Nó tạo ra các định nghĩa kiểu nhanh chóng, kiểm tra xem hướng dẫn cho nhà phát triển đã tồn tại chưa và biên dịch tài nguyên máy chủ MCP.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu Ngoại Tuyến Nhanh Chóng`}),`: Kết hợp các khai báo đã xử lý từ thư mục `,c.jsx(n.code,{children:`ai-types-list`}),` mà không tốn mã thông báo (token) hoặc gửi yêu cầu mạng tới API AI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khôi Phục Mô Tả Từ Bộ Nhớ Đệm`}),`: Luôn lấy nội dung cho `,c.jsx(n.code,{children:`ai-description.md`}),` từ `,c.jsx(n.code,{children:`ai-types-list/ai-description.md`}),` mà không gọi AI; nếu tệp đệm chưa tồn tại, chạy sinh nội dung bằng AI (nếu đã cấu hình).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Biên Dịch Tài Nguyên MCP`}),`: Chuẩn bị tài nguyên và siêu dữ liệu giao thức MCP (Model Context Protocol).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đọc Danh Sách Đã Xử Lý`}),`: Quét thư mục `,c.jsx(n.code,{children:`ai-types-list`}),` để lấy các định nghĩa kiểu đã chuẩn bị sẵn.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tập Hợp `,c.jsx(n.code,{children:`ai-types.md`})]}),`: Ghép nối và lưu tài liệu tham khảo kiểu TypeScript hoàn chỉnh được tối ưu hóa cho AI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đảm Bảo Mô Tả`}),`: Khôi phục `,c.jsx(n.code,{children:`ai-description.md`}),` từ `,c.jsx(n.code,{children:`ai-types-list/ai-description.md`}),` nếu có trong bộ nhớ đệm, hoặc tạo bằng AI nếu tệp đệm bị thiếu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo Cấu Hình MCP`}),`: Biên dịch tài nguyên MCP thông qua `,c.jsx(n.code,{children:`DesignTypesMcp`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-sử-dụng`,children:`Cách sử dụng`}),`
`,c.jsxs(n.p,{children:[`Chạy trình lưu kiểu thông qua `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--prompts`}),` (`,c.jsx(n.code,{children:`-p`}),`) (Tùy chọn): Thư mục đầu vào chứa các tệp prompt. Mặc định là `,c.jsx(n.code,{children:`ai-resources`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--dir`}),` (`,c.jsx(n.code,{children:`-d`}),`) (Tùy chọn): Thư mục đầu vào chứa các tệp khai báo. Mặc định là thư mục biên dịch tạm thời (`,c.jsx(n.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--dist`}),` (Tùy chọn): Thư mục đầu ra chứa các tệp JavaScript đã biên dịch. Mặc định là `,c.jsx(n.code,{children:`dist`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Chạy `,c.jsx(n.code,{children:`npx dxt-types-save --help`}),` để in ra danh sách đầy đủ các tùy chọn khả dụng.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};