import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryPlugin - Trình tạo plugin Vite`}),`
`,c.jsx(t.h1,{id:`lớp-libraryplugin`,children:`Lớp LibraryPlugin`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`LibraryPlugin`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryPlugin`}),` chịu trách nhiệm tạo điểm nhập (entry point) cho plugin Vite của thư viện hệ thống thiết kế. Plugin này tạo điều kiện thuận lợi cho việc tích hợp tự động các thành phần, các biến phong cách và cấu hình thiết kế vào quá trình xây dựng (build) của Vite.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo điểm nhập plugin`}),` — Tạo tệp khởi tạo plugin Vite tiêu chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp hệ thống thiết kế`}),` — Kết nối các thành phần và biến được định nghĩa trong cấu hình thiết kế với công cụ xây dựng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đặt tên tự động`}),` — Tự động tạo tên plugin và các mã định danh dựa trên mã của hệ thống thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuỗi lệnh và linh hoạt`}),` — Hỗ trợ chuỗi lệnh (chaining) để cấu hình thư viện một cách hợp lý.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`LibraryPlugin(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: LibraryItems`}),` — một đối tượng để làm việc với danh sách các thành phần và quản lý việc ghi tệp.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Khởi tạo LibraryItems
const items = new LibraryItems()

// 2. Khởi tạo LibraryPlugin
const pluginGenerator = new LibraryPlugin(items)
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): this`}),` — Kích hoạt quá trình tạo tệp plugin (`,c.jsx(t.code,{children:`plugin.ts`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cấu-trúc-tệp-được-tạo`,children:`Cấu trúc tệp được tạo`}),`
`,c.jsxs(t.p,{children:[`Phương thức `,c.jsx(t.code,{children:`make`}),` tạo ra một tệp `,c.jsx(t.code,{children:`plugin.ts`}),` xuất bản một hàm plugin Vite chuyên dụng. Hàm này tạo điều kiện thuận lợi cho việc kết nối giữa thư viện đã biên dịch và công cụ xây dựng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Đặc điểm của hàm được tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tên:`}),` `,c.jsx(t.code,{children:`ui[Design]VitePlugin`}),` (ví dụ: `,c.jsx(t.code,{children:`uiDxtVitePlugin`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tham số:`}),` `,c.jsx(t.code,{children:`options: PluginOptions`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kết quả:`}),` Trả về một thực thể `,c.jsx(t.code,{children:`VitePlugin`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Cấu trúc ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`/**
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};