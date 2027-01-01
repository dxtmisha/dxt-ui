import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/HashInstance - Phiên bản URL Hash`}),`
`,c.jsx(t.h1,{id:`lớp-hashinstance`,children:`Lớp HashInstance`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`HashInstance`}),` là lớp cốt lõi triển khai logic quản lý dữ liệu trong URL hash. Nó cung cấp khả năng lưu trữ trạng thái, các cơ chế để đăng ký theo dõi thay đổi và đồng bộ hóa với browser API.`]}),`
`,c.jsxs(t.p,{children:[`Bạn có thể sử dụng lớp này trực tiếp nếu cần quản lý hash riêng biệt, tách rời khỏi trạng thái `,c.jsx(t.code,{children:`Hash`}),` toàn cục.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái biệt lập`}),` — Lưu trữ bộ biến hash riêng của nó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chainable API`}),` — Hầu hết các phương thức trả về `,c.jsx(t.code,{children:`this`}),`, cho phép viết mã ngắn gọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đồng bộ hóa tự động`}),` — Khi khởi tạo, nó đọc dữ liệu từ URL và đăng ký sự kiện `,c.jsx(t.code,{children:`hashchange`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tương thích SSR`}),` — Không truy cập browser API trong môi trường máy chủ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để tạo một phiên bản, hãy sử dụng hàm khởi tạo `,c.jsx(t.code,{children:`HashInstance()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { HashInstance } from '@dxtmisha/functional-basic'

const myHash = new HashInstance()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`đọc-và-ghi`,children:`Đọc và Ghi`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — Trả về giá trị của một biến. Nếu nó không tồn tại, thiết lập `,c.jsx(t.code,{children:`defaultValue`}),` và trả về nó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set<T>(name: string, callback: T | (() => T)): this`}),` — Cập nhật giá trị của biến và đồng bộ hóa URL.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Khi cập nhật hash, `,c.jsx(t.code,{children:`history.state`}),` hiện có được giữ nguyên: việc ghi tham số không xóa trạng thái của mục lịch sử hiện tại, chẳng hạn dữ liệu của bộ định tuyến.`]}),`
`,c.jsxs(t.p,{children:[`Lỗi giải mã URI được gửi đến `,c.jsx(t.code,{children:`ErrorCenter`}),` dưới dạng `,c.jsx(t.code,{children:`transformation/error`}),`, đồng thời giữ nguyên khóa hoặc giá trị gốc. Lỗi `,c.jsx(t.code,{children:`history.replaceState`}),` được gửi dưới dạng `,c.jsx(t.code,{children:`storage/error`}),`; trạng thái cục bộ vẫn khả dụng và khóa ghi được giải phóng sau 120 ms.`]}),`
`,c.jsx(t.h3,{id:`theo-dõi-watchers`,children:`Theo dõi (Watchers)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addWatch<T>(name: string, callback: (value: T) => void): this`}),` — Thêm bộ xử lý cho các thay đổi của biến.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeWatch<T>(name: string, callback: (value: T) => void): this`}),` — Xóa bộ xử lý.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Trạng thái mới được công bố trước khi gọi các hàm theo dõi: `,c.jsx(t.code,{children:`get()`}),` bên trong callback đọc giá trị mới, và thay đổi đồng bộ qua `,c.jsx(t.code,{children:`set()`}),` được giữ trong trạng thái hiện tại.`]}),`
`,c.jsx(t.h3,{id:`quản-lý`,children:`Quản lý`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reload(): this`}),` — Làm mới trạng thái nội bộ từ URL hash hiện tại. Lời gọi đầu tiên khởi tạo dữ liệu và bộ lắng nghe; các lời gọi sau cập nhật dữ liệu mà không đăng ký lại bộ lắng nghe.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): this`}),` — Hủy phiên bản, xóa các bộ hẹn giờ và gỡ bỏ các trình lắng nghe sự kiện của cửa sổ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`sử-dụng-một-phiên-bản-biệt-lập`,children:`Sử dụng một phiên bản biệt lập`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const searchHash = new HashInstance()

// Đăng ký theo dõi
searchHash.addWatch('query', (q) => {
  console.log('Tìm kiếm:', q)
})

// Thiết lập giá trị (sẽ cập nhật URL)
searchHash.set('query', 'smartphones')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};