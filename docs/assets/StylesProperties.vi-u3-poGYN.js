import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/StylesProperties - Bộ điều phối chuyển đổi thuộc tính`}),`
`,c.jsx(n.h1,{id:`lớp-stylesproperties`,children:`Lớp StylesProperties`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`StylesProperties`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`StylesProperties`}),` đóng vai trò là bộ điều phối trung tâm để chuyển đổi các thuộc tính thiết kế thành SCSS. Nó lặp qua các nhánh thuộc tính và ủy quyền việc chuyển đổi thực tế cho các lớp `,c.jsx(n.code,{children:`StylesTo*`}),` chuyên biệt dựa trên kiểu biến của thuộc tính.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Điều phối dựa trên kiểu`}),` — Tự động chọn trình chuyển đổi chính xác (ví dụ: `,c.jsx(n.code,{children:`StylesToVar`}),`, `,c.jsx(n.code,{children:`StylesToProperty`}),`, `,c.jsx(n.code,{children:`StylesToSelector`}),`) dựa trên `,c.jsx(n.code,{children:`PropertyType`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý đệ quy`}),` — Xử lý các cấu trúc thuộc tính lồng nhau bằng cách tự khởi tạo đệ quy cho các nhánh con.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý khối phụ trợ`}),` — Bao bọc các selector và phần tử giả (pseudo-elements) trong các khối `,c.jsx(n.code,{children:`& { ... }`}),` một cách thông minh khi chúng là một phần của cấu trúc lồng nhau lớn hơn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Theo dõi thụt lề`}),` — Quản lý và tăng mức thụt lề khi đi sâu vào các nhánh thuộc tính lồng nhau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo toàn trạng thái`}),` — Theo dõi xem nó có đang xử lý phần tử đầu tiên trong một khối hay không để quản lý khoảng cách dọc một cách chính xác.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`StylesProperties(space, property, parent)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`space: string`}),` — chuỗi thụt lề.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property: PropertyItemsItem`}),` — nhánh hiện tại của cây thuộc tính đang được xử lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parent?: PropertyItem`}),` — mục thuộc tính cha (tùy chọn).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Khởi tạo StylesProperties
const dispatcher = new StylesProperties(indentation, propertyBranch, parentItem)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string[]`}),` — Điểm bắt đầu chính. Lặp qua các thuộc tính trong nhánh hiện tại và trả về một mảng các chuỗi SCSS đại diện cho các quy tắc đã được chuyển đổi.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};