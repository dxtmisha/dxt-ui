import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryMedia - Trình tạo kết nối phương tiện`}),`
`,c.jsx(n.h1,{id:`lớp-librarymedia`,children:`Lớp LibraryMedia`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`LibraryMedia`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LibraryMedia`}),` chịu trách nhiệm tạo các tệp kết nối cho dữ liệu phương tiện (chủ yếu là biểu tượng) và điểm nhập phong cách (style) chính cho dự án hệ thống thiết kế. Điều này đảm bảo rằng các tài nguyên được lập chỉ mục và tối ưu hóa để sử dụng trong thư viện.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết nối biểu tượng`}),` — Quét các biểu tượng và tạo cơ chế tải không đồng bộ thông qua nhập động (dynamic imports).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp phong cách`}),` — Kết nối các tệp SCSS chính của dự án với công cụ xây dựng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp trình quản lý biểu tượng`}),` — Tự động đăng ký các tài nguyên với trình quản lý `,c.jsx(n.code,{children:`Icons`}),` toàn cục từ thư viện chức năng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý vòng đời`}),` — Hỗ trợ chuỗi lệnh (chaining) và đăng ký tài nguyên sạch sẽ thông qua tạo mã tự động.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`LibraryMedia(items)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: LibraryItems`}),` — một đối tượng để làm việc với danh sách các thành phần và quản lý việc ghi tệp.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Khởi tạo LibraryItems
const items = new LibraryItems()

// 2. Khởi tạo LibraryMedia
const mediaGenerator = new LibraryMedia(items)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Kích hoạt quá trình tạo các tệp kết nối phương tiện và phong cách.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cấu-trúc-các-tệp-được-tạo`,children:`Cấu trúc các tệp được tạo`}),`
`,c.jsxs(n.p,{children:[`Phương thức `,c.jsx(n.code,{children:`make`}),` tạo ra một số tệp để tích hợp các tài nguyên vào thư viện:`]}),`
`,c.jsxs(n.h3,{id:`1-kết-nối-phương-tiện-mediats`,children:[`1. Kết nối phương tiện (`,c.jsx(n.code,{children:`media.ts`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Đăng ký tất cả các biểu tượng từ thư mục `,c.jsx(n.code,{children:`icons`}),` bằng cách sử dụng nhập động để tối ưu hóa hiệu suất.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Đặc điểm của mã được tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tên:`}),` `,c.jsx(n.code,{children:`[Design]MakeIcons`}),` (ví dụ: `,c.jsx(n.code,{children:`dxtMakeIcons`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hành động:`}),` Thêm đường dẫn biểu tượng vào sổ đăng ký toàn cục `,c.jsx(n.code,{children:`Icons`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Cấu trúc ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional'

// Nhập động cho từng biểu tượng
const iconArrow = async () => (await import('../../icons/arrow.svg'))?.default
const iconSearch = async () => (await import('../../icons/search.svg'))?.default

export const dxtMakeIcons = (): void => {
  Icons.add('arrow', iconArrow)
  Icons.add('search', iconSearch)
}
`})}),`
`,c.jsxs(n.h3,{id:`2-điểm-nhập-phong-cách-stylets`,children:[`2. Điểm nhập phong cách (`,c.jsx(n.code,{children:`style.ts`}),`)`]}),`
`,c.jsx(n.p,{children:`Đóng vai trò là điểm nhập SCSS chính, kết nối các phong cách cụ thể của dự án với thư viện.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Cấu trúc ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import '../styles/ProjectName/main.scss'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};