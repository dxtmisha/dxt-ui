import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsAuthSessionRevoke - Thu hồi phiên cụ thể`}),`
`,c.jsx(n.h1,{id:`apicmsauthsessionrevoke`,children:c.jsx(n.code,{children:`apiCmsAuthSessionRevoke`})}),`
`,c.jsxs(n.p,{children:[`Xác thực người gọi (với `,c.jsx(n.code,{children:`skipTouch: true`}),`) và thu hồi một phiên cụ thể thuộc về người dùng đó qua `,c.jsx(n.code,{children:`CmsAuth.revokeSession()`}),`, kiểm tra quyền sở hữu để chống IDOR. Nếu người dùng tự thu hồi phiên hiện tại của chính mình, cookie phiên sẽ tự động bị xóa qua `,c.jsx(n.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsAuthSessionRevokeOptions`}),` — ID phiên mục tiêu và thiết lập phân giải tùy chọn:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionId: number`}),` — ID số nguyên dương của phiên cần thu hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token?: string | null`}),` — Mã phiên không minh bạch tường minh tùy chọn (ưu tiên hơn `,c.jsx(n.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skipTouch?: boolean`}),` — Tự động đặt thành `,c.jsx(n.code,{children:`true`}),` trước khi thu hồi.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`authConfig?: CmsAuthConfig`}),` — Ghi đè cấu hình `,c.jsx(n.code,{children:`CmsAuth`}),` tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<ApiCmsAuthSessionRevokeData>>`}),` — Kiểu hợp nhất phân biệt:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<ApiCmsAuthSessionRevokeData>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) với `,c.jsx(n.code,{children:`data.revoked`}),` là `,c.jsx(n.code,{children:`true`}),` nếu vừa thu hồi hoặc `,c.jsx(n.code,{children:`false`}),` nếu đã thu hồi trước đó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) với mã `,c.jsx(n.code,{children:`unauthorized`}),`, `,c.jsx(n.code,{children:`invalidId`}),`, `,c.jsx(n.code,{children:`notFound`}),` hoặc `,c.jsx(n.code,{children:`forbidden`}),` (truy cập trái phép IDOR).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsAuthSessionRevoke } from '@dxtmisha/cms-api'

const result = await apiCmsAuthSessionRevoke({ sessionId: 56 })

if (result.status === 'success') {
  console.log(result.data.revoked)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};