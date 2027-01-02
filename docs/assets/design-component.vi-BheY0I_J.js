import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-component - Tạo Cấu Trúc Thành Phần`}),`
`,c.jsx(t.h1,{id:`dxt-component`,children:`dxt-component`}),`
`,c.jsxs(t.p,{children:[`Lệnh `,c.jsx(t.code,{children:`dxt-component`}),` cung cấp khả năng tự động tạo cấu trúc (scaffolding) cho các thành phần mới trong hệ thống thiết kế. Lệnh này sử dụng các lớp `,c.jsx(t.code,{children:`ComponentCreator`}),` và `,c.jsx(t.code,{children:`ComponentItem`}),` để tự động phát hiện các thư mục trống trong `,c.jsx(t.code,{children:`src/components/`}),` và tạo trọn bộ các tệp mẫu chuẩn cho mỗi thành phần mới.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động quét thư mục`}),`: Quét đệ quy `,c.jsx(t.code,{children:`src/components/`}),` để phát hiện tất cả các thư mục thành phần trống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dàn dựng mẫu toàn diện`}),`: Tạo ra 8 tệp cần thiết cho thành phần, bao gồm mã nguồn Vue SFC, các định nghĩa TypeScript, điểm xuất nhập khẩu, Storybook MDX/Stories và các câu lệnh gợi ý (prompt) cho AI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thay thế động các trình giữ chỗ`}),`: Tự động thay thế tên thành phần (ở dạng PascalCase và kebab-case), tên dự án hiện tại từ `,c.jsx(t.code,{children:`package.json`}),` và đường dẫn tương đối.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý quyền truy cập tệp`}),`: Tự động cấp quyền truy cập chính xác cho các tệp đã tạo thông qua `,c.jsx(t.code,{children:`PropertiesFile.chmod`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tìm kiếm thư mục trống`}),`: Lớp `,c.jsx(t.code,{children:`ComponentCreator`}),` quét thư mục `,c.jsx(t.code,{children:`src/components/`}),` bằng `,c.jsx(t.code,{children:`PropertiesFile.readDirOnlyRecursive`}),` và lọc ra các thư mục không chứa tệp nào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo trình tạo thành phần`}),`: Với mỗi thư mục trống, lớp `,c.jsx(t.code,{children:`ComponentItem`}),` được khởi tạo và nạp tập hợp các mẫu dựng sẵn (`,c.jsx(t.code,{children:`componentDocTemplates`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thay thế dữ liệu ngữ cảnh`}),`: Thực hiện thay thế chuỗi trên các mẫu và tên tệp:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ComponentDoc`}),` -> Tên thành phần dạng PascalCase (ví dụ: `,c.jsx(t.code,{children:`Button`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component-doc`}),` -> Tên thành phần dạng kebab-case (ví dụ: `,c.jsx(t.code,{children:`button`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[project]`}),` -> Tên gói từ `,c.jsx(t.code,{children:`package.json`}),` (ví dụ: `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[path]`}),` -> Đường dẫn tương đối đến thành phần (ví dụ: `,c.jsx(t.code,{children:`src/components/Button`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_.gitignore.txt`}),` -> `,c.jsx(t.code,{children:`.gitignore`})]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ghi tệp`}),`: Các tệp đã được xử lý sẽ được ghi trực tiếp vào thư mục thành phần mục tiêu với quyền truy cập phù hợp.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`sử-dụng`,children:`Sử dụng`}),`
`,c.jsxs(t.p,{children:[`Tạo một thư mục trống cho thành phần mới trong `,c.jsx(t.code,{children:`src/components/`}),` (ví dụ: `,c.jsx(t.code,{children:`src/components/Badge`}),`) và chạy:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-component
`})}),`
`,c.jsxs(t.p,{children:[`Hoặc thêm cấu hình vào phần scripts trong `,c.jsx(t.code,{children:`package.json`}),` của gói:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "component": "dxt-component"
  }
}
`})}),`
`,c.jsx(t.h2,{id:`cấu-trúc-tệp-được-tạo-sinh`,children:`Cấu trúc tệp được tạo sinh`}),`
`,c.jsx(t.p,{children:`Đối với mỗi thư mục thành phần được phát hiện, 8 tệp sau sẽ được tạo:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[ComponentName].vue`}),` — Thành phần Vue 3 SFC cơ bản với `,c.jsx(t.code,{children:`<script setup lang="ts">`}),`, nhập kiểu và phần khung `,c.jsx(t.code,{children:`<style lang="scss">`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index.ts`}),` — Điểm xuất của thành phần với xuất có tên (`,c.jsx(t.code,{children:`export const [ComponentName]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`types.ts`}),` — Định nghĩa TypeScript cho `,c.jsx(t.code,{children:`Props`}),`, `,c.jsx(t.code,{children:`Emits`}),`, `,c.jsx(t.code,{children:`Slots`}),` và các giá trị mặc định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`materials/prompt.md`}),` — Hướng dẫn gợi ý AI về tài liệu thiết kế của thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subcomponents/.gitignore`}),` — Tệp gitignore cho thư mục chứa các thành phần con cục bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wiki/[ComponentName].mdx`}),` — Tệp tài liệu Storybook định dạng MDX.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wiki/[ComponentName].stories.ts`}),` — Định nghĩa câu chuyện Storybook Vue 3 để xem trước thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wiki/prompt.md`}),` — Hướng dẫn gợi ý AI để viết tài liệu Wiki cho thành phần.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};