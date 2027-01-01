import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-library - Trình tạo điểm truy cập thư viện`}),`
`,c.jsx(t.h1,{id:`dxt-library`,children:`dxt-library`}),`
`,c.jsxs(t.p,{children:[`Lệnh `,c.jsx(t.code,{children:`dxt-library`}),` là một tiện ích CLI giúp tạo ra một điểm nhập thống nhất (`,c.jsx(t.code,{children:`src/library.ts`}),`) cho toàn bộ thư viện UI. Lệnh này sử dụng lớp `,c.jsx(t.code,{children:`LibraryExport`}),` để quét các thư mục con chính và biên dịch động tất cả các xuất bản (exports) thành một giao diện công khai duy nhất.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điểm nhập thống nhất`}),`: Biên dịch nhiều thư mục thành một giao diện xuất bản duy nhất được tối ưu hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý mô-đun thông minh`}),`: Tự động xử lý các xuất bản ký tự đại diện cho các tiện ích TypeScript và tạo các xuất bản có tên cho các thành phần Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ lọc thông minh`}),`: Loại trừ các tệp kiểm thử đơn vị và các tệp được đánh dấu bằng chỉ thị không xuất bản.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp phong cách toàn cục`}),`: Tự động kết hợp các kiểu dáng toàn cục vào tệp điểm nhập được tạo sinh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo thư viện phụ (Sub-library)`}),`: Tùy chọn tạo thêm tệp xuất bản (`,c.jsx(t.code,{children:`src/library/_library.ts`}),`) chứa các tiện ích, composables, lớp và kiểu dữ liệu mà không có thành phần Vue hoặc phong cách (styles).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsx(t.p,{children:`Quy trình biên dịch điểm truy cập tự động hóa việc lắp ráp tất cả các xuất bản mô-đun:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Tập lệnh quét các thư mục con nguồn được chỉ định (`,c.jsx(t.code,{children:`classes`}),`, `,c.jsx(t.code,{children:`components`}),`, `,c.jsx(t.code,{children:`composables`}),`, `,c.jsx(t.code,{children:`functions`}),`, `,c.jsx(t.code,{children:`global`}),`, `,c.jsx(t.code,{children:`types`}),`) bằng các công cụ đọc thư mục đệ quy.`]}),`
`,c.jsxs(t.li,{children:[`Nó lọc bỏ các tệp kiểm thử đơn vị (chứa `,c.jsx(t.code,{children:`.test.`}),`) và các tệp chứa chỉ thị `,c.jsx(t.code,{children:`// export:none`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Đối với mỗi tệp TypeScript hợp lệ (`,c.jsx(t.code,{children:`.ts`}),`), nó sẽ thêm một xuất bản ký tự đại diện tiêu chuẩn.`]}),`
`,c.jsxs(t.li,{children:[`Đối với mỗi tệp Vue SFC (`,c.jsx(t.code,{children:`.vue`}),`), nó tạo ra một lệnh nhập và ánh xạ nó tới một xuất bản hằng số có tên để sử dụng một cách sạch sẽ.`]}),`
`,c.jsxs(t.li,{children:[`Nó kiểm tra sự tồn tại của `,c.jsx(t.code,{children:`style.scss`}),` hoặc `,c.jsx(t.code,{children:`style.css`}),` trong thư mục đầu vào cơ sở và thêm các câu lệnh nhập của chúng vào đầu tệp nếu tìm thấy (trừ khi cờ `,c.jsx(t.code,{children:`--no-style`}),` được chỉ định).`]}),`
`,c.jsxs(t.li,{children:[`Nó ghi mã đã biên dịch trực tiếp vào tệp `,c.jsx(t.code,{children:`src/library.ts`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Nếu tùy chọn `,c.jsx(t.code,{children:`--sub`}),` được chỉ định, nó sẽ tạo thêm tệp `,c.jsx(t.code,{children:`src/library/_library.ts`}),` loại bỏ thư mục `,c.jsx(t.code,{children:`components`}),` và phong cách, với đường dẫn xuất bản tương đối được điều chỉnh phù hợp.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-thiết-lập-và-khởi-chạy`,children:`Cách thiết lập và khởi chạy`}),`
`,c.jsx(t.p,{children:`Không yêu cầu thiết lập phức tạp để chạy trình tạo điểm nhập thư viện. Tập lệnh tự động đọc cấu hình và xử lý các thư mục xuất bản được cài đặt sẵn.`}),`
`,c.jsx(t.h3,{id:`các-tùy-chọn-cli`,children:`Các tùy chọn CLI`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--no-style`}),`: Loại trừ các lệnh nhập kiểu dáng toàn cục khỏi thư viện được tạo sinh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--sub`}),`: Tạo thêm tệp điểm nhập thư viện phụ `,c.jsx(t.code,{children:`src/library/_library.ts`}),` không chứa thành phần hoặc phong cách.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.p,{children:`Tạo sinh tiêu chuẩn:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-library
`})}),`
`,c.jsx(t.p,{children:`Tạo sinh không bao gồm phong cách:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-library --no-style
`})}),`
`,c.jsx(t.p,{children:`Tạo sinh kèm theo tệp thư viện phụ:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-library --sub
`})}),`
`,c.jsx(t.h2,{id:`cấu-trúc-tệp-được-tạo-sinh`,children:`Cấu trúc tệp được tạo sinh`}),`
`,c.jsx(t.p,{children:`Sau khi thực thi thành công, công cụ sẽ tạo hoặc cập nhật các tệp sau trong gói:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`src/library.ts`}),`: Điểm nhập thống nhất chứa tất cả các lệnh nhập, xuất bản thành phần có tên và ký tự đại diện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`src/library/_library.ts`}),` `,c.jsxs(t.em,{children:[`(tùy chọn, khi cờ `,c.jsx(t.code,{children:`--sub`}),` được bật)`]}),`: Điểm nhập thư viện phụ không có thành phần và phong cách, dành cho việc sử dụng logic nền tảng hoặc phi giao diện.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};