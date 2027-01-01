import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToSimilar - Bộ kế thừa thuộc tính Token tương tự`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestosimilar`,children:`Lớp PropertiesToSimilar`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToSimilar`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToSimilar`}),` tìm kiếm ở các cấp cha của cây cấu hình thiết kế để định vị các thuộc tính tương tự (có tên khớp nhau) và kế thừa kiểu cũng như các quy tắc đổi tên của chúng. Lớp này kế thừa từ `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kế thừa thuộc tính`}),` — Cho phép các token con kế thừa định dạng đổi tên và các biến thuộc tính từ các đường dẫn gốc/cha khớp nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lọc ngoại lệ`}),` — Tự động chặn kế thừa từ các nút được chỉ định làm không gian tên `,c.jsx(t.code,{children:`classType`}),` hoặc `,c.jsx(t.code,{children:`subclass`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tìm kiếm ngược lên`}),` — Quét đệ quy các tổ tiên cha theo thứ tự ngược lại (từ dưới lên) để tìm các thuộc tính phù hợp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu bộ đệm`}),` — Lưu cấu trúc token đã cập nhật vào tập tin bộ nhớ đệm `,c.jsx(t.code,{children:`010-similar`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSimilar(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thao-tác-kế-thừa`,children:`Thao tác kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để duyệt qua tất cả các thuộc tính và áp dụng các giá trị kế thừa từ các phần tử cha.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParent(name: string, item: PropertyItem, parents: PropertyItemsParent[]): PropertyItem | undefined`}),` — Đánh giá các cấu trúc cha khớp nhau để tìm một ứng cử viên thuộc tính nguồn cho việc kế thừa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(item: PropertyItem): boolean`}),` — Xác thực xem một phần tử token có phải là biến hoặc thuộc tính thích hợp để kế thừa hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isException(item?: PropertyItem): boolean`}),` — Trả về true nếu kiểu token khớp với một trong những ngoại lệ không gian tên bị chặn.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};