import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/StylesClasses - Trình tạo Class cơ sở`}),`
`,c.jsx(t.h1,{id:`lớp-stylesclasses`,children:`Lớp StylesClasses`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`StylesClasses`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`StylesClasses`}),` chịu trách nhiệm tạo các lớp CSS cơ sở từ các thuộc tính thiết kế. Nó lọc danh sách thuộc tính cho các danh mục như `,c.jsx(t.code,{children:`class`}),` và `,c.jsx(t.code,{children:`theme`}),` và tạo ra các cấu trúc lớp riêng lẻ.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lọc theo danh mục`}),` — Nhắm mục tiêu cụ thể vào các thuộc tính được phân loại là `,c.jsx(t.code,{children:`class`}),` hoặc `,c.jsx(t.code,{children:`theme`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo Class động`}),` — Tạo một từ điển các khối SCSS, trong đó mỗi khóa là tên lớp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điều phối phụ thuộc`}),` — Sử dụng `,c.jsx(t.code,{children:`StylesProperties`}),` để tạo các quy tắc kiểu nội bộ (thuộc tính, mixin, v.v.) cho mỗi lớp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý Import`}),` — Tự động bao gồm các chỉ thị SCSS `,c.jsx(t.code,{children:`@use`}),` cần thiết để liên kết các tệp lớp được tạo.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`StylesClasses(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: PropertiesItems`}),` — một đối tượng để làm việc với danh sách các thuộc tính thiết kế.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Khởi tạo PropertiesItems
const items = new PropertiesItems(designData)

// 2. Khởi tạo StylesClasses
const generator = new StylesClasses(items)
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): StylesClassesItem`}),` — Điểm bắt đầu chính. Xử lý danh sách thuộc tính và trả về một đối tượng chứa danh sách các import cần thiết và nội dung lớp được tạo.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`stylesclassesitem`,children:`StylesClassesItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: string[]`}),` — Một mảng các câu lệnh SCSS `,c.jsx(t.code,{children:`@use`}),` cho các tệp lớp được tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classes: Record<string, string[]>`}),` — Một từ điển trong đó mỗi khóa là tên lớp và giá trị là một mảng các chuỗi đại diện cho nội dung SCSS của lớp đó.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};