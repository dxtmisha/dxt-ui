import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/3. Tạo gói (Package Creation)`}),`
`,c.jsx(n.h1,{id:`hướng-dẫn-khởi-tạo-gói-monorepo-package-creation`,children:`Hướng dẫn Khởi tạo Gói Monorepo (Package Creation)`}),`
`,c.jsxs(n.p,{children:[`Trong hệ thống thiết kế `,c.jsx(n.strong,{children:`DXT UI`}),`, quy trình tạo các gói (package) và thư viện mới trong monorepo được tự động hóa hoàn toàn thông qua công cụ dòng lệnh `,c.jsx(n.code,{children:`dxt-package`}),`. Lập trình viên không còn phải tự tay cấu hình quy trình biên dịch, viết tệp TypeScript, tạo `,c.jsx(n.code,{children:`package.json`}),` hay kết nối mô-đun mới vào Storybook.`]}),`
`,c.jsxs(n.p,{children:[`Lệnh `,c.jsx(n.code,{children:`dxt-package`}),` (tệp thực thi `,c.jsx(n.code,{children:`bin/design-package.ts`}),`, lớp `,c.jsx(n.code,{children:`PackageInit`}),`) quét monorepo để tìm các thư mục trống và thiết lập ngay một không gian làm việc hoàn chỉnh với tất cả các tệp và tích hợp cần thiết chỉ trong chưa đầy một giây.`]}),`
`,c.jsx(n.h2,{id:`các-ưu-điểm-vượt-trội`,children:`Các ưu điểm vượt trội`}),`
`,c.jsx(n.h3,{id:`1-môi-trường-chuẩn-hóa-loại-bỏ-công-việc-lặp-lại-zero-boilerplate`,children:`1. Môi trường chuẩn hóa loại bỏ công việc lặp lại (Zero Boilerplate)`}),`
`,c.jsxs(n.p,{children:[`Thay vì phải tạo hàng chục tệp cấu hình thủ công, lập trình viên chỉ cần tạo duy nhất một thư mục trống trong `,c.jsx(n.code,{children:`packages/`}),`. Tiện ích tự động tạo toàn bộ cơ sở hạ tầng: TypeScript, Vite, các tập lệnh xây dựng, kiểm thử và phát hành.`]}),`
`,c.jsx(n.h3,{id:`2-tự-động-tích-hợp-vào-storybook`,children:`2. Tự động tích hợp vào Storybook`}),`
`,c.jsxs(n.p,{children:[`Khi một gói được khởi tạo, tập lệnh sẽ tự động cập nhật cấu hình `,c.jsx(n.code,{children:`.storybook/main.ts`}),` trong `,c.jsx(n.code,{children:`packages/storybook`}),`, thêm đường dẫn tài liệu MDX và câu chuyện của gói mới. Bạn có thể xem ngay trên Storybook mà không cần chỉnh sửa cấu hình thủ công.`]}),`
`,c.jsx(n.h3,{id:`3-tích-hợp-sẵn-chuẩn-ai-và-định-kiểu-nghiêm-ngặt`,children:`3. Tích hợp sẵn chuẩn AI và Định kiểu nghiêm ngặt`}),`
`,c.jsxs(n.p,{children:[`Mỗi gói mới đều có sẵn cấu trúc `,c.jsx(n.code,{children:`ai-resources/`}),`, tệp `,c.jsx(n.code,{children:`ai-prompt.md`}),`, `,c.jsx(n.code,{children:`ai-memory.md`}),` và điểm xuất chuẩn `,c.jsx(n.code,{children:`src/library.ts`}),` với định kiểu TypeScript chặt chẽ.`]}),`
`,c.jsx(n.h2,{id:`quy-trình-từng-bước-những-việc-cần-làm`,children:`Quy trình từng bước (Những việc cần làm)`}),`
`,c.jsx(n.h3,{id:`bước-1-tạo-thư-mục-trống-cho-gói`,children:`Bước 1. Tạo thư mục trống cho gói`}),`
`,c.jsxs(n.p,{children:[`Bên trong thư mục `,c.jsx(n.code,{children:`packages/`}),`, tạo một thư mục trống với tên gói theo chuẩn kebab-case (ví dụ: `,c.jsx(n.code,{children:`media-player`}),` hoặc `,c.jsx(n.code,{children:`notifications`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`mkdir packages/media-player
`})}),`
`,c.jsx(n.h3,{id:`bước-2-khởi-chạy-lệnh-tạo-gói`,children:`Bước 2. Khởi chạy lệnh tạo gói`}),`
`,c.jsxs(n.p,{children:[`Chạy lệnh `,c.jsx(n.code,{children:`dxt-package`}),` trong terminal của bạn:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsx(n.p,{children:`Trình tạo sẽ tự động phát hiện thư mục trống và giải nén toàn bộ các tệp cần thiết:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`Initializing package of type: library with templates: undefined
Package init in: packages/media-player
Update storybook...
`})}),`
`,c.jsx(n.h3,{id:`bước-3-kiểm-tra-cấu-trúc-được-tạo`,children:`Bước 3. Kiểm tra cấu trúc được tạo`}),`
`,c.jsx(n.p,{children:`Bên trong thư mục mới, toàn bộ môi trường phát triển đã sẵn sàng:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`packages/media-player/
├── package.json               # Tệp kê khai với dependencies, build scripts và exports
├── tsconfig.json              # Cấu hình TypeScript cơ sở
├── tsconfig.app.json          # Cấu hình đóng gói ứng dụng
├── tsconfig.node.json         # Cấu hình môi trường Node.js
├── vite.config.ts             # Cấu hình xây dựng thư viện Vite
├── .gitignore                 # Bỏ qua tệp cục bộ và bản dựng
├── README.md                  # Tài liệu hướng dẫn gói
├── LICENSE                    # Giấy phép dự án (MIT)
├── CHANGELOG.md               # Nhật ký thay đổi phiên bản
├── ai-prompt.md               # Ngữ cảnh hệ thống dành cho AI
├── ai-memory.md               # Bộ nhớ cục bộ dành cho trợ lý AI
├── src/
│   ├── library.ts             # Điểm xuất chính (barrel export)
│   ├── config.ts              # Cấu hình và hằng số của gói
│   └── types.ts               # Kiểu dữ liệu và giao diện (interfaces)
`})}),`
`,c.jsx(n.h3,{id:`bước-4-các-tùy-chọn-lệnh-loại-gói-và-mẫu-tùy-chỉnh`,children:`Bước 4. Các tùy chọn lệnh (Loại gói và Mẫu tùy chỉnh)`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`dxt-package`}),` hỗ trợ các tùy chọn dòng lệnh linh hoạt:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mặc định (Thư viện TypeScript)`}),`:`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chỉ định loại gói (ví dụ: vue)`}),`:`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --type vue
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Áp dụng mẫu tùy chỉnh`}),`:`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --type vue --templates "template1,template2"
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chỉ định thư mục cơ sở tùy chỉnh`}),`:`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-package --dir custom-packages
`})}),`
`,c.jsx(n.p,{children:`Các tùy chọn khả dụng:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--type`}),` (`,c.jsx(n.code,{children:`-t`}),`): Loại mẫu gói. Mặc định là `,c.jsx(n.code,{children:`library`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--templates`}),`: Thư mục chứa các mẫu gói.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--dir`}),` (`,c.jsx(n.code,{children:`-d`}),`): Thư mục gói đích. Mặc định là `,c.jsx(n.code,{children:`packages`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Chạy `,c.jsx(n.code,{children:`npx dxt-package --help`}),` để in ra danh sách đầy đủ các tùy chọn khả dụng.`]}),`
`,c.jsx(n.h2,{id:`tích-hợp-gói-tự-động`,children:`Tích hợp gói tự động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Storybook (`,c.jsx(n.code,{children:`.storybook/main.ts`}),`)`]}),`: Tự động thêm `,c.jsx(n.code,{children:"../../${name}/src/**/*.mdx"}),` và `,c.jsx(n.code,{children:"../../${name}/src/**/*.stories.@(js|jsx|mjs|ts|tsx)"}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tên gói và Tiền tố`}),`: Tự động tạo tên định dạng `,c.jsx(n.code,{children:`@dxtmisha/<name>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Các tập lệnh tiêu chuẩn trong `,c.jsx(n.code,{children:`package.json`})]}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"dev"`}),`: Khởi chạy máy chủ phát triển Vite.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"build"`}),`: Biên dịch gói thư viện (`,c.jsx(n.code,{children:`vite build`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"test"`}),`: Chạy kiểm thử tự động với Vitest.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"prepublishOnly"`}),`: Tự động biên dịch lại trước khi phát hành.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"publish-to-npm"`}),`: Xuất bản lên npm registry công khai (`,c.jsx(n.code,{children:`npm publish --access public`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ưu-điểm-so-với-tạo-thủ-công`,children:`Ưu điểm so với tạo thủ công`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo tức thì`}),`: Toàn bộ quá trình diễn ra trong chưa đầy 1 giây.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Độ chính xác kiến trúc 100%`}),`: Loại bỏ hoàn toàn lỗi cấu hình Vite, TypeScript và xuất tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tính gắn kết monorepo`}),`: Tự động đăng ký Storybook và đồng bộ tiêu chuẩn quản lý phiên bản.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};