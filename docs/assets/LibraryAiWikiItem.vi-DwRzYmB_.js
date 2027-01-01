import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryAiWikiItem - Trình xử lý thành phần AI Wiki`}),`
`,c.jsx(n.h1,{id:`lớp-libraryaiwikiitem`,children:`Lớp LibraryAiWikiItem`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`LibraryAiWikiItem`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LibraryAiWikiItem`}),` là một lớp bao bọc các dữ liệu của thành phần, được thiết kế đặc biệt để xử lý các hoạt động liên quan đến AI Wiki cho một thành phần duy nhất. Nó cung cấp các phương thức để kiểm tra sự tồn tại của các tệp AI Wiki, tạo mã thành phần và tạo các chuỗi nhập (import).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra trạng thái`}),`: Xác định xem một thành phần có tệp triển khai AI Wiki tương ứng hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo lệnh nhập (import)`}),`: Tạo các chuỗi nhập TypeScript chính xác cho thành phần AI Wiki.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý đường dẫn`}),`: Xử lý việc giải quyết các đường dẫn đến tệp AI Wiki của thành phần.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Khởi tạo `,c.jsx(n.code,{children:`LibraryAiWikiItem`}),` bằng cách cung cấp một đối tượng `,c.jsx(n.code,{children:`LibraryData`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: LibraryData`}),` — một đối tượng chứa siêu dữ liệu của thành phần (tên, thiết kế, thư mục, v.v.).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const componentData = {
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
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`trạng-thái`,children:`Trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isAiWiki(): boolean`}),` — kiểm tra xem tệp `,c.jsx(n.code,{children:`*AiWiki.vue`}),` tương ứng có tồn tại trong thư mục của thành phần hay không.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`truy-xuất-dữ-liệu`,children:`Truy xuất dữ liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string`}),` — trả về định danh mã đầy đủ của thành phần (ví dụ: `,c.jsx(n.code,{children:`DxtButton`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentFileNameAiWiki(): string`}),` — trả về tên tệp dự kiến cho bản triển khai AI Wiki (ví dụ: `,c.jsx(n.code,{children:`DxtButtonAiWiki.vue`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImport(): string`}),` — tạo chuỗi nhập TypeScript cho thành phần AI Wiki.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};