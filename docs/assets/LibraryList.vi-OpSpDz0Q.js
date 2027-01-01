import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryList - Trình tạo danh sách thành phần`}),`
`,c.jsx(t.h1,{id:`lớp-librarylist`,children:`Lớp LibraryList`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`LibraryList`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryList`}),` chịu trách nhiệm tạo tệp cấu hình cốt lõi cho hệ thống thiết kế. Tệp này hợp nhất siêu dữ liệu thư viện, các mẫu nhận dạng (regex) và danh sách đầy đủ các lần nhập thành phần cần thiết cho kiến trúc hệ thống thiết kế.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất siêu dữ liệu`}),` — Tập hợp tên gói và mã định danh thiết kế vào một điểm cấu hình duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo mẫu nhận dạng`}),` — Tự động xây dựng các biểu thức chính quy phức tạp để nhận dạng thành phần và biến phong cách.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ánh xạ nhập (Import Mapping)`}),` — Tạo danh sách có cấu trúc các lần nhập thành phần được sử dụng bởi các công cụ thiết kế và xây dựng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi tiêu chuẩn đặt tên`}),` — Tự động xử lý các tiền tố thiết kế và quy ước đặt tên kebab-case.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`LibraryList(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: LibraryItems`}),` — một đối tượng để làm việc với danh sách các thành phần và quản lý việc ghi tệp.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Khởi tạo LibraryItems
const items = new LibraryItems()

// 2. Khởi tạo LibraryList
const listGenerator = new LibraryList(items)
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): this`}),` — Kích hoạt quá trình tạo tệp tổng quan của hệ thống thiết kế (`,c.jsx(t.code,{children:`design.ts`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cấu-trúc-tệp-được-tạo`,children:`Cấu trúc tệp được tạo`}),`
`,c.jsxs(t.p,{children:[`Phương thức `,c.jsx(t.code,{children:`make`}),` tạo ra một tệp `,c.jsx(t.code,{children:`design.ts`}),` cung cấp siêu dữ liệu thiết yếu cho việc tích hợp hệ thống thiết kế.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Các nội dung xuất bản chính:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`designName: string`}),` — Mã định danh thiết kế chính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`packageName: string`}),` — Tên gói NPM mục tiêu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`componentsReg: RegExp`}),` — Mẫu toàn cục để nhận dạng các thành phần thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleVarsReg: RegExp`}),` — Mẫu để nhận dạng các biến CSS dành riêng cho thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`componentsList: PluginComponentImports`}),` — Danh mục các định nghĩa nhập thành phần riêng lẻ.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Cấu trúc ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import type { PluginComponentImports } from '@dxtmisha/constructor/plugin'

// count: 2
export const designName: string = 'dxt'
export const packageName: string = '@dxtmisha/ui'
export const componentsReg: RegExp = /((dxt)-?(button|input))/ig
export const styleVarsReg: RegExp = /(?<=var\\(--)(primary-color|font-size)/ig

export const componentsList: PluginComponentImports = [
  {
    name: 'DxtButton',
    reg: /^((dxt)-?(button))$/ig
  },
  {
    name: 'DxtInput',
    reg: /^((dxt)-?(input))$/ig
  }
]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};