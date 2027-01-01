import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignFlags - Trình tạo Sprite cờ`}),`
`,c.jsx(t.h1,{id:`lớp-designflags`,children:`Lớp DesignFlags`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignFlags`}),` cung cấp một giải pháp tự động để tạo các sprite hình ảnh được tối ưu hóa từ một bộ sưu tập các biểu tượng cờ SVG. Nó xử lý việc hiển thị dựa trên canvas, tính toán bố cục lưới và tạo các tệp ánh xạ CSS để hiển thị biểu tượng hiệu quả bằng cách sử dụng định vị nền (background positioning).`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Lưu ý`}),`: Lớp này chỉ dành riêng cho việc sử dụng nội bộ bên trong kho lưu trữ dự án `,c.jsx(t.code,{children:`dxt-ui`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động đóng gói Sprite`}),` — Kết hợp nhiều tệp SVG riêng lẻ thành một sprite `,c.jsx(t.code,{children:`.webp`}),` duy nhất được tối ưu hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo CSS động`}),` — Tự động tạo các lớp tiện ích với các giá trị `,c.jsx(t.code,{children:`background-position`}),` chính xác cho mỗi lá cờ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bố cục lưới có thể cấu hình`}),` — Cho phép tùy chỉnh kích thước cờ và số lượng cột trong hình ảnh kết quả.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hiển thị bằng Canvas`}),` — Sử dụng xử lý hình ảnh hiệu suất cao để chuyển đổi và thu phóng mượt mà.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Duy trì tỷ lệ khung hình`}),` — Đảm bảo cờ được căn giữa trong các ô lưới của chúng trong khi vẫn duy trì tỷ lệ thiết kế ban đầu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Để khởi tạo trình tạo, hãy chỉ định thư mục nguồn và tỷ lệ đầu ra mong muốn.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — Đường dẫn thư mục nơi đặt các biểu tượng cờ `,c.jsx(t.code,{children:`.svg`}),` nguồn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`width: number`}),` — Chiều rộng mục tiêu của một lá cờ trong sprite được tạo (mặc định: 96).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`height: number`}),` — Chiều cao mục tiêu của một lá cờ trong sprite được tạo (mặc định: 72).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`columns: number`}),` — Số lượng cột biểu tượng cần sắp xếp trong lưới sprite (mặc định: 12).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignFlags } from '@dxtmisha/scripts/ui'

const generator = new DesignFlags('assets/flags', 64, 48)
generator.make()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): Promise<void>`}),` — Điều phối toàn bộ quy trình: đọc tệp, vẽ lên canvas, lưu hình ảnh và ghi tệp CSS.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLines(): number`}),` — Tính toán tổng số hàng cần thiết trong lưới sprite dựa trên số lượng tệp và giới hạn cột.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`quy-trình-tạo`,children:`Quy trình tạo`}),`
`,c.jsxs(t.p,{children:[`Khi `,c.jsx(t.code,{children:`make()`}),` được thực thi, lớp sẽ thực hiện các bước sau:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khám phá`}),`: Quét thư mục nguồn để tìm các tệp `,c.jsx(t.code,{children:`.svg`}),` và khởi tạo kích thước lưới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tính toán bố cục`}),`: Xác định khoảng cách lát gạch (tiling) và lề căn giữa cho các kích thước cờ cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vẽ Canvas`}),`: Tải từng hình ảnh theo chu kỳ và vẽ nó lên canvas sprite tại tọa độ lưới đã tính toán.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thu thập dữ liệu`}),`: Ghi lại tên và tọa độ của mỗi lá cờ để xây dựng dữ liệu ánh xạ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xuất tài nguyên`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Lưu nội dung canvas dưới dạng hình ảnh `,c.jsx(t.code,{children:`webp`}),` trong thư mục `,c.jsx(t.code,{children:`assets`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Tạo tệp `,c.jsx(t.code,{children:`flags.css`}),` với các định nghĩa biến gốc và các lớp sửa đổi `,c.jsx(t.code,{children:`--[name]`}),` riêng lẻ.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`triển-khai-kiểu-dáng-style-implementation`,children:`Triển khai kiểu dáng (Style Implementation)`}),`
`,c.jsxs(t.p,{children:[`CSS được tạo sử dụng một lớp tập trung `,c.jsx(t.code,{children:`.ui-sys-flags`}),` lưu trữ các biến kích thước và liên kết hình ảnh nền. Các bộ sửa đổi riêng lẻ (ví dụ: `,c.jsx(t.code,{children:`.ui-sys-flags--vn`}),`) sau đó cập nhật `,c.jsx(t.code,{children:`background-position`}),` để tách biệt các biểu tượng cụ thể, giảm thiểu các lệnh vẽ lại của trình duyệt và các yêu cầu HTTP.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};