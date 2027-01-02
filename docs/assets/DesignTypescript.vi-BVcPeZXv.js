import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypescript - Bộ phân tích siêu dữ liệu kiểu`}),`
`,c.jsx(t.h1,{id:`lớp-designtypescript`,children:`Lớp DesignTypescript`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`DesignTypescript`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignTypescript`}),` cung cấp một lớp bọc cấp cao xung quanh TypeScript Compiler API, cho phép phân tích theo chương trình các siêu dữ liệu của mã nguồn. Nó chuyên trích xuất thông tin có cấu trúc từ các interface và type alias, làm cho nó trở thành một công cụ thiết yếu để tạo tài liệu, lược đồ xác thực hoặc các định nghĩa kiểu được tối ưu hóa cho các trợ lý AI.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp Compiler API`}),` — Tương tác liền mạch với chương trình nội bộ và trình kiểm tra kiểu (type checker) của TypeScript.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trích xuất kiểu sâu`}),` — Phân giải các kiểu thuộc tính phức tạp, literal unions và tính tùy chọn (optionality).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Truy xuất tài liệu`}),` — Tự động trích xuất các chú thích JSDoc để duy trì ngữ cảnh do nhà phát triển viết.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích cú pháp dựa trên AST`}),` — Điều hướng Cây Cú pháp Trừu tượng (AST) để xác định chính xác các interfaces và khai báo kiểu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khám phá giá trị Literal`}),` — Mở rộng các literal unions một cách thông minh thành các tùy chọn chuỗi/số có thể sử dụng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Khởi tạo bộ phân tích bằng cách cung cấp đường dẫn đến tệp nguồn TypeScript. Bạn cũng có thể chỉ định các tùy chọn trình biên dịch tùy chỉnh để phù hợp với môi trường dự án của mình.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — Đường dẫn tuyệt đối hoặc tương đối đến tệp `,c.jsx(t.code,{children:`.ts`}),` (mặc định là `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ts.CompilerOptions`}),` — Cấu hình trình biên dịch TypeScript tùy chọn (mặc định là `,c.jsx(t.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const analyzer = new DesignTypescript('src/types/component.ts')
const types = analyzer.getTypes()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`thu-thập-dữ-liệu`,children:`Thu thập dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypes(): DesignTypescriptList`}),` — Quét tệp nguồn và trả về một mảng siêu dữ liệu của tất cả các kiểu và interface được phát hiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getType(name: string): DesignTypescriptItem | undefined`}),` — Truy xuất siêu dữ liệu cho một kiểu hoặc interface cụ thể theo tên của nó.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`quy-trình-phân-tích-siêu-dữ-liệu`,children:`Quy trình phân tích siêu dữ liệu`}),`
`,c.jsxs(t.p,{children:[`Khi phân tích một tệp, `,c.jsx(t.code,{children:`DesignTypescript`}),` thực hiện các bước sau:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo chương trình`}),`: Nó khởi tạo một TypeScript Program và Type Checker cho tệp đã chỉ định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Duyệt qua các nút`}),`: Nó truy cập mọi nút trong AST, đặc biệt tìm kiếm các nút `,c.jsx(t.code,{children:`TypeAliasDeclaration`}),` và `,c.jsx(t.code,{children:`InterfaceDeclaration`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải thuộc tính`}),`: Đối với mỗi kiểu được xác định, nó truy vấn Type Checker để lấy các thuộc tính của nó (ngay cả những thuộc tính được kế thừa).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tổng hợp thông tin`}),`: Đối với mỗi thuộc tính, nó xây dựng một đối tượng siêu dữ liệu chứa:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Name`}),`: Mã định danh thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type`}),`: Một biểu diễn chuỗi sạch của kiểu (ví dụ: `,c.jsx(t.code,{children:`'string | number'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Options`}),`: Nếu thuộc tính là một literal union, nó sẽ trích xuất các giá trị thực tế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Description`}),`: Chú thích JSDoc liên quan.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`vai-trò-trong-chuỗi-công-cụ`,children:`Vai trò trong chuỗi công cụ`}),`
`,c.jsxs(t.p,{children:[`Lớp này thường được sử dụng bởi các trình tạo khác (như `,c.jsx(t.code,{children:`DesignTypes`}),` hoặc `,c.jsx(t.code,{children:`DesignCommand`}),`) để thu hẹp khoảng cách giữa mã tĩnh và logic động. Bằng cách cung cấp một API sạch cho TypeScript Compiler phức tạp, nó cho phép hệ thống thiết kế luôn "nhận biết kiểu" trong tất cả các quy trình tự động của nó.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};