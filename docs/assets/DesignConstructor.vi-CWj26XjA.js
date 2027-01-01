import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignConstructor - Trình tạo hàm khởi tạo thiết kế`}),`
`,c.jsx(n.h1,{id:`lớp-designconstructor`,children:`Lớp DesignConstructor`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`DesignConstructor`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DesignConstructor`}),` là một triển khai chuyên biệt của `,c.jsx(n.code,{children:`DesignCommand`}),` tập trung vào việc tạo logic nội bộ và các "constructor" cho các thành phần. Nó tự động hóa việc tạo các định nghĩa thuộc tính, loại TypeScript và các điểm nối (hooks) kiểu dáng hình thành nên nền tảng của lớp hành vi của thành phần.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo khung Constructor`}),` — Tự động tạo toàn bộ bộ tệp cần thiết cho logic hành vi của thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động hóa an toàn kiểu (Type Safety)`}),` — Tạo các tệp `,c.jsx(n.code,{children:`props.ts`}),`, `,c.jsx(n.code,{children:`types.ts`}),` và `,c.jsx(n.code,{children:`basicTypes.ts`}),` để đảm bảo định kiểu nghiêm ngặt trong toàn bộ thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nền tảng kiểu dáng`}),` — Tạo tệp `,c.jsx(n.code,{children:`style.scss`}),` ban đầu tương thích với hệ thống lớp của constructor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo logic thống nhất`}),` — Tạo cả tệp `,c.jsx(n.code,{children:`.ts`}),` và `,c.jsx(n.code,{children:`.tsx`}),` để triển khai logic thành phần linh hoạt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp hệ thống`}),` — Tự động cập nhật `,c.jsx(n.code,{children:`package.json`}),` và tạo các xuất bản thư viện cho constructor mới.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo một thực thể trình tạo, hãy sử dụng hàm khởi tạo. Nó tự động phân giải thư mục mục tiêu trong thư mục `,c.jsx(n.code,{children:`src/constructors`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command: string`}),` — Mã định danh duy nhất cho thành phần (ví dụ: `,c.jsx(n.code,{children:`'button'`}),`, `,c.jsx(n.code,{children:`'list'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Record<string, string>`}),` — Các cặp khóa-giá trị cấu hình tùy chọn.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const generator = new DesignConstructor('button')
generator.make()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Thực hiện toàn bộ chuỗi tạo thư mục, tạo tệp và đăng ký hệ thống.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`cấu-trúc-các-tệp-được-tạo`,children:`Cấu trúc các tệp được tạo`}),`
`,c.jsxs(n.p,{children:[`Khi được khởi tạo, `,c.jsx(n.code,{children:`DesignConstructor`}),` xử lý một số tệp do mẫu điều khiển:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties.json`}),` — Cấu hình ánh xạ cho các thuộc tính nội bộ của constructor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props.ts`}),` — Định nghĩa thuộc tính bao gồm các kiểu và giá trị mặc định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`types.ts`}),` & `,c.jsx(n.code,{children:`basicTypes.ts`}),` — Các giao diện TypeScript và định nghĩa kiểu cho trạng thái và cấu hình thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`style.scss`}),` — Định nghĩa kiểu dáng ban đầu được liên kết với cấu trúc lớp của constructor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Constructors.ts`}),` — Tệp triển khai logic chính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ConstructorsDesign.tsx`}),` — Triển khai lớp hiển thị/render bằng TSX.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index.ts`}),` — Điểm nhập cho các xuất bản của constructor.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`vòng-đời-thực-thi`,children:`Vòng đời thực thi`}),`
`,c.jsxs(n.p,{children:[`Quy trình `,c.jsx(n.code,{children:`make()`}),` thực thi theo một thứ tự chính xác để duy trì tính toàn vẹn của dữ liệu:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thiết lập thư mục`}),`: Phân giải và xác nhận đường dẫn mục tiêu trong thư mục `,c.jsx(n.code,{children:`src/constructors`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo tệp`}),`: Lần lượt gọi các phương thức `,c.jsx(n.code,{children:`make[File]()`}),` chuyên biệt để chuyển đổi các mẫu thành mã dự án.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp nội bộ`}),`: Cập nhật tệp `,c.jsx(n.code,{children:`package.json`}),` gốc của dự án để hiển thị constructor mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xuất bản thư viện`}),`: Tạo một tệp xuất bản trong thư mục gốc của thư viện để cho phép sử dụng toàn cầu.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};