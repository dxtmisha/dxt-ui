import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesSettings - Cài đặt thành phần`}),`
`,c.jsx(n.h1,{id:`lớp-propertiessettings`,children:`Lớp PropertiesSettings`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesSettings`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesSettings`}),` chịu trách nhiệm tự động tìm kiếm và tải các tệp cấu hình thành phần (settings) trên tất cả các thiết kế đang hoạt động. Nó quét các thư mục `,c.jsx(n.code,{children:`settings`}),` chuyên biệt và hợp nhất các token tìm thấy vào một kho lưu trữ thống nhất, sau đó được sử dụng để tạo bảng kiểu và định kiểu.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quét tự động`}),` — tự động phát hiện tất cả các thư mục thành phần trong đường dẫn `,c.jsx(n.code,{children:`components`}),` và `,c.jsx(n.code,{children:`constructor`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ đa thiết kế`}),` — tải cài đặt cho từng thiết kế riêng biệt và kết hợp chúng theo ngữ cảnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp Constructor`}),` — bao gồm logic chuyên biệt để thu thập các thuộc tính trình xây dựng thành phần (`,c.jsx(n.code,{children:`dxt.constructor`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa`}),` — tự động chuyển đổi dữ liệu thô từ các tệp cài đặt thành định dạng thuộc tính tiêu chuẩn thông qua `,c.jsx(n.code,{children:`PropertiesStandard`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo bộ giải quyết cài đặt, hãy truyền một thực thể `,c.jsx(n.code,{children:`PropertiesPath`}),` vào hàm khởi tạo.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesPath`}),` — đối tượng làm việc với các đường dẫn của hệ thống thiết kế.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const pathHandler = new PropertiesPath()
const settings = new PropertiesSettings(pathHandler)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Trả về một danh sách thống nhất của tất cả các thuộc tính cài đặt được tìm thấy trong hệ thống. Điều này bao gồm cả các cài đặt thành phần riêng lẻ cho từng thiết kế và các thuộc tính trình xây dựng thành phần chung.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`PropertyList`}),` — một đối tượng chứa tất cả các cài đặt đã được tải và chuẩn hóa.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const allSettings = settings.get();
// Kết quả: { basic: { button: { ... } }, 'dxt.constructor': { ... } }
`})}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`quy-trình-thu-thập-cài-đặt`,children:`Quy trình thu thập cài đặt`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesSettings`}),` thực hiện tìm kiếm dữ liệu qua nhiều giai đoạn:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác định đường dẫn`}),`: Lớp lấy các đường dẫn hiện tại đến các thư mục `,c.jsx(n.code,{children:`settings`}),` cho từng thiết kế thông qua bộ quản lý đường dẫn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quét thư mục`}),`: Đối với mỗi đường dẫn đã xác định, tất cả các thư mục con (tên thành phần) sẽ được quét.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đọc tệp`}),`: Trong mỗi thư mục thành phần, một tệp token (settings) sẽ được tìm kiếm và đọc thông qua `,c.jsx(n.code,{children:`PropertiesFile`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bình thường hóa`}),`: Dữ liệu lấy được được xử lý qua `,c.jsx(n.code,{children:`PropertiesStandard`}),` để đưa về một định dạng thống nhất (`,c.jsx(n.code,{children:`PropertyItem`}),`), bao gồm cả việc chuyển đổi tên sang kebab-case.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo Constructor`}),`: Đồng thời, `,c.jsx(n.code,{children:`getConstructorProperties()`}),` được gọi để tạo siêu dữ liệu cho trình xây dựng thành phần dựa trên danh sách các thư mục đã xác định.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-examples`,children:`Ví dụ (Examples)`}),`
`,c.jsx(n.h3,{id:`thu-thập-tất-cả-cài-đặt-hệ-thống`,children:`Thu thập tất cả cài đặt hệ thống`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const settingsManager = new PropertiesSettings(new PropertiesPath())
const config = settingsManager.get()

// Bây giờ config chứa tất cả các biến thành phần cho tất cả các chủ đề
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};