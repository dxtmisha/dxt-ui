import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsAuthSession - Vòng đời phiên phía máy chủ`}),`
`,c.jsx(n.h1,{id:`lớp-cmsauthsession`,children:`Lớp CmsAuthSession`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsAuthSession`}),` là `,c.jsx(n.strong,{children:`trình quản lý vòng đời phiên phía máy chủ`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Lớp kết hợp `,c.jsx(n.code,{children:`CmsAuthCookie`}),`, `,c.jsx(n.code,{children:`CmsAuthToken`}),`, `,c.jsx(n.code,{children:`CmsSessionItem`}),`, `,c.jsx(n.code,{children:`CmsSessionManager`}),` và `,c.jsx(n.code,{children:`CmsUserItem`}),` để tạo mã phiên không minh bạch, xác thực phiên từ cookie hoặc token tường minh, gia hạn trượt (`,c.jsx(n.code,{children:`touch`}),`), liệt kê thiết bị đang hoạt động, đăng xuất một hoặc toàn bộ thiết bị và thu hồi phiên an toàn chống IDOR.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cấp phiên độc lập với mật khẩu`}),` — `,c.jsx(n.code,{children:`create(userItem)`}),` tạo phiên 256-bit không minh bạch và ghi cookie `,c.jsx(n.code,{children:`HttpOnly`}),` cho bất kỳ `,c.jsx(n.code,{children:`CmsUserItem`}),` hợp lệ nào (phù hợp cho đăng nhập mật khẩu, OAuth/SSO, Passkeys và 2FA).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gia hạn trượt & kiểm soát ngưỡng`}),` — kéo dài `,c.jsx(n.code,{children:`expiresAt`}),` và làm mới cookie khi thời gian hoạt động đạt `,c.jsx(n.code,{children:`slidingRefreshThresholdMs`}),` (hỗ trợ `,c.jsx(n.code,{children:`0`}),` để gia hạn ở mọi yêu cầu), hoặc bỏ qua qua `,c.jsx(n.code,{children:`slidingExpiration: false`}),` / `,c.jsx(n.code,{children:`skipTouch: true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra trạng thái tài khoản`}),` — `,c.jsx(n.code,{children:`resolve()`}),` và `,c.jsx(n.code,{children:`authenticate()`}),` xác minh cả tính hợp lệ của phiên lẫn `,c.jsx(n.code,{children:`userItem.isActive()`}),`, từ chối ngay các tài khoản bị khóa hoặc tạm ngưng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý phiên chống IDOR`}),` — `,c.jsx(n.code,{children:`revokeSession(userId, sessionId)`}),` kiểm tra quyền sở hữu (`,c.jsx(n.code,{children:`notFound`}),` / `,c.jsx(n.code,{children:`forbidden`}),`), còn `,c.jsx(n.code,{children:`logoutAll(userId, excludeSessionId?)`}),` hỗ trợ đăng xuất khỏi mọi thiết bị với tùy chọn giữ lại phiên hiện tại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsAuthSession(
  cookie?: CmsAuthCookie,
  config?: CmsAuthSessionConfig,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cookie: CmsAuthCookie = new CmsAuthCookie()`}),` — bộ vận chuyển cookie dùng để đọc, ghi và xóa token phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: CmsAuthSessionConfig = {}`}),` — cấu hình thời lượng phiên (`,c.jsx(n.code,{children:`sessionTtlMs`}),`, mặc định 7 ngày) và gia hạn trượt (`,c.jsx(n.code,{children:`slidingExpiration`}),`, `,c.jsx(n.code,{children:`slidingRefreshThresholdMs`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`tạo--xác-thực-phiên`,children:`Tạo & xác thực phiên`}),`
`,c.jsx(n.h4,{id:`create`,children:c.jsx(n.code,{children:`create`})}),`
`,c.jsxs(n.p,{children:[`Tạo mã phiên không minh bạch mới qua `,c.jsx(n.code,{children:`CmsAuthToken`}),`, lưu chuỗi băm SHA-256 vào `,c.jsx(n.code,{children:`CmsSessionItem`}),`, tùy chọn cập nhật `,c.jsx(n.code,{children:`userItem.lastLoginAt`}),`, ghi cookie qua `,c.jsx(n.code,{children:`CmsAuthCookie`}),` và trả về dữ liệu xác thực công khai.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`userItem: CmsUserItem`}),` — thực thể người dùng hợp lệ đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthSessionCreateOptions = {}`}),` — tùy chọn `,c.jsx(n.code,{children:`ipAddress`}),`, `,c.jsx(n.code,{children:`userAgent`}),`, `,c.jsx(n.code,{children:`metadata`}),` và cờ `,c.jsx(n.code,{children:`updateLastLogin`}),` (mặc định `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — mốc thời gian tham chiếu hiện tại.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthLoginResult>`}),` — gồm `,c.jsx(n.code,{children:`user`}),`, `,c.jsx(n.code,{children:`session`}),` và dữ liệu JSON công khai `,c.jsx(n.code,{children:`data`}),` (không có `,c.jsx(n.code,{children:`tokenHash`}),` hay `,c.jsx(n.code,{children:`passwordHash`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthCookie, CmsAuthSession } from '@dxtmisha/cms-api'

const sessions = new CmsAuthSession(new CmsAuthCookie('cms_session'))
const result = await sessions.create(userItem, {
  ipAddress: '203.0.113.10',
  userAgent: 'Mozilla/5.0'
})
`})}),`
`,c.jsx(n.h4,{id:`resolve`,children:c.jsx(n.code,{children:`resolve`})}),`
`,c.jsxs(n.p,{children:[`Xác thực phiên đang hoạt động từ `,c.jsx(n.code,{children:`CmsAuthCookie`}),` hoặc `,c.jsx(n.code,{children:`options.token`}),`, trả về `,c.jsx(n.code,{children:`undefined`}),` nếu thiếu, hết hạn, bị thu hồi hoặc tài khoản không hoạt động. Tự động gia hạn trượt khi đủ điều kiện.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthResolveOptions = {}`}),` — tùy chọn ghi đè `,c.jsx(n.code,{children:`token`}),` tường minh và cờ `,c.jsx(n.code,{children:`skipTouch`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthAuthenticateResult | undefined>`}),` — kết quả xác thực hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.h4,{id:`authenticate`,children:c.jsx(n.code,{children:`authenticate`})}),`
`,c.jsxs(n.p,{children:[`Tương tự `,c.jsx(n.code,{children:`resolve()`}),`, nhưng ném lỗi `,c.jsx(n.code,{children:`cms-auth:unauthorized`}),` qua `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` khi không tìm thấy phiên hợp lệ đang hoạt động.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthResolveOptions = {}`}),` — tùy chọn ghi đè `,c.jsx(n.code,{children:`token`}),` tường minh và cờ `,c.jsx(n.code,{children:`skipTouch`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthAuthenticateResult>`}),` — gồm `,c.jsx(n.code,{children:`user`}),`, `,c.jsx(n.code,{children:`session`}),` và dữ liệu JSON công khai `,c.jsx(n.code,{children:`data`}),`.`]}),`
`,c.jsx(n.h3,{id:`thu-hồi--kiểm-tra`,children:`Thu hồi & kiểm tra`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCookie(): CmsAuthCookie`}),` — trả về thực thể `,c.jsx(n.code,{children:`CmsAuthCookie`}),` đang cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getActiveSessions(userId: number, currentSessionId?: number): Promise<CmsSessionPublicItem[]>`}),` — liệt kê các phiên đang hoạt động của `,c.jsx(n.code,{children:`userId`}),` kèm cờ `,c.jsx(n.code,{children:`isCurrent`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logout(options?: CmsAuthResolveOptions): Promise<CmsAuthLogoutResult>`}),` — thu hồi phiên hiện tại (nếu đang hoạt động) và xóa cookie phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logoutAll(userId: number, excludeSessionId?: unknown): Promise<CmsAuthLogoutAllResult>`}),` — thu hồi toàn bộ phiên của `,c.jsx(n.code,{children:`userId`}),`, xóa cookie trừ khi giữ lại một `,c.jsx(n.code,{children:`excludeSessionId`}),` hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`revokeSession(userId: number, sessionId: number): Promise<boolean>`}),` — thu hồi phiên cụ thể thuộc `,c.jsx(n.code,{children:`userId`}),`, ném `,c.jsx(n.code,{children:`cms-auth:notFound`}),` hoặc `,c.jsx(n.code,{children:`cms-auth:forbidden`}),` nếu không khớp quyền sở hữu.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};