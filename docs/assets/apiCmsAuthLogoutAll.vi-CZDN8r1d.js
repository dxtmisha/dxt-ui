import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsAuthLogoutAll - Đăng xuất khỏi mọi thiết bị`}),`
`,c.jsx(n.h1,{id:`apicmsauthlogoutall`,children:c.jsx(n.code,{children:`apiCmsAuthLogoutAll`})}),`
`,c.jsxs(n.p,{children:[`Xác thực người gọi (với `,c.jsx(n.code,{children:`skipTouch: true`}),`) và thu hồi toàn bộ phiên đang hoạt động của người dùng đó qua `,c.jsx(n.code,{children:`CmsAuth.logoutAll()`}),`. Khi `,c.jsx(n.code,{children:`keepCurrent`}),` là `,c.jsx(n.code,{children:`true`}),`, phiên hiện tại và cookie của nó được giữ lại trong khi mọi thiết bị khác bị đăng xuất; ngược lại toàn bộ phiên bị thu hồi và cookie bị xóa.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsAuthLogoutAllOptions = {}`}),` — Thiết lập phân giải phiên và cờ giữ phiên:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keepCurrent?: boolean`}),` — Có giữ lại phiên hiện tại của người gọi hay không (mặc định `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token?: string | null`}),` — Mã phiên không minh bạch tường minh tùy chọn (ưu tiên hơn `,c.jsx(n.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skipTouch?: boolean`}),` — Tự động đặt thành `,c.jsx(n.code,{children:`true`}),` trước khi thu hồi.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`authConfig?: CmsAuthConfig`}),` — Ghi đè cấu hình `,c.jsx(n.code,{children:`CmsAuth`}),` tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<ApiCmsAuthLogoutAllData>>`}),` — Kiểu hợp nhất phân biệt:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<ApiCmsAuthLogoutAllData>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) chứa `,c.jsx(n.code,{children:`revokedCount: number`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) với mã `,c.jsx(n.code,{children:`unauthorized`}),` nếu chưa xác thực hoặc lỗi CSDL.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsAuthLogoutAll } from '@dxtmisha/cms-api'

// Đăng xuất khỏi mọi thiết bị khác nhưng giữ nguyên trình duyệt hiện tại
const result = await apiCmsAuthLogoutAll({ keepCurrent: true })

if (result.status === 'success') {
  console.log(result.data.revokedCount)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};