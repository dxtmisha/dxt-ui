import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/Query - Quản lý trạng thái URL Query`}),`
`,c.jsx(t.h1,{id:`lớp-query`,children:`Lớp Query`}),`
`,c.jsxs(t.p,{children:[`Một lớp facade tĩnh để quản lý dữ liệu được lưu trữ trong URL query parameters (GET parameters). Nó ủy quyền thực thi cho lớp `,c.jsx(t.code,{children:`QueryInstance`}),`, cung cấp khả năng truy cập tập trung và cách ly trạng thái (ví dụ: cho SSR).`]}),`
`,c.jsxs(t.p,{children:[`Nó tự động đồng bộ hóa trạng thái ứng dụng với URL — mỗi lần gọi `,c.jsx(t.code,{children:`set`}),` sẽ cập nhật chuỗi truy vấn (query string) trên trình duyệt, và sự kiện `,c.jsx(t.code,{children:`popstate`}),` sẽ làm mới trạng thái nội bộ.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đồng bộ với URL`}),` — Dữ liệu được lưu ở định dạng query parameters tiêu chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phản hồi qua Watcher`}),` — Phương thức `,c.jsx(t.code,{children:`addWatch`}),` cho phép đăng ký theo dõi thay đổi của một biến cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động khởi tạo`}),` — Khi tải trang, dữ liệu được tự động đọc từ các tham số tìm kiếm URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích kiểu thông minh`}),` — Giá trị được giải mã từ chuỗi: số, boolean và đối tượng được khôi phục về kiểu gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cách ly SSR`}),` — `,c.jsx(t.code,{children:`ServerStorage`}),` đảm bảo mỗi yêu cầu trên máy chủ có một phiên bản dữ liệu riêng, tích hợp với `,c.jsx(t.code,{children:`UrlItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Lớp này là tĩnh và khởi tạo tự động khi truy cập lần đầu.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// URL: https://myapp.com/?page=2&filter=active

import { Query } from '@dxtmisha/functional-basic'

const page = Query.get('page')    // 2 (number)
const filter = Query.get('filter') // 'active' (string)
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`phiên-bản`,children:`Phiên bản`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getItem(): QueryInstance`}),` — Trả về phiên bản `,c.jsx(t.code,{children:`QueryInstance`}),` hiện tại (được cách ly cho yêu cầu hiện tại).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`đọc-và-ghi`,children:`Đọc và Ghi`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — Trả về giá trị của biến query.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static set<T>(name: string, callback: T | (() => T)): void`}),` — Thiết lập giá trị của biến và cập nhật URL query parameters.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`QueryInstance`}),` giữ nguyên `,c.jsx(t.code,{children:`history.state`}),` khi ghi URL. Lỗi `,c.jsx(t.code,{children:`history.replaceState`}),` được gửi đến `,c.jsx(t.code,{children:`ErrorCenter`}),` dưới dạng `,c.jsx(t.code,{children:`storage/error`}),`; trạng thái cục bộ vẫn khả dụng và khóa ghi được giải phóng sau 120 ms.`]}),`
`,c.jsx(t.h3,{id:`theo-dõi-watchers`,children:`Theo dõi (Watchers)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static addWatch<T>(name: string, callback: (value: T) => void): void`}),` — Đăng ký theo dõi thay đổi của một biến query cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static removeWatch<T>(name: string, callback: (value: T) => void): void`}),` — Hủy đăng ký theo dõi thay đổi của một biến.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Trạng thái mới được công bố trước khi gọi các hàm theo dõi: `,c.jsx(t.code,{children:`get()`}),` bên trong callback đọc giá trị mới, và thay đổi đồng bộ qua `,c.jsx(t.code,{children:`set()`}),` được giữ trong trạng thái hiện tại.`]}),`
`,c.jsx(t.h3,{id:`quản-lý`,children:`Quản lý`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static reset(): void`}),` — Hủy phiên bản, xóa bộ hẹn giờ, gỡ trình lắng nghe sự kiện và xóa mục của ngữ cảnh hiện tại trong `,c.jsx(t.code,{children:`ServerStorage`}),`. Các đăng ký cũ kết thúc; lần đọc hoặc `,c.jsx(t.code,{children:`reload()`}),` tiếp theo tạo và khởi tạo phiên bản mới từ URL hiện tại. URL không thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static reload(): void`}),` — Ép buộc đồng bộ hóa trạng thái với URL query parameters hiện tại. Lời gọi đầu tiên khởi tạo dữ liệu và bộ lắng nghe; các lời gọi sau cập nhật dữ liệu mà không đăng ký lại bộ lắng nghe.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`đọc-và-ghi-1`,children:`Đọc và ghi`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Query } from '@dxtmisha/functional-basic'

// Đọc với giá trị mặc định
const page = Query.get<number>('page', 1)

// Ghi (URL thay đổi thành ?page=3)
Query.set('page', 3)

// Ghi qua hàm
Query.set('page', () => page + 1)
`})}),`
`,c.jsx(t.h3,{id:`đăng-ký-theo-dõi-thay-đổi`,children:`Đăng ký theo dõi thay đổi`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const callback = (newFilter: string) => {
  console.log('Bộ lọc đã thay đổi thành:', newFilter)
}
Query.addWatch('filter', callback)

// Hủy đăng ký (callback phải là tham chiếu đến cùng một hàm)
Query.removeWatch('filter', callback)
`})}),`
`,c.jsxs(t.p,{children:[`Việc cách ly trên máy chủ yêu cầu provider `,c.jsx(t.code,{children:`ServerStorage.init(...)`}),` trả về kho dữ liệu của yêu cầu đang hoạt động. `,c.jsx(t.code,{children:`reset()`}),` chỉ xóa phiên bản thuộc ngữ cảnh đó. Các ref đã tạo qua `,c.jsx(t.code,{children:`useQueryRef`}),` có bộ nhớ đệm riêng và không được phương thức này kết nối lại.`]}),`
`,c.jsx(t.h3,{id:`quản-lý-trạng-thái-trang`,children:`Quản lý trạng thái trang`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Khởi tạo bộ lọc với giá trị mặc định
const filter = Query.get('filter', 'all')
const sort = Query.get('sort', 'date')

// Thay đổi khi người dùng thực hiện hành động
Query.set('filter', 'active')
// URL: ?filter=active&sort=date
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};