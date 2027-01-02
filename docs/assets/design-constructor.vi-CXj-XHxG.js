import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-constructor - Tạo Khung Bộ Dựng Thành Phần`}),`
`,c.jsx(t.h1,{id:`dxt-constructor`,children:`dxt-constructor`}),`
`,c.jsxs(t.p,{children:[`Lệnh `,c.jsx(t.code,{children:`dxt-constructor`}),` cung cấp khả năng tự động tạo sinh các tệp cốt lõi của bộ dựng thành phần (constructor), kiểu dữ liệu (types), cấu hình thuộc tính (properties) và các điểm xuất thư viện cho các thành phần trong hệ thống thiết kế. Lệnh này sử dụng `,c.jsx(t.code,{children:`DesignConstructors`}),` và `,c.jsx(t.code,{children:`DesignConstructor`}),` làm nền tảng để điều phối quá trình khởi tạo hàng loạt hoặc khởi tạo riêng biệt cho một thành phần.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo sinh Mục tiêu hoặc Hàng loạt`}),`: Có khả năng khởi tạo tất cả các thành phần bên trong thư mục chứa bộ dựng hoặc tập trung khởi tạo duy nhất cho một thành phần được truyền dưới dạng đối số.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất Phong cách`}),`: Tự động tạo sinh và tổng hợp các xuất SCSS của thành phần vào tệp tập trung `,c.jsx(t.code,{children:`packages/library/style.scss`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo sinh Mã nguồn & Kiểu dữ liệu Đầy đủ`}),`: Tự động tạo các cấu hình thuộc tính (`,c.jsx(t.code,{children:`properties.json`}),`), kiểu dữ liệu (`,c.jsx(t.code,{children:`types.ts`}),`, `,c.jsx(t.code,{children:`basicTypes.ts`}),`), tệp phong cách thành phần (`,c.jsx(t.code,{children:`style.scss`}),`), các tệp mã nguồn (`,c.jsx(t.code,{children:`Constructors.ts`}),`, `,c.jsx(t.code,{children:`ConstructorsDesign.tsx`}),`) và cấu trúc tệp xuất (`,c.jsx(t.code,{children:`index.ts`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsx(t.p,{children:`Quy trình tạo khung bộ dựng tự động hóa quá trình tích hợp các thành phần:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Tập lệnh nhận dạng tên thành phần mục tiêu được truyền qua tùy chọn `,c.jsx(t.code,{children:`--name`}),` hoặc tự động quét thư mục hệ thống đã được cấu hình để thu thập tất cả tên thành phần.`]}),`
`,c.jsxs(t.li,{children:[`Tiến hành xóa bộ nhớ đệm thuộc tính dùng chung `,c.jsx(t.code,{children:`PropertiesCache`}),` để đảm bảo quá trình tạo sinh sử dụng các trạng thái cấu hình hoàn toàn cập nhật mới nhất.`]}),`
`,c.jsxs(t.li,{children:[`Đối với mỗi thành phần, nó triệu gọi trình tạo `,c.jsx(t.code,{children:`DesignConstructor`}),` để xây dựng cấu trúc thuộc tính JSON, các kiểu dữ liệu TypeScript cho thuộc tính, kiểu dữ liệu cơ bản, phong cách, các tệp mã và cấu trúc tệp chỉ mục.`]}),`
`,c.jsxs(t.li,{children:[`Lặp qua tất cả thư mục thành phần để thu thập phong cách riêng biệt của từng thành phần và biên dịch chúng thành một bộ quy tắc `,c.jsx(t.code,{children:`@forward`}),` tập trung.`]}),`
`,c.jsxs(t.li,{children:[`Cập nhật các xuất của `,c.jsx(t.code,{children:`package.json`}),` để hiển thị các điểm xuất của thành phần và viết các tệp ánh xạ thư viện tương ứng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-thiết-lập-và-khởi-chạy`,children:`Cách thiết lập và khởi chạy`}),`
`,c.jsx(t.p,{children:`Toàn bộ quy trình sẽ không thiết lập ràng buộc với những cấu hình phức tạp. Công cụ này chủ động quét các thư mục bộ dựng và tích hợp chúng vào không gian làm việc một cách liền mạch.`}),`
`,c.jsx(t.p,{children:`Để thiết lập cấu trúc khung cho tất cả các bộ dựng thành phần trong vùng làm việc, hãy chạy:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-constructor
`})}),`
`,c.jsxs(t.p,{children:[`Để nhắm mục tiêu vào một thành phần cụ thể (ví dụ: `,c.jsx(t.code,{children:`Button`}),`), hãy truyền tên thành phần đó qua tùy chọn `,c.jsx(t.code,{children:`--name`}),` (`,c.jsx(t.code,{children:`-n`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-constructor --name Button
`})}),`
`,c.jsxs(t.p,{children:[`Chạy `,c.jsx(t.code,{children:`npx dxt-constructor --help`}),` để in ra danh sách đầy đủ các tùy chọn khả dụng.`]}),`
`,c.jsx(t.h2,{id:`cấu-trúc-tệp-được-tạo-sinh`,children:`Cấu trúc tệp được tạo sinh`}),`
`,c.jsx(t.p,{children:`Khi một bộ dựng thành phần được khởi tạo hoặc cập nhật, công cụ sẽ tự động thiết lập cấu trúc khung gồm các tệp sau bên trong thư mục của nó:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties.json`}),`: Lưu giữ cấu hình thuộc tính thô của thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props.ts`}),`: Định nghĩa cấu trúc prop cho React/Vue dựa trên cấu hình thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`types.ts`}),` & `,c.jsx(t.code,{children:`basicTypes.ts`}),`: Chứa các định dạng kiểu dữ liệu TypeScript chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`style.scss`}),`: Quản lý phong cách SCSS cơ bản của thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Constructors.ts`}),` & `,c.jsx(t.code,{children:`ConstructorsDesign.tsx`}),`: Chứa mã nguồn hành vi cốt lõi của bộ dựng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index.ts`}),`: Hiển thị các giao diện và xuất công khai.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};