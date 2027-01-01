import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsAuthLogin - Đăng nhập Admin UI`}),`
`,c.jsx(t.h1,{id:`apicmsauthlogin`,children:c.jsx(t.code,{children:`apiCmsAuthLogin`})}),`
`,c.jsxs(t.p,{children:[`Xác thực người dùng Admin UI bằng email hoặc tên đăng nhập và mật khẩu qua `,c.jsx(t.code,{children:`CmsAuth.login()`}),`, tạo phiên phía máy chủ lưu chuỗi băm SHA-256 trong PostgreSQL, ghi cookie phiên `,c.jsx(t.code,{children:`HttpOnly`}),` thông qua `,c.jsx(t.code,{children:`CookieStorage`}),` và bọc dữ liệu công khai trong `,c.jsx(t.code,{children:`CmsApiResponse`}),` chuẩn. Giới hạn tần suất (`,c.jsx(t.code,{children:`rateLimited`}),`), sai thông tin (`,c.jsx(t.code,{children:`invalidCredentials`}),`) và tài khoản không hoạt động (`,c.jsx(t.code,{children:`accountInactive`}),`) được tự động chuyển thành `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthLoginOptions`}),` — Thông tin đăng nhập và siêu dữ liệu tùy chọn:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`identifier: string`}),` — Địa chỉ email hoặc tên đăng nhập của người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password: string`}),` — Mật khẩu dạng văn bản thuần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ipAddress?: string | null`}),` — Địa chỉ IP máy khách tùy chọn cho giới hạn tần suất và nhật ký phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`userAgent?: string | null`}),` — Chuỗi User-Agent tùy chọn để theo dõi thiết bị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata?: Record<string, unknown>`}),` — Siêu dữ liệu tùy chỉnh lưu cùng bản ghi phiên.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsAuthSessionData>>`}),` — Kiểu hợp nhất phân biệt:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsAuthSessionData>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) chứa `,c.jsx(t.code,{children:`user`}),` (`,c.jsx(t.code,{children:`CmsUserJson`}),` không có `,c.jsx(t.code,{children:`passwordHash`}),`) và `,c.jsx(t.code,{children:`session`}),` (`,c.jsx(t.code,{children:`CmsSessionPublic`}),` không có `,c.jsx(t.code,{children:`tokenHash`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) khi sai thông tin, bị giới hạn, tài khoản bị khóa hoặc lỗi lưu CSDL.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthLogin } from '@dxtmisha/cms-api'

const result = await apiCmsAuthLogin({
  identifier: 'admin@example.com',
  password: 'StrongPassword123!',
  ipAddress: '203.0.113.10',
  userAgent: 'Mozilla/5.0'
})

if (result.status === 'success') {
  console.log(result.data.user.email, result.data.session.expiresAt)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};