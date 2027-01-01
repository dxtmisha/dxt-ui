import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignWiki - Trình tạo registry Wiki`}),`
`,c.jsx(n.h1,{id:`lớp-designwiki`,children:`Lớp DesignWiki`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`DesignWiki`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DesignWiki`}),` cung cấp cơ sở hạ tầng thiết yếu cho hệ thống tài liệu của dự án. Nó tự động hóa việc tạo và khởi tạo tệp cấu hình wiki trung tâm, đảm bảo rằng công cụ tài liệu (Storybook) có một registry ổn định và được định kiểu để lưu trữ các tham số (arguments) và siêu dữ liệu của thành phần.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo tự động`}),` — Phát hiện các tệp cấu hình wiki còn thiếu và tạo chúng theo cấu trúc chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Registry được định kiểu`}),` — Tạo các cấu hình bằng cách sử dụng kiểu `,c.jsx(n.code,{children:`StorybookArgsToList`}),` để đảm bảo tích hợp đầy đủ với framework tài liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đặt bí danh theo dự án`}),` — Sử dụng tên hệ thống thiết kế (từ `,c.jsx(n.code,{children:`PropertiesConfig`}),`) để tạo các biến registry duy nhất và nhận biết dự án.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thực thi an toàn`}),` — Thực hiện kiểm tra sự tồn tại trước khi ghi, ngăn chặn việc vô tình ghi đè lên các cấu hình tài liệu hiện có.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:`Lớp không yêu cầu bất kỳ tham số nào để khởi tạo. Nó sử dụng các cấu hình toàn cục từ môi trường.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const wikiGenerator = new DesignWiki()
wikiGenerator.make()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Kích hoạt quá trình khởi tạo wiki.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`quy-trình-khởi-tạo-wiki`,children:`Quy trình khởi tạo Wiki`}),`
`,c.jsxs(n.p,{children:[`Khi `,c.jsx(n.code,{children:`make()`}),` được thực thi, lớp sẽ tuân theo logic nội bộ sau:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân giải đường dẫn`}),`: Nó sử dụng các đường dẫn thư mục đã được cấu hình trước (`,c.jsx(n.code,{children:`UI_DIRS_WIKI`}),`) và tên tệp (`,c.jsx(n.code,{children:`UI_FILE_NAME_WIKI`}),`) để định vị tệp cấu hình mục tiêu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra sự tồn tại`}),`: Nó truy vấn hệ thống tệp thông qua `,c.jsx(n.code,{children:`PropertiesFile.is()`}),` để xác định xem tệp cấu hình `,c.jsx(n.code,{children:`.ts`}),` đã tồn tại hay chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo Registry`}),`: Nếu thiếu, nó sẽ lấy tên hệ thống thiết kế hiện tại và xây dựng một mẫu TypeScript:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Nó nhập (import) kiểu `,c.jsx(n.code,{children:`StorybookArgsToList`}),` cần thiết.`]}),`
`,c.jsxs(n.li,{children:[`Nó xuất (export) một hằng số có tên `,c.jsx(n.code,{children:`wiki[DesignName]`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu trữ`}),`: Ghi mẫu đã tạo vào hệ thống tệp, đảm bảo công cụ tài liệu có thể bắt đầu nhập nó ngay lập tức.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tích-hợp-với-storybook`,children:`Tích hợp với Storybook`}),`
`,c.jsxs(n.p,{children:[`Bằng cách tập trung hóa việc tạo registry này, `,c.jsx(n.code,{children:`DesignWiki`}),` đảm bảo rằng tất cả các nhà phát triển đang làm việc trên các thành phần đều có một nơi nhất quán để lập tài liệu cho các props và trạng thái. Registry này đóng vai trò là "nguồn sự thật" cho tài liệu tương tác, cho phép Storybook hiển thị động các điều khiển thành phần dựa trên siêu dữ liệu được lưu trữ tại đây.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};