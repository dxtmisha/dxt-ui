import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsAuth - Trình điều phối xác thực phiên`}),`
`,c.jsx(n.h1,{id:`lớp-cmsauth`,children:`Lớp CmsAuth`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsAuth`}),` là `,c.jsx(n.strong,{children:`trình điều phối xác thực phía máy chủ độc lập với framework`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Lớp kế thừa `,c.jsx(n.code,{children:`CmsAuthSession`}),` và kết hợp `,c.jsx(n.code,{children:`CmsAuthCookie`}),` cùng `,c.jsx(n.code,{children:`CmsAuthCredentials`}),` để cung cấp luồng xác thực Admin UI hoàn chỉnh: kiểm tra thông tin đăng nhập chống brute-force, mã phiên 256-bit không minh bạch chỉ lưu dưới dạng băm SHA-256 trong PostgreSQL, vận chuyển cookie `,c.jsx(n.code,{children:`HttpOnly`}),` qua `,c.jsx(n.code,{children:`CookieStorage`}),`, gia hạn trượt, liệt kê thiết bị hoạt động và thu hồi phiên chống IDOR.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kế thừa `,c.jsx(n.code,{children:`CmsAuthSession`})]}),` — thừa hưởng trực tiếp `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`resolve()`}),`, `,c.jsx(n.code,{children:`authenticate()`}),`, `,c.jsx(n.code,{children:`logout()`}),`, `,c.jsx(n.code,{children:`logoutAll()`}),`, `,c.jsx(n.code,{children:`revokeSession()`}),`, `,c.jsx(n.code,{children:`getActiveSessions()`}),` và `,c.jsx(n.code,{children:`getCookie()`}),` mà không cần lớp bọc trung gian.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cấu hình toàn cục & theo từng thực thể`}),` — hỗ trợ mặc định toàn ứng dụng qua `,c.jsx(n.code,{children:`CmsAuth.init(config)`}),` với cơ chế hợp nhất ghi đè không phá hủy (bỏ qua an toàn các khóa `,c.jsx(n.code,{children:`undefined`}),` và prototype pollution).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chống brute-force & tấn công theo thời gian`}),` — ủy quyền xác thực đăng nhập cho `,c.jsx(n.code,{children:`CmsAuthCredentials`}),` (`,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),` + cân bằng thời gian bằng `,c.jsx(n.code,{children:`DUMMY_PASSWORD_HASH`}),` + kiểm tra tài khoản đang hoạt động).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Độc lập framework & an toàn SSR`}),` — đọc và ghi cookie `,c.jsx(n.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` minh bạch qua `,c.jsx(n.code,{children:`CookieStorage.init(...)`}),` trên Nitro/H3, Express, Fastify, Hono và Edge runtime.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsAuth(
  config?: CmsAuthConfig,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: CmsAuthConfig = {}`}),` — cấu hình ghi đè tùy chọn được hợp nhất an toàn với giá trị mặc định từ `,c.jsx(n.code,{children:`CmsAuth.init()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`cấu-hình-toàn-cục-static`,children:`Cấu hình toàn cục (Static)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsAuth.init(config?: CmsAuthConfig): typeof CmsAuth`}),` — thiết lập cấu hình mặc định toàn cục cho mọi thực thể `,c.jsx(n.code,{children:`CmsAuth`}),` và hàm `,c.jsx(n.code,{children:`apiCmsAuth*`}),`, đồng thời khởi tạo `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),` dùng chung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsAuth.getDefaultConfig(): CmsAuthConfig`}),` — trả về bản sao cấu hình mặc định toàn cục (gồm cả bản sao `,c.jsx(n.code,{children:`cookieOptions`}),` và `,c.jsx(n.code,{children:`rateLimitOptions`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsAuth.reset(): void`}),` — đặt lại cấu hình toàn cục và xóa bộ giới hạn mặc định, định tuyến mọi lỗi lưu trữ bất đồng bộ qua `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xác-thực-đăng-nhập`,children:`Xác thực đăng nhập`}),`
`,c.jsx(n.h4,{id:`login`,children:c.jsx(n.code,{children:`login`})}),`
`,c.jsxs(n.p,{children:[`Xác thực thông tin người dùng qua `,c.jsx(n.code,{children:`CmsAuthCredentials.verify()`}),`, kiểm tra giới hạn tần suất và trạng thái tài khoản, tạo phiên đã băm trong DB bằng `,c.jsx(n.code,{children:`create()`}),` kế thừa, cập nhật `,c.jsx(n.code,{children:`lastLoginAt`}),` và ghi cookie phiên `,c.jsx(n.code,{children:`HttpOnly`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthLoginOptions`}),` — thông tin đăng nhập (`,c.jsx(n.code,{children:`identifier`}),`, `,c.jsx(n.code,{children:`password`}),`) và siêu dữ liệu tùy chọn (`,c.jsx(n.code,{children:`ipAddress`}),`, `,c.jsx(n.code,{children:`userAgent`}),`, `,c.jsx(n.code,{children:`metadata`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthLoginResult>`}),` — gồm `,c.jsx(n.code,{children:`user`}),` đã xác thực, `,c.jsx(n.code,{children:`session`}),` mới tạo và dữ liệu JSON công khai `,c.jsx(n.code,{children:`data`}),` (không chứa `,c.jsx(n.code,{children:`passwordHash`}),` hay `,c.jsx(n.code,{children:`tokenHash`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuth } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h3,{id:`kiểm-tra--xóa-cookie`,children:`Kiểm tra & xóa cookie`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCookieName(): string`}),` — trả về tên cookie phiên đã cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCredentials(): CmsAuthCredentials`}),` — trả về thực thể `,c.jsx(n.code,{children:`CmsAuthCredentials`}),` đang sử dụng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clearSessionCookie(): void`}),` — xóa cookie phiên thông qua `,c.jsx(n.code,{children:`CmsAuthCookie.clear()`}),`.`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`api-kế-thừa-cmsauthsession`,children:[`API kế thừa (`,c.jsx(n.code,{children:`CmsAuthSession`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`create(userItem: CmsUserItem, options?: CmsAuthSessionCreateOptions, now?: Date): Promise<CmsAuthLoginResult>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`resolve(options?: CmsAuthResolveOptions): Promise<CmsAuthAuthenticateResult | undefined>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`authenticate(options?: CmsAuthResolveOptions): Promise<CmsAuthAuthenticateResult>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`logout(options?: CmsAuthResolveOptions): Promise<CmsAuthLogoutResult>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`logoutAll(userId: number, excludeSessionId?: unknown): Promise<CmsAuthLogoutAllResult>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`revokeSession(userId: number, sessionId: number): Promise<boolean>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`getActiveSessions(userId: number, currentSessionId?: number): Promise<CmsSessionPublicItem[]>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`getCookie(): CmsAuthCookie`})}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsauthconfig`,children:c.jsx(n.code,{children:`CmsAuthConfig`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cookieName?: string`}),` — tên cookie phiên (mặc định `,c.jsx(n.code,{children:`'cms_session'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cookieOptions?: Omit<CookieOptions, 'age'>`}),` — thuộc tính `,c.jsx(n.code,{children:`CookieStorage`}),` cơ sở (mặc định `,c.jsx(n.code,{children:`httpOnly: true, secure: true, sameSite: 'lax', path: '/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionTtlMs?: number`}),` — thời lượng phiên tính bằng mili-giây (mặc định 7 ngày).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slidingExpiration?: boolean`}),` — bật gia hạn trượt khi có hoạt động (mặc định `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slidingRefreshThresholdMs?: number`}),` — khoảng thời gian tối thiểu (ms) trước khi cập nhật DB (hỗ trợ `,c.jsx(n.code,{children:`0`}),`, mặc định 24 giờ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`enableRateLimit?: boolean`}),` — bật giới hạn tần suất đăng nhập (mặc định `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rateLimitOptions?: CmsAuthRateLimitOptions`}),` — ngưỡng giới hạn tùy chỉnh (`,c.jsx(n.code,{children:`maxAttempts`}),`, `,c.jsx(n.code,{children:`windowMs`}),`, `,c.jsx(n.code,{children:`lockoutMs`}),`, `,c.jsx(n.code,{children:`storageGroup`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};