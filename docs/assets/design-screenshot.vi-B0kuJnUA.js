import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-screenshot - Chụp Ảnh Màn Hình Máy Chủ Phát Triển`}),`
`,c.jsx(n.h1,{id:`dxt-screenshot`,children:`dxt-screenshot`}),`
`,c.jsxs(n.p,{children:[`Lệnh `,c.jsx(n.code,{children:`dxt-screenshot`}),` tự động hóa việc chụp ảnh giao diện người dùng. Nó khởi chạy máy chủ phát triển (dev server) của dự án, mở một trình duyệt ẩn danh (headless browser), chụp ảnh màn hình trang ở độ phân giải cao, và trích xuất mã HTML cũng như CSS tĩnh của nó.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động Quản lý Máy chủ`}),`: Tự động khởi động máy chủ phát triển cục bộ (`,c.jsx(n.code,{children:`npm run dev`}),`) và tắt nó một cách sạch sẽ sau khi hoàn tất chụp ảnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chụp ảnh Trình duyệt Ẩn danh`}),`: Sử dụng Puppeteer thông qua một lớp bọc `,c.jsx(n.code,{children:`BrowserItem`}),` tùy chỉnh để hiển thị các trang ở độ phân giải cao (chiều cao mặc định 12000px) và chụp ảnh chụp nhanh `,c.jsx(n.code,{children:`.webp`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trích xuất Tài nguyên`}),`: Lưu cấu trúc trang thô của ảnh chụp nhanh vào tệp `,c.jsx(n.code,{children:`screenshot-code.html`}),` và mã CSS đã tính toán vào tệp `,c.jsx(n.code,{children:`screenshot-styles.css`}),` để phục vụ công tác kiểm tra giao diện.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi chạy Dev Server`}),`: Tập lệnh chạy lệnh `,c.jsx(n.code,{children:`npm run dev`}),` dưới dạng một tiến trình con chạy ngầm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác định URL`}),`: Nó lắng nghe luồng đầu ra stdout để phát hiện địa chỉ máy chủ cục bộ (ví dụ: `,c.jsx(n.code,{children:`http://localhost:5173`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chụp trang`}),`: Khi URL được xác định, nó sẽ mở một phiên bản trình duyệt Puppeteer và điều hướng đến URL đó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xuất Kết quả`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Chụp ảnh toàn bộ trang và lưu tệp.`}),`
`,c.jsxs(n.li,{children:[`Trích xuất phần thân DOM của trang và ghi vào tệp `,c.jsx(n.code,{children:`[path]-code.html`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Trích xuất các bảng kiểu (stylesheets) của trang và ghi vào tệp `,c.jsx(n.code,{children:`[path]-styles.css`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dọn dẹp`}),`: Tắt tiến trình con của dev server một cách an toàn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-sử-dụng`,children:`Cách sử dụng`}),`
`,c.jsxs(n.p,{children:[`Chạy công cụ chụp ảnh màn hình thông qua `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-screenshot
`})}),`
`,c.jsxs(n.p,{children:[`Các tệp kết quả chụp sẽ được lưu trong thư mục `,c.jsx(n.code,{children:`./ai-screenshot/`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};