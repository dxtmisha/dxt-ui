import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/3. Xác thực & Phiên làm việc`}),`
`,c.jsx(n.h1,{id:`xác-thực--phiên-làm-việc`,children:`Xác thực & Phiên làm việc`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` cung cấp hệ thống xác thực phiên phía máy chủ hoàn chỉnh cho Admin UI, độc lập với framework HTTP.`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc`,children:`Kiến trúc`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuth`})}),`: Bộ điều phối chính mở rộng `,c.jsx(n.code,{children:`CmsAuthSession`}),` với bước xác minh thông tin đăng nhập và cấu hình toàn cục (`,c.jsx(n.code,{children:`CmsAuth.init()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuthSession`})}),`: Tạo phiên, gia hạn trượt (sliding expiration), xác định phiên, liệt kê thiết bị đang hoạt động và thu hồi phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuthCredentials`})}),`: Xác minh email/username + mật khẩu qua `,c.jsx(n.code,{children:`CmsPassword`}),` kèm cơ chế chống dò mật khẩu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuthRateLimiter`})}),`: Theo dõi số lần đăng nhập thất bại và khóa tạm thời qua `,c.jsx(n.code,{children:`CmsStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuthToken`})}),`: Tạo mã phiên 256-bit và chỉ lưu giá trị băm SHA-256 trong PostgreSQL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuthCookie`})}),`: Đọc, ghi và xóa cookie `,c.jsx(n.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` thông qua `,c.jsx(n.code,{children:`CookieStorage`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-hàm-api-dựng-sẵn`,children:`Các hàm API dựng sẵn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthLogin`}),` — xác thực thông tin đăng nhập, tạo phiên và ghi cookie phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthMe`}),` — xác định người dùng và phiên hiện tại từ cookie hoặc token truyền vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthLogout`}),` — thu hồi phiên hiện tại và xóa cookie.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthLogoutAll`}),` — thu hồi toàn bộ phiên đang hoạt động của người dùng (hỗ trợ `,c.jsx(n.code,{children:`keepCurrent`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthSessionList`}),` — liệt kê các phiên đang hoạt động của người dùng (kèm cờ `,c.jsx(n.code,{children:`isCurrent`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthSessionRevoke`}),` — thu hồi một phiên cụ thể thuộc quyền sở hữu của người dùng hiện tại.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { apiCmsAuthLogin, apiCmsAuthMe, apiCmsAuthLogout } from '@dxtmisha/cms-api'

const loginResponse = await apiCmsAuthLogin({
  identifier: 'admin@example.com',
  password: 'secret'
})

const meResponse = await apiCmsAuthMe()
await apiCmsAuthLogout()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};