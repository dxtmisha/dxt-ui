import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesBuild - Động cơ biên dịch khai báo TypeScript và Vue`}),`
`,c.jsx(n.h1,{id:`lớp-designtypesbuild`,children:`Lớp DesignTypesBuild`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DesignTypesBuild`}),` chịu trách nhiệm biên dịch trước các tệp nguồn TypeScript và thành phần Vue Single File Components (`,c.jsx(n.code,{children:`.vue`}),`) thành các tệp khai báo kiểu (`,c.jsx(n.code,{children:`.d.ts`}),`) trong thư mục tạm trước khi thực hiện tối ưu hóa và xuất tài liệu kiểu cho AI.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ TypeScript và Vue`}),`: Tự động phát hiện các thành phần `,c.jsx(n.code,{children:`.vue`}),` và kích hoạt `,c.jsx(n.code,{children:`vue-tsc`}),` để trích xuất khai báo kiểu của component, hoặc sử dụng TypeScript Compiler API cho các gói mã nguồn TypeScript tiêu chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ lọc thông minh`}),`: Tuân thủ cấu hình đường dẫn quét (`,c.jsx(n.code,{children:`typesPaths`}),`), mẫu chấp nhận (`,c.jsx(n.code,{children:`typesMatch`}),`) và quy tắc loại trừ (`,c.jsx(n.code,{children:`typesExclude`}),`) từ tệp `,c.jsx(n.code,{children:`design-ui.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dọn dẹp tự động`}),`: Tự động xóa sạch thư mục tạm trước khi biên dịch và loại bỏ các tệp không cần thiết (tệp kiểm thử, tệp Storybook, tệp điểm vào nội bộ).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`temporaryDirectory: string`}),` — đường dẫn thư mục tạm cho quá trình biên dịch. Mặc định lấy từ `,c.jsx(n.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesBuild } from '@dxtmisha/scripts'

const builder = new DesignTypesBuild()
builder.build()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`is-boolean`,children:c.jsx(n.code,{children:`is(): boolean`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem thư mục biên dịch tạm thời có tồn tại trên đĩa hay không.`}),`
`,c.jsx(n.h3,{id:`isvue-boolean`,children:c.jsx(n.code,{children:`isVue(): boolean`})}),`
`,c.jsxs(n.p,{children:[`Xác định xem dự án có chứa các thành phần Vue (`,c.jsx(n.code,{children:`.vue`}),`) cần trình biên dịch `,c.jsx(n.code,{children:`vue-tsc`}),` hay không.`]}),`
`,c.jsx(n.h3,{id:`build-this`,children:c.jsx(n.code,{children:`build(): this`})}),`
`,c.jsxs(n.p,{children:[`Thực thi quy trình biên dịch khai báo kiểu, tự động lựa chọn `,c.jsx(n.code,{children:`vue-tsc`}),` khi có tệp Vue hoặc trình biên dịch TypeScript tiêu chuẩn.`]}),`
`,c.jsx(n.h3,{id:`clean-this`,children:c.jsx(n.code,{children:`clean(): this`})}),`
`,c.jsx(n.p,{children:`Xóa bỏ thư mục biên dịch tạm cùng toàn bộ các tệp được tạo bên trong.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};