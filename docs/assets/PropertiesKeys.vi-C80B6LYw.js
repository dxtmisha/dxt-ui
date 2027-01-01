import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesKeys - Bộ chuyển đổi ngữ nghĩa khóa`}),`
`,c.jsx(n.h1,{id:`lớp-propertieskeys`,children:`Lớp PropertiesKeys`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesKeys`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesKeys`}),` là một tiện ích tĩnh chuyên biệt được thiết kế để phân tích và chuyển đổi ý nghĩa ngữ nghĩa của các khóa token thiết kế. Nó đóng vai trò là "công cụ ngữ pháp" cho các tên thuộc tính, phân biệt giữa các khóa dữ liệu chức năng và các khóa siêu dữ liệu kiến trúc. Bằng cách cung cấp các cơ chế chuẩn hóa, thêm tiền tố dựa trên loại và phát hiện ký hiệu đặc biệt, nó đảm bảo rằng các khóa token luôn nhất quán và có thể dự đoán được bất kể định dạng nguồn của chúng (JSON, SCSS hoặc trạng thái nội bộ).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nhận dạng siêu dữ liệu`}),` — Phát hiện các khóa hệ thống được bảo vệ như `,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`type`}),` và các thuộc tính nội bộ bắt đầu bằng dấu gạch dưới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa tiền tố`}),` — Tự động loại bỏ các ký hiệu kiến trúc (như `,c.jsx(n.code,{children:`=`}),` hoặc `,c.jsx(n.code,{children:`|`}),`) để trích xuất tên ngữ nghĩa thuần túy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Điều phối kiểu chữ`}),` — Tích hợp với `,c.jsx(n.code,{children:`toCamelCase`}),` để duy trì các quy ước đặt tên nhất quán trong toàn bộ cây token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đổi khóa nhận biết loại (Type-Aware Re-keying)`}),` — Chuyển đổi linh hoạt các khóa dựa trên danh mục của chúng (ví dụ: thêm tiền tố `,c.jsx(n.code,{children:`media-`}),` cho các token media hoặc `,c.jsx(n.code,{children:`container-`}),` cho các truy vấn container).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khả năng tương thích SCSS`}),` — Xử lý định dạng đặc biệt cho các khóa tương thích với SCSS, bao gồm cả các dấu và (`,c.jsx(n.code,{children:`&`}),`) ở đầu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Là một lớp tiện ích tĩnh, `,c.jsx(n.code,{children:`PropertiesKeys`}),` không yêu cầu khởi tạo thực thể và sẵn sàng sử dụng ngay sau khi nhập.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Kiểm tra xem một khóa có phải là trường siêu dữ liệu không
const isReserved = PropertiesKeys.isSpecialKey('type')

// Phân giải một tên ngữ nghĩa sạch
const cleanName = PropertiesKeys.getName('=primary-color')
// Trả về: "primaryColor"
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSeparator(name): boolean`}),` — kiểm tra xem tên có phải là bộ phân tách cấu trúc token hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSpecialKey(key): boolean`}),` — Kiểm tra xem khóa có phải là trường siêu dữ liệu hệ thống được bảo vệ hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFull(name): boolean`}),` — Xác định xem tên có phải là một định nghĩa tuyệt đối/đầy đủ hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name, camelCase?): string`}),` — Chuẩn hóa một khóa bằng cách loại bỏ các tiền tố và áp dụng camelCase tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reKey(key, type?): string`}),` — Chuyển đổi một khóa dựa trên loại kiến trúc của nó (media, container, scss, v.v.).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`quy-trình-chuyển-đổi-khóa-the-key-transformation-pipeline`,children:`Quy trình chuyển đổi khóa (The Key Transformation Pipeline)`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesKeys`}),` quản lý logic chuyển đổi giữa các định dạng đầu vào thô và các token nội bộ chuẩn hóa:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trích xuất ngữ nghĩa`}),`: Khi `,c.jsx(n.code,{children:`getName()`}),` được gọi, lớp sử dụng các regex của `,c.jsx(n.code,{children:`PropertiesTypes`}),` để xác định và loại bỏ các ký hiệu điều khiển (như `,c.jsx(n.code,{children:`=`}),` biểu thị một giá trị bất biến).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thêm tiền tố theo ngữ cảnh`}),`: Trong luồng `,c.jsx(n.code,{children:`reKey()`}),`, lớp kiểm tra `,c.jsx(n.code,{children:`_type`}),` của token. Nếu xác định được loại `,c.jsx(n.code,{children:`media`}),`, nó sẽ đảm bảo khóa phản ánh vai trò này một cách thông minh (ví dụ: `,c.jsx(n.code,{children:`desktop`}),` trở thành `,c.jsx(n.code,{children:`mediaDesktop`}),`), tránh các tiền tố dư thừa nếu chúng đã tồn tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ trạng thái nội bộ`}),`: Kiểm tra `,c.jsx(n.code,{children:`isSpecialKey()`}),` là rất quan trọng đối với các công cụ duyệt cây; nó ngăn chặn việc xử lý các cơ chế nội bộ (các khóa bắt đầu bằng `,c.jsx(n.code,{children:`_`}),`) như thể chúng là các token thiết kế thực sự do người dùng định nghĩa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thích ứng nền tảng`}),`: Để tạo SCSS, lớp xử lý cụ thể việc thêm tiền tố `,c.jsx(n.code,{children:`&`}),`, cho phép các token thiết kế có thể sử dụng trực tiếp trong các khai báo kiểu lồng nhau.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};