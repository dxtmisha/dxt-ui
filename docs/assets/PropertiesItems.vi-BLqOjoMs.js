import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesItems - Bộ điều phối cây thuộc tính`}),`
`,c.jsx(n.h1,{id:`lớp-propertiesitems`,children:`Lớp PropertiesItems`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesItems`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesItems`}),` đóng vai trò là bộ điều phối trung tâm để điều hướng và tìm kiếm qua các cây thuộc tính thiết kế phức tạp. Nó cung cấp một lớp trừu tượng cấp cao giúp ẩn đi các chi tiết phức tạp của việc duyệt cây, giải mã chỉ mục và lọc theo thiết kế cụ thể. Cho dù bạn cần tìm một token cụ thể theo đường dẫn dấu chấm, thực hiện tìm kiếm toàn cục theo danh mục hay thực thi các thao tác đệ quy sâu, `,c.jsx(n.code,{children:`PropertiesItems`}),` đóng vai trò là công cụ chính để khám phá thuộc tính.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tập trung vào Thiết kế (Design Focusing)`}),` — Cho phép lọc toàn bộ phạm vi tương tác thuộc tính vào một chủ đề thiết kế hoặc cụm thành phần duy nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân giải Siêu dữ liệu Sâu`}),` — Chuyển đổi các chuỗi chỉ mục đơn giản (ví dụ: `,c.jsx(n.code,{children:`theme.colors.primary`}),`) thành các đối tượng thông tin toàn diện với ngữ cảnh cha đầy đủ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Công cụ Duyệt thống nhất`}),` — Cung cấp các cơ chế `,c.jsx(n.code,{children:`each`}),` và `,c.jsx(n.code,{children:`find`}),` nhất quán cho cả việc khám phá phân cấp token theo kiểu nông và đệ quy sâu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi Ngữ nghĩa Đường dẫn`}),` — Tự động xử lý chuẩn hóa đường dẫn, chuyển đổi kebab-to-camelCase và hỗ trợ các biểu tượng liên kết đặc biệt như `,c.jsx(n.code,{children:`?`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lọc theo Danh mục & Biến`}),` — Bao gồm các phương pháp tìm kiếm được tối ưu hóa để trích xuất các tập hợp con token dựa trên danh mục chức năng hoặc loại biến của chúng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`PropertiesItems(properties)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties: PropertyList`}),` — danh sách đầy đủ các thuộc tính (cây token) cần quản lý.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Khởi tạo manager với cây token
const manager = new PropertiesItems(allTokenData)

// 2. (Tùy chọn) Tập trung môi trường vào một thiết kế cụ thể
manager.setFocusDesign('my-theme')

// 3. Truy xuất cấu trúc đã lọc
const currentTokens = manager.get()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): PropertyList`}),` — trả về cấu trúc thuộc tính hiện tại (hỗ trợ lọc focus).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesigns(): string[]`}),` — trả về danh sách các tên thiết kế có sẵn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(index): PropertyItem`}),` — truy xuất một bản ghi thuộc tính cụ thể theo chỉ mục của nó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInfo(index): PropertyItemsItem`}),` — phân giải siêu dữ liệu đầy đủ và phân cấp cha cho một chỉ mục nhất định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getKeys(index): string[]`}),` — giải mã một chuỗi đường dẫn thành các phân đoạn khóa đã chuẩn hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name, item): string`}),` — trả về tên hiển thị của một thuộc tính, có tính đến việc đổi tên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getReName(name, item): string`}),` — trả về tên thuộc tính đã đổi tên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParentsName(parents, variable?): string[]`}),` — trả về danh sách tên danh mục cha.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMedia(): PropertyItemsMedia`}),` — trả về bản đồ truy vấn phương tiện và điểm ngắt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLink(design, component, value): string`}),` — giải quyết liên kết token thiết kế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLinkToName(design, component, value): void`}),` — liên kết token với tên thuộc tính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLinkToValue(design, component, value): void`}),` — liên kết token với giá trị thuộc tính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLinkForName(design, component, value): void`}),` — giải quyết liên kết cho tên thuộc tính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLinkByDesign(design, value): string`}),` — giải quyết liên kết dựa trên thiết kế hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`each(callback, property?): T[]`}),` — thực hiện duyệt đệ quy sâu của cây.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`eachMainOnly(callback, property?): T[]`}),` — lặp qua các thuộc tính token chính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`find(callback): PropertyItemsItem[]`}),` — tìm kiếm các bản ghi khớp với các điều kiện tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findCategory(category): PropertyItemsItem[]`}),` — trích xuất các token thuộc về các danh mục chức năng cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findVariable(variable): PropertyItemsItem[]`}),` — tìm kiếm thuộc tính theo biến CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFocusDesign(name, design?): boolean`}),` — kiểm tra xem thuộc tính có thuộc thiết kế hoạt động hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setFocusDesign(design): this`}),` — giới hạn phạm vi hoạt động ở một thiết kế cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write(name): void`}),` — lưu các thuộc tính vào tệp.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`luồng-khám-phá-siêu-dữ-liệu--duyệt-cây`,children:`Luồng Khám phá Siêu dữ liệu & Duyệt cây`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesItems`}),` điều phối một số luồng logic phức tạp:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giải mã chỉ mục`}),`: Khi một chỉ mục như `,c.jsx(n.code,{children:`theme.button-main.color`}),` được yêu cầu, nó chuẩn hóa các phân đoạn thành camelCase và phân giải chúng dựa trên các đối tượng `,c.jsx(n.code,{children:`value`}),` lồng nhau của cây.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý Ngữ cảnh Đường dẫn`}),`: Trong quá trình duyệt cây (`,c.jsx(n.code,{children:`each`}),`), lớp duy trì một ngăn xếp `,c.jsx(n.code,{children:`parents`}),`, cho phép mọi nút được khám phá biết chính xác vị trí của nó trong hệ thống phân cấp (quan trọng để tạo các biến CSS hoặc đường dẫn tài liệu).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cô lập Thiết kế`}),`: Bằng cách gọi `,c.jsx(n.code,{children:`setFocusDesign()`}),`, người dùng có thể chuyển đổi "chế độ xem" của toàn bộ cây. Các cuộc gọi tiếp theo đến `,c.jsx(n.code,{children:`get()`}),` hoặc `,c.jsx(n.code,{children:`each()`}),` sẽ tự động bỏ qua các thiết kế KHÔNG phải là thiết kế đang tập trung hoặc `,c.jsx(n.code,{children:`_constructor`}),` chung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa liên kết`}),`: Các phương thức như `,c.jsx(n.code,{children:`getLink()`}),` xử lý việc chuyển đổi các ký hiệu đường dẫn cũ (như `,c.jsx(n.code,{children:`??`}),` và `,c.jsx(n.code,{children:`?`}),`) thành các chỉ mục thuộc tính tuyệt đối, đủ điều kiện bằng cách thêm ngữ cảnh thiết kế và thành phần hiện tại vào trước.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};