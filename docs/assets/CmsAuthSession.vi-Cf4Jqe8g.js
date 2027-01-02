import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsAuthSession - Vòng đời phiên phía máy chủ`}),`
`,c.jsx(t.h1,{id:`lớp-cmsauthsession`,children:`Lớp CmsAuthSession`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsAuthSession`}),` là `,c.jsx(t.strong,{children:`trình quản lý vòng đời phiên phía máy chủ`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Lớp kết hợp `,c.jsx(t.code,{children:`CmsAuthCookie`}),`, `,c.jsx(t.code,{children:`CmsAuthToken`}),`, `,c.jsx(t.code,{children:`CmsSessionItem`}),`, `,c.jsx(t.code,{children:`CmsSessionManager`}),` và `,c.jsx(t.code,{children:`CmsUserItem`}),` để tạo mã phiên không minh bạch, xác thực phiên từ cookie hoặc token tường minh, gia hạn trượt (`,c.jsx(t.code,{children:`touch`}),`), liệt kê thiết bị đang hoạt động, đăng xuất một hoặc toàn bộ thiết bị và thu hồi phiên an toàn chống IDOR.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cấp phiên độc lập với mật khẩu`}),` — `,c.jsx(t.code,{children:`create(userItem)`}),` tạo phiên 256-bit không minh bạch và ghi cookie `,c.jsx(t.code,{children:`HttpOnly`}),` cho bất kỳ `,c.jsx(t.code,{children:`CmsUserItem`}),` hợp lệ nào (phù hợp cho đăng nhập mật khẩu, OAuth/SSO, Passkeys và 2FA).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Gia hạn trượt & kiểm soát ngưỡng`}),` — kéo dài `,c.jsx(t.code,{children:`expiresAt`}),` và làm mới cookie khi thời gian hoạt động đạt `,c.jsx(t.code,{children:`slidingRefreshThresholdMs`}),` (hỗ trợ `,c.jsx(t.code,{children:`0`}),` để gia hạn ở mọi yêu cầu), hoặc bỏ qua qua `,c.jsx(t.code,{children:`slidingExpiration: false`}),` / `,c.jsx(t.code,{children:`skipTouch: true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra trạng thái tài khoản`}),` — `,c.jsx(t.code,{children:`resolve()`}),` và `,c.jsx(t.code,{children:`authenticate()`}),` xác minh cả tính hợp lệ của phiên lẫn `,c.jsx(t.code,{children:`userItem.isActive()`}),`, từ chối ngay các tài khoản bị khóa hoặc tạm ngưng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý phiên chống IDOR`}),` — `,c.jsx(t.code,{children:`revokeSession(userId, sessionId)`}),` kiểm tra quyền sở hữu (`,c.jsx(t.code,{children:`notFound`}),` / `,c.jsx(t.code,{children:`forbidden`}),`), còn `,c.jsx(t.code,{children:`logoutAll(userId, excludeSessionId?)`}),` hỗ trợ đăng xuất khỏi mọi thiết bị với tùy chọn giữ lại phiên hiện tại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsAuthSession(
  cookie?: CmsAuthCookie,
  config?: CmsAuthSessionConfig,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookie: CmsAuthCookie = new CmsAuthCookie()`}),` — bộ vận chuyển cookie dùng để đọc, ghi và xóa token phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: CmsAuthSessionConfig = {}`}),` — cấu hình thời lượng phiên (`,c.jsx(t.code,{children:`sessionTtlMs`}),`, mặc định 7 ngày) và gia hạn trượt (`,c.jsx(t.code,{children:`slidingExpiration`}),`, `,c.jsx(t.code,{children:`slidingRefreshThresholdMs`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`tạo--xác-thực-phiên`,children:`Tạo & xác thực phiên`}),`
`,c.jsx(t.h4,{id:`create`,children:c.jsx(t.code,{children:`create`})}),`
`,c.jsxs(t.p,{children:[`Tạo mã phiên không minh bạch mới qua `,c.jsx(t.code,{children:`CmsAuthToken`}),`, lưu chuỗi băm SHA-256 vào `,c.jsx(t.code,{children:`CmsSessionItem`}),`, tùy chọn cập nhật `,c.jsx(t.code,{children:`userItem.lastLoginAt`}),`, ghi cookie qua `,c.jsx(t.code,{children:`CmsAuthCookie`}),` và trả về dữ liệu xác thực công khai.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`userItem: CmsUserItem`}),` — thực thể người dùng hợp lệ đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthSessionCreateOptions = {}`}),` — tùy chọn `,c.jsx(t.code,{children:`ipAddress`}),`, `,c.jsx(t.code,{children:`userAgent`}),`, `,c.jsx(t.code,{children:`metadata`}),` và cờ `,c.jsx(t.code,{children:`updateLastLogin`}),` (mặc định `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — mốc thời gian tham chiếu hiện tại.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsAuthLoginResult>`}),` — gồm `,c.jsx(t.code,{children:`user`}),`, `,c.jsx(t.code,{children:`session`}),` và dữ liệu JSON công khai `,c.jsx(t.code,{children:`data`}),` (không có `,c.jsx(t.code,{children:`tokenHash`}),` hay `,c.jsx(t.code,{children:`passwordHash`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthCookie, CmsAuthSession } from '@dxtmisha/cms-api'

const sessions = new CmsAuthSession(new CmsAuthCookie('cms_session'))
const result = await sessions.create(userItem, {
  ipAddress: '203.0.113.10',
  userAgent: 'Mozilla/5.0'
})
`})}),`
`,c.jsx(t.h4,{id:`resolve`,children:c.jsx(t.code,{children:`resolve`})}),`
`,c.jsxs(t.p,{children:[`Xác thực phiên đang hoạt động từ `,c.jsx(t.code,{children:`CmsAuthCookie`}),` hoặc `,c.jsx(t.code,{children:`options.token`}),`, trả về `,c.jsx(t.code,{children:`undefined`}),` nếu thiếu, hết hạn, bị thu hồi hoặc tài khoản không hoạt động. Tự động gia hạn trượt khi đủ điều kiện.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthResolveOptions = {}`}),` — tùy chọn ghi đè `,c.jsx(t.code,{children:`token`}),` tường minh và cờ `,c.jsx(t.code,{children:`skipTouch`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsAuthAuthenticateResult | undefined>`}),` — kết quả xác thực hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.h4,{id:`authenticate`,children:c.jsx(t.code,{children:`authenticate`})}),`
`,c.jsxs(t.p,{children:[`Tương tự `,c.jsx(t.code,{children:`resolve()`}),`, nhưng ném lỗi `,c.jsx(t.code,{children:`cms-auth:unauthorized`}),` qua `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` khi không tìm thấy phiên hợp lệ đang hoạt động.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthResolveOptions = {}`}),` — tùy chọn ghi đè `,c.jsx(t.code,{children:`token`}),` tường minh và cờ `,c.jsx(t.code,{children:`skipTouch`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsAuthAuthenticateResult>`}),` — gồm `,c.jsx(t.code,{children:`user`}),`, `,c.jsx(t.code,{children:`session`}),` và dữ liệu JSON công khai `,c.jsx(t.code,{children:`data`}),`.`]}),`
`,c.jsx(t.h3,{id:`thu-hồi--kiểm-tra`,children:`Thu hồi & kiểm tra`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCookie(): CmsAuthCookie`}),` — trả về thực thể `,c.jsx(t.code,{children:`CmsAuthCookie`}),` đang cấu hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getActiveSessions(userId: number, currentSessionId?: number): Promise<CmsSessionPublicItem[]>`}),` — liệt kê các phiên đang hoạt động của `,c.jsx(t.code,{children:`userId`}),` kèm cờ `,c.jsx(t.code,{children:`isCurrent`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logout(options?: CmsAuthResolveOptions): Promise<CmsAuthLogoutResult>`}),` — thu hồi phiên hiện tại (nếu đang hoạt động) và xóa cookie phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logoutAll(userId: number, excludeSessionId?: unknown): Promise<CmsAuthLogoutAllResult>`}),` — thu hồi toàn bộ phiên của `,c.jsx(t.code,{children:`userId`}),`, xóa cookie trừ khi giữ lại một `,c.jsx(t.code,{children:`excludeSessionId`}),` hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`revokeSession(userId: number, sessionId: number): Promise<boolean>`}),` — thu hồi phiên cụ thể thuộc `,c.jsx(t.code,{children:`userId`}),`, ném `,c.jsx(t.code,{children:`cms-auth:notFound`}),` hoặc `,c.jsx(t.code,{children:`cms-auth:forbidden`}),` nếu không khớp quyền sở hữu.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};