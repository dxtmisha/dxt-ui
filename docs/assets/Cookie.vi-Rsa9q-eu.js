import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/Cookie - Quản lý chuẩn Browser Cookie`}),`
`,c.jsx(n.h1,{id:`lớp-cookie`,children:`Lớp Cookie`}),`
`,c.jsxs(n.p,{children:[`Lớp bao đóng cho phép các developer quản trị trực tiếp vùng Browser Cookie. Hệ thống `,c.jsx(n.code,{children:`Cookie`}),` tự cấu hình tính đồng bộ xuyên suốt từ bộ đệm của website (memory record) sang môi trường DOM API `,c.jsx(n.code,{children:`document.cookie`}),`, giúp cho tiến trình thao tác và tạo lập biến theo chuẩn reactive được đáp ứng đầy đủ với các chức năng dự phòng linh hoạt.`]}),`
`,c.jsxs(n.p,{children:[`Bao gồm tích hợp chặt chẽ với `,c.jsx(n.code,{children:`CookieStorage`}),` để quản lý cấp thấp và tôn trọng chặn toàn cầu qua `,c.jsx(n.code,{children:`CookieBlock`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ hóa Không Gian Bộ Nhớ (Memory Sync)`}),` — lưu giữ cấu trúc ảo cho trình quản lý trạng thái tại server cache, tránh tạo quá nhiều truy vấn lên cấu trúc DOM của cookie. Khi khởi tạo tiến trình nó lập tức bắt/nắm bắt vòng dữ liệu đầu tư của mã node `,c.jsx(n.code,{children:`document.cookie`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thiết Lập Theo Vùng Môi Trường (Environment Aware)`}),` — có khả năng định vị khu sinh thái DOM. Với vùng Render SSR (Server-Side Rendering) hoặc Unit Test, tính năng bắt cookie vẫn giả lập môi trường ảo dựa trên biến cache để tránh phát sinh bug văng lỗi gián đoạn do không truy vấn được DOM window`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tính Năng Chặn Toàn Quyền (Global Cookie Blocking)`}),` — kế nối bảo mật theo bộ thư viện của quy chế `,c.jsx(n.code,{children:`CookieBlock`}),`. Nếu website đánh mã dừng cấp quyền hoạt động cookie theo chính sách riêng tư bảo vệ người dùng, Class Cookie sẽ dừng tất cả chức năng sinh tác dữ liệu lên DOM theo đúng giao thức`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ Trợ Luồng Code Default (Fallback/Default)`}),` — cho phép nạp biến đệm vào làm dữ liệu phụ và sinh cấu trúc từ giá trị phụ đó khi giá trị thật vẫn đang bị mất/rỗng`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsxs(n.p,{children:[`Phiên bản `,c.jsx(n.code,{children:`Cookie`}),` có thể được tạo để quản lý cookie cụ thể. Nếu phiên bản với cùng tên đã tồn tại, phiên bản hiện có sẽ được trả về.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — tên cookie để quản lý`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Khi chạy `,c.jsx(n.code,{children:`get()`}),`, nếu cung cấp một đoạn code tĩnh phụ, class sẽ so khớp. Trường hợp lúc này không thấy thông số cookie trên hệ điều hành, đoạn code tĩnh lập tức ghi vào cấu trúc và lưu lại lên trình duyệt. Hỗ trợ các hàm để tính toán giá trị mặc định một cách lười.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: D`}),` — cấu trúc dự phòng mặc định hoặc callback function`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CookieOptions`}),` — tham số cookie (sử dụng khi đặt giá trị mặc định)`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CookieGet<T, D>`}),` — biến lấy từ cookie hoặc dữ liệu phụ trợ`]}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Sử dụng `,c.jsx(n.code,{children:`set()`}),` để nạp hoặc làm đệm chèn đè lên biến trước. Những chuẩn tham số bổ sung còn quản lý cả chuẩn cookie thông dụng là `,c.jsx(n.code,{children:`age`}),` (Max-Age cache thiết đặt quy đổi theo giây) và trạng thái của các `,c.jsx(n.code,{children:`sameSite`}),`. Nếu chặn đang hoạt động qua `,c.jsx(n.code,{children:`CookieBlock`}),`, giá trị chỉ được lưu trong bộ nhớ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | string | (() => T | string)`}),` — tham chiếu dùng đăng ký tạo vào cookie, hoặc trỏ lên một mảng rỗng để tính function tạo cấu trúc thay vì nhập chay string`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CookieOptions`}),` — phần tham số hỗ trợ định tuổi tồn tại và cấu hình thông số cấp quyền mở rộng của cookie`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h4,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`remove(options?: CookieOptions)`}),` đặt cookie hết hạn. Theo mặc định, phương thức dùng các tùy chọn đã lưu trong thực thể hiện tại. Các tùy chọn được truyền vào ghi đè các trường tương ứng. Sau khi tải lại trang, hãy truyền `,c.jsx(n.code,{children:`path`}),` và `,c.jsx(n.code,{children:`domain`}),` ban đầu nếu đã thiết lập.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`phương-thức-tĩnh`,children:`Phương thức tĩnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInstance<T = unknown>(name: string): Cookie<T>`}),` — Trả về phiên bản hiện có hoặc tạo mới theo tên`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hỗ-trợ`,children:`Hỗ trợ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CookieStorage.update()`}),` — Cập nhật dữ liệu từ thư mục `,c.jsx(n.code,{children:`document.cookie`}),` nằm trên browser`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-loại`,children:`Các loại`}),`
`,c.jsx(n.h3,{id:`cookieoptions`,children:c.jsx(n.code,{children:`CookieOptions`})}),`
`,c.jsxs(n.p,{children:[`Đối tượng cấu hình cho các phương thức `,c.jsx(n.code,{children:`get`}),` và `,c.jsx(n.code,{children:`set`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`age?: number`}),` — thời gian sống của cookie tính bằng `,c.jsx(n.strong,{children:`giây`}),` (thuộc tính `,c.jsx(n.code,{children:`Max-Age`}),`). Mặc định: 7 ngày (604800 giây). Tự động đặt thành `,c.jsx(n.code,{children:`-1`}),` khi xóa qua `,c.jsx(n.code,{children:`remove()`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sameSite?: 'strict' | 'lax' | 'none'`}),` — chính sách `,c.jsx(n.code,{children:`SameSite`}),`. Mặc định: `,c.jsx(n.code,{children:`'strict'`}),` (cookie chỉ được gửi khi điều hướng trong cùng trang web). `,c.jsx(n.code,{children:`'lax'`}),` cũng cho phép gửi khi điều hướng từ liên kết ngoài (GET request)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string`}),` — đường dẫn cho cookie (mặc định `,c.jsx(n.code,{children:`'/'`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`domain?: string`}),` — tên miền cho cookie`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`secure?: boolean`}),` — thuộc tính `,c.jsx(n.code,{children:`Secure`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`httpOnly?: boolean`}),` — thuộc tính `,c.jsx(n.code,{children:`HttpOnly`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`partitioned?: boolean`}),` — thuộc tính `,c.jsx(n.code,{children:`Partitioned`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arguments?: string[] | Record<string, unknown>`}),` — các chỉ thị bổ sung được nối vào chuỗi cookie (ví dụ: `,c.jsx(n.code,{children:`'Secure'`}),`, `,c.jsx(n.code,{children:`'Path=/'`}),`, `,c.jsx(n.code,{children:`'Domain=.myapp.com'`}),`)`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`sử-dụng-cơ-bản`,children:`Sử dụng cơ bản`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Cookie } from '@dxtmisha/functional-basic'

// Mảng giao tiếp lấy biến 'theme' cookie
const themeCookie = new Cookie('theme')

// Tìm hệ thống node 'theme', HOẶC gán/đóng gói 'dark' trả lại cho giá trị nếu web rỗng
const currentTheme = themeCookie.get('dark')

// Cấu trúc text / string đơn thuần
themeCookie.set('light')

// Trỏ cấu hình tuỳ chỉnh đa hệ
themeCookie.set('dark', {
  age: 60 * 60 * 24 * 30, // Xử lý cache quy về 30 ngày vòng lặp
  sameSite: 'lax'
})

// Xóa
themeCookie.remove()
`})}),`
`,c.jsx(n.h3,{id:`sử-dụng-getinstance`,children:`Sử dụng getInstance`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Cookie } from '@dxtmisha/functional-basic'

// Lấy hoặc tạo phiên bản
const cookie = Cookie.getInstance<string>('user')

// Tất cả các cuộc gọi getInstance với cùng một tên trả về cùng một phiên bản
const sameCookie = Cookie.getInstance<string>('user')

console.log(cookie === sameCookie) // true
`})}),`
`,c.jsx(n.h3,{id:`tích-hợp-với-cookieblock`,children:`Tích hợp với CookieBlock`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Cookie, CookieBlock } from '@dxtmisha/functional-basic'

// Chặn tất cả hoạt động ghi
CookieBlock.set(true)

const cookie = new Cookie('blocked')

// Giá trị được lưu trong bộ nhớ, nhưng không phải DOM
cookie.set('value')

// Mở chặn
CookieBlock.set(false)

// Bây giờ ghi hoạt động bình thường
cookie.set('newValue')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};