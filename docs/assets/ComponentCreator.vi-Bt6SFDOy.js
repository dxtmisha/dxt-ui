import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/ComponentCreator - Tự động tạo thành phần`}),`
`,c.jsx(t.h1,{id:`lớp-componentcreator`,children:`Lớp ComponentCreator`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ComponentCreator`}),` là một tiện ích tự động hóa để phát hiện các thư mục trống trong thư mục thành phần (`,c.jsx(t.code,{children:`src/components/`}),`) và tạo cấu trúc ban đầu (scaffolding) cho chúng. Lớp này quét các đường dẫn thành phần đã được định cấu hình và bắt đầu tạo toàn bộ bộ tệp mẫu thông qua `,c.jsx(t.code,{children:`ComponentItem`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động khám phá`}),`: Quét đệ quy thư mục `,c.jsx(t.code,{children:`src/components/`}),` bằng `,c.jsx(t.code,{children:`PropertiesFile.readDirOnlyRecursive`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lọc thư mục trống`}),`: Chọn các thư mục hoàn toàn không chứa bất kỳ tệp nào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo hàng loạt`}),`: Khởi tạo `,c.jsx(t.code,{children:`ComponentItem`}),` cho mỗi thư mục trống được phát hiện để tạo bộ tệp thành phần hoàn chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tính nhất quán của hệ thống thiết kế`}),`: Đảm bảo cấu trúc cơ sở thống nhất cho tất cả các thành phần mới được tạo.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Khởi tạo một phiên bản của `,c.jsx(t.code,{children:`ComponentCreator`}),`. Lớp này tự động nhắm mục tiêu vào thư mục thành phần tiêu chuẩn `,c.jsx(t.code,{children:`src/components/`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ComponentCreator } from '@dxtmisha/scripts/ui'

const creator = new ComponentCreator()
creator.make()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Phương thức điều phối chính:`,`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Gọi `,c.jsx(t.code,{children:`getDirs()`}),` để lấy danh sách các đường dẫn thư mục trống.`]}),`
`,c.jsxs(t.li,{children:[`Đối với mỗi đường dẫn phát hiện được, tạo một phiên bản `,c.jsx(t.code,{children:`ComponentItem(path)`}),` và gọi `,c.jsx(t.code,{children:`.make()`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getDirs(): string[]`}),` — Quét `,c.jsx(t.code,{children:`UI_DIRS_COMPONENTS`}),` (`,c.jsx(t.code,{children:`src/components/`}),`) qua `,c.jsx(t.code,{children:`PropertiesFile.readDirOnlyRecursive`}),` và trả về mảng các đường dẫn thư mục mà `,c.jsx(t.code,{children:`PropertiesFile.readDir(getComponentPaths(path)).length === 0`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ComponentCreator } from '@dxtmisha/scripts/ui'

// Quét và tạo khung sườn cho tất cả các thư mục thành phần trống
new ComponentCreator().make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};