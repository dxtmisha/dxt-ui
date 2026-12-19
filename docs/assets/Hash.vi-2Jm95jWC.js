import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/Hash - Quản lý trạng thái URL Hash`}),`
`,c.jsx(n.h1,{id:`lớp-hash`,children:`Lớp Hash`}),`
`,c.jsxs(n.p,{children:[`Một lớp facade tĩnh để quản lý dữ liệu được lưu trữ trong URL hash (`,c.jsx(n.code,{children:`#`}),`). Nó ủy quyền thực thi cho lớp `,c.jsx(n.code,{children:`HashInstance`}),`, cung cấp khả năng truy cập tập trung и cách ly trạng thái (ví dụ: cho SSR).`]}),`
`,c.jsxs(n.p,{children:[`Nó tự động đồng bộ hóa trạng thái ứng dụng với URL — mỗi lần gọi `,c.jsx(n.code,{children:`set`}),` sẽ cập nhật chuỗi hash trên trình duyệt, và sự kiện `,c.jsx(n.code,{children:`hashchange`}),` sẽ làm mới trạng thái nội bộ.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ với URL`}),` — Dữ liệu được lưu ở định dạng dễ đọc trong chuỗi hash.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phản hồi qua Watcher`}),` — Phương thức `,c.jsx(n.code,{children:`addWatch`}),` cho phép đăng ký theo dõi thay đổi của một biến cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động khởi tạo`}),` — Khi tải trang, dữ liệu được tự động đọc từ URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tích kiểu thông minh`}),` — Giá trị được giải mã từ chuỗi: số, boolean và đối tượng được khôi phục về kiểu gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cách ly SSR`}),` — `,c.jsx(n.code,{children:`ServerStorage`}),` đảm bảo mỗi yêu cầu trên máy chủ có một phiên bản dữ liệu riêng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:`Lớp này là tĩnh và khởi tạo tự động khi truy cập lần đầu.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// URL: https://myapp.com/#page=2;filter=active

import { Hash } from '@dxtmisha/functional-basic'

const page = Hash.get('page')    // 2 (number)
const filter = Hash.get('filter') // 'active' (string)
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`phiên-bản`,children:`Phiên bản`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getItem(): HashInstance`}),` — Trả về phiên bản `,c.jsx(n.code,{children:`HashInstance`}),` hiện tại (được cách ly cho yêu cầu hiện tại).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`đọc-и-ghi`,children:`Đọc и Ghi`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — Trả về giá trị của biến hash.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static set<T>(name: string, callback: T | (() => T)): void`}),` — Thiết lập giá trị của biến и cập nhật URL hash.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Khi cập nhật hash, `,c.jsx(n.code,{children:`history.state`}),` hiện có được giữ nguyên: việc ghi tham số không xóa trạng thái của mục lịch sử hiện tại, chẳng hạn dữ liệu của bộ định tuyến.`]}),`
`,c.jsx(n.h3,{id:`theo-dõi-watchers`,children:`Theo dõi (Watchers)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addWatch<T>(name: string, callback: (value: T) => void): void`}),` — Đăng ký theo dõi thay đổi của một biến hash cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static removeWatch<T>(name: string, callback: (value: T) => void): void`}),` — Hủy đăng ký theo dõi thay đổi của một biến.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Trạng thái mới được công bố trước khi gọi các hàm theo dõi: `,c.jsx(n.code,{children:`get()`}),` bên trong callback đọc giá trị mới, và thay đổi đồng bộ qua `,c.jsx(n.code,{children:`set()`}),` được giữ trong trạng thái hiện tại.`]}),`
`,c.jsx(n.h3,{id:`quản-lý`,children:`Quản lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reload(): void`}),` — Ép buộc đồng bộ hóa trạng thái với URL hash hiện tại. Lời gọi đầu tiên khởi tạo dữ liệu và bộ lắng nghe; các lời gọi sau cập nhật dữ liệu mà không đăng ký lại bộ lắng nghe.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reset(): void`}),` — Hủy đối tượng, gỡ bộ lắng nghe và xóa mục tương ứng khỏi ngữ cảnh lưu trữ hiện tại. Lần truy cập tiếp theo tạo đối tượng mới từ URL hiện tại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`đọc-và-ghi`,children:`Đọc và ghi`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Hash } from '@dxtmisha/functional-basic'

// Đọc với giá trị mặc định
const page = Hash.get<number>('page', 1)

// Ghi (URL thay đổi thành #page=3)
Hash.set('page', 3)

// Ghi qua hàm
Hash.set('page', () => page + 1)
`})}),`
`,c.jsx(n.h3,{id:`đăng-ký-theo-dõi-thay-đổi`,children:`Đăng ký theo dõi thay đổi`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`Hash.addWatch<string>('filter', (newFilter) => {
  console.log('Bộ lọc đã thay đổi thành:', newFilter)
})

// Hủy đăng ký (callback phải là tham chiếu đến cùng một hàm)
Hash.removeWatch('filter', callback)
`})}),`
`,c.jsx(n.h3,{id:`quản-lý-trạng-thái-trang`,children:`Quản lý trạng thái trang`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Khởi tạo bộ lọc với giá trị mặc định
const filter = Hash.get('filter', 'all')
const sort = Hash.get('sort', 'date')

// Thay đổi khi người dùng thực hiện hành động
Hash.set('filter', 'active')
// URL: #filter=active;sort=date
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};