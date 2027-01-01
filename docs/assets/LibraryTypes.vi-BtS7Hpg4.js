import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryTypes - Trình tạo định nghĩa kiểu Vue`}),`
`,c.jsx(n.h1,{id:`lớp-librarytypes`,children:`Lớp LibraryTypes`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`LibraryTypes`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LibraryTypes`}),` chịu trách nhiệm tạo các tệp Định nghĩa Kiểu (Type Definition) toàn cục cho các thành phần Vue. Điều này cho phép hỗ trợ IDE đầy đủ và kiểm tra kiểu dữ liệu cho các thành phần hệ thống thiết kế được sử dụng trên toàn hệ thống trong một ứng dụng Vue.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ thành phần toàn cục`}),` — Tạo các khối `,c.jsx(n.code,{children:`declare module`}),` cho `,c.jsx(n.code,{children:`@vue/runtime-core`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ánh xạ kiểu tự động`}),` — Tự động liên kết tên mã của thành phần với các kiểu tệp `,c.jsx(n.code,{children:`.vue`}),` tương ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cải thiện trải nghiệm lập trình (DX)`}),` — Cho phép IntelliSense và xác thực props cho các thành phần hệ thống thiết kế trong các mẫu (templates) Vue.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân giải đường dẫn động`}),` — Phân giải chính xác các đường dẫn nguồn của thành phần dựa trên cấu hình hệ thống thiết kế.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`LibraryTypes(items)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: LibraryItems`}),` — một đối tượng để làm việc với danh sách các thành phần và quản lý việc ghi tệp.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Khởi tạo LibraryItems
const items = new LibraryItems()

// 2. Khởi tạo LibraryTypes
const typeGenerator = new LibraryTypes(items)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Kích hoạt quá trình tạo tệp định nghĩa kiểu toàn cục (`,c.jsx(n.code,{children:`types.d.ts`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cấu-trúc-tệp-được-tạo`,children:`Cấu trúc tệp được tạo`}),`
`,c.jsxs(n.p,{children:[`Phương thức `,c.jsx(n.code,{children:`make`}),` tạo ra một tệp `,c.jsx(n.code,{children:`types`}),` (thường là `,c.jsx(n.code,{children:`types.d.ts`}),`) nhằm mở rộng sổ đăng ký thành phần toàn cục của Vue.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Đặc điểm của mã được tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Module:`}),` `,c.jsx(n.code,{children:`@vue/runtime-core`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giao diện (Interface):`}),` `,c.jsx(n.code,{children:`GlobalComponents`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết quả:`}),` Một bản ánh xạ của tất cả các thành phần trong thư viện.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Cấu trúc ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import _DxtButton from '../components/dxt/button/DxtButton.vue'
import _DxtInput from '../components/dxt/input/DxtInput.vue'

declare module '@vue/runtime-core' {
  export interface GlobalComponents {
    DxtButton: typeof _DxtButton
    DxtInput: typeof _DxtInput
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};