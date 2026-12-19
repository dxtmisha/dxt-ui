import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsAuthLogout - Đăng xuất phiên hiện tại`}),`
`,c.jsx(n.h1,{id:`apicmsauthlogout`,children:c.jsx(n.code,{children:`apiCmsAuthLogout`})}),`
`,c.jsxs(n.p,{children:[`Thu hồi phiên phía máy chủ hiện tại của người dùng được lấy từ `,c.jsx(n.code,{children:`CookieStorage`}),` (hoặc ghi đè qua `,c.jsx(n.code,{children:`token`}),` tường minh), xóa cookie phiên (`,c.jsx(n.code,{children:`Max-Age=-1`}),`) và trả về `,c.jsx(n.code,{children:`CmsApiResponse`}),` chuẩn. Nếu không có phiên hoạt động hoặc phiên đã bị thu hồi trước đó, cookie vẫn được xóa và trả về `,c.jsx(n.code,{children:`{ revoked: false }`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthResolveOptions = {}`}),` — Thiết lập phân giải phiên tùy chọn:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token?: string | null`}),` — Mã phiên không minh bạch tường minh tùy chọn (ưu tiên hơn `,c.jsx(n.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skipTouch?: boolean`}),` — Cờ tùy chọn (không dùng khi đăng xuất).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`authConfig?: CmsAuthConfig`}),` — Ghi đè cấu hình `,c.jsx(n.code,{children:`CmsAuth`}),` tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<ApiCmsAuthLogoutData>>`}),` — Kiểu hợp nhất phân biệt:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<ApiCmsAuthLogoutData>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) với `,c.jsx(n.code,{children:`data.revoked`}),` là `,c.jsx(n.code,{children:`true`}),` nếu đã thu hồi phiên đang hoạt động, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) nếu xảy ra lỗi CSDL bất ngờ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsAuthLogout } from '@dxtmisha/cms-api'

const result = await apiCmsAuthLogout()

if (result.status === 'success') {
  console.log(result.data.revoked)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};