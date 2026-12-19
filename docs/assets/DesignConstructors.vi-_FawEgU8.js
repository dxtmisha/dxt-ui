import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/DesignConstructors - Trình quản lý các hàm khởi tạo thiết kế`}),`
`,c.jsx(n.h1,{id:`lớp-designconstructors`,children:`Lớp DesignConstructors`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DesignConstructors`}),` đóng vai trò là trình điều phối cấp cao để quản lý tất cả các constructor của thành phần trong hệ thống thiết kế. Nó xử lý các hoạt động hàng loạt, chẳng hạn như cập nhật tất cả các constructor hiện có cùng một lúc và quản lý việc hợp nhất các kiểu dáng thành phần vào các xuất bản thư viện toàn cầu.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý vòng đời hàng loạt`}),` — Có thể kích hoạt cập nhật cho tất cả các thành phần trong thư mục `,c.jsx(n.code,{children:`constructors`}),` hoặc nhắm mục tiêu vào một thành phần cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý bộ nhớ đệm (Cache)`}),` — Tự động xóa bộ nhớ đệm thuộc tính trước khi bắt đầu quá trình tạo để đảm bảo dữ liệu luôn mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp nhất kiểu dáng tự động`}),` — Quét tất cả các thành phần và tạo một điểm nhập SCSS tập trung cho thư viện toàn cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khám phá danh mục`}),` — Tự động xác định tất cả các constructor thành phần nằm trong đường dẫn nguồn của hệ thống.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:`Để khởi tạo trình quản lý, hãy sử dụng hàm khởi tạo. Nếu một tên được cung cấp, các hoạt động sẽ bị giới hạn ở thành phần cụ thể đó.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — Mã định danh duy nhất tùy chọn của một thành phần cần xử lý.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignConstructors } from '@dxtmisha/scripts'

// Trình quản lý cho tất cả các constructor
const manager = new DesignConstructors()
manager.make()

// Trình quản lý cho một thành phần cụ thể
const buttonManager = new DesignConstructors('button')
buttonManager.make()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Bắt đầu quá trình tạo hoặc cập nhật cho một hoặc tất cả các constructor được xác định và làm mới các kiểu dáng toàn cục.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponents(): string[]`}),` — Trả về danh sách tất cả các mã định danh thành phần được tìm thấy trong thư mục constructors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentsStyle(): string[]`}),` — Trả về một mảng các câu lệnh SCSS `,c.jsx(n.code,{children:`@forward`}),` cho tất cả các thành phần đã đăng ký.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`tạo-kiểu-dáng-toàn-cục-global-style-generation`,children:`Tạo kiểu dáng toàn cục (Global Style Generation)`}),`
`,c.jsxs(n.p,{children:[`Một trong những trách nhiệm chính của lớp này là duy trì tệp `,c.jsx(n.code,{children:`style.scss`}),` trong thư mục gốc của thư viện. Phương thức `,c.jsx(n.code,{children:`makeStyle()`}),` thực hiện các công việc sau:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quét`}),`: Lấy danh sách tất cả các thành phần thông qua `,c.jsx(n.code,{children:`getComponents()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ánh xạ đường dẫn`}),`: Xây dựng các quy tắc `,c.jsx(n.code,{children:`@forward`}),` trỏ đến tệp kiểu dáng riêng lẻ của mỗi thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ghi tệp`}),`: Ghi các quy tắc này vào tệp `,c.jsx(n.code,{children:`packages/library/style.scss`}),` tập trung, đảm bảo rằng các kiểu dáng của toàn bộ hệ thống thiết kế có thể truy cập được thông qua một lần nhập (import) duy nhất.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`quy-trình-thực-thi`,children:`Quy trình thực thi`}),`
`,c.jsxs(n.p,{children:[`Khi `,c.jsx(n.code,{children:`make()`}),` được gọi, lớp sẽ tuân theo trình tự sau:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dọn dẹp`}),`: Xóa `,c.jsx(n.code,{children:`PropertiesCache`}),` để ngăn dữ liệu cũ ảnh hưởng đến kết quả đầu ra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ủy quyền`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Nếu `,c.jsx(n.code,{children:`name`}),` được cung cấp trong quá trình khởi tạo, nó sẽ tạo một `,c.jsx(n.code,{children:`DesignConstructor`}),` mới cho thành phần đó và gọi phương thức `,c.jsx(n.code,{children:`make()`}),` của nó.`]}),`
`,c.jsxs(n.li,{children:[`Nếu không có `,c.jsx(n.code,{children:`name`}),` nào được cung cấp, nó sẽ lặp qua tất cả các thành phần được phát hiện, tạo một `,c.jsx(n.code,{children:`DesignConstructor`}),` cho mỗi thành phần và kích hoạt các bản cập nhật của chúng.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp nhất`}),`: Cuối cùng, nó gọi `,c.jsx(n.code,{children:`makeStyle()`}),` để đồng bộ hóa các xuất bản kiểu dáng toàn cục với danh sách thành phần hiện tại.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};