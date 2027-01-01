import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesScss - Tạo SCSS`}),`
`,c.jsx(n.h1,{id:`lớp-propertiesscss`,children:`Lớp PropertiesScss`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesScss`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesScss`}),` chịu trách nhiệm chuyển đổi các token và thuộc tính của hệ thống thiết kế thành cấu trúc SCSS có tổ chức. Mã nguồn kết quả được sử dụng để tích hợp các biến thiết kế vào bảng kiểu của thư viện, đảm bảo sự đồng bộ giữa các định nghĩa JSON và các biến Sass.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động tạo mã`}),` — tạo một cấu trúc SCSS hoàn chỉnh để tích hợp vào các bảng kiểu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp Mixin`}),` — tạo các lệnh gọi đến các mixin đặc biệt (`,c.jsx(n.code,{children:`setDesignsDesigns`}),`, `,c.jsx(n.code,{children:`setDesignsRoot`}),`, v.v.) để cấu hình tự động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ Media Query`}),` — chuyển đổi kích thước thiết bị thành một bảng (map) SCSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý Bảng màu (Palette)`}),` — tạo danh sách các màu sắc được sử dụng và các mức độ bão hòa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định dạng Thông minh`}),` — xử lý chính xác các loại giá trị (màu sắc, kích thước, liên kết) để phù hợp với cú pháp SCSS.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo trình tạo SCSS, hãy truyền một thực thể `,c.jsx(n.code,{children:`PropertiesItems`}),` vào hàm khởi tạo.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: PropertiesItems`}),` — đối tượng quản lý cho tất cảnh các thành phần thuộc tính.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const manager = new PropertiesItems(tokenData)
const generator = new PropertiesScss(manager)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Trả về một chuỗi SCSS đã được định dạng đầy đủ, sẵn sàng để ghi vào tệp. Chuỗi này bao gồm việc nhập các biến kiểu cốt lõi và các lệnh gọi mixin tuần tự để đăng ký các thiết kế, thuộc tính gốc, truy vấn phương tiện, các lớp và bảng màu.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — toàn bộ nội dung của tệp SCSS.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const scssContent = generator.get();
// Kết quả: "@use \\"@dxtmisha/styles\\" as variables; \\n @include variables.setDesignsDesigns(...)"
`})}),`
`,c.jsx(n.h3,{id:`getproperties`,children:c.jsx(n.code,{children:`getProperties`})}),`
`,c.jsx(n.p,{children:`Tạo một cấu trúc bảng SCSS chuyên biệt cho tất cả các thuộc tính được định nghĩa trong hệ thống. Phương thức này tập trung vào các token (biến) chung nên có sẵn trong phạm vi CSS/SCSS toàn cục.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — một đoạn mã SCSS với lệnh gọi đến mixin `,c.jsx(n.code,{children:`setDesignsProperties`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const propertyMap = generator.getProperties();
`})}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`quy-trình-tạo-scss`,children:`Quy trình tạo SCSS`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesScss`}),` thực hiện chuyển đổi dữ liệu qua nhiều giai đoạn:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thu thập Thiết kế`}),`: Xác định tất cả các thiết kế đang hoạt động và tạo danh sách cho mixin `,c.jsx(n.code,{children:`setDesignsDesigns`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tích Danh mục`}),`: Phân phối các thuộc tính theo danh mục (root, class, theme) để tạo các khối tương ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân giải Bảng màu`}),`: Sử dụng `,c.jsx(n.code,{children:`PropertiesPalette`}),` để lấy danh sách các màu sắc và các bước bão hòa thực tế được sử dụng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tích Giá trị`}),`: Phương thức `,c.jsx(n.code,{children:`getValueItem`}),` kiểm tra từng giá trị so với các loại SCSS (chuỗi được đặt trong dấu ngoặc kép, mã HEX và kích thước có đơn vị được giữ nguyên không dùng ngoặc kép).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lắp ráp Cấu trúc`}),`: Tạo các bảng SCSS lồng nhau, tuân thủ thụt lề và dấu phân cách chính xác để đảm bảo mã Sass hợp lệ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-examples`,children:`Ví dụ (Examples)`}),`
`,c.jsx(n.h3,{id:`chu-kỳ-tạo-mã-đầy-đủ`,children:`Chu kỳ tạo mã đầy đủ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = new PropertiesItems(data)
const scss = new PropertiesScss(items)

// Lấy mã đã sẵn sàng để ghi vào variables.scss
const fileData = scss.get()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};