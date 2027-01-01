import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryItems - Trình quản lý danh sách thành phần`}),`
`,c.jsx(n.h1,{id:`lớp-libraryitems`,children:`Lớp LibraryItems`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`LibraryItems`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LibraryItems`}),` chịu trách nhiệm quản lý danh sách các thành phần (components) trong hệ thống thiết kế. Nó cung cấp các tiện ích để lấy dữ liệu thành phần, đếm số lượng thành phần, xác định đường dẫn và ghi dữ liệu vào thư mục thư viện.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý thành phần`}),` — Lấy và sắp xếp các thành phần theo nhóm thiết kế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác định đường dẫn`}),` — Xác định đường dẫn tuyệt đối chính xác cho các thành phần của hệ thống thiết kế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiện ích ghi tệp`}),` — Cung cấp cách thức chuẩn hóa để ghi các tệp TypeScript và JSON vào thư viện, bao gồm cả tiêu đề được tạo tự động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp cấu hình thiết kế`}),` — Tích hợp liền mạch với `,c.jsx(n.code,{children:`PropertiesConfig`}),` và `,c.jsx(n.code,{children:`PropertiesFile`}),` cho các cài đặt cụ thể của dự án.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Khởi tạo lớp `,c.jsx(n.code,{children:`LibraryItems`}),` mà không cần đối số.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = new LibraryItems()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`truy-xuất-dữ-liệu`,children:`Truy xuất dữ liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): LibraryAll`}),` — trả về danh sách đầy đủ các thành phần được sắp xếp theo nhóm thiết kế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentList(): LibraryData[]`}),` — trả về một mảng phẳng của tất cả các thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCount(): number`}),` — trả về tổng số lượng thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentsPath(): string[]`}),` — trả về các thành phần đường dẫn cho thư mục thành phần.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`write`,children:c.jsx(n.code,{children:`write`})}),`
`,c.jsx(n.p,{children:`Ghi dữ liệu được cung cấp vào một tệp trong thư mục thư viện. Tự động thêm tiêu đề cảnh báo tạo tự động cho các tệp TypeScript.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — tên tệp (không bao gồm phần mở rộng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: string[]`}),` — một mảng các chuỗi để ghi. Mỗi chuỗi sẽ được phân tách bởi một ký tự xuống dòng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string = 'ts'`}),` — phần mở rộng tệp. Mặc định là `,c.jsx(n.code,{children:`ts`}),`. `,c.jsx(n.code,{children:`json`}),` cũng được hỗ trợ.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`items.write('my-feature', [
  'export const active = true',
  'export const count = 10'
])
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};