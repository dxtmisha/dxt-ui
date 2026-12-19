import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/StylesRoot - Trình tạo biến Root`}),`
`,c.jsx(n.h1,{id:`lớp-stylesroot`,children:`Lớp StylesRoot`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`StylesRoot`}),` chịu trách nhiệm tạo khối CSS `,c.jsx(n.code,{children:`:root`}),` toàn cục từ các token thiết kế. Nó chuyển đổi các token thành các biến CSS và giải quyết các biểu thức `,c.jsx(n.code,{children:`calc()`}),` phức tạp một cách thông minh để đảm bảo tính tương thích của trình duyệt.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo khối Root`}),` — Tạo cấu trúc `,c.jsx(n.code,{children:`:root { ... }`}),` tiêu chuẩn chứa tất cả các token thiết kế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi biến`}),` — Sử dụng `,c.jsx(n.code,{children:`StylesToVar`}),` để chuyển đổi các mục thuộc tính thành các biến CSS hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giải quyết tính toán động`}),` — Giải quyết đệ quy các biểu thức `,c.jsx(n.code,{children:`calc()`}),` tham chiếu đến các biến khác, đảm bảo rằng các giá trị cuối cùng được tính toán trước nếu có thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp SCSS`}),` — Tự động bao gồm các chỉ thị SCSS `,c.jsx(n.code,{children:`@use`}),` cần thiết cho các định nghĩa thuộc tính.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`StylesRoot(items)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: PropertiesItems`}),` — một đối tượng để làm việc với danh sách các thuộc tính thiết kế.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { StylesRoot, PropertiesItems } from '@dxtmisha/scripts'

// 1. Khởi tạo PropertiesItems
const items = new PropertiesItems(designData)

// 2. Khởi tạo StylesRoot
const generator = new StylesRoot(items)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): string[]`}),` — Điểm bắt đầu chính. Xử lý danh sách thuộc tính, giải quyết các tính toán và trả về một mảng các chuỗi đại diện cho khối `,c.jsx(n.code,{children:`:root`}),` hoàn chỉnh cùng với các import của nó.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};