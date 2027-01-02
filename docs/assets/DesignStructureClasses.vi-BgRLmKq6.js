import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignStructureClasses - Bộ phân giải CSS Class`}),`
`,c.jsx(t.h1,{id:`lớp-designstructureclasses`,children:`Lớp DesignStructureClasses`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`DesignStructureClasses`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignStructureClasses`}),` chịu trách nhiệm chuyển đổi siêu dữ liệu cấu trúc của thành phần thành một danh sách phẳng các định nghĩa lớp CSS. Nó xác định các token cụ thể được đánh dấu là lớp con (subclasses) và xây dựng các tên lớp một cách đệ quy theo các quy ước đặt tên BEM (Block Element Modifier), đảm bảo tính nhất quán trên toàn bộ kiến trúc kiểu dáng của hệ thống thiết kế.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khám phá lớp đệ quy`}),` — Duyệt sâu các cây thuộc tính để tìm các phần tử và bộ sửa đổi (modifiers) lồng nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xây dựng tên BEM`}),` — Tự động kết hợp các mã định danh cha và con bằng cách sử dụng dấu gạch dưới kép (`,c.jsx(t.code,{children:`__`}),`) cho các phần tử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lập chỉ mục CamelCase`}),` — Tạo ra các tên sạch, thân thiện với biến để sử dụng trong logic TypeScript/Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ tên đầy đủ (Full-Name)`}),` — Cho phép các token cụ thể bỏ qua các phân cấp cha và sử dụng tên lớp toàn cục khi cần thiết.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ánh xạ thuộc tính tự động`}),` — Tích hợp trực tiếp với siêu dữ liệu thuộc tính tiêu chuẩn để xác định các mục nào đóng góp vào API tạo kiểu dáng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Để khởi tạo bộ phân giải lớp, hãy cung cấp tên thành phần cơ sở. Lớp sẽ tự động tải siêu dữ liệu cấu trúc liên quan thông qua trừu tượng cha của nó.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` — Mã định danh của thành phần cần xử lý (ví dụ: `,c.jsx(t.code,{children:`'button'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const resolver = new DesignStructureClasses('button')
const classes = resolver.get()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): DesignStructureClassesList`}),` — Trả về danh sách đầy đủ các đối tượng ánh xạ lớp đã được xử lý.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`quy-trình-phân-giải-lớp`,children:`Quy trình phân giải lớp`}),`
`,c.jsx(t.p,{children:`Khi được khởi tạo, lớp sẽ tự động thực thi logic phân giải của nó:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích thuộc tính`}),`: Động cơ quét danh sách `,c.jsx(t.code,{children:`PropertyItem`}),` của thành phần để tìm các thẻ cho biết kiểu `,c.jsx(t.code,{children:`subclass`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xây dựng không gian tên`}),`: Nó theo dõi phân cấp của các tên. Ví dụ, một `,c.jsx(t.code,{children:`label`}),` bên trong `,c.jsx(t.code,{children:`button`}),` sẽ trở thành `,c.jsx(t.code,{children:`button__label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cấu trúc dữ liệu`}),`: Đối với mỗi lớp được xác định, nó tạo ra một đối tượng chứa:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`index`}),`: Phiên bản CamelCase của tên (ví dụ: `,c.jsx(t.code,{children:`buttonLabel`}),`) cho các tham chiếu mã.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`className`}),`: Chuỗi lớp CSS thực tế (ví dụ: `,c.jsx(t.code,{children:`button__label`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`full`}),`: Một cờ cho biết tên đó có phải là một lớp toàn cục tuyệt đối hay không.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Làm phẳng`}),`: Cây đệ quy được làm phẳng thành một mảng duy nhất, cung cấp khả năng tra cứu nhanh chóng cho các động cơ mẫu.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tích-hợp-với-các-trình-tạo-mã`,children:`Tích hợp với các trình tạo mã`}),`
`,c.jsxs(t.p,{children:[`Lớp này cung cấp ánh xạ thiết yếu được `,c.jsx(t.code,{children:`DesignReplace`}),` sử dụng để tiêm các định nghĩa lớp vào các triển khai thành phần. Bằng cách tập trung logic đặt tên, nó đảm bảo rằng các thay đổi đối với quy ước đặt tên có thể được áp dụng chung cho tất cả các thành phần mà không cần chỉnh sửa tệp thủ công.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};