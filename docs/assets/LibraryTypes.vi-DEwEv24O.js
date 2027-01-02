import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryTypes - Trình tạo định nghĩa kiểu Vue`}),`
`,c.jsx(t.h1,{id:`lớp-librarytypes`,children:`Lớp LibraryTypes`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`LibraryTypes`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryTypes`}),` chịu trách nhiệm tạo các tệp Định nghĩa Kiểu (Type Definition) toàn cục cho các thành phần Vue. Điều này cho phép hỗ trợ IDE đầy đủ và kiểm tra kiểu dữ liệu cho các thành phần hệ thống thiết kế được sử dụng trên toàn hệ thống trong một ứng dụng Vue.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ thành phần toàn cục`}),` — Tạo các khối `,c.jsx(t.code,{children:`declare module`}),` cho `,c.jsx(t.code,{children:`@vue/runtime-core`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ánh xạ kiểu tự động`}),` — Tự động liên kết tên mã của thành phần với các kiểu tệp `,c.jsx(t.code,{children:`.vue`}),` tương ứng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cải thiện trải nghiệm lập trình (DX)`}),` — Cho phép IntelliSense và xác thực props cho các thành phần hệ thống thiết kế trong các mẫu (templates) Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải đường dẫn động`}),` — Phân giải chính xác các đường dẫn nguồn của thành phần dựa trên cấu hình hệ thống thiết kế.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`LibraryTypes(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: LibraryItems`}),` — một đối tượng để làm việc với danh sách các thành phần và quản lý việc ghi tệp.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Khởi tạo LibraryItems
const items = new LibraryItems()

// 2. Khởi tạo LibraryTypes
const typeGenerator = new LibraryTypes(items)
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Kích hoạt quá trình tạo tệp định nghĩa kiểu toàn cục (`,c.jsx(t.code,{children:`types.d.ts`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cấu-trúc-tệp-được-tạo`,children:`Cấu trúc tệp được tạo`}),`
`,c.jsxs(t.p,{children:[`Phương thức `,c.jsx(t.code,{children:`make`}),` tạo ra một tệp `,c.jsx(t.code,{children:`types`}),` (thường là `,c.jsx(t.code,{children:`types.d.ts`}),`) nhằm mở rộng sổ đăng ký thành phần toàn cục của Vue.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Đặc điểm của mã được tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Module:`}),` `,c.jsx(t.code,{children:`@vue/runtime-core`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giao diện (Interface):`}),` `,c.jsx(t.code,{children:`GlobalComponents`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kết quả:`}),` Một bản ánh xạ của tất cả các thành phần trong thư viện.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Cấu trúc ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import _DxtButton from '../components/dxt/button/DxtButton.vue'
import _DxtInput from '../components/dxt/input/DxtInput.vue'

declare module '@vue/runtime-core' {
  export interface GlobalComponents {
    DxtButton: typeof _DxtButton
    DxtInput: typeof _DxtInput
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};