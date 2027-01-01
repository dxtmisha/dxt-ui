import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryFlags - Trình tạo kết nối cờ (Flags)`}),`
`,c.jsx(n.h1,{id:`lớp-libraryflags`,children:`Lớp LibraryFlags`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`LibraryFlags`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LibraryFlags`}),` chịu trách nhiệm tạo các tệp để kết nối cờ quốc gia với hệ thống thiết kế. Nó tạo ra một điểm nhập TypeScript để đăng ký cờ dưới dạng biểu tượng và một tệp JSON chứa danh sách tất cả các mã định danh cờ có sẵn.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo kết nối cờ`}),` — Tạo tệp khởi tạo TypeScript đăng ký các cờ dưới dạng biểu tượng toàn cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo danh sách mã định danh`}),` — Tạo tệp JSON cho siêu dữ liệu và lựa chọn cờ tự động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiêu chuẩn hóa đặt tên`}),` — Tự động định dạng mã định danh cờ theo quy ước `,c.jsx(n.code,{children:`flag-[code]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý tự động`}),` — Quét và xử lý tất cả các cờ có sẵn từ thư viện phương tiện.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`LibraryFlags(items)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: LibraryItems`}),` — một đối tượng để làm việc với danh sách các thành phần và quản lý việc ghi tệp.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Khởi tạo LibraryItems
const items = new LibraryItems()

// 2. Khởi tạo LibraryFlags
const flagGenerator = new LibraryFlags(items)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Kích hoạt quá trình tạo các tệp kết nối cờ (TS và JSON).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cấu-trúc-các-tệp-được-tạo`,children:`Cấu trúc các tệp được tạo`}),`
`,c.jsxs(n.p,{children:[`Phương thức `,c.jsx(n.code,{children:`make`}),` tạo ra hai tệp chính để tích hợp cờ vào thư viện:`]}),`
`,c.jsxs(n.h3,{id:`1-kết-nối-cờ-flagsts`,children:[`1. Kết nối cờ (`,c.jsx(n.code,{children:`flags.ts`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Đăng ký cờ dưới dạng biểu tượng toàn cục bằng trình quản lý `,c.jsx(n.code,{children:`Icons`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Cấu trúc ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional'
import flags from '@dxtmisha/media/flags'

export const makeFlags = (): void => {
  Icons.add('flag-vn', flags.VnSvg)
  Icons.add('flag-us', flags.UsSvg)
}
`})}),`
`,c.jsxs(n.h3,{id:`2-mã-định-danh-cờ-flagsjson`,children:[`2. Mã định danh cờ (`,c.jsx(n.code,{children:`flags.json`}),`)`]}),`
`,c.jsx(n.p,{children:`Một mảng chuỗi đơn giản chứa tất cả các khóa cờ được tạo.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Cấu trúc ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`["flag-vn", "flag-us"]
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};