import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignConstructors - Trình quản lý các hàm khởi tạo thiết kế`}),`
`,c.jsx(t.h1,{id:`lớp-designconstructors`,children:`Lớp DesignConstructors`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignConstructors`}),` đóng vai trò là trình điều phối cấp cao để quản lý tất cả các constructor của thành phần trong hệ thống thiết kế. Nó xử lý các hoạt động hàng loạt, chẳng hạn như cập nhật tất cả các constructor hiện có cùng một lúc và quản lý việc hợp nhất các kiểu dáng thành phần vào các xuất bản thư viện toàn cầu.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý vòng đời hàng loạt`}),` — Có thể kích hoạt cập nhật cho tất cả các thành phần trong thư mục `,c.jsx(t.code,{children:`constructors`}),` hoặc nhắm mục tiêu vào một thành phần cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý bộ nhớ đệm (Cache)`}),` — Tự động xóa bộ nhớ đệm thuộc tính trước khi bắt đầu quá trình tạo để đảm bảo dữ liệu luôn mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất kiểu dáng tự động`}),` — Quét tất cả các thành phần và tạo một điểm nhập SCSS tập trung cho thư viện toàn cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khám phá danh mục`}),` — Tự động xác định tất cả các constructor thành phần nằm trong đường dẫn nguồn của hệ thống.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Để khởi tạo trình quản lý, hãy sử dụng hàm khởi tạo. Nếu một tên được cung cấp, các hoạt động sẽ bị giới hạn ở thành phần cụ thể đó.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — Mã định danh duy nhất tùy chọn của một thành phần cần xử lý.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignConstructors } from '@dxtmisha/scripts/ui'

// Trình quản lý cho tất cả các constructor
const manager = new DesignConstructors()
manager.make()

// Trình quản lý cho một thành phần cụ thể
const buttonManager = new DesignConstructors('button')
buttonManager.make()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Bắt đầu quá trình tạo hoặc cập nhật cho một hoặc tất cả các constructor được xác định và làm mới các kiểu dáng toàn cục.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponents(): string[]`}),` — Trả về danh sách tất cả các mã định danh thành phần được tìm thấy trong thư mục constructors.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentsStyle(): string[]`}),` — Trả về một mảng các câu lệnh SCSS `,c.jsx(t.code,{children:`@forward`}),` cho tất cả các thành phần đã đăng ký.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`tạo-kiểu-dáng-toàn-cục-global-style-generation`,children:`Tạo kiểu dáng toàn cục (Global Style Generation)`}),`
`,c.jsxs(t.p,{children:[`Một trong những trách nhiệm chính của lớp này là duy trì tệp `,c.jsx(t.code,{children:`style.scss`}),` trong thư mục gốc của thư viện. Phương thức `,c.jsx(t.code,{children:`makeStyle()`}),` thực hiện các công việc sau:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quét`}),`: Lấy danh sách tất cả các thành phần thông qua `,c.jsx(t.code,{children:`getComponents()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ánh xạ đường dẫn`}),`: Xây dựng các quy tắc `,c.jsx(t.code,{children:`@forward`}),` trỏ đến tệp kiểu dáng riêng lẻ của mỗi thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ghi tệp`}),`: Ghi các quy tắc này vào tệp `,c.jsx(t.code,{children:`packages/library/style.scss`}),` tập trung, đảm bảo rằng các kiểu dáng của toàn bộ hệ thống thiết kế có thể truy cập được thông qua một lần nhập (import) duy nhất.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`quy-trình-thực-thi`,children:`Quy trình thực thi`}),`
`,c.jsxs(t.p,{children:[`Khi `,c.jsx(t.code,{children:`make()`}),` được gọi, lớp sẽ tuân theo trình tự sau:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dọn dẹp`}),`: Xóa `,c.jsx(t.code,{children:`PropertiesCache`}),` để ngăn dữ liệu cũ ảnh hưởng đến kết quả đầu ra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ủy quyền`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Nếu `,c.jsx(t.code,{children:`name`}),` được cung cấp trong quá trình khởi tạo, nó sẽ tạo một `,c.jsx(t.code,{children:`DesignConstructor`}),` mới cho thành phần đó và gọi phương thức `,c.jsx(t.code,{children:`make()`}),` của nó.`]}),`
`,c.jsxs(t.li,{children:[`Nếu không có `,c.jsx(t.code,{children:`name`}),` nào được cung cấp, nó sẽ lặp qua tất cả các thành phần được phát hiện, tạo một `,c.jsx(t.code,{children:`DesignConstructor`}),` cho mỗi thành phần và kích hoạt các bản cập nhật của chúng.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất`}),`: Cuối cùng, nó gọi `,c.jsx(t.code,{children:`makeStyle()`}),` để đồng bộ hóa các xuất bản kiểu dáng toàn cục với danh sách thành phần hiện tại.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};