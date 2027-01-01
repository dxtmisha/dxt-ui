import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignWiki - Trình tạo registry Wiki`}),`
`,c.jsx(t.h1,{id:`lớp-designwiki`,children:`Lớp DesignWiki`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`DesignWiki`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignWiki`}),` cung cấp cơ sở hạ tầng thiết yếu cho hệ thống tài liệu của dự án. Nó tự động hóa việc tạo và khởi tạo tệp cấu hình wiki trung tâm, đảm bảo rằng công cụ tài liệu (Storybook) có một registry ổn định và được định kiểu để lưu trữ các tham số (arguments) và siêu dữ liệu của thành phần.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo tự động`}),` — Phát hiện các tệp cấu hình wiki còn thiếu và tạo chúng theo cấu trúc chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Registry được định kiểu`}),` — Tạo các cấu hình bằng cách sử dụng kiểu `,c.jsx(t.code,{children:`StorybookArgsToList`}),` để đảm bảo tích hợp đầy đủ với framework tài liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đặt bí danh theo dự án`}),` — Sử dụng tên hệ thống thiết kế (từ `,c.jsx(t.code,{children:`PropertiesConfig`}),`) để tạo các biến registry duy nhất và nhận biết dự án.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi an toàn`}),` — Thực hiện kiểm tra sự tồn tại trước khi ghi, ngăn chặn việc vô tình ghi đè lên các cấu hình tài liệu hiện có.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Lớp không yêu cầu bất kỳ tham số nào để khởi tạo. Nó sử dụng các cấu hình toàn cục từ môi trường.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const wikiGenerator = new DesignWiki()
wikiGenerator.make()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Kích hoạt quá trình khởi tạo wiki.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`quy-trình-khởi-tạo-wiki`,children:`Quy trình khởi tạo Wiki`}),`
`,c.jsxs(t.p,{children:[`Khi `,c.jsx(t.code,{children:`make()`}),` được thực thi, lớp sẽ tuân theo logic nội bộ sau:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải đường dẫn`}),`: Nó sử dụng các đường dẫn thư mục đã được cấu hình trước (`,c.jsx(t.code,{children:`UI_DIRS_WIKI`}),`) và tên tệp (`,c.jsx(t.code,{children:`UI_FILE_NAME_WIKI`}),`) để định vị tệp cấu hình mục tiêu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra sự tồn tại`}),`: Nó truy vấn hệ thống tệp thông qua `,c.jsx(t.code,{children:`PropertiesFile.is()`}),` để xác định xem tệp cấu hình `,c.jsx(t.code,{children:`.ts`}),` đã tồn tại hay chưa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo Registry`}),`: Nếu thiếu, nó sẽ lấy tên hệ thống thiết kế hiện tại và xây dựng một mẫu TypeScript:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Nó nhập (import) kiểu `,c.jsx(t.code,{children:`StorybookArgsToList`}),` cần thiết.`]}),`
`,c.jsxs(t.li,{children:[`Nó xuất (export) một hằng số có tên `,c.jsx(t.code,{children:`wiki[DesignName]`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu trữ`}),`: Ghi mẫu đã tạo vào hệ thống tệp, đảm bảo công cụ tài liệu có thể bắt đầu nhập nó ngay lập tức.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tích-hợp-với-storybook`,children:`Tích hợp với Storybook`}),`
`,c.jsxs(t.p,{children:[`Bằng cách tập trung hóa việc tạo registry này, `,c.jsx(t.code,{children:`DesignWiki`}),` đảm bảo rằng tất cả các nhà phát triển đang làm việc trên các thành phần đều có một nơi nhất quán để lập tài liệu cho các props và trạng thái. Registry này đóng vai trò là "nguồn sự thật" cho tài liệu tương tác, cho phép Storybook hiển thị động các điều khiển thành phần dựa trên siêu dữ liệu được lưu trữ tại đây.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};