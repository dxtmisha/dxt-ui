import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryPlugin - Trình tạo plugin Vite`}),`
`,c.jsx(n.h1,{id:`lớp-libraryplugin`,children:`Lớp LibraryPlugin`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`LibraryPlugin`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LibraryPlugin`}),` chịu trách nhiệm tạo điểm nhập (entry point) cho plugin Vite của thư viện hệ thống thiết kế. Plugin này tạo điều kiện thuận lợi cho việc tích hợp tự động các thành phần, các biến phong cách và cấu hình thiết kế vào quá trình xây dựng (build) của Vite.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo điểm nhập plugin`}),` — Tạo tệp khởi tạo plugin Vite tiêu chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp hệ thống thiết kế`}),` — Kết nối các thành phần và biến được định nghĩa trong cấu hình thiết kế với công cụ xây dựng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đặt tên tự động`}),` — Tự động tạo tên plugin và các mã định danh dựa trên mã của hệ thống thiết kế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuỗi lệnh và linh hoạt`}),` — Hỗ trợ chuỗi lệnh (chaining) để cấu hình thư viện một cách hợp lý.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`LibraryPlugin(items)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: LibraryItems`}),` — một đối tượng để làm việc với danh sách các thành phần và quản lý việc ghi tệp.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Khởi tạo LibraryItems
const items = new LibraryItems()

// 2. Khởi tạo LibraryPlugin
const pluginGenerator = new LibraryPlugin(items)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): this`}),` — Kích hoạt quá trình tạo tệp plugin (`,c.jsx(n.code,{children:`plugin.ts`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cấu-trúc-tệp-được-tạo`,children:`Cấu trúc tệp được tạo`}),`
`,c.jsxs(n.p,{children:[`Phương thức `,c.jsx(n.code,{children:`make`}),` tạo ra một tệp `,c.jsx(n.code,{children:`plugin.ts`}),` xuất bản một hàm plugin Vite chuyên dụng. Hàm này tạo điều kiện thuận lợi cho việc kết nối giữa thư viện đã biên dịch và công cụ xây dựng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Đặc điểm của hàm được tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tên:`}),` `,c.jsx(n.code,{children:`ui[Design]VitePlugin`}),` (ví dụ: `,c.jsx(n.code,{children:`uiDxtVitePlugin`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tham số:`}),` `,c.jsx(n.code,{children:`options: PluginOptions`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết quả:`}),` Trả về một thực thể `,c.jsx(n.code,{children:`VitePlugin`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Cấu trúc ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`/**
 * Khởi tạo plugin Vite cho hệ thống thiết kế.
 * @param options các tùy chọn plugin
 */
export function uiDxtVitePlugin(
  options: PluginOptions = {}
): VitePlugin {
  return new Plugin(
    designName,
    packageName,
    componentsReg,
    styleVarsReg,
    componentsList,
    'vite-plugin-dxt-ui',
    options
  ).init()
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};