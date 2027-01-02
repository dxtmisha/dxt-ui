import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsAuthSessionRevoke - Thu hồi phiên cụ thể`}),`
`,c.jsx(t.h1,{id:`apicmsauthsessionrevoke`,children:c.jsx(t.code,{children:`apiCmsAuthSessionRevoke`})}),`
`,c.jsxs(t.p,{children:[`Xác thực người gọi (với `,c.jsx(t.code,{children:`skipTouch: true`}),`) và thu hồi một phiên cụ thể thuộc về người dùng đó qua `,c.jsx(t.code,{children:`CmsAuth.revokeSession()`}),`, kiểm tra quyền sở hữu để chống IDOR. Nếu người dùng tự thu hồi phiên hiện tại của chính mình, cookie phiên sẽ tự động bị xóa qua `,c.jsx(t.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsAuthSessionRevokeOptions`}),` — ID phiên mục tiêu và thiết lập phân giải tùy chọn:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionId: number`}),` — ID số nguyên dương của phiên cần thu hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token?: string | null`}),` — Mã phiên không minh bạch tường minh tùy chọn (ưu tiên hơn `,c.jsx(t.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skipTouch?: boolean`}),` — Tự động đặt thành `,c.jsx(t.code,{children:`true`}),` trước khi thu hồi.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<ApiCmsAuthSessionRevokeData>>`}),` — Kiểu hợp nhất phân biệt:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<ApiCmsAuthSessionRevokeData>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) với `,c.jsx(t.code,{children:`data.revoked`}),` là `,c.jsx(t.code,{children:`true`}),` nếu vừa thu hồi hoặc `,c.jsx(t.code,{children:`false`}),` nếu đã thu hồi trước đó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) với mã `,c.jsx(t.code,{children:`unauthorized`}),`, `,c.jsx(t.code,{children:`invalidId`}),`, `,c.jsx(t.code,{children:`notFound`}),` hoặc `,c.jsx(t.code,{children:`forbidden`}),` (truy cập trái phép IDOR).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthSessionRevoke } from '@dxtmisha/cms-api'

const result = await apiCmsAuthSessionRevoke({ sessionId: 56 })

if (result.status === 'success') {
  console.log(result.data.revoked)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};