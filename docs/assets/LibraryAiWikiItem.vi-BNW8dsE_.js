import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryAiWikiItem - Trình xử lý thành phần AI Wiki`}),`
`,c.jsx(t.h1,{id:`lớp-libraryaiwikiitem`,children:`Lớp LibraryAiWikiItem`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`LibraryAiWikiItem`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryAiWikiItem`}),` là một lớp bao bọc các dữ liệu của thành phần, được thiết kế đặc biệt để xử lý các hoạt động liên quan đến AI Wiki cho một thành phần duy nhất. Nó cung cấp các phương thức để kiểm tra sự tồn tại của các tệp AI Wiki, tạo mã thành phần và tạo các chuỗi nhập (import).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra trạng thái`}),`: Xác định xem một thành phần có tệp triển khai AI Wiki tương ứng hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo lệnh nhập (import)`}),`: Tạo các chuỗi nhập TypeScript chính xác cho thành phần AI Wiki.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý đường dẫn`}),`: Xử lý việc giải quyết các đường dẫn đến tệp AI Wiki của thành phần.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Khởi tạo `,c.jsx(t.code,{children:`LibraryAiWikiItem`}),` bằng cách cung cấp một đối tượng `,c.jsx(t.code,{children:`LibraryData`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: LibraryData`}),` — một đối tượng chứa siêu dữ liệu của thành phần (tên, thiết kế, thư mục, v.v.).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const componentData = {
  name: 'button',
  design: 'dxt',
  alias: 'dxt.button',
  codeFull: 'DxtButton',
  dir: 'DxtButton'
}

const aiItem = new LibraryAiWikiItem(componentData)

// Kiểm tra trạng thái
if (aiItem.isAiWiki()) {
  const importStr = aiItem.getImport()
  // "import DxtButton from '../../components/DxtButton/DxtButtonAiWiki.vue'"
}
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`trạng-thái`,children:`Trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isAiWiki(): boolean`}),` — kiểm tra xem tệp `,c.jsx(t.code,{children:`*AiWiki.vue`}),` tương ứng có tồn tại trong thư mục của thành phần hay không.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`truy-xuất-dữ-liệu`,children:`Truy xuất dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string`}),` — trả về định danh mã đầy đủ của thành phần (ví dụ: `,c.jsx(t.code,{children:`DxtButton`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentFileNameAiWiki(): string`}),` — trả về tên tệp dự kiến cho bản triển khai AI Wiki (ví dụ: `,c.jsx(t.code,{children:`DxtButtonAiWiki.vue`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImport(): string`}),` — tạo chuỗi nhập TypeScript cho thành phần AI Wiki.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};