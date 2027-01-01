import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsAuthCredentials - Xác thực thông tin đăng nhập & Chống dò mật khẩu`}),`
`,c.jsx(t.h1,{id:`lớp-cmsauthcredentials`,children:`Lớp CmsAuthCredentials`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsAuthCredentials`}),` là `,c.jsx(t.strong,{children:`bộ xác thực thông tin đăng nhập và chống tấn công dò mật khẩu (brute-force)`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Lớp xác thực người dùng CMS bằng email hoặc tên đăng nhập và mật khẩu, áp dụng giới hạn khóa theo định danh và địa chỉ IP thông qua `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),`, cân bằng thời gian phản hồi cho tài khoản không tồn tại hoặc chưa có mật khẩu bằng kiểm tra PBKDF2 giả lập, đồng thời xác minh trạng thái hoạt động (`,c.jsx(t.code,{children:`CmsUserStatus.active`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tra cứu theo email & tên đăng nhập`}),` — tự động nhận diện email (`,c.jsx(t.code,{children:`identifier.includes('@')`}),`) và ủy quyền truy vấn cơ sở dữ liệu cho `,c.jsx(t.code,{children:`CmsUserItem.loadByEmail()`}),` hoặc `,c.jsx(t.code,{children:`CmsUserItem.loadByUsername()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ chống brute-force hai khóa`}),` — áp dụng `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),` trên cả định danh đã chuẩn hóa (`,c.jsx(t.code,{children:`login:id:*`}),`) lẫn địa chỉ IP tùy chọn (`,c.jsx(t.code,{children:`login:ip:*`}),`), đồng thời đặt lại khóa khi đăng nhập thành công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giảm thiểu rò rỉ kênh bên theo thời gian`}),` — thực hiện `,c.jsx(t.code,{children:`CmsPassword.verify()`}),` giả lập khi tài khoản không tồn tại hoặc chưa có `,c.jsx(t.code,{children:`passwordHash`}),` (ví dụ tài khoản mời hoặc chỉ dùng SSO) và bỏ qua an toàn lỗi định dạng từ provider tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra trạng thái & định tuyến lỗi`}),` — ném lỗi `,c.jsx(t.code,{children:`cms-auth:rateLimited`}),`, `,c.jsx(t.code,{children:`cms-auth:invalidCredentials`}),` hoặc `,c.jsx(t.code,{children:`cms-auth:accountInactive`}),` qua `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` mà không làm lộ mật khẩu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsAuthCredentials(
  rateLimiter?: CmsAuthRateLimiter,
  enableRateLimit?: boolean,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rateLimiter: CmsAuthRateLimiter = new CmsAuthRateLimiter()`}),` — bộ giới hạn tần suất dùng để theo dõi và khóa các lần đăng nhập thất bại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`enableRateLimit: boolean = true`}),` — bật hoặc tắt tính năng giới hạn tần suất đăng nhập.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn truyền cho `,c.jsx(t.code,{children:`CmsUserItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra-cấu-hình`,children:`Kiểm tra cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isRateLimitEnabled(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu giới hạn tần suất đang được bật, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRateLimiter(): CmsAuthRateLimiter`}),` — trả về thực thể `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),` đang cấu hình.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xác-thực-thông-tin-đăng-nhập`,children:`Xác thực thông tin đăng nhập`}),`
`,c.jsx(t.h4,{id:`verify`,children:c.jsx(t.code,{children:`verify`})}),`
`,c.jsxs(t.p,{children:[`Xác thực thông tin đăng nhập (`,c.jsx(t.code,{children:`identifier`}),` và `,c.jsx(t.code,{children:`password`}),`), kiểm tra khóa giới hạn trước khi truy vấn cơ sở dữ liệu, kiểm tra mật khẩu (giữ nguyên khoảng trắng hợp lệ) và trạng thái hoạt động của tài khoản, sau đó trả về `,c.jsx(t.code,{children:`CmsUserItem`}),` đã xác thực.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthLoginOptions`}),` — dữ liệu đăng nhập gồm `,c.jsx(t.code,{children:`identifier`}),`, `,c.jsx(t.code,{children:`password`}),` và `,c.jsx(t.code,{children:`ipAddress`}),` tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsUserItem>`}),` — thực thể người dùng hợp lệ đang hoạt động.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthCredentials, CmsAuthRateLimiter } from '@dxtmisha/cms-api'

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
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsauthloginoptions`,children:c.jsx(t.code,{children:`CmsAuthLoginOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`identifier: string`}),` — email hoặc tên đăng nhập của người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password: string`}),` — mật khẩu gốc (giữ nguyên khoảng trắng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ipAddress?: string | null`}),` — địa chỉ IP máy khách tùy chọn dùng cho giới hạn khóa `,c.jsx(t.code,{children:`login:ip:*`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`userAgent?: string | null`}),` — chuỗi User-Agent tùy chọn (dùng khi tạo phiên).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata?: Record<string, unknown>`}),` — siêu dữ liệu tùy chỉnh (dùng khi tạo phiên).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};