import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/StylesToProperty - Trình tạo thuộc tính CSS`}),`
`,c.jsx(t.h1,{id:`lớp-stylestoproperty`,children:`Lớp StylesToProperty`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`StylesToProperty`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`StylesToProperty`}),` chịu trách nhiệm chuyển đổi các thuộc tính thiết kế thành các thuộc tính CSS tiêu chuẩn hoặc các lệnh gọi SCSS mixin. Nó xử lý việc tạo biến, định dạng thuộc tính đặc biệt và các giá trị phụ trợ cho những thứ như độ mờ (opacity).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thuộc tính CSS tiêu chuẩn`}),` — Tạo các cặp thuộc tính-giá trị (ví dụ: `,c.jsx(t.code,{children:`margin-top: 10px;`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp SCSS Mixin`}),` — Tự động chuyển đổi các thuộc tính cụ thể thành các lệnh gọi mixin nếu chúng được đăng ký trong `,c.jsx(t.code,{children:`styleTypes`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo biến CSS`}),` — Có thể tạo các biến CSS tùy chỉnh nếu cờ `,c.jsx(t.code,{children:`varKey`}),` được đặt trên thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo giá trị phụ trợ`}),` — Tự động bao gồm các lệnh gọi khởi tạo cho các thuộc tính liên quan đến độ mờ nếu thuộc tính cơ sở bị thiếu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sắp xếp và Khoảng cách`}),` — Thêm khoảng cách dọc giữa các thuộc tính nếu chỉ số sắp xếp của chúng thay đổi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Khởi tạo trình chuyển đổi `,c.jsx(t.code,{children:`StylesToProperty`}),` với nhánh thuộc tính bắt buộc.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property: PropertyItemsItem`}),` — nhánh hiện tại của cây thuộc tính đang được xử lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`space: string`}),` — chuỗi thụt lề.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: () => string[]`}),` — thường không được sử dụng cho các thuộc tính vì chúng là các nút lá.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first?: boolean`}),` — cho biết đây có phải là phần tử đầu tiên hay không (tùy chọn).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const converter = new StylesToProperty(property, '  ')
const result = converter.make()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string[]`}),` — Điểm bắt đầu chính. Điều phối việc chuyển đổi, bao gồm việc tạo biến và phân giải mixin.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};