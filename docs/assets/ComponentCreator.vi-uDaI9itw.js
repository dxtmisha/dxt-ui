import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/ComponentCreator - Tự động tạo thành phần`}),`
`,c.jsx(n.h1,{id:`lớp-componentcreator`,children:`Lớp ComponentCreator`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ComponentCreator`}),` là một tiện ích tự động hóa để phát hiện các thư mục trống trong thư mục thành phần (`,c.jsx(n.code,{children:`src/components/`}),`) và tạo cấu trúc ban đầu (scaffolding) cho chúng. Lớp này quét các đường dẫn thành phần đã được định cấu hình và bắt đầu tạo toàn bộ bộ tệp mẫu thông qua `,c.jsx(n.code,{children:`ComponentItem`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động khám phá`}),`: Quét đệ quy thư mục `,c.jsx(n.code,{children:`src/components/`}),` bằng `,c.jsx(n.code,{children:`PropertiesFile.readDirOnlyRecursive`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lọc thư mục trống`}),`: Chọn các thư mục hoàn toàn không chứa bất kỳ tệp nào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo hàng loạt`}),`: Khởi tạo `,c.jsx(n.code,{children:`ComponentItem`}),` cho mỗi thư mục trống được phát hiện để tạo bộ tệp thành phần hoàn chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tính nhất quán của hệ thống thiết kế`}),`: Đảm bảo cấu trúc cơ sở thống nhất cho tất cả các thành phần mới được tạo.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Khởi tạo một phiên bản của `,c.jsx(n.code,{children:`ComponentCreator`}),`. Lớp này tự động nhắm mục tiêu vào thư mục thành phần tiêu chuẩn `,c.jsx(n.code,{children:`src/components/`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ComponentCreator } from '@dxtmisha/scripts'

const creator = new ComponentCreator()
creator.make()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Phương thức điều phối chính:`,`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Gọi `,c.jsx(n.code,{children:`getDirs()`}),` để lấy danh sách các đường dẫn thư mục trống.`]}),`
`,c.jsxs(n.li,{children:[`Đối với mỗi đường dẫn phát hiện được, tạo một phiên bản `,c.jsx(n.code,{children:`ComponentItem(path)`}),` và gọi `,c.jsx(n.code,{children:`.make()`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getDirs(): string[]`}),` — Quét `,c.jsx(n.code,{children:`UI_DIRS_COMPONENTS`}),` (`,c.jsx(n.code,{children:`src/components/`}),`) qua `,c.jsx(n.code,{children:`PropertiesFile.readDirOnlyRecursive`}),` và trả về mảng các đường dẫn thư mục mà `,c.jsx(n.code,{children:`PropertiesFile.readDir(getComponentPaths(path)).length === 0`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ComponentCreator } from '@dxtmisha/scripts'

// Quét và tạo khung sườn cho tất cả các thư mục thành phần trống
new ComponentCreator().make()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};