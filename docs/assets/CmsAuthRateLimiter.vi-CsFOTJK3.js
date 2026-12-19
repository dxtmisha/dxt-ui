import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsAuthRateLimiter - Giới hạn tần suất đăng nhập`}),`
`,c.jsx(n.h1,{id:`lớp-cmsauthratelimiter`,children:`Lớp CmsAuthRateLimiter`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),` là `,c.jsx(n.strong,{children:`lớp bảo mật độc lập với framework`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` dùng để chống tấn công dò mật khẩu (brute-force) và tạm khóa theo khóa (tài khoản / IP) cho các điểm cuối xác thực. Bộ đếm số lần thử và mốc thời gian khóa được lưu trong `,c.jsx(n.code,{children:`CmsStorage`}),`, tự động hỗ trợ cả bộ nhớ tích hợp sẵn lẫn các hệ thống lưu trữ phân tán bên ngoài (Redis, Nitro `,c.jsx(n.code,{children:`useStorage`}),`, Memcached, Cloudflare KV).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cửa sổ cố định & khóa tạm thời (Lockout)`}),` — đếm số lần đăng nhập thất bại theo khóa trong khoảng `,c.jsx(n.code,{children:`windowMs`}),` và kích hoạt khóa trong `,c.jsx(n.code,{children:`lockoutMs`}),` khi đạt `,c.jsx(n.code,{children:`maxAttempts`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sẵn sàng cho lưu trữ phân tán`}),` — ủy quyền lưu trữ và TTL cho `,c.jsx(n.code,{children:`CmsStorage`}),`, cách ly khóa theo nhóm cấu hình `,c.jsx(n.code,{children:`storageGroup`}),` (mặc định `,c.jsx(n.code,{children:`'auth:rate-limit'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định tuyến lỗi tập trung`}),` — phương thức `,c.jsx(n.code,{children:`verify()`}),` tích hợp với `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` để ném lỗi `,c.jsx(n.code,{children:`cms-auth:rateLimited`}),` kèm `,c.jsx(n.code,{children:`retryAfterMs`}),` và `,c.jsx(n.code,{children:`lockedUntil`}),` khi bị khóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn SSR & phi trạng thái`}),` — không giữ trạng thái thay đổi cục bộ trong instance và không truy cập API trình duyệt, đảm bảo an toàn cho các yêu cầu đồng thời trên server.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsAuthRateLimiter(
  maxAttempts?: number,
  windowMs?: number,
  lockoutMs?: number,
  storageGroup?: string
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxAttempts: number = 5`}),` — số lần thất bại tối đa cho phép trước khi khóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`windowMs: number = 900000`}),` — thời lượng cửa sổ đếm số lần thử tính bằng mili-giây (mặc định 15 phút).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lockoutMs: number = 900000`}),` — thời lượng khóa tính bằng mili-giây khi đạt `,c.jsx(n.code,{children:`maxAttempts`}),` (mặc định 15 phút).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`storageGroup: string = 'auth:rate-limit'`}),` — tên nhóm logic trong `,c.jsx(n.code,{children:`CmsStorage`}),` để cách ly dữ liệu giới hạn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra--ghi-nhận-lượt-thử`,children:`Kiểm tra & ghi nhận lượt thử`}),`
`,c.jsx(n.h4,{id:`isallowed`,children:c.jsx(n.code,{children:`isAllowed`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem một khóa giới hạn có được phép thử xác thực hay không mà không làm thay đổi bộ đếm.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — khóa giới hạn (ví dụ: `,c.jsx(n.code,{children:`'login:id:user@example.com'`}),` hoặc `,c.jsx(n.code,{children:`'login:ip:203.0.113.1'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: number = Date.now()`}),` — dấu thời gian hiện tại tính bằng mili-giây.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu được phép, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter(5, 15 * 60 * 1000, 15 * 60 * 1000)
const allowed = await limiter.isAllowed('login:id:admin@example.com')
`})}),`
`,c.jsx(n.h4,{id:`getstatus`,children:c.jsx(n.code,{children:`getStatus`})}),`
`,c.jsx(n.p,{children:`Trả về trạng thái giới hạn chi tiết hiện tại cho một khóa mà không làm thay đổi bộ đếm.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — khóa giới hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: number = Date.now()`}),` — dấu thời gian hiện tại tính bằng mili-giây.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthRateLimitStatus>`}),` — đối tượng chứa `,c.jsx(n.code,{children:`allowed`}),`, `,c.jsx(n.code,{children:`remaining`}),`, `,c.jsx(n.code,{children:`retryAfterMs`}),` và tùy chọn `,c.jsx(n.code,{children:`lockedUntil`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter()
const status = await limiter.getStatus('login:id:admin@example.com')
`})}),`
`,c.jsx(n.h4,{id:`consumefailure`,children:c.jsx(n.code,{children:`consumeFailure`})}),`
`,c.jsxs(n.p,{children:[`Ghi nhận một lần xác thực thất bại cho khóa và kích hoạt khóa trong `,c.jsx(n.code,{children:`lockoutMs`}),` khi đạt `,c.jsx(n.code,{children:`maxAttempts`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — khóa giới hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: number = Date.now()`}),` — dấu thời gian hiện tại tính bằng mili-giây.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthRateLimitStatus>`}),` — trạng thái giới hạn sau khi ghi nhận lỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter(3, 60_000, 120_000)
const status = await limiter.consumeFailure('login:id:admin@example.com')
`})}),`
`,c.jsx(n.h4,{id:`verify`,children:c.jsx(n.code,{children:`verify`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem khóa có đang bị khóa hay không, ném lỗi `,c.jsx(n.code,{children:`cms-auth:rateLimited`}),` qua `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` khi bị chặn.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — khóa giới hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: number = Date.now()`}),` — dấu thời gian hiện tại tính bằng mili-giây.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthRateLimitStatus>`}),` — trạng thái được phép hiện tại nếu không bị khóa.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter()
await limiter.verify('login:id:admin@example.com')
`})}),`
`,c.jsx(n.h3,{id:`đặt-lại--dọn-dẹp`,children:`Đặt lại & dọn dẹp`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetKey(key: string): Promise<void>`}),` — xóa trạng thái giới hạn cho khóa chỉ định (thường gọi sau khi đăng nhập thành công).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): Promise<void>`}),` — xóa toàn bộ mục giới hạn lưu trong `,c.jsx(n.code,{children:`CmsStorage`}),` thuộc nhóm `,c.jsx(n.code,{children:`storageGroup`}),` của bộ giới hạn này.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsauthratelimitstatus`,children:`CmsAuthRateLimitStatus`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`allowed: boolean`}),` — có được phép tiếp tục yêu cầu hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remaining: number`}),` — số lần thử còn lại trước khi bị khóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`retryAfterMs: number`}),` — thời gian chờ (ms) trước khi thử lại nếu đang bị khóa (`,c.jsx(n.code,{children:`0`}),` khi được phép).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lockedUntil?: number`}),` — dấu thời gian (ms) hết hạn khóa nếu đang bị chặn.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsauthratelimitrecord`,children:`CmsAuthRateLimitRecord`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`attempts: number`}),` — số lần thất bại đã ghi nhận trong cửa sổ hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`windowExpiresAt: number`}),` — dấu thời gian (ms) kết thúc cửa sổ đếm hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lockedUntil?: number`}),` — dấu thời gian (ms) tùy chọn mà khóa có hiệu lực đến đó.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};