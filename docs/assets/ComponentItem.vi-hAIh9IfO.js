import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/ComponentItem - Trình tạo tệp thành phần`}),`
`,c.jsx(n.h1,{id:`lớp-componentitem`,children:`Lớp ComponentItem`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`ComponentItem`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ComponentItem`}),` chịu trách nhiệm tạo và ghi toàn bộ các tệp khung sườn (boilerplate) cho một thành phần cụ thể. Lớp này nạp các mẫu tích hợp sẵn (`,c.jsx(n.code,{children:`componentDocTemplates`}),`), thực hiện thay thế động các trình giữ chỗ và lưu tệp với quyền truy cập hệ thống chính xác.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo 8 tệp mẫu chuẩn`}),`: Tạo Vue 3 SFC (`,c.jsx(n.code,{children:`.vue`}),`), điểm xuất `,c.jsx(n.code,{children:`index.ts`}),`, định nghĩa kiểu `,c.jsx(n.code,{children:`types.ts`}),`, gợi ý AI cho tài liệu thiết kế (`,c.jsx(n.code,{children:`materials/prompt.md`}),`), thành phần con (`,c.jsx(n.code,{children:`subcomponents/.gitignore`}),`) và tài liệu Storybook (`,c.jsx(n.code,{children:`wiki/ComponentDoc.mdx`}),`, `,c.jsx(n.code,{children:`wiki/ComponentDoc.stories.ts`}),`, `,c.jsx(n.code,{children:`wiki/prompt.md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thay thế động các trình giữ chỗ`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ComponentDoc`}),` -> Tên thành phần dạng PascalCase (`,c.jsx(n.code,{children:`this.getName()`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component-doc`}),` -> Tên thành phần dạng kebab-case (`,c.jsx(n.code,{children:`toKebabCase(this.getName())`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[project]`}),` -> Tên gói từ `,c.jsx(n.code,{children:`package.json`}),` (`,c.jsx(n.code,{children:`this.getProjectName()`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[path]`}),` -> Đường dẫn tương đối đến thành phần (`,c.jsx(n.code,{children:`src/components/ComponentName`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_.gitignore.txt`}),` -> `,c.jsx(n.code,{children:`.gitignore`})]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý quyền truy cập tệp`}),`: Tự động gọi `,c.jsx(n.code,{children:`PropertiesFile.chmod`}),` cho tất cả các tệp đã ghi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-dựng-constructor`,children:`Hàm dựng (Constructor)`}),`
`,c.jsx(n.p,{children:`Chấp nhận đường dẫn thư mục thành phần:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const component = new ComponentItem('Button')
component.make()
`})}),`
`,c.jsx(n.h3,{id:`các-thuộc-tính-của-lớp`,children:`Các thuộc tính của lớp`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly path: string`}),` — Đường dẫn thư mục thành phần tương đối.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected sample: Record<string, string>`}),` — Bản đồ các khóa tệp mẫu và nội dung thô (`,c.jsx(n.code,{children:`componentDocTemplates`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Phương thức tạo chính:`,`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Ghi nhật ký tên thành phần và đường dẫn (`,c.jsx(n.code,{children:`Component create: <Name>`}),`, `,c.jsx(n.code,{children:`path: <path>`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Lặp qua tất cả các khóa mẫu từ `,c.jsx(n.code,{children:`getFilesSample()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Đọc nội dung mẫu thô (`,c.jsx(n.code,{children:`readSample`}),`), thực hiện thay thế dữ liệu (`,c.jsx(n.code,{children:`replacement`}),`) và ghi tệp đầu ra (`,c.jsx(n.code,{children:`writeFile`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Ghi nhật ký `,c.jsx(n.code,{children:`end`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getFilePath(path: string): string[]`}),` — Xây dựng các phân đoạn đường dẫn tệp đích bằng cách sử dụng `,c.jsx(n.code,{children:`getComponentPaths(this.path)`}),` kèm theo thay thế tên tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getFilesSample(): string[]`}),` — Trả về danh sách tất cả các khóa tệp mẫu (`,c.jsx(n.code,{children:`Object.keys(this.sample)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getName(): string`}),` — Trích xuất tên thành phần từ phân đoạn cuối cùng của `,c.jsx(n.code,{children:`this.path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getProjectName(): string`}),` — Lấy tên gói dự án từ `,c.jsx(n.code,{children:`package.json`}),` hoặc mặc định là `,c.jsx(n.code,{children:`'Project'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readPackage(): Record<string, any>`}),` — Đọc `,c.jsx(n.code,{children:`package.json`}),` từ không gian làm việc hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readSample(path: string): string`}),` — Đọc nội dung tệp mẫu từ bộ nhớ đệm mẫu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected replacement(contentOrPath: string): string`}),` — Thực hiện thay thế chuỗi trên đường dẫn tệp và nội dung mẫu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeFile(path: string, content: string): void`}),` — Ghi tệp đã tạo vào đĩa qua `,c.jsx(n.code,{children:`PropertiesFile.writeByPath`}),` và áp dụng `,c.jsx(n.code,{children:`PropertiesFile.chmod`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};