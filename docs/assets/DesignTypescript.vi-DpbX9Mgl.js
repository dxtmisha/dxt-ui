import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypescript - Bộ phân tích siêu dữ liệu kiểu`}),`
`,c.jsx(n.h1,{id:`lớp-designtypescript`,children:`Lớp DesignTypescript`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`DesignTypescript`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DesignTypescript`}),` cung cấp một lớp bọc cấp cao xung quanh TypeScript Compiler API, cho phép phân tích theo chương trình các siêu dữ liệu của mã nguồn. Nó chuyên trích xuất thông tin có cấu trúc từ các interface và type alias, làm cho nó trở thành một công cụ thiết yếu để tạo tài liệu, lược đồ xác thực hoặc các định nghĩa kiểu được tối ưu hóa cho các trợ lý AI.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp Compiler API`}),` — Tương tác liền mạch với chương trình nội bộ và trình kiểm tra kiểu (type checker) của TypeScript.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trích xuất kiểu sâu`}),` — Phân giải các kiểu thuộc tính phức tạp, literal unions và tính tùy chọn (optionality).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Truy xuất tài liệu`}),` — Tự động trích xuất các chú thích JSDoc để duy trì ngữ cảnh do nhà phát triển viết.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tích cú pháp dựa trên AST`}),` — Điều hướng Cây Cú pháp Trừu tượng (AST) để xác định chính xác các interfaces và khai báo kiểu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khám phá giá trị Literal`}),` — Mở rộng các literal unions một cách thông minh thành các tùy chọn chuỗi/số có thể sử dụng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:`Khởi tạo bộ phân tích bằng cách cung cấp đường dẫn đến tệp nguồn TypeScript. Bạn cũng có thể chỉ định các tùy chọn trình biên dịch tùy chỉnh để phù hợp với môi trường dự án của mình.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — Đường dẫn tuyệt đối hoặc tương đối đến tệp `,c.jsx(n.code,{children:`.ts`}),` (mặc định là `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ts.CompilerOptions`}),` — Cấu hình trình biên dịch TypeScript tùy chọn (mặc định là `,c.jsx(n.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const analyzer = new DesignTypescript('src/types/component.ts')
const types = analyzer.getTypes()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`thu-thập-dữ-liệu`,children:`Thu thập dữ liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypes(): DesignTypescriptList`}),` — Quét tệp nguồn và trả về một mảng siêu dữ liệu của tất cả các kiểu và interface được phát hiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getType(name: string): DesignTypescriptItem | undefined`}),` — Truy xuất siêu dữ liệu cho một kiểu hoặc interface cụ thể theo tên của nó.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`quy-trình-phân-tích-siêu-dữ-liệu`,children:`Quy trình phân tích siêu dữ liệu`}),`
`,c.jsxs(n.p,{children:[`Khi phân tích một tệp, `,c.jsx(n.code,{children:`DesignTypescript`}),` thực hiện các bước sau:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo chương trình`}),`: Nó khởi tạo một TypeScript Program và Type Checker cho tệp đã chỉ định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Duyệt qua các nút`}),`: Nó truy cập mọi nút trong AST, đặc biệt tìm kiếm các nút `,c.jsx(n.code,{children:`TypeAliasDeclaration`}),` và `,c.jsx(n.code,{children:`InterfaceDeclaration`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân giải thuộc tính`}),`: Đối với mỗi kiểu được xác định, nó truy vấn Type Checker để lấy các thuộc tính của nó (ngay cả những thuộc tính được kế thừa).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp thông tin`}),`: Đối với mỗi thuộc tính, nó xây dựng một đối tượng siêu dữ liệu chứa:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Name`}),`: Mã định danh thuộc tính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type`}),`: Một biểu diễn chuỗi sạch của kiểu (ví dụ: `,c.jsx(n.code,{children:`'string | number'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Options`}),`: Nếu thuộc tính là một literal union, nó sẽ trích xuất các giá trị thực tế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Description`}),`: Chú thích JSDoc liên quan.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`vai-trò-trong-chuỗi-công-cụ`,children:`Vai trò trong chuỗi công cụ`}),`
`,c.jsxs(n.p,{children:[`Lớp này thường được sử dụng bởi các trình tạo khác (như `,c.jsx(n.code,{children:`DesignTypes`}),` hoặc `,c.jsx(n.code,{children:`DesignCommand`}),`) để thu hẹp khoảng cách giữa mã tĩnh và logic động. Bằng cách cung cấp một API sạch cho TypeScript Compiler phức tạp, nó cho phép hệ thống thiết kế luôn "nhận biết kiểu" trong tất cả các quy trình tự động của nó.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};