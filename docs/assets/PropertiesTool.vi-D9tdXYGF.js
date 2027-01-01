import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesTool - Tiện ích thuộc tính`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestool`,children:`Lớp PropertiesTool`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesTool`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesTool`}),` cung cấp một tập hợp các tiện ích tĩnh để xử lý việc đặt tên thành phần, phân giải đường dẫn và đọc các tệp cấu hình của hệ thống thiết kế. Nó đóng vai trò là một công cụ hỗ trợ cho các lớp khác, đảm bảo tính nhất quán trong quy ước đặt tên và cung cấp khả năng truy cập hiệu quả vào các tài nguyên tệp.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa Đặt tên`}),` — tạo tên thành phần và tên lớp CSS nhất quán (camelCase).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Logic Constructor`}),` — bao gồm chức năng để xác định và tải các thuộc tính trình xây dựng cơ sở.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp Bộ nhớ đệm`}),` — cung cấp khả năng đọc các tệp thuộc tính hiệu quả thông qua hệ thống bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cấu hình Linh hoạt`}),` — lấy các định danh thiết kế đang hoạt động trực tiếp từ cài đặt môi trường.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Lớp này chỉ cung cấp các phương thức tĩnh, vì vậy không cần phải khởi tạo thông qua `,c.jsx(t.code,{children:`new`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Gọi trực tiếp các phương thức tĩnh
const isConst = PropertiesTool.isConstructor('basic')
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`isconstructor`,children:c.jsx(t.code,{children:`isConstructor`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem tên thiết kế được cung cấp có khớp với khóa trình xây dựng (constructor) của hệ thống hay không. Điều này rất cần thiết để tách biệt các thuộc tính meta cơ sở khỏi các thuộc tính cụ thể liên quan đến chủ đề.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — tên thiết kế cần xác minh.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu thiết kế là một trình xây dựng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = PropertiesTool.isConstructor('dxt.constructor');
// Kết quả: true
`})}),`
`,c.jsx(t.h3,{id:`getdesigns`,children:c.jsx(t.code,{children:`getDesigns`})}),`
`,c.jsx(t.p,{children:`Trả về danh sách các định danh thiết kế có sẵn trong môi trường hiện tại. Danh sách này bao gồm trình xây dựng hệ thống và thiết kế được chỉ định trong cấu hình chính của dự án.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string[]`}),` — một mảng gồm tên các thiết kế.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const list = PropertiesTool.getDesigns();
// Kết quả: ['dxt.constructor', 'my-project-design']
`})}),`
`,c.jsx(t.h3,{id:`getcomponentname`,children:c.jsx(t.code,{children:`getComponentName`})}),`
`,c.jsxs(t.p,{children:[`Tạo một chuỗi tên thành phần đã được chuẩn hóa bằng cách kết hợp tên thiết kế và tên thành phần. Tên thành phần được tự động chuyển đổi sang `,c.jsx(t.code,{children:`camelCase`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — tên thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` (tùy chọn) — tên thành phần.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — tên được tạo ra (ví dụ: `,c.jsx(t.code,{children:`designName-componentName`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const name = PropertiesTool.getComponentName('basic', 'button-primary');
// Kết quả: "basic-buttonPrimary"
`})}),`
`,c.jsx(t.h3,{id:`getclassname`,children:c.jsx(t.code,{children:`getClassName`})}),`
`,c.jsxs(t.p,{children:[`Tương tự như `,c.jsx(t.code,{children:`getComponentName`}),`, nhưng trả về một chuỗi được định dạng dưới dạng bộ chọn lớp CSS (bắt đầu bằng dấu chấm).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — tên thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` (tùy chọn) — tên thành phần.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — một chuỗi lớp CSS.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const selector = PropertiesTool.getClassName('basic', 'button');
// Kết quả: ".basic-button"
`})}),`
`,c.jsx(t.h3,{id:`readfile`,children:c.jsx(t.code,{children:`readFile`})}),`
`,c.jsxs(t.p,{children:[`Đọc và trả về danh sách các thuộc tính (token) từ hệ thống tệp. Đối với trình xây dựng, nó trả về một bản sao của các thuộc tính cơ sở từ `,c.jsx(t.code,{children:`properties.json`}),`; đối với các trường hợp khác, nó đọc tệp thuộc tính thông qua bộ nhớ đệm hệ thống.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — tên thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string[] | undefined`}),` — đường dẫn thư mục chứa tệp.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`PropertyList | undefined`}),` — một đối tượng thuộc tính hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu đường dẫn không được cung cấp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const data = PropertiesTool.readFile('basic', ['src', 'theme', 'settings', 'button']);
`})}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`cơ-chế-phân-giải-tên-the-name-resolution-mechanism`,children:`Cơ chế phân giải tên (The Name Resolution Mechanism)`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển đổi kiểu chữ`}),`: Tất cả tên thành phần đầu vào đều trải qua `,c.jsx(t.code,{children:`toCamelCase`}),` trước khi được hợp nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thêm tiền tố`}),`: Các phương thức công khai luôn thêm tên thiết kế vào đầu, giúp ngăn chặn xung đột kiểu khi sử dụng nhiều chủ đề cùng lúc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đọc tệp an toàn`}),`: Khi đọc tệp thông qua `,c.jsx(t.code,{children:`readFile`}),` cho trình xây dựng, việc sao chép sâu (`,c.jsx(t.code,{children:`copyObject`}),`) được sử dụng để ngăn chặn sự thay đổi vô ý đối với các cài đặt cơ sở toàn cục bởi các công cụ khác.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-examples`,children:`Ví dụ (Examples)`}),`
`,c.jsx(t.h3,{id:`tạo-một-lớp-css-cho-một-thành-phần-động`,children:`Tạo một lớp CSS cho một thành phần động`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const design = 'basic'
const component = 'input-field'

const className = PropertiesTool.getClassName(design, component)
// Kết quả: .basic-inputField
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};