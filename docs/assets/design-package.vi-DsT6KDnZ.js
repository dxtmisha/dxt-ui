import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-package - Khởi tạo Cấu trúc Package`}),`
`,c.jsx(n.h1,{id:`dxt-package`,children:`dxt-package`}),`
`,c.jsxs(n.p,{children:[`Lệnh `,c.jsx(n.code,{children:`dxt-package`}),` tự động hóa việc khởi tạo cấu trúc package mới và môi trường phát triển dựa trên các mẫu được xác định trước. Dưới mui xe, nó sử dụng các lớp `,c.jsx(n.code,{children:`PackageInit`}),` và `,c.jsx(n.code,{children:`PackageInitItem`}),` để xử lý các thư mục package trống và tạo bộ khung nền tảng cho chúng.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động Quét Thư mục`}),`: Tự động quét thư mục cơ sở được định cấu hình (mặc định là `,c.jsx(n.code,{children:`packages/`}),`) và xác định các thư mục package trống cần được khởi tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo khung dựa trên mẫu`}),`: Hỗ trợ áp dụng các mẫu cụ thể để tùy chỉnh quá trình tạo, điều chỉnh cấu trúc khung dựa trên `,c.jsx(n.code,{children:`type`}),` của package được cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cấu hình Linh hoạt`}),`: Cho phép ghi đè loại package mặc định, các mẫu và thư mục cơ sở đích thông qua các tùy chọn dòng lệnh.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động?`}),`
`,c.jsx(n.p,{children:`Quy trình khởi tạo package giúp đơn giản hóa việc tạo các package mới:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Script đọc các tùy chọn được cung cấp để xác định `,c.jsx(n.code,{children:`type`}),` của package (mặc định là `,c.jsx(n.code,{children:`library`}),`), các `,c.jsx(n.code,{children:`templates`}),` và thư mục đích `,c.jsx(n.code,{children:`dir`}),`.`]}),`
`,c.jsx(n.li,{children:`Nó quét thư mục đích để tìm bất kỳ thư mục trống nào (các thư mục không chứa phần tử con).`}),`
`,c.jsxs(n.li,{children:[`Đối với mỗi thư mục trống được tìm thấy, nó khởi tạo một phiên bản `,c.jsx(n.code,{children:`PackageInitItem`}),`, truyền vào đường dẫn package, loại và các mẫu.`]}),`
`,c.jsx(n.li,{children:`Sau đó, hệ thống xử lý các cấu hình này để tạo ra các tệp bắt buộc và cấu trúc môi trường cho package, giúp nó sẵn sàng để phát triển.`}),`
`]}),`
`,c.jsx(n.h2,{id:`cấu-hình-và-khởi-chạy`,children:`Cấu hình và khởi chạy`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo các thư mục package trống mới được tạo với loại `,c.jsx(n.code,{children:`library`}),` mặc định, hãy chạy:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsxs(n.p,{children:[`Để chỉ định một loại package tùy chỉnh (ví dụ: `,c.jsx(n.code,{children:`vue`}),`), hãy chạy:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --type vue
`})}),`
`,c.jsx(n.p,{children:`Để áp dụng các mẫu cụ thể, hãy kết hợp chúng với loại:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1,template2"
`})}),`
`,c.jsx(n.p,{children:`Bạn cũng có thể chỉ định một thư mục cơ sở tùy chỉnh:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1" --dir packages/custom-dir
`})}),`
`,c.jsxs(n.p,{children:[`Chạy `,c.jsx(n.code,{children:`npx dxt-package --help`}),` để in ra danh sách đầy đủ các tùy chọn khả dụng.`]}),`
`,c.jsx(n.h2,{id:`cấu-trúc-được-tạo`,children:`Cấu trúc được tạo`}),`
`,c.jsx(n.p,{children:`Khi lệnh xử lý một thư mục trống, nó sẽ tạo ra các tệp cơ sở cần thiết cho loại package và các mẫu đã cho. Điều này thường bao gồm các tệp cấu trúc, cấu hình cơ bản và điểm truy cập, biến một thư mục trống thành một môi trường package đầy đủ chức năng trong không gian làm việc.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};