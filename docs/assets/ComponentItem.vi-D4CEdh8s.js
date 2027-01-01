import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/ComponentItem - Trình tạo tệp thành phần`}),`
`,c.jsx(t.h1,{id:`lớp-componentitem`,children:`Lớp ComponentItem`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`ComponentItem`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ComponentItem`}),` chịu trách nhiệm tạo và ghi toàn bộ các tệp khung sườn (boilerplate) cho một thành phần cụ thể. Lớp này nạp các mẫu tích hợp sẵn (`,c.jsx(t.code,{children:`componentDocTemplates`}),`), thực hiện thay thế động các trình giữ chỗ và lưu tệp với quyền truy cập hệ thống chính xác.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo 8 tệp mẫu chuẩn`}),`: Tạo Vue 3 SFC (`,c.jsx(t.code,{children:`.vue`}),`), điểm xuất `,c.jsx(t.code,{children:`index.ts`}),`, định nghĩa kiểu `,c.jsx(t.code,{children:`types.ts`}),`, gợi ý AI cho tài liệu thiết kế (`,c.jsx(t.code,{children:`materials/prompt.md`}),`), thành phần con (`,c.jsx(t.code,{children:`subcomponents/.gitignore`}),`) và tài liệu Storybook (`,c.jsx(t.code,{children:`wiki/ComponentDoc.mdx`}),`, `,c.jsx(t.code,{children:`wiki/ComponentDoc.stories.ts`}),`, `,c.jsx(t.code,{children:`wiki/prompt.md`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thay thế động các trình giữ chỗ`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ComponentDoc`}),` -> Tên thành phần dạng PascalCase (`,c.jsx(t.code,{children:`this.getName()`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component-doc`}),` -> Tên thành phần dạng kebab-case (`,c.jsx(t.code,{children:`toKebabCase(this.getName())`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[project]`}),` -> Tên gói từ `,c.jsx(t.code,{children:`package.json`}),` (`,c.jsx(t.code,{children:`this.getProjectName()`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[path]`}),` -> Đường dẫn tương đối đến thành phần (`,c.jsx(t.code,{children:`src/components/ComponentName`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_.gitignore.txt`}),` -> `,c.jsx(t.code,{children:`.gitignore`})]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý quyền truy cập tệp`}),`: Tự động gọi `,c.jsx(t.code,{children:`PropertiesFile.chmod`}),` cho tất cả các tệp đã ghi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-dựng-constructor`,children:`Hàm dựng (Constructor)`}),`
`,c.jsx(t.p,{children:`Chấp nhận đường dẫn thư mục thành phần:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const component = new ComponentItem('Button')
component.make()
`})}),`
`,c.jsx(t.h3,{id:`các-thuộc-tính-của-lớp`,children:`Các thuộc tính của lớp`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly path: string`}),` — Đường dẫn thư mục thành phần tương đối.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected sample: Record<string, string>`}),` — Bản đồ các khóa tệp mẫu và nội dung thô (`,c.jsx(t.code,{children:`componentDocTemplates`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Phương thức tạo chính:`,`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Ghi nhật ký tên thành phần và đường dẫn (`,c.jsx(t.code,{children:`Component create: <Name>`}),`, `,c.jsx(t.code,{children:`path: <path>`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Lặp qua tất cả các khóa mẫu từ `,c.jsx(t.code,{children:`getFilesSample()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Đọc nội dung mẫu thô (`,c.jsx(t.code,{children:`readSample`}),`), thực hiện thay thế dữ liệu (`,c.jsx(t.code,{children:`replacement`}),`) và ghi tệp đầu ra (`,c.jsx(t.code,{children:`writeFile`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Ghi nhật ký `,c.jsx(t.code,{children:`end`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getFilePath(path: string): string[]`}),` — Xây dựng các phân đoạn đường dẫn tệp đích bằng cách sử dụng `,c.jsx(t.code,{children:`getComponentPaths(this.path)`}),` kèm theo thay thế tên tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getFilesSample(): string[]`}),` — Trả về danh sách tất cả các khóa tệp mẫu (`,c.jsx(t.code,{children:`Object.keys(this.sample)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getName(): string`}),` — Trích xuất tên thành phần từ phân đoạn cuối cùng của `,c.jsx(t.code,{children:`this.path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getProjectName(): string`}),` — Lấy tên gói dự án từ `,c.jsx(t.code,{children:`package.json`}),` hoặc mặc định là `,c.jsx(t.code,{children:`'Project'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readPackage(): Record<string, any>`}),` — Đọc `,c.jsx(t.code,{children:`package.json`}),` từ không gian làm việc hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readSample(path: string): string`}),` — Đọc nội dung tệp mẫu từ bộ nhớ đệm mẫu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected replacement(contentOrPath: string): string`}),` — Thực hiện thay thế chuỗi trên đường dẫn tệp và nội dung mẫu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeFile(path: string, content: string): void`}),` — Ghi tệp đã tạo vào đĩa qua `,c.jsx(t.code,{children:`PropertiesFile.writeByPath`}),` và áp dụng `,c.jsx(t.code,{children:`PropertiesFile.chmod`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};