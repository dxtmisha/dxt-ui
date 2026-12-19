import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/Query - Quản lý trạng thái URL Query`}),`
`,c.jsx(n.h1,{id:`lớp-query`,children:`Lớp Query`}),`
`,c.jsxs(n.p,{children:[`Một lớp facade tĩnh để quản lý dữ liệu được lưu trữ trong URL query parameters (GET parameters). Nó ủy quyền thực thi cho lớp `,c.jsx(n.code,{children:`QueryInstance`}),`, cung cấp khả năng truy cập tập trung và cách ly trạng thái (ví dụ: cho SSR).`]}),`
`,c.jsxs(n.p,{children:[`Nó tự động đồng bộ hóa trạng thái ứng dụng với URL — mỗi lần gọi `,c.jsx(n.code,{children:`set`}),` sẽ cập nhật chuỗi truy vấn (query string) trên trình duyệt, và sự kiện `,c.jsx(n.code,{children:`popstate`}),` sẽ làm mới trạng thái nội bộ.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ với URL`}),` — Dữ liệu được lưu ở định dạng query parameters tiêu chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phản hồi qua Watcher`}),` — Phương thức `,c.jsx(n.code,{children:`addWatch`}),` cho phép đăng ký theo dõi thay đổi của một biến cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động khởi tạo`}),` — Khi tải trang, dữ liệu được tự động đọc từ các tham số tìm kiếm URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tích kiểu thông minh`}),` — Giá trị được giải mã từ chuỗi: số, boolean và đối tượng được khôi phục về kiểu gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cách ly SSR`}),` — `,c.jsx(n.code,{children:`ServerStorage`}),` đảm bảo mỗi yêu cầu trên máy chủ có một phiên bản dữ liệu riêng, tích hợp với `,c.jsx(n.code,{children:`UrlItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:`Lớp này là tĩnh và khởi tạo tự động khi truy cập lần đầu.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// URL: https://myapp.com/?page=2&filter=active

import { Query } from '@dxtmisha/functional-basic'

const page = Query.get('page')    // 2 (number)
const filter = Query.get('filter') // 'active' (string)
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`phiên-bản`,children:`Phiên bản`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getItem(): QueryInstance`}),` — Trả về phiên bản `,c.jsx(n.code,{children:`QueryInstance`}),` hiện tại (được cách ly cho yêu cầu hiện tại).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`đọc-và-ghi`,children:`Đọc và Ghi`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — Trả về giá trị của biến query.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static set<T>(name: string, callback: T | (() => T)): void`}),` — Thiết lập giá trị của biến và cập nhật URL query parameters.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`QueryInstance`}),` giữ nguyên `,c.jsx(n.code,{children:`history.state`}),` khi ghi URL. Lỗi `,c.jsx(n.code,{children:`history.replaceState`}),` được gửi đến `,c.jsx(n.code,{children:`ErrorCenter`}),` dưới dạng `,c.jsx(n.code,{children:`storage/error`}),`; trạng thái cục bộ vẫn khả dụng và khóa ghi được giải phóng sau 120 ms.`]}),`
`,c.jsx(n.h3,{id:`theo-dõi-watchers`,children:`Theo dõi (Watchers)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addWatch<T>(name: string, callback: (value: T) => void): void`}),` — Đăng ký theo dõi thay đổi của một biến query cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static removeWatch<T>(name: string, callback: (value: T) => void): void`}),` — Hủy đăng ký theo dõi thay đổi của một biến.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Trạng thái mới được công bố trước khi gọi các hàm theo dõi: `,c.jsx(n.code,{children:`get()`}),` bên trong callback đọc giá trị mới, và thay đổi đồng bộ qua `,c.jsx(n.code,{children:`set()`}),` được giữ trong trạng thái hiện tại.`]}),`
`,c.jsx(n.h3,{id:`quản-lý`,children:`Quản lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reset(): void`}),` — Hủy phiên bản, xóa bộ hẹn giờ, gỡ trình lắng nghe sự kiện và xóa mục của ngữ cảnh hiện tại trong `,c.jsx(n.code,{children:`ServerStorage`}),`. Các đăng ký cũ kết thúc; lần đọc hoặc `,c.jsx(n.code,{children:`reload()`}),` tiếp theo tạo và khởi tạo phiên bản mới từ URL hiện tại. URL không thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reload(): void`}),` — Ép buộc đồng bộ hóa trạng thái với URL query parameters hiện tại. Lời gọi đầu tiên khởi tạo dữ liệu và bộ lắng nghe; các lời gọi sau cập nhật dữ liệu mà không đăng ký lại bộ lắng nghe.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`đọc-và-ghi-1`,children:`Đọc và ghi`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Query } from '@dxtmisha/functional-basic'

// Đọc với giá trị mặc định
const page = Query.get<number>('page', 1)

// Ghi (URL thay đổi thành ?page=3)
Query.set('page', 3)

// Ghi qua hàm
Query.set('page', () => page + 1)
`})}),`
`,c.jsx(n.h3,{id:`đăng-ký-theo-dõi-thay-đổi`,children:`Đăng ký theo dõi thay đổi`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const callback = (newFilter: string) => {
  console.log('Bộ lọc đã thay đổi thành:', newFilter)
}
Query.addWatch('filter', callback)

// Hủy đăng ký (callback phải là tham chiếu đến cùng một hàm)
Query.removeWatch('filter', callback)
`})}),`
`,c.jsxs(n.p,{children:[`Việc cách ly trên máy chủ yêu cầu provider `,c.jsx(n.code,{children:`ServerStorage.init(...)`}),` trả về kho dữ liệu của yêu cầu đang hoạt động. `,c.jsx(n.code,{children:`reset()`}),` chỉ xóa phiên bản thuộc ngữ cảnh đó. Các ref đã tạo qua `,c.jsx(n.code,{children:`useQueryRef`}),` có bộ nhớ đệm riêng và không được phương thức này kết nối lại.`]}),`
`,c.jsx(n.h3,{id:`quản-lý-trạng-thái-trang`,children:`Quản lý trạng thái trang`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Khởi tạo bộ lọc với giá trị mặc định
const filter = Query.get('filter', 'all')
const sort = Query.get('sort', 'date')

// Thay đổi khi người dùng thực hiện hành động
Query.set('filter', 'active')
// URL: ?filter=active&sort=date
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};