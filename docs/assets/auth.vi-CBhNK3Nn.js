import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/3. Xác thực & Phiên làm việc`}),`
`,c.jsx(t.h1,{id:`xác-thực--phiên-làm-việc`,children:`Xác thực & Phiên làm việc`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` cung cấp hệ thống xác thực phiên phía máy chủ hoàn chỉnh cho Admin UI, độc lập với framework HTTP.`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc`,children:`Kiến trúc`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuth`})}),`: Bộ điều phối chính mở rộng `,c.jsx(t.code,{children:`CmsAuthSession`}),` với bước xác minh thông tin đăng nhập và cấu hình toàn cục (`,c.jsx(t.code,{children:`CmsAuth.init()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuthSession`})}),`: Tạo phiên, gia hạn trượt (sliding expiration), xác định phiên, liệt kê thiết bị đang hoạt động và thu hồi phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuthCredentials`})}),`: Xác minh email/username + mật khẩu qua `,c.jsx(t.code,{children:`CmsPassword`}),` kèm cơ chế chống dò mật khẩu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuthRateLimiter`})}),`: Theo dõi số lần đăng nhập thất bại và khóa tạm thời qua `,c.jsx(t.code,{children:`CmsStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuthToken`})}),`: Tạo mã phiên 256-bit và chỉ lưu giá trị băm SHA-256 trong PostgreSQL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuthCookie`})}),`: Đọc, ghi và xóa cookie `,c.jsx(t.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` thông qua `,c.jsx(t.code,{children:`CookieStorage`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-hàm-api-dựng-sẵn`,children:`Các hàm API dựng sẵn`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthLogin`}),` — xác thực thông tin đăng nhập, tạo phiên và ghi cookie phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthMe`}),` — xác định người dùng và phiên hiện tại từ cookie hoặc token truyền vào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthLogout`}),` — thu hồi phiên hiện tại và xóa cookie.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthLogoutAll`}),` — thu hồi toàn bộ phiên đang hoạt động của người dùng (hỗ trợ `,c.jsx(t.code,{children:`keepCurrent`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthSessionList`}),` — liệt kê các phiên đang hoạt động của người dùng (kèm cờ `,c.jsx(t.code,{children:`isCurrent`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthSessionRevoke`}),` — thu hồi một phiên cụ thể thuộc quyền sở hữu của người dùng hiện tại.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { apiCmsAuthLogin, apiCmsAuthMe, apiCmsAuthLogout } from '@dxtmisha/cms-api'

const loginResponse = await apiCmsAuthLogin({
  identifier: 'admin@example.com',
  password: 'secret'
})

const meResponse = await apiCmsAuthMe()
await apiCmsAuthLogout()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};