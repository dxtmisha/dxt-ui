import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-types - Trình tạo Định nghĩa Kiểu cho AI`}),`
`,c.jsx(t.h1,{id:`dxt-types`,children:`dxt-types`}),`
`,c.jsxs(t.p,{children:[`Lệnh `,c.jsx(t.code,{children:`dxt-types`}),` biên dịch, làm sạch và nén các tệp khai báo TypeScript (`,c.jsx(t.code,{children:`.d.ts`}),`) thành các định nghĩa kiểu được tối ưu hóa cho AI. Nó lọc bỏ các chi tiết triển khai nội bộ và sử dụng AI để tạo hướng dẫn cho nhà phát triển.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý Khai báo`}),`: Thu thập đệ quy các tệp `,c.jsx(t.code,{children:`.d.ts`}),` từ các thư mục đầu ra của quá trình biên dịch (ví dụ: `,c.jsx(t.code,{children:`dist/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lọc Đóng gói`}),`: Tự động loại bỏ các thành viên private, protected và các thành viên không được xuất để chỉ giữ lại giao diện API công khai.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tối ưu hóa AI`}),`: Sử dụng mô hình AI để làm sạch các bình luận và tạo ra một tệp `,c.jsx(t.code,{children:`ai-types.md`}),` nhỏ gọn, tiết kiệm mã thông báo (token).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo Hướng dẫn Phát triển`}),`: Tự động nhắc AI dự thảo một bản tóm tắt có cấu trúc về các tính năng thư viện và lưu vào tệp `,c.jsx(t.code,{children:`ai-developer.md`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quét Khai báo`}),`: Tập lệnh duyệt qua thư mục bản dựng đích để tìm các tệp khai báo `,c.jsx(t.code,{children:`.d.ts`}),`, bỏ qua các tệp thành phần Vue và tệp wiki.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất Mã`}),`: Kết hợp tất cả các tệp phù hợp thành một văn bản duy nhất trong bộ nhớ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Làm sạch bằng AI`}),`: Gửi văn bản tới AI để loại bỏ các bình luận/nhập (imports) nội bộ, lọc bỏ các chi tiết private và nén mã nguồn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu trữ Kiểu`}),`: Lưu danh sách kiểu đã được làm sạch vào tệp `,c.jsx(t.code,{children:`ai-types.md`}),` cùng với các hướng dẫn về xuất bản gói.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo Tài liệu Hướng dẫn`}),`: Yêu cầu AI tạo một bản tóm tắt kỹ thuật của thư viện và ghi vào tệp `,c.jsx(t.code,{children:`ai-developer.md`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-sử-dụng`,children:`Cách sử dụng`}),`
`,c.jsxs(t.p,{children:[`Chạy trình biên dịch kiểu thông qua `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--prompts`}),` (`,c.jsx(t.code,{children:`-p`}),`) (Tùy chọn): Thư mục đầu vào chứa các tệp prompt. Mặc định là `,c.jsx(t.code,{children:`ai-resources`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--dir`}),` (`,c.jsx(t.code,{children:`-d`}),`) (Tùy chọn): Thư mục đầu vào chứa các tệp khai báo. Mặc định là thư mục biên dịch tạm thời (`,c.jsx(t.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--dist`}),` (Tùy chọn): Thư mục đầu ra chứa các tệp JavaScript đã biên dịch. Mặc định là `,c.jsx(t.code,{children:`dist`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Chạy `,c.jsx(t.code,{children:`npx dxt-types --help`}),` để in ra danh sách đầy đủ các tùy chọn khả dụng.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};