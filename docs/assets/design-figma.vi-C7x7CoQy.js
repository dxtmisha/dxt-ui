import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-figma-layout - Tích hợp Layout Figma`}),`
`,c.jsx(n.h1,{id:`dxt-figma-layout`,children:`dxt-figma-layout`}),`
`,c.jsxs(n.p,{children:[`Lệnh `,c.jsx(n.code,{children:`dxt-figma-layout`}),` cung cấp giao diện dòng lệnh (CLI) để truy xuất cấu trúc layout và hình ảnh thành phần trực tiếp từ Figma. Lệnh này sử dụng bộ điều phối `,c.jsx(n.code,{children:`DesignFigma`}),` và ứng dụng khách `,c.jsx(n.code,{children:`FigmaApi`}),` ở bên dưới để trích xuất các tài nguyên ảnh vector SVG dựa trên khóa tệp và ID nút Figma mục tiêu.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Lưu ý`}),`: Yêu cầu bắt buộc phải có gói đăng ký Figma doanh nghiệp (Figma Enterprise hoặc Organization) để thực thi lệnh này và truy xuất các tài nguyên layout.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động Truy xuất Hình ảnh`}),`: Thu thập các layout vector và raster mục tiêu từ tệp Figma dưới định dạng SVG sạch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác thực dựa trên Cấu hình`}),`: Tự động trích xuất mã thông báo (token) truy cập Figma API từ cấu hình hệ thống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ Tùy chọn Linh hoạt`}),`: Cho phép nhắm mục tiêu động vào các tệp cụ thể và nút cụ thể thông qua các tùy chọn dòng lệnh.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsx(n.p,{children:`Quy trình tích hợp layout tự động hóa việc truy xuất tài nguyên:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsx(n.li,{children:`Tập lệnh đọc khóa tệp Figma mục tiêu và mã định danh nút tùy chọn được truyền qua các tùy chọn dòng lệnh.`}),`
`,c.jsxs(n.li,{children:[`Nó khởi tạo bộ điều khiển `,c.jsx(n.code,{children:`DesignFigma`}),`, truyền các tham số mục tiêu cùng với mã thông báo Figma hệ thống được tự động phân giải.`]}),`
`,c.jsxs(n.li,{children:[`Ứng dụng khách `,c.jsx(n.code,{children:`FigmaApi`}),` gửi một yêu cầu HTTP an toàn đến điểm cuối `,c.jsx(n.code,{children:`fileImages`}),` của Figma, yêu cầu các nút ở định dạng SVG với các tham số bảo toàn ID cụ thể.`]}),`
`,c.jsx(n.li,{children:`Nó nhận về bản đồ hình ảnh chứa các URL cho tài nguyên đã biên dịch và in kết quả bản đồ JSON trực tiếp ra bảng điều khiển (console).`}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-thiết-lập-và-khởi-chạy`,children:`Cách thiết lập và khởi chạy`}),`
`,c.jsx(n.p,{children:`Không yêu cầu thiết lập phức tạp để chạy bộ tích hợp layout. Hãy đảm bảo rằng mã thông báo Figma API của bạn được cấu hình trong môi trường hoặc cấu hình thuộc tính trước khi thực thi.`}),`
`,c.jsx(n.p,{children:`Để truy xuất hình ảnh layout, hãy chạy lệnh truyền vào khóa tệp Figma và ID nút cụ thể qua các tùy chọn:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-figma-layout --file abc123xyz456 --node 1-24
`})}),`
`,c.jsx(n.h2,{id:`tùy-chọn-cli`,children:`Tùy chọn CLI`}),`
`,c.jsx(n.p,{children:`Lệnh chấp nhận hai tùy chọn có tên:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--file`}),` (`,c.jsx(n.code,{children:`-f`}),`): Mã định danh duy nhất của tệp Figma (thường tìm thấy trong URL tệp Figma).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--node`}),` (`,c.jsx(n.code,{children:`-n`}),`): ID nút cụ thể bên trong tệp (ví dụ: `,c.jsx(n.code,{children:`1-24`}),` hoặc `,c.jsx(n.code,{children:`1:24`}),`) cần truy xuất.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Chạy `,c.jsx(n.code,{children:`npx dxt-figma-layout --help`}),` để in ra danh sách đầy đủ các tùy chọn khả dụng.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};