import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesItems - Bộ điều phối cây thuộc tính`}),`
`,c.jsx(t.h1,{id:`lớp-propertiesitems`,children:`Lớp PropertiesItems`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesItems`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesItems`}),` đóng vai trò là bộ điều phối trung tâm để điều hướng và tìm kiếm qua các cây thuộc tính thiết kế phức tạp. Nó cung cấp một lớp trừu tượng cấp cao giúp ẩn đi các chi tiết phức tạp của việc duyệt cây, giải mã chỉ mục và lọc theo thiết kế cụ thể. Cho dù bạn cần tìm một token cụ thể theo đường dẫn dấu chấm, thực hiện tìm kiếm toàn cục theo danh mục hay thực thi các thao tác đệ quy sâu, `,c.jsx(t.code,{children:`PropertiesItems`}),` đóng vai trò là công cụ chính để khám phá thuộc tính.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tập trung vào Thiết kế (Design Focusing)`}),` — Cho phép lọc toàn bộ phạm vi tương tác thuộc tính vào một chủ đề thiết kế hoặc cụm thành phần duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải Siêu dữ liệu Sâu`}),` — Chuyển đổi các chuỗi chỉ mục đơn giản (ví dụ: `,c.jsx(t.code,{children:`theme.colors.primary`}),`) thành các đối tượng thông tin toàn diện với ngữ cảnh cha đầy đủ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Công cụ Duyệt thống nhất`}),` — Cung cấp các cơ chế `,c.jsx(t.code,{children:`each`}),` và `,c.jsx(t.code,{children:`find`}),` nhất quán cho cả việc khám phá phân cấp token theo kiểu nông và đệ quy sâu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển đổi Ngữ nghĩa Đường dẫn`}),` — Tự động xử lý chuẩn hóa đường dẫn, chuyển đổi kebab-to-camelCase và hỗ trợ các biểu tượng liên kết đặc biệt như `,c.jsx(t.code,{children:`?`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lọc theo Danh mục & Biến`}),` — Bao gồm các phương pháp tìm kiếm được tối ưu hóa để trích xuất các tập hợp con token dựa trên danh mục chức năng hoặc loại biến của chúng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`PropertiesItems(properties)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyList`}),` — danh sách đầy đủ các thuộc tính (cây token) cần quản lý.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Khởi tạo manager với cây token
const manager = new PropertiesItems(allTokenData)

// 2. (Tùy chọn) Tập trung môi trường vào một thiết kế cụ thể
manager.setFocusDesign('my-theme')

// 3. Truy xuất cấu trúc đã lọc
const currentTokens = manager.get()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): PropertyList`}),` — trả về cấu trúc thuộc tính hiện tại (hỗ trợ lọc focus).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesigns(): string[]`}),` — trả về danh sách các tên thiết kế có sẵn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(index): PropertyItem`}),` — truy xuất một bản ghi thuộc tính cụ thể theo chỉ mục của nó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInfo(index): PropertyItemsItem`}),` — phân giải siêu dữ liệu đầy đủ và phân cấp cha cho một chỉ mục nhất định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getKeys(index): string[]`}),` — giải mã một chuỗi đường dẫn thành các phân đoạn khóa đã chuẩn hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(name, item): string`}),` — trả về tên hiển thị của một thuộc tính, có tính đến việc đổi tên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getReName(name, item): string`}),` — trả về tên thuộc tính đã đổi tên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParentsName(parents, variable?): string[]`}),` — trả về danh sách tên danh mục cha.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMedia(): PropertyItemsMedia`}),` — trả về bản đồ truy vấn phương tiện và điểm ngắt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLink(design, component, value): string`}),` — giải quyết liên kết token thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLinkToName(design, component, value): void`}),` — liên kết token với tên thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLinkToValue(design, component, value): void`}),` — liên kết token với giá trị thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLinkForName(design, component, value): void`}),` — giải quyết liên kết cho tên thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLinkByDesign(design, value): string`}),` — giải quyết liên kết dựa trên thiết kế hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`each(callback, property?): T[]`}),` — thực hiện duyệt đệ quy sâu của cây.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`eachMainOnly(callback, property?): T[]`}),` — lặp qua các thuộc tính token chính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`find(callback): PropertyItemsItem[]`}),` — tìm kiếm các bản ghi khớp với các điều kiện tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findCategory(category): PropertyItemsItem[]`}),` — trích xuất các token thuộc về các danh mục chức năng cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findVariable(variable): PropertyItemsItem[]`}),` — tìm kiếm thuộc tính theo biến CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFocusDesign(name, design?): boolean`}),` — kiểm tra xem thuộc tính có thuộc thiết kế hoạt động hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setFocusDesign(design): this`}),` — giới hạn phạm vi hoạt động ở một thiết kế cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write(name): void`}),` — lưu các thuộc tính vào tệp.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`luồng-khám-phá-siêu-dữ-liệu--duyệt-cây`,children:`Luồng Khám phá Siêu dữ liệu & Duyệt cây`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesItems`}),` điều phối một số luồng logic phức tạp:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giải mã chỉ mục`}),`: Khi một chỉ mục như `,c.jsx(t.code,{children:`theme.button-main.color`}),` được yêu cầu, nó chuẩn hóa các phân đoạn thành camelCase và phân giải chúng dựa trên các đối tượng `,c.jsx(t.code,{children:`value`}),` lồng nhau của cây.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý Ngữ cảnh Đường dẫn`}),`: Trong quá trình duyệt cây (`,c.jsx(t.code,{children:`each`}),`), lớp duy trì một ngăn xếp `,c.jsx(t.code,{children:`parents`}),`, cho phép mọi nút được khám phá biết chính xác vị trí của nó trong hệ thống phân cấp (quan trọng để tạo các biến CSS hoặc đường dẫn tài liệu).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cô lập Thiết kế`}),`: Bằng cách gọi `,c.jsx(t.code,{children:`setFocusDesign()`}),`, người dùng có thể chuyển đổi "chế độ xem" của toàn bộ cây. Các cuộc gọi tiếp theo đến `,c.jsx(t.code,{children:`get()`}),` hoặc `,c.jsx(t.code,{children:`each()`}),` sẽ tự động bỏ qua các thiết kế KHÔNG phải là thiết kế đang tập trung hoặc `,c.jsx(t.code,{children:`_constructor`}),` chung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa liên kết`}),`: Các phương thức như `,c.jsx(t.code,{children:`getLink()`}),` xử lý việc chuyển đổi các ký hiệu đường dẫn cũ (như `,c.jsx(t.code,{children:`??`}),` và `,c.jsx(t.code,{children:`?`}),`) thành các chỉ mục thuộc tính tuyệt đối, đủ điều kiện bằng cách thêm ngữ cảnh thiết kế và thành phần hiện tại vào trước.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};