import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-wiki-storm - Trình Tạo Siêu Dữ Liệu Cho WebStorm IDE`}),`
`,c.jsx(n.h1,{id:`dxt-wiki-storm`,children:`dxt-wiki-storm`}),`
`,c.jsxs(n.p,{children:[`Lệnh `,c.jsx(n.code,{children:`dxt-wiki-storm`}),` tạo tệp siêu dữ liệu `,c.jsx(n.code,{children:`web-types.json`}),` trong thư mục biên dịch. Tệp này chứa thông tin chi tiết về thẻ component, thuộc tính, sự kiện cho JetBrains IDEs (như WebStorm và IntelliJ IDEA) để kích hoạt tính năng tự động hoàn thành (IntelliSense) và chú giải công cụ.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp JetBrains`}),`: Cung cấp trực tiếp siêu dữ liệu cho trình soạn thảo, giúp WebStorm nhận dạng các thành phần Vue tùy chỉnh và cấu hình của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động Trích xuất Siêu dữ liệu`}),`: Duyệt qua tất cả các thành phần hoạt động trong thư viện để kiểm tra và phân tích cú pháp các thuộc tính, sự kiện và khe cắm (slots).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lược đồ Chuẩn`}),`: Xuất dữ liệu tuân thủ nghiêm ngặt định dạng lược đồ Web-Types tiêu chuẩn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác nhận Ngữ cảnh`}),`: Tập lệnh đọc tệp `,c.jsx(n.code,{children:`package.json`}),` của không gian làm việc để trích xuất tên và phiên bản của gói.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thu thập Thành phần`}),`: Lặp qua tất cả các thành phần hệ thống thiết kế đã đăng ký thông qua một trình trợ giúp thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tích API Thành phần`}),`: Khởi tạo một trình quét cho mỗi thành phần để đọc và định dạng các thuộc tính (props), sự kiện (emits) và các tùy chọn của nó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo JSON`}),`: Kết hợp thông tin đã quét vào một đối tượng đóng góp `,c.jsx(n.code,{children:`web-types.json`}),` duy nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu trữ`}),`: Lưu tệp vào trong thư mục bản dựng (mặc định là `,c.jsx(n.code,{children:`dist/web-types.json`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-sử-dụng`,children:`Cách sử dụng`}),`
`,c.jsxs(n.p,{children:[`Chạy trình biên dịch siêu dữ liệu thông qua `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-wiki-storm
`})}),`
`,c.jsxs(n.p,{children:[`Lệnh không nhận tùy chọn nào; thư mục đầu ra được xác định bởi cấu hình bản dựng (mặc định là `,c.jsx(n.code,{children:`dist`}),`).`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};