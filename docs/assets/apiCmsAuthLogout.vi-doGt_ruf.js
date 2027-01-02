import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsAuthLogout - Đăng xuất phiên hiện tại`}),`
`,c.jsx(t.h1,{id:`apicmsauthlogout`,children:c.jsx(t.code,{children:`apiCmsAuthLogout`})}),`
`,c.jsxs(t.p,{children:[`Thu hồi phiên phía máy chủ hiện tại của người dùng được lấy từ `,c.jsx(t.code,{children:`CookieStorage`}),` (hoặc ghi đè qua `,c.jsx(t.code,{children:`token`}),` tường minh), xóa cookie phiên (`,c.jsx(t.code,{children:`Max-Age=-1`}),`) và trả về `,c.jsx(t.code,{children:`CmsApiResponse`}),` chuẩn. Nếu không có phiên hoạt động hoặc phiên đã bị thu hồi trước đó, cookie vẫn được xóa và trả về `,c.jsx(t.code,{children:`{ revoked: false }`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthResolveOptions = {}`}),` — Thiết lập phân giải phiên tùy chọn:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token?: string | null`}),` — Mã phiên không minh bạch tường minh tùy chọn (ưu tiên hơn `,c.jsx(t.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skipTouch?: boolean`}),` — Cờ tùy chọn (không dùng khi đăng xuất).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<ApiCmsAuthLogoutData>>`}),` — Kiểu hợp nhất phân biệt:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<ApiCmsAuthLogoutData>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) với `,c.jsx(t.code,{children:`data.revoked`}),` là `,c.jsx(t.code,{children:`true`}),` nếu đã thu hồi phiên đang hoạt động, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) nếu xảy ra lỗi CSDL bất ngờ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthLogout } from '@dxtmisha/cms-api'

const result = await apiCmsAuthLogout()

if (result.status === 'success') {
  console.log(result.data.revoked)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};