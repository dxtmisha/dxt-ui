import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignStructure - Động cơ phân giải dữ liệu thành phần`}),`
`,c.jsx(n.h1,{id:`lớp-designstructure`,children:`Lớp DesignStructure`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`DesignStructure`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DesignStructure`}),` là bộ phân giải dữ liệu nền tảng cho các thành phần của hệ thống thiết kế. Nó điều phối việc đọc, lưu trữ (caching) và xử lý dữ liệu thành phần có cấu trúc, bao gồm các thuộc tính, phân cấp lớp CSS và các token kiểu dáng. Nó đóng vai trò là một lớp trừu tượng giữa các tệp cấu hình thô và các động cơ chuyển đổi mẫu.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Truy cập dữ liệu thống nhất`}),` — Cung cấp API tập trung để truy xuất tất cả siêu dữ liệu liên quan đến một thành phần cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ đệm thông minh`}),` — Sử dụng `,c.jsx(n.code,{children:`PropertiesCache`}),` để tránh các thao tác hệ thống tệp dư thừa và tăng tốc độ xử lý nhiều thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ánh xạ lớp con (Subclass Mapping)`}),` — Phân giải các phân cấp lớp CSS phức tạp cho các cấu trúc thành phần đệ quy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phơi bày Token kiểu dáng`}),` — Trích xuất và định dạng các token thiết kế thành một định dạng sẵn sàng cho việc tạo SCSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Điều phối quy ước đặt tên`}),` — Tiêu chuẩn hóa việc đặt tên thành phần, thiết kế và tệp trong toàn bộ quá trình xây dựng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:`Để khởi tạo một bộ phân giải cấu trúc, hãy cung cấp mã định danh của thành phần. Lớp sẽ tự động liên kết nó với cấu hình thiết kế của dự án hiện tại.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component?: string`}),` — Mã định danh cho thành phần (ví dụ: `,c.jsx(n.code,{children:`'button'`}),`, `,c.jsx(n.code,{children:`'list'`}),`). Mặc định là `,c.jsx(n.code,{children:`'component'`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const structure = new DesignStructure('button')
const properties = structure.get()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`thu-thập-dữ-liệu`,children:`Thu thập dữ liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): DesignStructureList`}),` — Truy xuất danh sách đầy đủ các thuộc tính và siêu dữ liệu của thành phần, có sử dụng bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getClasses(): DesignStructureClassesList`}),` — Phân giải phân cấp các lớp CSS cho thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStyles(): string[]`}),` — Trả về các token kiểu dáng đã được định dạng được lấy từ cấu trúc của thành phần.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`đặt-tên--định-danh`,children:`Đặt tên & Định danh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesign(): string`}),` — Trả về mã định danh hệ thống thiết kế hiện tại (ví dụ: `,c.jsx(n.code,{children:`'misha'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesignFirst(): string`}),` — Trả về mã định danh thiết kế được định dạng với chữ cái đầu viết hoa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentName(): string`}),` — Trả về tên thành phần thô.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentNameFirst(): string`}),` — Trả về tên thành phần với chữ cái đầu viết hoa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFullComponentName(): string`}),` — Kết hợp tên thiết kế và tên thành phần (ví dụ: `,c.jsx(n.code,{children:`'MishaButton'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFileName(): string`}),` — Trả về tên tệp tiêu chuẩn cho triển khai của thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPathName(): string`}),` — Trả về mã định danh duy nhất cho các khóa bộ nhớ đệm và đường dẫn hệ thống.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`quy-trình-phân-giải-the-resolution-pipeline`,children:`Quy trình phân giải (The Resolution Pipeline)`}),`
`,c.jsxs(n.p,{children:[`Khi dữ liệu được yêu cầu (ví dụ: thông qua `,c.jsx(n.code,{children:`get()`}),` hoặc `,c.jsx(n.code,{children:`getClasses()`}),`), lớp sẽ kích hoạt một quy trình phân giải theo mô-đun:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác thực bộ nhớ đệm`}),`: Đầu tiên, nó kiểm tra xem dữ liệu đã xử lý đã tồn tại trong `,c.jsx(n.code,{children:`PropertiesCache`}),` dưới một khóa được tạo bởi `,c.jsx(n.code,{children:`getPathName()`}),` hay chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ủy quyền mô-đun`}),`: Nếu dữ liệu thiếu trong bộ nhớ đệm, nó sẽ ủy quyền công việc nặng nề cho các lớp "Read" chuyên biệt:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`DesignStructureRead`}),`: Xử lý việc trích xuất các thuộc tính và giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`DesignStructureClasses`}),`: Quản lý việc xây dựng các cây lớp (class trees).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`DesignStructureStyles`}),`: Xử lý các token thành các chuỗi kiểu dáng.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu trữ lâu dài`}),`: Dữ liệu đã phân giải được lưu ngược trở lại vào bộ nhớ đệm để nâng cao hiệu suất cho các lần gọi tiếp theo trong cùng một chu kỳ xây dựng.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tích-hợp-với-các-động-cơ-mẫu`,children:`Tích hợp với các động cơ mẫu`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DesignStructure`}),` cung cấp "Nguồn sự thật" cho các lớp như `,c.jsx(n.code,{children:`DesignReplace`}),`. Bằng cách tiêu chuẩn hóa cách phân giải tên và đường dẫn, nó đảm bảo rằng mọi tệp được tạo (Vue, TS, SCSS) đều sử dụng các mã định danh nhất quán và duy trì các tham chiếu đường dẫn tương đối chính xác trong không gian làm việc.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};