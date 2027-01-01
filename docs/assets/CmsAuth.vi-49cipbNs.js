import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsAuth - Trình điều phối xác thực phiên`}),`
`,c.jsx(t.h1,{id:`lớp-cmsauth`,children:`Lớp CmsAuth`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsAuth`}),` là `,c.jsx(t.strong,{children:`trình điều phối xác thực phía máy chủ độc lập với framework`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Lớp kế thừa `,c.jsx(t.code,{children:`CmsAuthSession`}),` và kết hợp `,c.jsx(t.code,{children:`CmsAuthCookie`}),` cùng `,c.jsx(t.code,{children:`CmsAuthCredentials`}),` để cung cấp luồng xác thực Admin UI hoàn chỉnh: kiểm tra thông tin đăng nhập chống brute-force, mã phiên 256-bit không minh bạch chỉ lưu dưới dạng băm SHA-256 trong PostgreSQL, vận chuyển cookie `,c.jsx(t.code,{children:`HttpOnly`}),` qua `,c.jsx(t.code,{children:`CookieStorage`}),`, gia hạn trượt, liệt kê thiết bị hoạt động và thu hồi phiên chống IDOR.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kế thừa `,c.jsx(t.code,{children:`CmsAuthSession`})]}),` — thừa hưởng trực tiếp `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`resolve()`}),`, `,c.jsx(t.code,{children:`authenticate()`}),`, `,c.jsx(t.code,{children:`logout()`}),`, `,c.jsx(t.code,{children:`logoutAll()`}),`, `,c.jsx(t.code,{children:`revokeSession()`}),`, `,c.jsx(t.code,{children:`getActiveSessions()`}),` và `,c.jsx(t.code,{children:`getCookie()`}),` mà không cần lớp bọc trung gian.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cấu hình toàn cục & theo từng thực thể`}),` — hỗ trợ mặc định toàn ứng dụng qua `,c.jsx(t.code,{children:`CmsAuth.init(config)`}),` với cơ chế hợp nhất ghi đè không phá hủy (bỏ qua an toàn các khóa `,c.jsx(t.code,{children:`undefined`}),` và prototype pollution).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chống brute-force & tấn công theo thời gian`}),` — ủy quyền xác thực đăng nhập cho `,c.jsx(t.code,{children:`CmsAuthCredentials`}),` (`,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),` + cân bằng thời gian bằng `,c.jsx(t.code,{children:`DUMMY_PASSWORD_HASH`}),` + kiểm tra tài khoản đang hoạt động).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Độc lập framework & an toàn SSR`}),` — đọc và ghi cookie `,c.jsx(t.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` minh bạch qua `,c.jsx(t.code,{children:`CookieStorage.init(...)`}),` trên Nitro/H3, Express, Fastify, Hono và Edge runtime.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsAuth(
  config?: CmsAuthConfig,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: CmsAuthConfig = {}`}),` — cấu hình ghi đè tùy chọn được hợp nhất an toàn với giá trị mặc định từ `,c.jsx(t.code,{children:`CmsAuth.init()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`cấu-hình-toàn-cục-static`,children:`Cấu hình toàn cục (Static)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsAuth.init(config?: CmsAuthConfig): typeof CmsAuth`}),` — thiết lập cấu hình mặc định toàn cục cho mọi thực thể `,c.jsx(t.code,{children:`CmsAuth`}),` và hàm `,c.jsx(t.code,{children:`apiCmsAuth*`}),`, đồng thời khởi tạo `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),` dùng chung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsAuth.getDefaultConfig(): CmsAuthConfig`}),` — trả về bản sao cấu hình mặc định toàn cục (gồm cả bản sao `,c.jsx(t.code,{children:`cookieOptions`}),` và `,c.jsx(t.code,{children:`rateLimitOptions`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsAuth.reset(): void`}),` — đặt lại cấu hình toàn cục và xóa bộ giới hạn mặc định, định tuyến mọi lỗi lưu trữ bất đồng bộ qua `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xác-thực-đăng-nhập`,children:`Xác thực đăng nhập`}),`
`,c.jsx(t.h4,{id:`login`,children:c.jsx(t.code,{children:`login`})}),`
`,c.jsxs(t.p,{children:[`Xác thực thông tin người dùng qua `,c.jsx(t.code,{children:`CmsAuthCredentials.verify()`}),`, kiểm tra giới hạn tần suất và trạng thái tài khoản, tạo phiên đã băm trong DB bằng `,c.jsx(t.code,{children:`create()`}),` kế thừa, cập nhật `,c.jsx(t.code,{children:`lastLoginAt`}),` và ghi cookie phiên `,c.jsx(t.code,{children:`HttpOnly`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthLoginOptions`}),` — thông tin đăng nhập (`,c.jsx(t.code,{children:`identifier`}),`, `,c.jsx(t.code,{children:`password`}),`) và siêu dữ liệu tùy chọn (`,c.jsx(t.code,{children:`ipAddress`}),`, `,c.jsx(t.code,{children:`userAgent`}),`, `,c.jsx(t.code,{children:`metadata`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsAuthLoginResult>`}),` — gồm `,c.jsx(t.code,{children:`user`}),` đã xác thực, `,c.jsx(t.code,{children:`session`}),` mới tạo và dữ liệu JSON công khai `,c.jsx(t.code,{children:`data`}),` (không chứa `,c.jsx(t.code,{children:`passwordHash`}),` hay `,c.jsx(t.code,{children:`tokenHash`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuth } from '@dxtmisha/cms-api'

CmsAuth.init({
  cookieName: 'dxt_cms_sid',
  sessionTtlMs: 7 * 24 * 60 * 60 * 1000
})

const auth = new CmsAuth()
const result = await auth.login({
  identifier: 'admin@example.com',
  password: 'StrongPassword123!',
  ipAddress: '203.0.113.10',
  userAgent: 'Mozilla/5.0'
})
`})}),`
`,c.jsx(t.h3,{id:`kiểm-tra--xóa-cookie`,children:`Kiểm tra & xóa cookie`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCookieName(): string`}),` — trả về tên cookie phiên đã cấu hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCredentials(): CmsAuthCredentials`}),` — trả về thực thể `,c.jsx(t.code,{children:`CmsAuthCredentials`}),` đang sử dụng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clearSessionCookie(): void`}),` — xóa cookie phiên thông qua `,c.jsx(t.code,{children:`CmsAuthCookie.clear()`}),`.`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`api-kế-thừa-cmsauthsession`,children:[`API kế thừa (`,c.jsx(t.code,{children:`CmsAuthSession`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`create(userItem: CmsUserItem, options?: CmsAuthSessionCreateOptions, now?: Date): Promise<CmsAuthLoginResult>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`resolve(options?: CmsAuthResolveOptions): Promise<CmsAuthAuthenticateResult | undefined>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`authenticate(options?: CmsAuthResolveOptions): Promise<CmsAuthAuthenticateResult>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`logout(options?: CmsAuthResolveOptions): Promise<CmsAuthLogoutResult>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`logoutAll(userId: number, excludeSessionId?: unknown): Promise<CmsAuthLogoutAllResult>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`revokeSession(userId: number, sessionId: number): Promise<boolean>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`getActiveSessions(userId: number, currentSessionId?: number): Promise<CmsSessionPublicItem[]>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`getCookie(): CmsAuthCookie`})}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsauthconfig`,children:c.jsx(t.code,{children:`CmsAuthConfig`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookieName?: string`}),` — tên cookie phiên (mặc định `,c.jsx(t.code,{children:`'cms_session'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookieOptions?: Omit<CookieOptions, 'age'>`}),` — thuộc tính `,c.jsx(t.code,{children:`CookieStorage`}),` cơ sở (mặc định `,c.jsx(t.code,{children:`httpOnly: true, secure: true, sameSite: 'lax', path: '/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionTtlMs?: number`}),` — thời lượng phiên tính bằng mili-giây (mặc định 7 ngày).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slidingExpiration?: boolean`}),` — bật gia hạn trượt khi có hoạt động (mặc định `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slidingRefreshThresholdMs?: number`}),` — khoảng thời gian tối thiểu (ms) trước khi cập nhật DB (hỗ trợ `,c.jsx(t.code,{children:`0`}),`, mặc định 24 giờ).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`enableRateLimit?: boolean`}),` — bật giới hạn tần suất đăng nhập (mặc định `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rateLimitOptions?: CmsAuthRateLimitOptions`}),` — ngưỡng giới hạn tùy chỉnh (`,c.jsx(t.code,{children:`maxAttempts`}),`, `,c.jsx(t.code,{children:`windowMs`}),`, `,c.jsx(t.code,{children:`lockoutMs`}),`, `,c.jsx(t.code,{children:`storageGroup`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};