import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryMedia - Trình tạo kết nối phương tiện`}),`
`,c.jsx(t.h1,{id:`lớp-librarymedia`,children:`Lớp LibraryMedia`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`LibraryMedia`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryMedia`}),` chịu trách nhiệm tạo các tệp kết nối cho dữ liệu phương tiện (chủ yếu là biểu tượng) và điểm nhập phong cách (style) chính cho dự án hệ thống thiết kế. Điều này đảm bảo rằng các tài nguyên được lập chỉ mục và tối ưu hóa để sử dụng trong thư viện.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kết nối biểu tượng`}),` — Quét các biểu tượng và tạo cơ chế tải không đồng bộ thông qua nhập động (dynamic imports).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp phong cách`}),` — Kết nối các tệp SCSS chính của dự án với công cụ xây dựng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp trình quản lý biểu tượng`}),` — Tự động đăng ký các tài nguyên với trình quản lý `,c.jsx(t.code,{children:`Icons`}),` toàn cục từ thư viện chức năng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý vòng đời`}),` — Hỗ trợ chuỗi lệnh (chaining) và đăng ký tài nguyên sạch sẽ thông qua tạo mã tự động.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`LibraryMedia(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: LibraryItems`}),` — một đối tượng để làm việc với danh sách các thành phần và quản lý việc ghi tệp.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Khởi tạo LibraryItems
const items = new LibraryItems()

// 2. Khởi tạo LibraryMedia
const mediaGenerator = new LibraryMedia(items)
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Kích hoạt quá trình tạo các tệp kết nối phương tiện và phong cách.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cấu-trúc-các-tệp-được-tạo`,children:`Cấu trúc các tệp được tạo`}),`
`,c.jsxs(t.p,{children:[`Phương thức `,c.jsx(t.code,{children:`make`}),` tạo ra một số tệp để tích hợp các tài nguyên vào thư viện:`]}),`
`,c.jsxs(t.h3,{id:`1-kết-nối-phương-tiện-mediats`,children:[`1. Kết nối phương tiện (`,c.jsx(t.code,{children:`media.ts`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Đăng ký tất cả các biểu tượng từ thư mục `,c.jsx(t.code,{children:`icons`}),` bằng cách sử dụng nhập động để tối ưu hóa hiệu suất.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Đặc điểm của mã được tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tên:`}),` `,c.jsx(t.code,{children:`[Design]MakeIcons`}),` (ví dụ: `,c.jsx(t.code,{children:`dxtMakeIcons`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hành động:`}),` Thêm đường dẫn biểu tượng vào sổ đăng ký toàn cục `,c.jsx(t.code,{children:`Icons`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Cấu trúc ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional'

// Nhập động cho từng biểu tượng
const iconArrow = async () => (await import('../../icons/arrow.svg'))?.default
const iconSearch = async () => (await import('../../icons/search.svg'))?.default

export const dxtMakeIcons = (): void => {
  Icons.add('arrow', iconArrow)
  Icons.add('search', iconSearch)
}
`})}),`
`,c.jsxs(t.h3,{id:`2-điểm-nhập-phong-cách-stylets`,children:[`2. Điểm nhập phong cách (`,c.jsx(t.code,{children:`style.ts`}),`)`]}),`
`,c.jsx(t.p,{children:`Đóng vai trò là điểm nhập SCSS chính, kết nối các phong cách cụ thể của dự án với thư viện.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Cấu trúc ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import '../styles/ProjectName/main.scss'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};