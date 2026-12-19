import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-component - Tạo Cấu Trúc Thành Phần`}),`
`,c.jsx(n.h1,{id:`dxt-component`,children:`dxt-component`}),`
`,c.jsxs(n.p,{children:[`Lệnh `,c.jsx(n.code,{children:`dxt-component`}),` cung cấp khả năng tự động tạo cấu trúc (scaffolding) cho các thành phần mới trong hệ thống thiết kế. Lệnh này sử dụng các lớp `,c.jsx(n.code,{children:`ComponentCreator`}),` và `,c.jsx(n.code,{children:`ComponentItem`}),` để tự động phát hiện các thư mục trống trong `,c.jsx(n.code,{children:`src/components/`}),` và tạo trọn bộ các tệp mẫu chuẩn cho mỗi thành phần mới.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động quét thư mục`}),`: Quét đệ quy `,c.jsx(n.code,{children:`src/components/`}),` để phát hiện tất cả các thư mục thành phần trống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dàn dựng mẫu toàn diện`}),`: Tạo ra 8 tệp cần thiết cho thành phần, bao gồm mã nguồn Vue SFC, các định nghĩa TypeScript, điểm xuất nhập khẩu, Storybook MDX/Stories và các câu lệnh gợi ý (prompt) cho AI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thay thế động các trình giữ chỗ`}),`: Tự động thay thế tên thành phần (ở dạng PascalCase và kebab-case), tên dự án hiện tại từ `,c.jsx(n.code,{children:`package.json`}),` và đường dẫn tương đối.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý quyền truy cập tệp`}),`: Tự động cấp quyền truy cập chính xác cho các tệp đã tạo thông qua `,c.jsx(n.code,{children:`PropertiesFile.chmod`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tìm kiếm thư mục trống`}),`: Lớp `,c.jsx(n.code,{children:`ComponentCreator`}),` quét thư mục `,c.jsx(n.code,{children:`src/components/`}),` bằng `,c.jsx(n.code,{children:`PropertiesFile.readDirOnlyRecursive`}),` và lọc ra các thư mục không chứa tệp nào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo trình tạo thành phần`}),`: Với mỗi thư mục trống, lớp `,c.jsx(n.code,{children:`ComponentItem`}),` được khởi tạo và nạp tập hợp các mẫu dựng sẵn (`,c.jsx(n.code,{children:`componentDocTemplates`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thay thế dữ liệu ngữ cảnh`}),`: Thực hiện thay thế chuỗi trên các mẫu và tên tệp:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ComponentDoc`}),` -> Tên thành phần dạng PascalCase (ví dụ: `,c.jsx(n.code,{children:`Button`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component-doc`}),` -> Tên thành phần dạng kebab-case (ví dụ: `,c.jsx(n.code,{children:`button`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[project]`}),` -> Tên gói từ `,c.jsx(n.code,{children:`package.json`}),` (ví dụ: `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[path]`}),` -> Đường dẫn tương đối đến thành phần (ví dụ: `,c.jsx(n.code,{children:`src/components/Button`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_.gitignore.txt`}),` -> `,c.jsx(n.code,{children:`.gitignore`})]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ghi tệp`}),`: Các tệp đã được xử lý sẽ được ghi trực tiếp vào thư mục thành phần mục tiêu với quyền truy cập phù hợp.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`sử-dụng`,children:`Sử dụng`}),`
`,c.jsxs(n.p,{children:[`Tạo một thư mục trống cho thành phần mới trong `,c.jsx(n.code,{children:`src/components/`}),` (ví dụ: `,c.jsx(n.code,{children:`src/components/Badge`}),`) và chạy:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-component
`})}),`
`,c.jsxs(n.p,{children:[`Hoặc thêm cấu hình vào phần scripts trong `,c.jsx(n.code,{children:`package.json`}),` của gói:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "component": "dxt-component"
  }
}
`})}),`
`,c.jsx(n.h2,{id:`cấu-trúc-tệp-được-tạo-sinh`,children:`Cấu trúc tệp được tạo sinh`}),`
`,c.jsx(n.p,{children:`Đối với mỗi thư mục thành phần được phát hiện, 8 tệp sau sẽ được tạo:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[ComponentName].vue`}),` — Thành phần Vue 3 SFC cơ bản với `,c.jsx(n.code,{children:`<script setup lang="ts">`}),`, nhập kiểu và phần khung `,c.jsx(n.code,{children:`<style lang="scss">`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index.ts`}),` — Điểm xuất của thành phần với xuất có tên (`,c.jsx(n.code,{children:`export const [ComponentName]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`types.ts`}),` — Định nghĩa TypeScript cho `,c.jsx(n.code,{children:`Props`}),`, `,c.jsx(n.code,{children:`Emits`}),`, `,c.jsx(n.code,{children:`Slots`}),` và các giá trị mặc định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`materials/prompt.md`}),` — Hướng dẫn gợi ý AI về tài liệu thiết kế của thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subcomponents/.gitignore`}),` — Tệp gitignore cho thư mục chứa các thành phần con cục bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wiki/[ComponentName].mdx`}),` — Tệp tài liệu Storybook định dạng MDX.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wiki/[ComponentName].stories.ts`}),` — Định nghĩa câu chuyện Storybook Vue 3 để xem trước thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wiki/prompt.md`}),` — Hướng dẫn gợi ý AI để viết tài liệu Wiki cho thành phần.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};