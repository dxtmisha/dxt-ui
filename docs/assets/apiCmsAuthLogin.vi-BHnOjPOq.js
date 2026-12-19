import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsAuthLogin - Đăng nhập Admin UI`}),`
`,c.jsx(n.h1,{id:`apicmsauthlogin`,children:c.jsx(n.code,{children:`apiCmsAuthLogin`})}),`
`,c.jsxs(n.p,{children:[`Xác thực người dùng Admin UI bằng email hoặc tên đăng nhập và mật khẩu qua `,c.jsx(n.code,{children:`CmsAuth.login()`}),`, tạo phiên phía máy chủ lưu chuỗi băm SHA-256 trong PostgreSQL, ghi cookie phiên `,c.jsx(n.code,{children:`HttpOnly`}),` thông qua `,c.jsx(n.code,{children:`CookieStorage`}),` và bọc dữ liệu công khai trong `,c.jsx(n.code,{children:`CmsApiResponse`}),` chuẩn. Giới hạn tần suất (`,c.jsx(n.code,{children:`rateLimited`}),`), sai thông tin (`,c.jsx(n.code,{children:`invalidCredentials`}),`) và tài khoản không hoạt động (`,c.jsx(n.code,{children:`accountInactive`}),`) được tự động chuyển thành `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthLoginOptions`}),` — Thông tin đăng nhập và siêu dữ liệu tùy chọn:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`identifier: string`}),` — Địa chỉ email hoặc tên đăng nhập của người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password: string`}),` — Mật khẩu dạng văn bản thuần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ipAddress?: string | null`}),` — Địa chỉ IP máy khách tùy chọn cho giới hạn tần suất và nhật ký phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`userAgent?: string | null`}),` — Chuỗi User-Agent tùy chọn để theo dõi thiết bị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata?: Record<string, unknown>`}),` — Siêu dữ liệu tùy chỉnh lưu cùng bản ghi phiên.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`authConfig?: CmsAuthConfig`}),` — Ghi đè cấu hình `,c.jsx(n.code,{children:`CmsAuth`}),` tùy chọn, hợp nhất với mặc định từ `,c.jsx(n.code,{children:`CmsAuth.init()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsAuthSessionData>>`}),` — Kiểu hợp nhất phân biệt:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsAuthSessionData>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) chứa `,c.jsx(n.code,{children:`user`}),` (`,c.jsx(n.code,{children:`CmsUserJson`}),` không có `,c.jsx(n.code,{children:`passwordHash`}),`) và `,c.jsx(n.code,{children:`session`}),` (`,c.jsx(n.code,{children:`CmsSessionPublic`}),` không có `,c.jsx(n.code,{children:`tokenHash`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) khi sai thông tin, bị giới hạn, tài khoản bị khóa hoặc lỗi lưu CSDL.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsAuthLogin } from '@dxtmisha/cms-api'

const result = await apiCmsAuthLogin({
  identifier: 'admin@example.com',
  password: 'StrongPassword123!',
  ipAddress: '203.0.113.10',
  userAgent: 'Mozilla/5.0'
})

if (result.status === 'success') {
  console.log(result.data.user.email, result.data.session.expiresAt)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};