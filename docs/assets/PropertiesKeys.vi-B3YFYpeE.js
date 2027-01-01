import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesKeys - Bộ chuyển đổi ngữ nghĩa khóa`}),`
`,c.jsx(t.h1,{id:`lớp-propertieskeys`,children:`Lớp PropertiesKeys`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesKeys`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesKeys`}),` là một tiện ích tĩnh chuyên biệt được thiết kế để phân tích và chuyển đổi ý nghĩa ngữ nghĩa của các khóa token thiết kế. Nó đóng vai trò là "công cụ ngữ pháp" cho các tên thuộc tính, phân biệt giữa các khóa dữ liệu chức năng và các khóa siêu dữ liệu kiến trúc. Bằng cách cung cấp các cơ chế chuẩn hóa, thêm tiền tố dựa trên loại và phát hiện ký hiệu đặc biệt, nó đảm bảo rằng các khóa token luôn nhất quán và có thể dự đoán được bất kể định dạng nguồn của chúng (JSON, SCSS hoặc trạng thái nội bộ).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nhận dạng siêu dữ liệu`}),` — Phát hiện các khóa hệ thống được bảo vệ như `,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`type`}),` và các thuộc tính nội bộ bắt đầu bằng dấu gạch dưới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa tiền tố`}),` — Tự động loại bỏ các ký hiệu kiến trúc (như `,c.jsx(t.code,{children:`=`}),` hoặc `,c.jsx(t.code,{children:`|`}),`) để trích xuất tên ngữ nghĩa thuần túy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điều phối kiểu chữ`}),` — Tích hợp với `,c.jsx(t.code,{children:`toCamelCase`}),` để duy trì các quy ước đặt tên nhất quán trong toàn bộ cây token.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đổi khóa nhận biết loại (Type-Aware Re-keying)`}),` — Chuyển đổi linh hoạt các khóa dựa trên danh mục của chúng (ví dụ: thêm tiền tố `,c.jsx(t.code,{children:`media-`}),` cho các token media hoặc `,c.jsx(t.code,{children:`container-`}),` cho các truy vấn container).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khả năng tương thích SCSS`}),` — Xử lý định dạng đặc biệt cho các khóa tương thích với SCSS, bao gồm cả các dấu và (`,c.jsx(t.code,{children:`&`}),`) ở đầu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Là một lớp tiện ích tĩnh, `,c.jsx(t.code,{children:`PropertiesKeys`}),` không yêu cầu khởi tạo thực thể và sẵn sàng sử dụng ngay sau khi nhập.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Kiểm tra xem một khóa có phải là trường siêu dữ liệu không
const isReserved = PropertiesKeys.isSpecialKey('type')

// Phân giải một tên ngữ nghĩa sạch
const cleanName = PropertiesKeys.getName('=primary-color')
// Trả về: "primaryColor"
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSeparator(name): boolean`}),` — kiểm tra xem tên có phải là bộ phân tách cấu trúc token hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSpecialKey(key): boolean`}),` — Kiểm tra xem khóa có phải là trường siêu dữ liệu hệ thống được bảo vệ hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFull(name): boolean`}),` — Xác định xem tên có phải là một định nghĩa tuyệt đối/đầy đủ hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(name, camelCase?): string`}),` — Chuẩn hóa một khóa bằng cách loại bỏ các tiền tố và áp dụng camelCase tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reKey(key, type?): string`}),` — Chuyển đổi một khóa dựa trên loại kiến trúc của nó (media, container, scss, v.v.).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`quy-trình-chuyển-đổi-khóa-the-key-transformation-pipeline`,children:`Quy trình chuyển đổi khóa (The Key Transformation Pipeline)`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesKeys`}),` quản lý logic chuyển đổi giữa các định dạng đầu vào thô và các token nội bộ chuẩn hóa:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trích xuất ngữ nghĩa`}),`: Khi `,c.jsx(t.code,{children:`getName()`}),` được gọi, lớp sử dụng các regex của `,c.jsx(t.code,{children:`PropertiesTypes`}),` để xác định và loại bỏ các ký hiệu điều khiển (như `,c.jsx(t.code,{children:`=`}),` biểu thị một giá trị bất biến).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thêm tiền tố theo ngữ cảnh`}),`: Trong luồng `,c.jsx(t.code,{children:`reKey()`}),`, lớp kiểm tra `,c.jsx(t.code,{children:`_type`}),` của token. Nếu xác định được loại `,c.jsx(t.code,{children:`media`}),`, nó sẽ đảm bảo khóa phản ánh vai trò này một cách thông minh (ví dụ: `,c.jsx(t.code,{children:`desktop`}),` trở thành `,c.jsx(t.code,{children:`mediaDesktop`}),`), tránh các tiền tố dư thừa nếu chúng đã tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ trạng thái nội bộ`}),`: Kiểm tra `,c.jsx(t.code,{children:`isSpecialKey()`}),` là rất quan trọng đối với các công cụ duyệt cây; nó ngăn chặn việc xử lý các cơ chế nội bộ (các khóa bắt đầu bằng `,c.jsx(t.code,{children:`_`}),`) như thể chúng là các token thiết kế thực sự do người dùng định nghĩa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thích ứng nền tảng`}),`: Để tạo SCSS, lớp xử lý cụ thể việc thêm tiền tố `,c.jsx(t.code,{children:`&`}),`, cho phép các token thiết kế có thể sử dụng trực tiếp trong các khai báo kiểu lồng nhau.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};