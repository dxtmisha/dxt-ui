import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsAuthMe - Người dùng đang đăng nhập`}),`
`,c.jsx(t.h1,{id:`apicmsauthme`,children:c.jsx(t.code,{children:`apiCmsAuthMe`})}),`
`,c.jsxs(t.p,{children:[`Xác thực người dùng Admin UI và phiên đang hoạt động hiện tại từ `,c.jsx(t.code,{children:`CookieStorage`}),` (hoặc ghi đè qua `,c.jsx(t.code,{children:`token`}),` tường minh) thông qua `,c.jsx(t.code,{children:`CmsAuth.authenticate()`}),`, gia hạn trượt nếu được bật và trả về `,c.jsx(t.code,{children:`CmsApiResponse`}),` chuẩn. Phiên thiếu, hết hạn, bị thu hồi hoặc tài khoản không hoạt động sẽ trả về `,c.jsx(t.code,{children:`{ status: 'error', code: 'unauthorized' }`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthResolveOptions = {}`}),` — Thiết lập phân giải và gia hạn phiên tùy chọn:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token?: string | null`}),` — Mã phiên không minh bạch tường minh tùy chọn (ưu tiên hơn `,c.jsx(t.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skipTouch?: boolean`}),` — Bỏ qua gia hạn trượt trong yêu cầu này (mặc định `,c.jsx(t.code,{children:`false`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsAuthSessionData>>`}),` — Kiểu hợp nhất phân biệt:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsAuthSessionData>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) chứa `,c.jsx(t.code,{children:`user`}),` (`,c.jsx(t.code,{children:`CmsUserJson`}),` kèm vai trò và không có `,c.jsx(t.code,{children:`passwordHash`}),`) và `,c.jsx(t.code,{children:`session`}),` (`,c.jsx(t.code,{children:`CmsSessionPublic`}),` không có `,c.jsx(t.code,{children:`tokenHash`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) với mã `,c.jsx(t.code,{children:`unauthorized`}),` khi chưa xác thực.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthMe } from '@dxtmisha/cms-api'

const result = await apiCmsAuthMe()

if (result.status === 'success') {
  console.log(result.data.user.email, result.data.user.roles)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};