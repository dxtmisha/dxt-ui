import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/Styles - Bộ điều phối Style`}),`
`,c.jsx(t.h1,{id:`lớp-styles`,children:`Lớp Styles`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`Styles`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`Styles`}),` là bộ điều phối trung tâm để tạo tất cả các tệp hệ thống liên quan đến style trong hệ thống thiết kế. Nó quản lý việc khởi tạo các biến gốc, các lớp cơ sở, các thuộc tính SCSS và các thiết lập style cụ thể cho từng thiết kế.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo hệ thống`}),` — Điều phối việc tạo các tệp `,c.jsx(t.code,{children:`vars`}),`, `,c.jsx(t.code,{children:`classes`}),`, `,c.jsx(t.code,{children:`properties`}),`, và `,c.jsx(t.code,{children:`list`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo biến gốc`}),` — Sử dụng `,c.jsx(t.code,{children:`StylesRoot`}),` để tạo các biến CSS toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý lớp cơ sở`}),` — Sử dụng `,c.jsx(t.code,{children:`StylesClasses`}),` để tạo các lớp tiện ích tiêu chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thiết lập theo thiết kế`}),` — Tự động tạo các tệp `,c.jsx(t.code,{children:`main`}),`, `,c.jsx(t.code,{children:`basic`}),`, và `,c.jsx(t.code,{children:`style`}),` được tùy chỉnh cho các thiết kế cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp SCSS`}),` — Chuyển đổi dữ liệu thuộc tính thành các cấu trúc tương thích với SCSS bằng cách sử dụng `,c.jsx(t.code,{children:`PropertiesScss`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dọn dẹp tự động`}),` — Lọc bỏ dữ liệu dư thừa để giữ cho các tệp danh sách được tạo luôn sạch sẽ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Khởi tạo bộ điều phối `,c.jsx(t.code,{children:`Styles`}),`. Nó quản lý nội bộ một phiên bản `,c.jsx(t.code,{children:`Properties`}),` để truy xuất dữ liệu thiết kế.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const orchestrator = new Styles()
orchestrator.make()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): this`}),` — Điểm bắt đầu chính. Kích hoạt chu kỳ tạo đầy đủ cho tất cả các thiết kế.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`khởi-tạo-nội-bộ`,children:`Khởi tạo nội bộ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initRoot(items: PropertiesItems): this`}),` — Tạo các biến toàn cục và ghi chúng vào tệp `,c.jsx(t.code,{children:`vars`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initClasses(items: PropertiesItems): this`}),` — Tạo các lớp cơ sở và các tệp lớp riêng lẻ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initProperties(items: PropertiesItems): this`}),` — Tạo cấu trúc thuộc tính SCSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initList(items: PropertiesItems): this`}),` — Tạo danh sách thuộc tính đã dọn dẹp để tham chiếu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initBasic(design: string): this`}),` — Tạo các tệp kết nối cơ bản và các điểm neo style cụ thể cho thiết kế.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};