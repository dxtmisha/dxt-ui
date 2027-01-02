import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignReplace - Động cơ chuyển đổi mẫu`}),`
`,c.jsx(t.h1,{id:`lớp-designreplace`,children:`Lớp DesignReplace`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`DesignReplace`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignReplace`}),` là động cơ cốt lõi để chuyển đổi các tệp mẫu (templates) thô thành mã nguồn sẵn sàng cho dự án. Nó sử dụng một hệ thống đánh dấu chuyên biệt để xác định các phần văn bản cần được thay thế linh hoạt bằng tên thành phần, định nghĩa thuộc tính, kiểu dữ liệu hoặc logic tạo kiểu dáng được lấy từ `,c.jsx(t.code,{children:`DesignStructure`}),` của thành phần.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải nhãn thông minh`}),` — Xác định và thay thế các khối văn bản được giới hạn bởi các nhận xét cụ thể (ví dụ: `,c.jsx(t.code,{children:`// :type`}),` hoặc `,c.jsx(t.code,{children:`<!-- :props -->`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đặt tên theo ngữ cảnh`}),` — Tự động chuyển đổi các trình giữ chỗ (placeholders) chung như `,c.jsx(t.code,{children:`[project]`}),`, `,c.jsx(t.code,{children:`[design]`}),`, và `,c.jsx(t.code,{children:`[component]`}),` dựa trên cấu hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiêm kiểu dữ liệu (Type Injection)`}),` — Tạo các liên hợp kiểu (type unions) và giao diện TypeScript phức tạp trực tiếp từ siêu dữ liệu thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ánh xạ giá trị mặc định`}),` — Phân giải và tiêm các giá trị mặc định cho các thuộc tính vào các đối tượng hoặc đối số constructor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo lớp có điều kiện`}),` — Tạo các đối tượng liên kết lớp Vue/TS và ánh xạ bộ chọn CSS được tối ưu hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa đường dẫn`}),` — Tự động phân giải các đường dẫn nhập (import) tương đối dựa trên vị trí của tệp mục tiêu trong cây dự án.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Để khởi tạo một động cơ thay thế, hãy truyền vào cấu trúc dữ liệu của thành phần, mã định danh nhãn mục tiêu và chuỗi mẫu.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`structure: DesignStructure`}),` — Nguồn sự thật cho siêu dữ liệu và các quy tắc cấu trúc của thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mark: string`}),` — Nhãn chính được sử dụng trong các mẫu để xác định các thành phần (ví dụ: `,c.jsx(t.code,{children:`'button'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sample: string`}),` — Nội dung văn bản của mẫu cần được sửa đổi.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const engine = new DesignReplace(structure, 'button', templateContent)
engine.replaceName().replaceType()
const output = engine.get()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getRoot(): string`}),` — trả về đường dẫn gốc tương đối để nhập khẩu mô-đun.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`get(): string`}),` — Trả về phiên bản cuối cùng của mẫu sau tất cả các chuyển đổi.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getNameFile(name: string): string`}),` — Xử lý tên tệp hoặc chuỗi để thay thế các trình giữ chỗ cấp dự án.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`replaceName(): this`}),` — Thay thế các nhãn tên thành phần chính trong toàn bộ mẫu.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`replacePath(): this`}),` — Sửa các đường dẫn tương đối (`,c.jsx(t.code,{children:`../../../`}),`) để trỏ đến đúng vị trí gốc của dự án.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`replaceMark(name: string, data: string[], end = ''): this`}),` — Thực hiện thay thế khối cho một nhãn cụ thể bằng cách tiêm một mảng các chuỗi.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`replaceOnce(name?: string, removeReplacement?: boolean | Function): this`}),` — Xử lý các dấu thay thế một lần (`,c.jsx(t.code,{children:`.once`}),`).`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tự-động-hóa-thuộc-tính--kiểu-dữ-liệu`,children:`Tự động hóa thuộc tính & kiểu dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceType(constructor?: string): this`}),` — Tạo và tiêm các kiểu TypeScript cho tất cả các thuộc tính thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceDefault(): this`}),` — Tiêm các giá trị mặc định cho các thuộc tính vào mẫu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceProps(): this`}),` — Tạo các đối tượng định nghĩa thuộc tính kiểu Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replacePropsValues(): this`}),` — Tạo các mảng giá trị được phép cho các thuộc tính (enums/unions).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`kiểu-dáng--lớp-classes`,children:`Kiểu dáng & Lớp (Classes)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceClasses(template?: Function, end = ''): this`}),` — Tạo danh sách các lớp CSS có sẵn dựa trên cấu trúc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceClassesValues(): this`}),` — Tạo logic liên kết lớp động cho các tệp triển khai logic.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceStylesValues(): this`}),` — Ánh xạ các thuộc tính thành phần với các biến tùy chỉnh CSS (CSS Variables).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceConstructorClasses(): this`}),` — Trình tạo lớp chuyên biệt cho các constructor của thành phần.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`hệ-thống-đánh-dấu-marking-system`,children:`Hệ thống đánh dấu (Marking System)`}),`
`,c.jsx(t.p,{children:`Động cơ quét các mẫu nhận xét cụ thể để xác định nơi tiêm mã. Nó hỗ trợ nhiều kiểu nhận xét:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Logic nội dòng`}),`: `,c.jsx(t.code,{children:`// :label data`}),` hoặc `,c.jsx(t.code,{children:`/* :label */ content /* :label.end */`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nhận xét mẫu`}),`: `,c.jsx(t.code,{children:`<!-- :label --> content <!-- :label.end -->`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tính đặc hiệu của thuộc tính`}),`: `,c.jsx(t.code,{children:`:label.propertyName.none`}),` (được sử dụng để loại trừ các thuộc tính cụ thể khỏi một khối).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`quy-trình-chuyển-đổi`,children:`Quy trình chuyển đổi`}),`
`,c.jsxs(t.p,{children:[`Khi một phương thức thay thế như `,c.jsx(t.code,{children:`replaceType()`}),` được gọi, lớp sẽ:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quét`}),`: Xác định vị trí các dấu bắt đầu và kết thúc cho nhãn `,c.jsx(t.code,{children:`type`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tham chiếu cấu trúc`}),`: Lặp qua các thuộc tính trong `,c.jsx(t.code,{children:`DesignStructure`}),` được cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải logic`}),`: Xác định cú pháp TypeScript chính xác cho mỗi thuộc tính dựa trên kiểu giá trị của nó (boolean, string, hoặc union).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiêm mã`}),`: Thay thế nội dung giữa các dấu bằng mã mới được tạo, duy trì lề (indentation) ban đầu.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};