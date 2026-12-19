import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsAuthMe - Người dùng đang đăng nhập`}),`
`,c.jsx(n.h1,{id:`apicmsauthme`,children:c.jsx(n.code,{children:`apiCmsAuthMe`})}),`
`,c.jsxs(n.p,{children:[`Xác thực người dùng Admin UI và phiên đang hoạt động hiện tại từ `,c.jsx(n.code,{children:`CookieStorage`}),` (hoặc ghi đè qua `,c.jsx(n.code,{children:`token`}),` tường minh) thông qua `,c.jsx(n.code,{children:`CmsAuth.authenticate()`}),`, gia hạn trượt nếu được bật và trả về `,c.jsx(n.code,{children:`CmsApiResponse`}),` chuẩn. Phiên thiếu, hết hạn, bị thu hồi hoặc tài khoản không hoạt động sẽ trả về `,c.jsx(n.code,{children:`{ status: 'error', code: 'unauthorized' }`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthResolveOptions = {}`}),` — Thiết lập phân giải và gia hạn phiên tùy chọn:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token?: string | null`}),` — Mã phiên không minh bạch tường minh tùy chọn (ưu tiên hơn `,c.jsx(n.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skipTouch?: boolean`}),` — Bỏ qua gia hạn trượt trong yêu cầu này (mặc định `,c.jsx(n.code,{children:`false`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`authConfig?: CmsAuthConfig`}),` — Ghi đè cấu hình `,c.jsx(n.code,{children:`CmsAuth`}),` tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsAuthSessionData>>`}),` — Kiểu hợp nhất phân biệt:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsAuthSessionData>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) chứa `,c.jsx(n.code,{children:`user`}),` (`,c.jsx(n.code,{children:`CmsUserJson`}),` kèm vai trò và không có `,c.jsx(n.code,{children:`passwordHash`}),`) và `,c.jsx(n.code,{children:`session`}),` (`,c.jsx(n.code,{children:`CmsSessionPublic`}),` không có `,c.jsx(n.code,{children:`tokenHash`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) với mã `,c.jsx(n.code,{children:`unauthorized`}),` khi chưa xác thực.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsAuthMe } from '@dxtmisha/cms-api'

const result = await apiCmsAuthMe()

if (result.status === 'success') {
  console.log(result.data.user.email, result.data.user.roles)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};