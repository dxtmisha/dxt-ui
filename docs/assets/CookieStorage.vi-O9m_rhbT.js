import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/CookieStorage - Lưu trữ Cookie`}),`
`,c.jsx(t.h1,{id:`lớp-cookiestorage`,children:`Lớp CookieStorage`}),`
`,c.jsx(t.p,{children:`Lớp quản lý lưu trữ cookie với hỗ trợ người nghe tùy chỉnh. Cung cấp giao diện cấp thấp để làm việc với cookie trong các môi trường khác nhau (DOM, SSR) với phân tích tự động kiểu và xử lý dữ liệu an toàn.`}),`
`,c.jsxs(t.p,{children:[`Bao gồm tích hợp chặt chẽ với `,c.jsx(t.code,{children:`CookieBlock`}),` để kiểm soát truy cập và hỗ trợ giải mã các giá trị đã được mã hóa URL.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu trữ linh hoạt`}),` — hỗ trợ bộ nhớ quy trình và cơ chế lưu trữ bên ngoài thông qua người nghe`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích tự động`}),` — chuyển đổi thông minh các giá trị chuỗi thành các loại dữ liệu tương ứng`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp chặn`}),` — tôn trọng chặn ghi toàn cầu qua `,c.jsx(t.code,{children:`CookieBlock`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nhận thức môi trường`}),` — tự động phát hiện môi trường DOM và thích ứng hành vi`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giải mã URL`}),` — tự động giải mã tên và giá trị khi đọc từ DOM`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức-tĩnh`,children:`Phương thức tĩnh`}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Lấy giá trị cookie theo tên với chuyển đổi kiểu tự động. Nếu giá trị không tồn tại và có chỉ định giá trị mặc định, nó sẽ được thiết lập và lưu trữ.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — tên cookie`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T | (() => T)`}),` — giá trị mặc định hoặc hàm trả về giá trị`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CookieOptions`}),` — tham số cookie bổ sung khi lưu giá trị mặc định`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`T | undefined`}),` — giá trị cookie đã chuyển đổi hoặc giá trị mặc định`]}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsxs(t.p,{children:[`Lưu giá trị cookie với các tham số được chỉ định và cập nhật tự động trong bộ nhớ và DOM. Nếu chặn đang hoạt động qua `,c.jsx(t.code,{children:`CookieBlock`}),`, giá trị chỉ được lưu trong bộ nhớ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — tên cookie`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T | (() => T)`}),` — giá trị hoặc hàm trả về giá trị`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CookieOptions`}),` — tham số cookie bổ sung`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`T`}),` — giá trị đã lưu`]}),`
`,c.jsx(t.h4,{id:`remove`,children:c.jsx(t.code,{children:`remove`})}),`
`,c.jsxs(t.p,{children:[`Xóa cookie bằng cách đặt giá trị rỗng và thời hạn hết hạn âm. Tương đương với việc gọi `,c.jsx(t.code,{children:`set(name, '', { age: -1 })`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — tên cookie`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(getListener?, getListenerRaw?, setListener?)`}),` — Khởi tạo bộ nhớ với các trình lắng nghe tùy chỉnh để đọc và ghi dữ liệu. Trình lắng nghe ghi `,c.jsx(t.code,{children:`setListener`}),` chấp nhận 4 đối số: `,c.jsx(t.code,{children:`(key, value, cookie, options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset()`}),` — Đặt lại lưu trữ bằng cách xóa tất cả phần tử trong bộ nhớ và xóa người nghe`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hỗ-trợ`,children:`Hỗ trợ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update()`}),` — Cập nhật dữ liệu trong bộ nhớ bằng cách phân tích giá trị từ `,c.jsx(t.code,{children:`document.cookie`})]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Khi đọc `,c.jsx(t.code,{children:`document.cookie`}),` hoặc header `,c.jsx(t.code,{children:`Cookie`}),` trong SSR, bộ phân tích giữ giá trị không rỗng đầu tiên của mỗi tên đã giải mã.`]}),`
`,c.jsx(t.h2,{id:`các-loại`,children:`Các loại`}),`
`,c.jsx(t.h3,{id:`cookieoptions`,children:c.jsx(t.code,{children:`CookieOptions`})}),`
`,c.jsx(t.p,{children:`Đối tượng cấu hình cho tham số cookie:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`age?: number`}),` — thời gian tồn tại tính bằng giây (thuộc tính max-age)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sameSite?: 'strict' | 'lax' | 'none'`}),` — chính sách SameSite (khi `,c.jsx(t.code,{children:`'none'`}),`, thuộc tính `,c.jsx(t.code,{children:`Secure`}),` được thêm tự động theo RFC 6265bis)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: string`}),` — đường dẫn cho cookie (mặc định là `,c.jsx(t.code,{children:`/`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`domain?: string`}),` — tên miền cho cookie`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`secure?: boolean`}),` — nếu đúng, thêm thuộc tính Secure (tự động bật khi `,c.jsx(t.code,{children:`sameSite: 'none'`}),` hoặc `,c.jsx(t.code,{children:`partitioned: true`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`httpOnly?: boolean`}),` — nếu đúng, thêm thuộc tính HttpOnly (chỉ dành cho trình lắng nghe phía máy chủ)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`partitioned?: boolean`}),` — nếu đúng, thêm thuộc tính Partitioned (CHIPS)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`arguments?: string[] | Record<string, unknown>`}),` — các chỉ thị bổ sung cho chuỗi cookie`]}),`
`]}),`
`,c.jsx(t.h2,{id:`chuyển-đổi-loại-tích-hợp`,children:`Chuyển đổi loại tích hợp`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CookieStorage`}),` tự động chuyển đổi các giá trị chuỗi khi đọc:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'undefined'`}),` → `,c.jsx(t.code,{children:`undefined`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'null'`}),` → `,c.jsx(t.code,{children:`null`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'true'`}),` → `,c.jsx(t.code,{children:`true`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'false'`}),` → `,c.jsx(t.code,{children:`false`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'123'`}),` → `,c.jsx(t.code,{children:`123`}),` (số)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'{"key":"value"}'`}),` → `,c.jsx(t.code,{children:`{key: 'value'}`}),` (đối tượng JSON)`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`sử-dụng-cơ-bản`,children:`Sử dụng cơ bản`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Lấy với giá trị mặc định
const theme = CookieStorage.get<string, string>('theme', 'dark')

// Lưu giá trị
CookieStorage.set('user', 'john', {
  age: 3600,
  sameSite: 'lax'
})

// Xóa
CookieStorage.remove('user')
`})}),`
`,c.jsx(t.h3,{id:`khởi-tạo-với-lưu-trữ-bên-ngoài`,children:`Khởi tạo với lưu trữ bên ngoài`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

CookieStorage.init(
  (key) => myStorage.get(key),
  undefined,
  (key, value, cookie, options) => {
    // cookie là chuỗi đã được định dạng như "key=value; max-age=..."
    myStorage.set(key, value, cookie, options)
  }
)
`})}),`
`,c.jsx(t.h3,{id:`khởi-tạo-cho-ssr-raw`,children:`Khởi tạo cho SSR (Raw)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Đối với SSR, lấy tất cả cookie dưới dạng chuỗi thô
CookieStorage.init(
  undefined,
  () => request.headers.cookie
)
`})}),`
`,c.jsx(t.h3,{id:`cập-nhật-và-đặt-lại`,children:`Cập nhật và đặt lại`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Cập nhật dữ liệu trong bộ nhớ từ document.cookie
// Hữu ích khi cookie được đặt từ bên ngoài
CookieStorage.update()

// Đặt lại lưu trữ (xóa người nghe và dữ liệu trong bộ nhớ)
// Hữu ích cho kiểm thử hoặc dọn dẹp
CookieStorage.reset()
`})}),`
`,c.jsx(t.h3,{id:`quy-trình-làm-việc-hoàn-chỉnh`,children:`Quy trình làm việc hoàn chỉnh`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Khởi tạo với lưu trữ tùy chỉnh
CookieStorage.init(
  (key) => redis.get(key),
  undefined,
  (key, value, cookie, options) => redis.set(key, value, cookie, options)
)

// Đặt giá trị với các tùy chọn
CookieStorage.set('user', 'john', {
  age: 3600,           // 1 giờ
  sameSite: 'lax',     // Chính sách SameSite
  path: '/',           // Đường dẫn
  secure: true,        // Chỉ HTTPS
  httpOnly: true,      // Bảo vệ XSS (cho SSR)
  arguments: ['Priority=High'] // Các chỉ thị bổ sung
})

// Nhận giá trị với chuyển đổi loại
const user = CookieStorage.get<string>('user')

// Cập nhật từ nguồn bên ngoài
CookieStorage.update()

// Dọn dẹp
CookieStorage.remove('user')
CookieStorage.reset()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};