import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignUi - Bộ điều phối cơ sở hạ tầng UI`}),`
`,c.jsx(t.h1,{id:`lớp-designui`,children:`Lớp DesignUi`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignUi`}),` là bộ điều phối trung tâm chịu trách nhiệm khởi tạo và đồng bộ hóa toàn bộ cơ sở hạ tầng của thư viện UI. Nó điều phối các tác vụ cấp cao như xây dựng lại kiểu dáng, tạo tài liệu, cập nhật kiến trúc thành phần và cấu hình siêu dữ liệu phân phối gói.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điều phối tập trung`}),` — Quản lý luồng thực thi của nhiều trình tạo chuyên biệt (Styles, Wiki, Components).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo tăng dần`}),` — Hỗ trợ khởi tạo một thành phần cụ thể hoặc toàn bộ bộ thư viện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý bộ nhớ đệm`}),` — Tự động xóa bộ nhớ đệm thuộc tính để đảm bảo tất cả các tài sản được tạo ra đều sử dụng các token hệ thống thiết kế mới nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động cấu hình gói`}),` — Cập nhật động bản đồ xuất (export maps) trong `,c.jsx(t.code,{children:`package.json`}),` để phản ánh trạng thái xây dựng hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tổng hợp cấp thư viện`}),` — Kích hoạt các bản cập nhật toàn cục cho các plugin, tài sản truyền thông và định nghĩa kiểu trên toàn bộ không gian làm việc.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Khởi tạo bộ điều phối bằng cách tùy chọn cung cấp tên thành phần. Nếu không có tên nào được cung cấp, lớp sẽ hoạt động trên tất cả các thành phần được tìm thấy trong thư viện.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Mã định danh của một thành phần cụ thể cần xử lý (tùy chọn, mặc định là `,c.jsx(t.code,{children:`''`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignUi } from '@dxtmisha/scripts/ui'

// Để cập nhật mọi thứ:
const ui = new DesignUi()
ui.make()

// Để cập nhật một thành phần cụ thể:
const buttonUi = new DesignUi('button')
buttonUi.make()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Thực hiện quy trình khởi tạo đầy đủ, kích hoạt tuần tự tất cả các bản cập nhật cơ sở hạ tầng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`quy-trình-khởi-tạo-ui-the-ui-initialization-pipeline`,children:`Quy trình khởi tạo UI (The UI Initialization Pipeline)`}),`
`,c.jsxs(t.p,{children:[`Khi `,c.jsx(t.code,{children:`make()`}),` được gọi, `,c.jsx(t.code,{children:`DesignUi`}),` điều phối một bản cập nhật đa giai đoạn toàn diện:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đặt lại môi trường`}),`: Xóa `,c.jsx(t.code,{children:`PropertiesCache`}),` để ngăn các token cũ ảnh hưởng đến bản xây dựng mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo cơ sở hạ tầng`}),`: Kích hoạt việc tạo `,c.jsx(t.code,{children:`Styles`}),` và `,c.jsx(t.code,{children:`DesignWiki`}),` toàn cục để chuẩn bị nền tảng hình ảnh và tài liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đồng bộ hóa thành phần`}),`: Thực thi `,c.jsx(t.code,{children:`DesignComponent`}),` cho (các) thành phần mục tiêu, phân giải siêu dữ liệu cấu trúc và tạo các tệp nguồn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn bị phân phối`}),`: Cập nhật `,c.jsx(t.code,{children:`package.json`}),` với các ánh xạ xuất mới nhất cho CSS, SCSS và các mô-đun tập lệnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tổng hợp thư viện`}),`: Kích hoạt tuần tự các trình tạo chuyên dụng cấp thư viện:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryMedia`}),`: Đồng bộ hóa các tài sản biểu tượng và cờ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryList`}),`: Biên soạn danh mục thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryPlugin`}),`: Xây dựng lại các plugin tích hợp Vue/framework.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryAiWiki`}),`: Tạo các cấu phần tài liệu được tối ưu hóa cho AI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryTypes`}),`: Biên soạn các định nghĩa kiểu toàn cục.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`vai-trò-trong-hệ-sinh-thái`,children:`Vai trò trong hệ sinh thái`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DesignUi`}),` đóng vai trò là điểm nhập chính cho các nhà phát triển và các công cụ xây dựng tự động. Bằng cách trừu tượng hóa sự phức tạp của hàng chục lớp chuyên biệt, nó cung cấp một giao diện "một cú nhấp chuột" ổn định để giữ cho thư viện UI luôn đồng bộ với các thông số kỹ thuật đang phát triển của hệ thống thiết kế.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};