import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-ui - Trình Điều Phối Thiết Kế Hệ Thống UI`}),`
`,c.jsx(t.h1,{id:`dxt-ui`,children:`dxt-ui`}),`
`,c.jsxs(t.p,{children:[`Lệnh `,c.jsx(t.code,{children:`dxt-ui`}),` là trình điều phối trung tâm để xây dựng và khởi tạo thư viện thành phần giao diện người dùng (UI Design System). Nó điều phối việc tạo kiểu dáng (styles), xây dựng tài liệu, cấu trúc thành phần, xuất bản gói và các tệp kiểu TypeScript (typings).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo và Cập nhật Thành phần`}),`: Khởi tạo các thành phần mới hoặc cập nhật hàng loạt cấu trúc thành phần hiện có và tài nguyên SCSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý Xuất bản Gói`}),`: Tự động cấu hình tệp `,c.jsx(t.code,{children:`package.json`}),` của thư viện với các ánh xạ xuất bản chính xác cho các kiểu SASS, plugin, tài nguyên đa phương tiện và kiểu TypeScript.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quy trình Xây dựng Thống nhất`}),`: Kích hoạt tuần tự các quá trình biên dịch kiểu dáng (`,c.jsx(t.code,{children:`Styles`}),`), xây dựng tài liệu (`,c.jsx(t.code,{children:`DesignWiki`}),`), trình bao bọc kiểu web và trình tạo danh sách đa phương tiện.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xóa Bộ Nhớ Đệm`}),`: Tập lệnh đặt lại các bộ nhớ đệm xây dựng thuộc tính cục bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Biên dịch SASS & Wiki`}),`: Giải quyết các ánh xạ biến SCSS toàn cục và biên dịch tài liệu thành phần Markdown cốt lõi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo Thành phần`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Nếu cung cấp tham số tên thành phần `,c.jsx(t.code,{children:`name`}),`, nó sẽ tạo khung cấu trúc thành phần đó (HTML, thiết lập kịch bản, bảng kiểu SCSS).`]}),`
`,c.jsx(t.li,{children:`Nếu bỏ trống tên thành phần, nó sẽ cập nhật hàng loạt tất cả các thành phần đã đăng ký.`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cập nhật package.json`}),`: Thiết lập các mục nhập ánh xạ xuất bản gói cho các tệp CSS, SASS, Vue Plugins và các tệp Kiểu dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Biên dịch Tài nguyên Thư viện`}),`: Chạy các tác vụ để xuất các thư viện cho tài sản đa phương tiện, plugin, kiểu web và danh sách thành phần.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-sử-dụng`,children:`Cách sử dụng`}),`
`,c.jsxs(t.p,{children:[`Chạy trình điều phối thông qua `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-ui
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--name`}),` (`,c.jsx(t.code,{children:`-n`}),`) (Tùy chọn): Tên của một thành phần cụ thể để khởi tạo hoặc cập nhật. Nếu bỏ qua, tất cả các thành phần sẽ được cập nhật.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Chạy `,c.jsx(t.code,{children:`npx dxt-ui --help`}),` để in ra danh sách đầy đủ các tùy chọn khả dụng.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};