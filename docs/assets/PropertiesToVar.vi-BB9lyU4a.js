import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToVar - Bộ chuyển đổi giá trị biến CSS`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestovar`,children:`Lớp PropertiesToVar`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesToVar`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToVar`}),` chuyển đổi các token thiết kế đại diện cho các biến thành các thuộc tính tùy chỉnh CSS tiêu chuẩn (`,c.jsx(n.code,{children:`--var-name: values`}),`). Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp biến CSS`}),` — Chuyển đổi tên token biến thành thuộc tính tùy chỉnh có tiền tố hai dấu gạch ngang (`,c.jsx(n.code,{children:`--prefix-name`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bao bọc biểu thức toán học`}),` — Tự động bao bọc các biểu thức toán học tiêu chuẩn (`,c.jsx(n.code,{children:`+`}),`, `,c.jsx(n.code,{children:`-`}),`, `,c.jsx(n.code,{children:`*`}),`, `,c.jsx(n.code,{children:`/`}),`) bên trong các khối `,c.jsx(n.code,{children:`calc(...)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mở rộng tham chiếu`}),` — Giải quyết các tham chiếu ngoặc nhọn thành định dạng CSS `,c.jsx(n.code,{children:`var(...)`}),` lồng nhau, hỗ trợ các giá trị dự phòng mặc định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giải quyết cờ độ mờ (opacity)`}),` — Phát hiện một cách an toàn các biến màu chứa thuộc tính độ mờ, gắn thẻ chúng bằng siêu dữ liệu độ trong suốt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu các định nghĩa biến đã giải quyết vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`020-var`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToVar(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thao-tác-giải-quyết`,children:`Thao tác giải quyết`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để lấy các nút kiểu biến, tổng hợp tên biến, định dạng giá trị CSS của chúng và giải quyết độ trong suốt của màu sắc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(property: PropertyItemsItem): string`}),` — Xây dựng các khóa đặt tên thuộc tính CSS tiêu chuẩn (ví dụ: `,c.jsx(n.code,{children:`--sys-color-primary`}),`) được giới hạn bởi không gian tên cha.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toCalculator(value: string, full?: boolean): string`}),` — Bao bọc các biểu thức toán học trong các câu lệnh `,c.jsx(n.code,{children:`calc()`}),` nếu chưa được định dạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toLink(value: string): string`}),` — Chuẩn hóa các khóa chỉ mục liên kết thành các phân đoạn tên biến tiêu chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toValue(value: string, defaultValue?: PropertyItem['_default']): string`}),` — Giải quyết đệ quy các tham chiếu ngoặc nhọn lồng nhau thành các giá trị CSS `,c.jsx(n.code,{children:`var(--name, fallback)`}),` tiêu chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isNone(parents: PropertyItemsParent[]): boolean`}),` — Trả về true nếu bất kỳ phần tử cha nào có kiểu `,c.jsx(n.code,{children:`PropertyType.none`}),`, đại diện cho thuộc tính ẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isColorWithOpacity(property: PropertyItemsItem): boolean`}),` — Duyệt qua các tham chiếu màu một cách an toàn để xác minh xem thuộc tính độ trong suốt có đang hoạt động hay không.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};