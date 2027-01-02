import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesBuild - Động cơ biên dịch khai báo TypeScript và Vue`}),`
`,c.jsx(t.h1,{id:`lớp-designtypesbuild`,children:`Lớp DesignTypesBuild`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignTypesBuild`}),` chịu trách nhiệm biên dịch trước các tệp nguồn TypeScript và thành phần Vue Single File Components (`,c.jsx(t.code,{children:`.vue`}),`) thành các tệp khai báo kiểu (`,c.jsx(t.code,{children:`.d.ts`}),`) trong thư mục tạm trước khi thực hiện tối ưu hóa và xuất tài liệu kiểu cho AI.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ TypeScript và Vue`}),`: Tự động phát hiện các thành phần `,c.jsx(t.code,{children:`.vue`}),` và kích hoạt `,c.jsx(t.code,{children:`vue-tsc`}),` để trích xuất khai báo kiểu của component, hoặc sử dụng TypeScript Compiler API cho các gói mã nguồn TypeScript tiêu chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ lọc thông minh`}),`: Tuân thủ cấu hình đường dẫn quét (`,c.jsx(t.code,{children:`typesPaths`}),`), mẫu chấp nhận (`,c.jsx(t.code,{children:`typesMatch`}),`) và quy tắc loại trừ (`,c.jsx(t.code,{children:`typesExclude`}),`) từ tệp `,c.jsx(t.code,{children:`design-ui.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dọn dẹp tự động`}),`: Tự động xóa sạch thư mục tạm trước khi biên dịch và loại bỏ các tệp không cần thiết (tệp kiểm thử, tệp Storybook, tệp điểm vào nội bộ).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`temporaryDirectory: string`}),` — đường dẫn thư mục tạm cho quá trình biên dịch. Mặc định lấy từ `,c.jsx(t.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesBuild } from '@dxtmisha/scripts'

const builder = new DesignTypesBuild()
builder.build()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`is-boolean`,children:c.jsx(t.code,{children:`is(): boolean`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem thư mục biên dịch tạm thời có tồn tại trên đĩa hay không.`}),`
`,c.jsx(t.h3,{id:`isvue-boolean`,children:c.jsx(t.code,{children:`isVue(): boolean`})}),`
`,c.jsxs(t.p,{children:[`Xác định xem dự án có chứa các thành phần Vue (`,c.jsx(t.code,{children:`.vue`}),`) cần trình biên dịch `,c.jsx(t.code,{children:`vue-tsc`}),` hay không.`]}),`
`,c.jsx(t.h3,{id:`build-this`,children:c.jsx(t.code,{children:`build(): this`})}),`
`,c.jsxs(t.p,{children:[`Thực thi quy trình biên dịch khai báo kiểu, tự động lựa chọn `,c.jsx(t.code,{children:`vue-tsc`}),` khi có tệp Vue hoặc trình biên dịch TypeScript tiêu chuẩn.`]}),`
`,c.jsx(t.h3,{id:`clean-this`,children:c.jsx(t.code,{children:`clean(): this`})}),`
`,c.jsx(t.p,{children:`Xóa bỏ thư mục biên dịch tạm cùng toàn bộ các tệp được tạo bên trong.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};