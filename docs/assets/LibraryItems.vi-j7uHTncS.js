import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryItems - Trình quản lý danh sách thành phần`}),`
`,c.jsx(t.h1,{id:`lớp-libraryitems`,children:`Lớp LibraryItems`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`LibraryItems`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryItems`}),` chịu trách nhiệm quản lý danh sách các thành phần (components) trong hệ thống thiết kế. Nó cung cấp các tiện ích để lấy dữ liệu thành phần, đếm số lượng thành phần, xác định đường dẫn và ghi dữ liệu vào thư mục thư viện.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý thành phần`}),` — Lấy và sắp xếp các thành phần theo nhóm thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác định đường dẫn`}),` — Xác định đường dẫn tuyệt đối chính xác cho các thành phần của hệ thống thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiện ích ghi tệp`}),` — Cung cấp cách thức chuẩn hóa để ghi các tệp TypeScript và JSON vào thư viện, bao gồm cả tiêu đề được tạo tự động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp cấu hình thiết kế`}),` — Tích hợp liền mạch với `,c.jsx(t.code,{children:`PropertiesConfig`}),` và `,c.jsx(t.code,{children:`PropertiesFile`}),` cho các cài đặt cụ thể của dự án.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Khởi tạo lớp `,c.jsx(t.code,{children:`LibraryItems`}),` mà không cần đối số.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const items = new LibraryItems()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`truy-xuất-dữ-liệu`,children:`Truy xuất dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): LibraryAll`}),` — trả về danh sách đầy đủ các thành phần được sắp xếp theo nhóm thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentList(): LibraryData[]`}),` — trả về một mảng phẳng của tất cả các thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCount(): number`}),` — trả về tổng số lượng thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentsPath(): string[]`}),` — trả về các thành phần đường dẫn cho thư mục thành phần.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`write`,children:c.jsx(t.code,{children:`write`})}),`
`,c.jsx(t.p,{children:`Ghi dữ liệu được cung cấp vào một tệp trong thư mục thư viện. Tự động thêm tiêu đề cảnh báo tạo tự động cho các tệp TypeScript.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — tên tệp (không bao gồm phần mở rộng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: string[]`}),` — một mảng các chuỗi để ghi. Mỗi chuỗi sẽ được phân tách bởi một ký tự xuống dòng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string = 'ts'`}),` — phần mở rộng tệp. Mặc định là `,c.jsx(t.code,{children:`ts`}),`. `,c.jsx(t.code,{children:`json`}),` cũng được hỗ trợ.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`items.write('my-feature', [
  'export const active = true',
  'export const count = 10'
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};