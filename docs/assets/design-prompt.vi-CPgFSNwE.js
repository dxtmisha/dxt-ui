import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-prompt - Trình tạo Lời nhắc AI Hợp nhất`}),`
`,c.jsx(t.h1,{id:`dxt-prompt`,children:`dxt-prompt`}),`
`,c.jsxs(t.p,{children:[`Lệnh `,c.jsx(t.code,{children:`dxt-prompt`}),` tạo ra một tệp lời nhắc AI hợp nhất `,c.jsx(t.code,{children:`ai-prompt.md`}),` tại thư mục gốc của dự án. Tệp này đóng gói toàn bộ các hướng dẫn viết mã, quy tắc lớp BEM, tiêu chuẩn định dạng SCSS và hướng dẫn thành phần Vue nhằm cấu hình cho các trợ lý viết mã AI.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hướng dẫn Tập trung`}),`: Tích hợp toàn bộ các hướng dẫn chung và hướng dẫn riêng của từng thành phần vào trong một tệp duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động Quét Thư mục`}),`: Quét đệ quy các thư mục mô-đun được cấu hình để tìm kiếm các lời nhắc và định nghĩa cục bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nhất quán Quy tắc`}),`: Trộn các mẫu lời nhắc Markdown thô của Vue và cấu trúc viết mã chung để đảm bảo AI tuân theo các quy tắc kiến trúc nghiêm ngặt.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quét Thư mục`}),`: Tập lệnh quét các thư mục được xác định trong cấu hình dự án (ví dụ các mô-đun `,c.jsx(t.code,{children:`src/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thu thập Lời nhắc`}),`: Nó thu thập các mục lời nhắc và quy tắc hệ thống từ các tệp cục bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lắp ráp Ngữ cảnh`}),`: Nó kết hợp các hướng dẫn toàn cục, các chỉ thị đặc thù cho Vue và bất kỳ lệnh ưu tiên cao nào thành một mẫu hệ thống có cấu trúc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo Kết quả`}),`: Nó ghi kết quả biên dịch cuối cùng vào tệp `,c.jsx(t.code,{children:`ai-prompt.md`}),` ở thư mục gốc của dự án.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-sử-dụng`,children:`Cách sử dụng`}),`
`,c.jsxs(t.p,{children:[`Chạy trình tạo lời nhắc thông qua `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-prompt
`})}),`
`,c.jsxs(t.p,{children:[`Điều này sẽ tự động tạo mới hoặc cập nhật tệp `,c.jsx(t.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Để đồng thời tạo các tệp cấu hình MCP, hãy thêm tùy chọn `,c.jsx(t.code,{children:`--mcp`}),` (`,c.jsx(t.code,{children:`-m`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-prompt --mcp
`})}),`
`,c.jsxs(t.p,{children:[`Chạy `,c.jsx(t.code,{children:`npx dxt-prompt --help`}),` để in ra danh sách đầy đủ các tùy chọn khả dụng.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};