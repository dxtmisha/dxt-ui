import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-wiki-storm - Trình Tạo Siêu Dữ Liệu Cho WebStorm IDE`}),`
`,c.jsx(t.h1,{id:`dxt-wiki-storm`,children:`dxt-wiki-storm`}),`
`,c.jsxs(t.p,{children:[`Lệnh `,c.jsx(t.code,{children:`dxt-wiki-storm`}),` tạo tệp siêu dữ liệu `,c.jsx(t.code,{children:`web-types.json`}),` trong thư mục biên dịch. Tệp này chứa thông tin chi tiết về thẻ component, thuộc tính, sự kiện cho JetBrains IDEs (như WebStorm và IntelliJ IDEA) để kích hoạt tính năng tự động hoàn thành (IntelliSense) và chú giải công cụ.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp JetBrains`}),`: Cung cấp trực tiếp siêu dữ liệu cho trình soạn thảo, giúp WebStorm nhận dạng các thành phần Vue tùy chỉnh và cấu hình của chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động Trích xuất Siêu dữ liệu`}),`: Duyệt qua tất cả các thành phần hoạt động trong thư viện để kiểm tra và phân tích cú pháp các thuộc tính, sự kiện và khe cắm (slots).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lược đồ Chuẩn`}),`: Xuất dữ liệu tuân thủ nghiêm ngặt định dạng lược đồ Web-Types tiêu chuẩn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác nhận Ngữ cảnh`}),`: Tập lệnh đọc tệp `,c.jsx(t.code,{children:`package.json`}),` của không gian làm việc để trích xuất tên và phiên bản của gói.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thu thập Thành phần`}),`: Lặp qua tất cả các thành phần hệ thống thiết kế đã đăng ký thông qua một trình trợ giúp thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích API Thành phần`}),`: Khởi tạo một trình quét cho mỗi thành phần để đọc và định dạng các thuộc tính (props), sự kiện (emits) và các tùy chọn của nó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo JSON`}),`: Kết hợp thông tin đã quét vào một đối tượng đóng góp `,c.jsx(t.code,{children:`web-types.json`}),` duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu trữ`}),`: Lưu tệp vào trong thư mục bản dựng (mặc định là `,c.jsx(t.code,{children:`dist/web-types.json`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-sử-dụng`,children:`Cách sử dụng`}),`
`,c.jsxs(t.p,{children:[`Chạy trình biên dịch siêu dữ liệu thông qua `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-wiki-storm
`})}),`
`,c.jsxs(t.p,{children:[`Lệnh không nhận tùy chọn nào; thư mục đầu ra được xác định bởi cấu hình bản dựng (mặc định là `,c.jsx(t.code,{children:`dist`}),`).`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};