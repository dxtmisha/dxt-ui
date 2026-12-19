import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-types - Trình tạo Định nghĩa Kiểu cho AI`}),`
`,c.jsx(n.h1,{id:`dxt-types`,children:`dxt-types`}),`
`,c.jsxs(n.p,{children:[`Lệnh `,c.jsx(n.code,{children:`dxt-types`}),` biên dịch, làm sạch và nén các tệp khai báo TypeScript (`,c.jsx(n.code,{children:`.d.ts`}),`) thành các định nghĩa kiểu được tối ưu hóa cho AI. Nó lọc bỏ các chi tiết triển khai nội bộ và sử dụng AI để tạo hướng dẫn cho nhà phát triển.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý Khai báo`}),`: Thu thập đệ quy các tệp `,c.jsx(n.code,{children:`.d.ts`}),` từ các thư mục đầu ra của quá trình biên dịch (ví dụ: `,c.jsx(n.code,{children:`dist/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lọc Đóng gói`}),`: Tự động loại bỏ các thành viên private, protected và các thành viên không được xuất để chỉ giữ lại giao diện API công khai.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tối ưu hóa AI`}),`: Sử dụng mô hình AI để làm sạch các bình luận và tạo ra một tệp `,c.jsx(n.code,{children:`ai-types.md`}),` nhỏ gọn, tiết kiệm mã thông báo (token).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo Hướng dẫn Phát triển`}),`: Tự động nhắc AI dự thảo một bản tóm tắt có cấu trúc về các tính năng thư viện và lưu vào tệp `,c.jsx(n.code,{children:`ai-developer.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quét Khai báo`}),`: Tập lệnh duyệt qua thư mục bản dựng đích để tìm các tệp khai báo `,c.jsx(n.code,{children:`.d.ts`}),`, bỏ qua các tệp thành phần Vue và tệp wiki.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp nhất Mã`}),`: Kết hợp tất cả các tệp phù hợp thành một văn bản duy nhất trong bộ nhớ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Làm sạch bằng AI`}),`: Gửi văn bản tới AI để loại bỏ các bình luận/nhập (imports) nội bộ, lọc bỏ các chi tiết private và nén mã nguồn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu trữ Kiểu`}),`: Lưu danh sách kiểu đã được làm sạch vào tệp `,c.jsx(n.code,{children:`ai-types.md`}),` cùng với các hướng dẫn về xuất bản gói.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo Tài liệu Hướng dẫn`}),`: Yêu cầu AI tạo một bản tóm tắt kỹ thuật của thư viện và ghi vào tệp `,c.jsx(n.code,{children:`ai-developer.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-sử-dụng`,children:`Cách sử dụng`}),`
`,c.jsxs(n.p,{children:[`Chạy trình biên dịch kiểu thông qua `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--prompts`}),` (`,c.jsx(n.code,{children:`-p`}),`) (Tùy chọn): Thư mục đầu vào chứa các tệp prompt. Mặc định là `,c.jsx(n.code,{children:`ai-resources`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--dir`}),` (`,c.jsx(n.code,{children:`-d`}),`) (Tùy chọn): Thư mục đầu vào chứa các tệp khai báo. Mặc định là thư mục biên dịch tạm thời (`,c.jsx(n.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--dist`}),` (Tùy chọn): Thư mục đầu ra chứa các tệp JavaScript đã biên dịch. Mặc định là `,c.jsx(n.code,{children:`dist`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Chạy `,c.jsx(n.code,{children:`npx dxt-types --help`}),` để in ra danh sách đầy đủ các tùy chọn khả dụng.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};