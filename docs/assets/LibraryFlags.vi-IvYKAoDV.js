import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryFlags - Trình tạo kết nối cờ (Flags)`}),`
`,c.jsx(t.h1,{id:`lớp-libraryflags`,children:`Lớp LibraryFlags`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`LibraryFlags`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryFlags`}),` chịu trách nhiệm tạo các tệp để kết nối cờ quốc gia với hệ thống thiết kế. Nó tạo ra một điểm nhập TypeScript để đăng ký cờ dưới dạng biểu tượng và một tệp JSON chứa danh sách tất cả các mã định danh cờ có sẵn.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo kết nối cờ`}),` — Tạo tệp khởi tạo TypeScript đăng ký các cờ dưới dạng biểu tượng toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo danh sách mã định danh`}),` — Tạo tệp JSON cho siêu dữ liệu và lựa chọn cờ tự động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiêu chuẩn hóa đặt tên`}),` — Tự động định dạng mã định danh cờ theo quy ước `,c.jsx(t.code,{children:`flag-[code]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý tự động`}),` — Quét và xử lý tất cả các cờ có sẵn từ thư viện phương tiện.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`LibraryFlags(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: LibraryItems`}),` — một đối tượng để làm việc với danh sách các thành phần và quản lý việc ghi tệp.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Khởi tạo LibraryItems
const items = new LibraryItems()

// 2. Khởi tạo LibraryFlags
const flagGenerator = new LibraryFlags(items)
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Kích hoạt quá trình tạo các tệp kết nối cờ (TS và JSON).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cấu-trúc-các-tệp-được-tạo`,children:`Cấu trúc các tệp được tạo`}),`
`,c.jsxs(t.p,{children:[`Phương thức `,c.jsx(t.code,{children:`make`}),` tạo ra hai tệp chính để tích hợp cờ vào thư viện:`]}),`
`,c.jsxs(t.h3,{id:`1-kết-nối-cờ-flagsts`,children:[`1. Kết nối cờ (`,c.jsx(t.code,{children:`flags.ts`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Đăng ký cờ dưới dạng biểu tượng toàn cục bằng trình quản lý `,c.jsx(t.code,{children:`Icons`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Cấu trúc ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional'
import flags from '@dxtmisha/media/flags'

export const makeFlags = (): void => {
  Icons.add('flag-vn', flags.VnSvg)
  Icons.add('flag-us', flags.UsSvg)
}
`})}),`
`,c.jsxs(t.h3,{id:`2-mã-định-danh-cờ-flagsjson`,children:[`2. Mã định danh cờ (`,c.jsx(t.code,{children:`flags.json`}),`)`]}),`
`,c.jsx(t.p,{children:`Một mảng chuỗi đơn giản chứa tất cả các khóa cờ được tạo.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Cấu trúc ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`["flag-vn", "flag-us"]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};