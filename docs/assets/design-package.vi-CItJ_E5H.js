import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-package - Khởi tạo Cấu trúc Package`}),`
`,c.jsx(t.h1,{id:`dxt-package`,children:`dxt-package`}),`
`,c.jsxs(t.p,{children:[`Lệnh `,c.jsx(t.code,{children:`dxt-package`}),` tự động hóa việc khởi tạo cấu trúc package mới và môi trường phát triển dựa trên các mẫu được xác định trước. Dưới mui xe, nó sử dụng các lớp `,c.jsx(t.code,{children:`PackageInit`}),` và `,c.jsx(t.code,{children:`PackageInitItem`}),` để xử lý các thư mục package trống và tạo bộ khung nền tảng cho chúng.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động Quét Thư mục`}),`: Tự động quét thư mục cơ sở được định cấu hình (mặc định là `,c.jsx(t.code,{children:`packages/`}),`) và xác định các thư mục package trống cần được khởi tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo khung dựa trên mẫu`}),`: Hỗ trợ áp dụng các mẫu cụ thể để tùy chỉnh quá trình tạo, điều chỉnh cấu trúc khung dựa trên `,c.jsx(t.code,{children:`type`}),` của package được cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cấu hình Linh hoạt`}),`: Cho phép ghi đè loại package mặc định, các mẫu và thư mục cơ sở đích thông qua các tùy chọn dòng lệnh.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động?`}),`
`,c.jsx(t.p,{children:`Quy trình khởi tạo package giúp đơn giản hóa việc tạo các package mới:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Script đọc các tùy chọn được cung cấp để xác định `,c.jsx(t.code,{children:`type`}),` của package (mặc định là `,c.jsx(t.code,{children:`library`}),`), các `,c.jsx(t.code,{children:`templates`}),` và thư mục đích `,c.jsx(t.code,{children:`dir`}),`.`]}),`
`,c.jsx(t.li,{children:`Nó quét thư mục đích để tìm bất kỳ thư mục trống nào (các thư mục không chứa phần tử con).`}),`
`,c.jsxs(t.li,{children:[`Đối với mỗi thư mục trống được tìm thấy, nó khởi tạo một phiên bản `,c.jsx(t.code,{children:`PackageInitItem`}),`, truyền vào đường dẫn package, loại và các mẫu.`]}),`
`,c.jsx(t.li,{children:`Sau đó, hệ thống xử lý các cấu hình này để tạo ra các tệp bắt buộc và cấu trúc môi trường cho package, giúp nó sẵn sàng để phát triển.`}),`
`]}),`
`,c.jsx(t.h2,{id:`cấu-hình-và-khởi-chạy`,children:`Cấu hình và khởi chạy`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo các thư mục package trống mới được tạo với loại `,c.jsx(t.code,{children:`library`}),` mặc định, hãy chạy:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsxs(t.p,{children:[`Để chỉ định một loại package tùy chỉnh (ví dụ: `,c.jsx(t.code,{children:`vue`}),`), hãy chạy:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package --type vue
`})}),`
`,c.jsx(t.p,{children:`Để áp dụng các mẫu cụ thể, hãy kết hợp chúng với loại:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1,template2"
`})}),`
`,c.jsx(t.p,{children:`Bạn cũng có thể chỉ định một thư mục cơ sở tùy chỉnh:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1" --dir packages/custom-dir
`})}),`
`,c.jsxs(t.p,{children:[`Chạy `,c.jsx(t.code,{children:`npx dxt-package --help`}),` để in ra danh sách đầy đủ các tùy chọn khả dụng.`]}),`
`,c.jsx(t.h2,{id:`cấu-trúc-được-tạo`,children:`Cấu trúc được tạo`}),`
`,c.jsx(t.p,{children:`Khi lệnh xử lý một thư mục trống, nó sẽ tạo ra các tệp cơ sở cần thiết cho loại package và các mẫu đã cho. Điều này thường bao gồm các tệp cấu trúc, cấu hình cơ bản và điểm truy cập, biến một thư mục trống thành một môi trường package đầy đủ chức năng trong không gian làm việc.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};