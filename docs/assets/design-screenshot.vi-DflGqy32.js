import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-screenshot - Chụp Ảnh Màn Hình Máy Chủ Phát Triển`}),`
`,c.jsx(t.h1,{id:`dxt-screenshot`,children:`dxt-screenshot`}),`
`,c.jsxs(t.p,{children:[`Lệnh `,c.jsx(t.code,{children:`dxt-screenshot`}),` tự động hóa việc chụp ảnh giao diện người dùng. Nó khởi chạy máy chủ phát triển (dev server) của dự án, mở một trình duyệt ẩn danh (headless browser), chụp ảnh màn hình trang ở độ phân giải cao, và trích xuất mã HTML cũng như CSS tĩnh của nó.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động Quản lý Máy chủ`}),`: Tự động khởi động máy chủ phát triển cục bộ (`,c.jsx(t.code,{children:`npm run dev`}),`) và tắt nó một cách sạch sẽ sau khi hoàn tất chụp ảnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chụp ảnh Trình duyệt Ẩn danh`}),`: Sử dụng Puppeteer thông qua một lớp bọc `,c.jsx(t.code,{children:`BrowserItem`}),` tùy chỉnh để hiển thị các trang ở độ phân giải cao (chiều cao mặc định 12000px) và chụp ảnh chụp nhanh `,c.jsx(t.code,{children:`.webp`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trích xuất Tài nguyên`}),`: Lưu cấu trúc trang thô của ảnh chụp nhanh vào tệp `,c.jsx(t.code,{children:`screenshot-code.html`}),` và mã CSS đã tính toán vào tệp `,c.jsx(t.code,{children:`screenshot-styles.css`}),` để phục vụ công tác kiểm tra giao diện.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi chạy Dev Server`}),`: Tập lệnh chạy lệnh `,c.jsx(t.code,{children:`npm run dev`}),` dưới dạng một tiến trình con chạy ngầm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác định URL`}),`: Nó lắng nghe luồng đầu ra stdout để phát hiện địa chỉ máy chủ cục bộ (ví dụ: `,c.jsx(t.code,{children:`http://localhost:5173`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chụp trang`}),`: Khi URL được xác định, nó sẽ mở một phiên bản trình duyệt Puppeteer và điều hướng đến URL đó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xuất Kết quả`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Chụp ảnh toàn bộ trang và lưu tệp.`}),`
`,c.jsxs(t.li,{children:[`Trích xuất phần thân DOM của trang và ghi vào tệp `,c.jsx(t.code,{children:`[path]-code.html`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Trích xuất các bảng kiểu (stylesheets) của trang và ghi vào tệp `,c.jsx(t.code,{children:`[path]-styles.css`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dọn dẹp`}),`: Tắt tiến trình con của dev server một cách an toàn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-sử-dụng`,children:`Cách sử dụng`}),`
`,c.jsxs(t.p,{children:[`Chạy công cụ chụp ảnh màn hình thông qua `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-screenshot
`})}),`
`,c.jsxs(t.p,{children:[`Các tệp kết quả chụp sẽ được lưu trong thư mục `,c.jsx(t.code,{children:`./ai-screenshot/`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};