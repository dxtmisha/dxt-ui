import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsAuthLogoutAll - Đăng xuất khỏi mọi thiết bị`}),`
`,c.jsx(t.h1,{id:`apicmsauthlogoutall`,children:c.jsx(t.code,{children:`apiCmsAuthLogoutAll`})}),`
`,c.jsxs(t.p,{children:[`Xác thực người gọi (với `,c.jsx(t.code,{children:`skipTouch: true`}),`) và thu hồi toàn bộ phiên đang hoạt động của người dùng đó qua `,c.jsx(t.code,{children:`CmsAuth.logoutAll()`}),`. Khi `,c.jsx(t.code,{children:`keepCurrent`}),` là `,c.jsx(t.code,{children:`true`}),`, phiên hiện tại và cookie của nó được giữ lại trong khi mọi thiết bị khác bị đăng xuất; ngược lại toàn bộ phiên bị thu hồi và cookie bị xóa.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsAuthLogoutAllOptions = {}`}),` — Thiết lập phân giải phiên và cờ giữ phiên:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keepCurrent?: boolean`}),` — Có giữ lại phiên hiện tại của người gọi hay không (mặc định `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token?: string | null`}),` — Mã phiên không minh bạch tường minh tùy chọn (ưu tiên hơn `,c.jsx(t.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skipTouch?: boolean`}),` — Tự động đặt thành `,c.jsx(t.code,{children:`true`}),` trước khi thu hồi.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<ApiCmsAuthLogoutAllData>>`}),` — Kiểu hợp nhất phân biệt:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<ApiCmsAuthLogoutAllData>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) chứa `,c.jsx(t.code,{children:`revokedCount: number`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) với mã `,c.jsx(t.code,{children:`unauthorized`}),` nếu chưa xác thực hoặc lỗi CSDL.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthLogoutAll } from '@dxtmisha/cms-api'

// Đăng xuất khỏi mọi thiết bị khác nhưng giữ nguyên trình duyệt hiện tại
const result = await apiCmsAuthLogoutAll({ keepCurrent: true })

if (result.status === 'success') {
  console.log(result.data.revokedCount)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};