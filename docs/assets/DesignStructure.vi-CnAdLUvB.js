import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignStructure - Động cơ phân giải dữ liệu thành phần`}),`
`,c.jsx(t.h1,{id:`lớp-designstructure`,children:`Lớp DesignStructure`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`DesignStructure`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignStructure`}),` là bộ phân giải dữ liệu nền tảng cho các thành phần của hệ thống thiết kế. Nó điều phối việc đọc, lưu trữ (caching) và xử lý dữ liệu thành phần có cấu trúc, bao gồm các thuộc tính, phân cấp lớp CSS và các token kiểu dáng. Nó đóng vai trò là một lớp trừu tượng giữa các tệp cấu hình thô và các động cơ chuyển đổi mẫu.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Truy cập dữ liệu thống nhất`}),` — Cung cấp API tập trung để truy xuất tất cả siêu dữ liệu liên quan đến một thành phần cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ đệm thông minh`}),` — Sử dụng `,c.jsx(t.code,{children:`PropertiesCache`}),` để tránh các thao tác hệ thống tệp dư thừa và tăng tốc độ xử lý nhiều thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ánh xạ lớp con (Subclass Mapping)`}),` — Phân giải các phân cấp lớp CSS phức tạp cho các cấu trúc thành phần đệ quy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phơi bày Token kiểu dáng`}),` — Trích xuất và định dạng các token thiết kế thành một định dạng sẵn sàng cho việc tạo SCSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điều phối quy ước đặt tên`}),` — Tiêu chuẩn hóa việc đặt tên thành phần, thiết kế và tệp trong toàn bộ quá trình xây dựng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Để khởi tạo một bộ phân giải cấu trúc, hãy cung cấp mã định danh của thành phần. Lớp sẽ tự động liên kết nó với cấu hình thiết kế của dự án hiện tại.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component?: string`}),` — Mã định danh cho thành phần (ví dụ: `,c.jsx(t.code,{children:`'button'`}),`, `,c.jsx(t.code,{children:`'list'`}),`). Mặc định là `,c.jsx(t.code,{children:`'component'`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const structure = new DesignStructure('button')
const properties = structure.get()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`thu-thập-dữ-liệu`,children:`Thu thập dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): DesignStructureList`}),` — Truy xuất danh sách đầy đủ các thuộc tính và siêu dữ liệu của thành phần, có sử dụng bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getClasses(): DesignStructureClassesList`}),` — Phân giải phân cấp các lớp CSS cho thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStyles(): string[]`}),` — Trả về các token kiểu dáng đã được định dạng được lấy từ cấu trúc của thành phần.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`đặt-tên--định-danh`,children:`Đặt tên & Định danh`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesign(): string`}),` — Trả về mã định danh hệ thống thiết kế hiện tại (ví dụ: `,c.jsx(t.code,{children:`'misha'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesignFirst(): string`}),` — Trả về mã định danh thiết kế được định dạng với chữ cái đầu viết hoa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentName(): string`}),` — Trả về tên thành phần thô.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentNameFirst(): string`}),` — Trả về tên thành phần với chữ cái đầu viết hoa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFullComponentName(): string`}),` — Kết hợp tên thiết kế và tên thành phần (ví dụ: `,c.jsx(t.code,{children:`'MishaButton'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFileName(): string`}),` — Trả về tên tệp tiêu chuẩn cho triển khai của thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPathName(): string`}),` — Trả về mã định danh duy nhất cho các khóa bộ nhớ đệm và đường dẫn hệ thống.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`quy-trình-phân-giải-the-resolution-pipeline`,children:`Quy trình phân giải (The Resolution Pipeline)`}),`
`,c.jsxs(t.p,{children:[`Khi dữ liệu được yêu cầu (ví dụ: thông qua `,c.jsx(t.code,{children:`get()`}),` hoặc `,c.jsx(t.code,{children:`getClasses()`}),`), lớp sẽ kích hoạt một quy trình phân giải theo mô-đun:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác thực bộ nhớ đệm`}),`: Đầu tiên, nó kiểm tra xem dữ liệu đã xử lý đã tồn tại trong `,c.jsx(t.code,{children:`PropertiesCache`}),` dưới một khóa được tạo bởi `,c.jsx(t.code,{children:`getPathName()`}),` hay chưa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ủy quyền mô-đun`}),`: Nếu dữ liệu thiếu trong bộ nhớ đệm, nó sẽ ủy quyền công việc nặng nề cho các lớp "Read" chuyên biệt:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`DesignStructureRead`}),`: Xử lý việc trích xuất các thuộc tính và giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`DesignStructureClasses`}),`: Quản lý việc xây dựng các cây lớp (class trees).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`DesignStructureStyles`}),`: Xử lý các token thành các chuỗi kiểu dáng.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu trữ lâu dài`}),`: Dữ liệu đã phân giải được lưu ngược trở lại vào bộ nhớ đệm để nâng cao hiệu suất cho các lần gọi tiếp theo trong cùng một chu kỳ xây dựng.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tích-hợp-với-các-động-cơ-mẫu`,children:`Tích hợp với các động cơ mẫu`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DesignStructure`}),` cung cấp "Nguồn sự thật" cho các lớp như `,c.jsx(t.code,{children:`DesignReplace`}),`. Bằng cách tiêu chuẩn hóa cách phân giải tên và đường dẫn, nó đảm bảo rằng mọi tệp được tạo (Vue, TS, SCSS) đều sử dụng các mã định danh nhất quán và duy trì các tham chiếu đường dẫn tương đối chính xác trong không gian làm việc.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};