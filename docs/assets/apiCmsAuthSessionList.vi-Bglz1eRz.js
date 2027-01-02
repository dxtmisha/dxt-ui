import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsAuthSessionList - Danh sách phiên hoạt động`}),`
`,c.jsx(t.h1,{id:`apicmsauthsessionlist`,children:c.jsx(t.code,{children:`apiCmsAuthSessionList`})}),`
`,c.jsxs(t.p,{children:[`Xác thực người gọi qua `,c.jsx(t.code,{children:`CmsAuth.authenticate()`}),` và trả về danh sách các phiên công khai đang hoạt động (chưa bị thu hồi và chưa hết hạn) của người dùng đó qua `,c.jsx(t.code,{children:`CmsAuth.getActiveSessions()`}),`. Mỗi mục đều loại bỏ `,c.jsx(t.code,{children:`tokenHash`}),` và đánh dấu phiên hiện tại của người gọi bằng `,c.jsx(t.code,{children:`isCurrent: true`}),`.`]}),`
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
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsSessionPublicItem[]>>`}),` — Kiểu hợp nhất phân biệt:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsSessionPublicItem[]>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) chứa danh sách phiên công khai đang hoạt động kèm `,c.jsx(t.code,{children:`isCurrent: boolean`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) với mã `,c.jsx(t.code,{children:`unauthorized`}),` nếu chưa xác thực.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthSessionList } from '@dxtmisha/cms-api'

const result = await apiCmsAuthSessionList()

if (result.status === 'success') {
  console.log(result.data.map(item => ({ id: item.id, isCurrent: item.isCurrent })))
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};