import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsAuthCredentials - Xác thực thông tin đăng nhập & Chống dò mật khẩu`}),`
`,c.jsx(n.h1,{id:`lớp-cmsauthcredentials`,children:`Lớp CmsAuthCredentials`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsAuthCredentials`}),` là `,c.jsx(n.strong,{children:`bộ xác thực thông tin đăng nhập và chống tấn công dò mật khẩu (brute-force)`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Lớp xác thực người dùng CMS bằng email hoặc tên đăng nhập và mật khẩu, áp dụng giới hạn khóa theo định danh và địa chỉ IP thông qua `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),`, cân bằng thời gian phản hồi cho tài khoản không tồn tại hoặc chưa có mật khẩu bằng kiểm tra PBKDF2 giả lập, đồng thời xác minh trạng thái hoạt động (`,c.jsx(n.code,{children:`CmsUserStatus.active`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tra cứu theo email & tên đăng nhập`}),` — tự động nhận diện email (`,c.jsx(n.code,{children:`identifier.includes('@')`}),`) và ủy quyền truy vấn cơ sở dữ liệu cho `,c.jsx(n.code,{children:`CmsUserItem.loadByEmail()`}),` hoặc `,c.jsx(n.code,{children:`CmsUserItem.loadByUsername()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ chống brute-force hai khóa`}),` — áp dụng `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),` trên cả định danh đã chuẩn hóa (`,c.jsx(n.code,{children:`login:id:*`}),`) lẫn địa chỉ IP tùy chọn (`,c.jsx(n.code,{children:`login:ip:*`}),`), đồng thời đặt lại khóa khi đăng nhập thành công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giảm thiểu rò rỉ kênh bên theo thời gian`}),` — thực hiện `,c.jsx(n.code,{children:`CmsPassword.verify()`}),` giả lập khi tài khoản không tồn tại hoặc chưa có `,c.jsx(n.code,{children:`passwordHash`}),` (ví dụ tài khoản mời hoặc chỉ dùng SSO) và bỏ qua an toàn lỗi định dạng từ provider tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra trạng thái & định tuyến lỗi`}),` — ném lỗi `,c.jsx(n.code,{children:`cms-auth:rateLimited`}),`, `,c.jsx(n.code,{children:`cms-auth:invalidCredentials`}),` hoặc `,c.jsx(n.code,{children:`cms-auth:accountInactive`}),` qua `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` mà không làm lộ mật khẩu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsAuthCredentials(
  rateLimiter?: CmsAuthRateLimiter,
  enableRateLimit?: boolean,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rateLimiter: CmsAuthRateLimiter = new CmsAuthRateLimiter()`}),` — bộ giới hạn tần suất dùng để theo dõi và khóa các lần đăng nhập thất bại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`enableRateLimit: boolean = true`}),` — bật hoặc tắt tính năng giới hạn tần suất đăng nhập.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn truyền cho `,c.jsx(n.code,{children:`CmsUserItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra-cấu-hình`,children:`Kiểm tra cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isRateLimitEnabled(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu giới hạn tần suất đang được bật, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRateLimiter(): CmsAuthRateLimiter`}),` — trả về thực thể `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),` đang cấu hình.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xác-thực-thông-tin-đăng-nhập`,children:`Xác thực thông tin đăng nhập`}),`
`,c.jsx(n.h4,{id:`verify`,children:c.jsx(n.code,{children:`verify`})}),`
`,c.jsxs(n.p,{children:[`Xác thực thông tin đăng nhập (`,c.jsx(n.code,{children:`identifier`}),` và `,c.jsx(n.code,{children:`password`}),`), kiểm tra khóa giới hạn trước khi truy vấn cơ sở dữ liệu, kiểm tra mật khẩu (giữ nguyên khoảng trắng hợp lệ) và trạng thái hoạt động của tài khoản, sau đó trả về `,c.jsx(n.code,{children:`CmsUserItem`}),` đã xác thực.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthLoginOptions`}),` — dữ liệu đăng nhập gồm `,c.jsx(n.code,{children:`identifier`}),`, `,c.jsx(n.code,{children:`password`}),` và `,c.jsx(n.code,{children:`ipAddress`}),` tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsUserItem>`}),` — thực thể người dùng hợp lệ đang hoạt động.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthCredentials, CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const credentials = new CmsAuthCredentials(
  new CmsAuthRateLimiter(5, 15 * 60 * 1000, 15 * 60 * 1000),
  true
)

const userItem = await credentials.verify({
  identifier: 'admin@example.com',
  password: 'StrongPassword123!',
  ipAddress: '203.0.113.10'
})
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsauthloginoptions`,children:c.jsx(n.code,{children:`CmsAuthLoginOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`identifier: string`}),` — email hoặc tên đăng nhập của người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password: string`}),` — mật khẩu gốc (giữ nguyên khoảng trắng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ipAddress?: string | null`}),` — địa chỉ IP máy khách tùy chọn dùng cho giới hạn khóa `,c.jsx(n.code,{children:`login:ip:*`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`userAgent?: string | null`}),` — chuỗi User-Agent tùy chọn (dùng khi tạo phiên).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata?: Record<string, unknown>`}),` — siêu dữ liệu tùy chỉnh (dùng khi tạo phiên).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};