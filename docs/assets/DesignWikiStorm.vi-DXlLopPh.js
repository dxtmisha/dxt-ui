import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignWikiStorm - Trình tạo siêu dữ liệu cho IDE`}),`
`,c.jsx(t.h1,{id:`lớp-designwikistorm`,children:`Lớp DesignWikiStorm`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignWikiStorm`}),` là một tiện ích chuyên dụng được thiết kế để thu hẹp khoảng cách giữa mã nguồn của hệ thống thiết kế và các công cụ hỗ trợ năng suất cho nhà phát triển. Nó tự động hóa việc tạo `,c.jsx(t.code,{children:`web-types.json`}),`, một định dạng siêu dữ liệu chuẩn hóa được sử dụng bởi các IDE của JetBrains (WebStorm, IntelliJ IDEA) để cung cấp IntelliSense nâng cao, tự động hoàn thành và các mô tả tài liệu (tooltips) cho các thành phần Vue.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tuân thủ tiêu chuẩn Web-Types`}),` — Tạo siêu dữ liệu tuân thủ nghiêm ngặt giản đồ (schema) JSON chính thức của Web-Types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tối ưu hóa IntelliSense`}),` — Chuyển đổi các thuộc tính, sự kiện và slot của thành phần thành các định nghĩa thân thiện với IDE.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khám phá thư mục tự động`}),` — Quét đệ quy thư viện để xác định tất cả các thành phần và siêu dữ liệu tương ứng của chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động cập nhật phiên bản`}),` — Tự động đồng bộ hóa phiên bản siêu dữ liệu được tạo ra với phiên bản hiện tại trong `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp Framework`}),` — Được cấu hình đặc biệt cho Vue.js, đảm bảo rằng các thẻ và thuộc tính thành phần được nhận diện chính xác trong các tệp `,c.jsx(t.code,{children:`.vue`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Khởi tạo trình tạo bằng cách chỉ định thư mục đích nơi tệp `,c.jsx(t.code,{children:`web-types.json`}),` sẽ được lưu trữ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — Đường dẫn đến thư mục đầu ra (mặc định là `,c.jsx(t.code,{children:`'dist'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignWikiStorm } from '@dxtmisha/scripts/ui'

const generator = new DesignWikiStorm('dist')
await generator.make()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): Promise<void>`}),` — Kích hoạt quy trình tạo chính.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`quy-trình-tạo-web-types-web-types-generation-workflow`,children:`Quy trình tạo Web-Types (Web-Types Generation Workflow)`}),`
`,c.jsxs(t.p,{children:[`Khi `,c.jsx(t.code,{children:`make()`}),` được gọi, lớp sẽ điều phối một quy trình tổng hợp dữ liệu đa giai đoạn:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thu thập ngữ cảnh`}),`: Nó tải `,c.jsx(t.code,{children:`package.json`}),` để lấy tên thư viện và phiên bản hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo Giản đồ`}),`: Nó khởi tạo một đối tượng dựa trên giản đồ Web-Types, đặt framework thành Vue và xác định định dạng tài liệu là Markdown.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Duyệt qua các thành phần`}),`: Nó duyệt qua mọi thành phần được đăng ký trong `,c.jsx(t.code,{children:`LibraryItems`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích chi tiết`}),`: Đối với mỗi thành phần, nó khởi tạo `,c.jsx(t.code,{children:`DesignWikiStormItem`}),`, thực hiện phân tích sâu các tệp mã nguồn của thành phần để trích xuất:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tags`}),`: Tên thành phần (ví dụ: `,c.jsx(t.code,{children:`d1-button`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Attributes`}),`: Tên thuộc tính, kiểu dữ liệu và giá trị mặc định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Events`}),`: Tên các sự kiện được phát ra và dữ liệu kèm theo (payload).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Slots`}),`: Các điểm tùy chỉnh có sẵn và các biến phạm vi (scoped variables) của chúng.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu trữ`}),`: Đối tượng siêu dữ liệu hợp nhất cuối cùng được ghi vào tệp `,c.jsx(t.code,{children:`web-types.json`}),` trong thư mục đã chỉ định.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tác-động-đến-trải-nghiệm-nhà-phát-triển`,children:`Tác động đến trải nghiệm nhà phát triển`}),`
`,c.jsxs(t.p,{children:[`Bằng cách tạo `,c.jsx(t.code,{children:`web-types.json`}),`, hệ thống thiết kế đảm bảo rằng các nhà phát triển sử dụng công cụ của JetBrains nhận được mức độ hỗ trợ tương đương với khi làm việc với các phần tử HTML gốc. Các kiểu thuộc tính được xác thực theo thời gian thực ngay trong IDE và các chú thích tài liệu được hiển thị trực tiếp trong trình soạn thảo mã, giảm đáng kể nhu cầu tham khảo các trang wiki bên ngoài.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};