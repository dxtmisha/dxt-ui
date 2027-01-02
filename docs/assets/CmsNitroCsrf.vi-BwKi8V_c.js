import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-nitro/Classes/CmsNitroCsrf - Lớp bảo vệ CSRF cho Nitro`}),`
`,c.jsxs(t.h1,{id:`lớp-cmsnitrocsrf`,children:[`Lớp `,c.jsx(t.code,{children:`CmsNitroCsrf`})]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsNitroCsrf`}),` là bộ `,c.jsx(t.strong,{children:`bảo vệ bảo mật HTTP (Security Guard)`}),` dạng tĩnh trong `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro`}),`, bảo vệ các endpoint thay đổi trạng thái của Nitro / H3 (`,c.jsx(t.code,{children:`POST`}),`, `,c.jsx(t.code,{children:`PUT`}),`, `,c.jsx(t.code,{children:`PATCH`}),`, `,c.jsx(t.code,{children:`DELETE`}),`) bằng cách xác thực các header `,c.jsx(t.code,{children:`Origin`}),`, `,c.jsx(t.code,{children:`Referer`}),` và `,c.jsx(t.code,{children:`Sec-Fetch-Site`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bỏ qua phương thức an toàn`}),` — tự động cho phép các phương thức chỉ đọc (`,c.jsx(t.code,{children:`GET`}),`, `,c.jsx(t.code,{children:`HEAD`}),`, `,c.jsx(t.code,{children:`OPTIONS`}),`) qua `,c.jsx(t.code,{children:`isSafeMethod()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác thực nguồn linh hoạt`}),` — đối chiếu origin của yêu cầu với danh sách cho phép `,c.jsx(t.code,{children:`allowedOrigins`}),` hoặc header `,c.jsx(t.code,{children:`X-Forwarded-Host`}),` / `,c.jsx(t.code,{children:`Host`}),` đích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ qua metadata trình duyệt`}),` — chặn yêu cầu có `,c.jsx(t.code,{children:`Sec-Fetch-Site: cross-site`}),` khi được bật và từ chối schema không phải HTTP hoặc origin `,c.jsx(t.code,{children:`'null'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lọc theo đường dẫn`}),` — mặc định bảo vệ các đường dẫn `,c.jsx(t.code,{children:`/api`}),` và hỗ trợ quy tắc `,c.jsx(t.code,{children:`includePaths`}),` (`,c.jsx(t.code,{children:`[]`}),` cho mọi đường dẫn) và `,c.jsx(t.code,{children:`excludePaths`}),` bằng tiền tố chuỗi (chuẩn hóa dấu `,c.jsx(t.code,{children:`/`}),` cuối) hoặc `,c.jsx(t.code,{children:`RegExp`}),` (đặt lại `,c.jsx(t.code,{children:`lastIndex`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lỗi chuẩn hóa`}),` — ghi nhận vi phạm vào `,c.jsx(t.code,{children:`ErrorCenter`}),` theo nhóm `,c.jsx(t.code,{children:`CMS_NITRO_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-nitro'`}),`) và ném ra HTTP `,c.jsx(t.code,{children:`403`}),` `,c.jsx(t.code,{children:`HTTPError`}),` tương thích `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`phương-thức-xác-thực`,children:`Phương thức xác thực`}),`
`,c.jsx(t.h4,{id:`cmsnitrocsrfissafemethod`,children:c.jsx(t.code,{children:`CmsNitroCsrf.isSafeMethod`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem phương thức HTTP có an toàn (chỉ đọc) và được miễn kiểm tra CSRF hay không.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: string`}),` — Phương thức HTTP của yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` cho `,c.jsx(t.code,{children:`GET`}),`, `,c.jsx(t.code,{children:`HEAD`}),` hoặc `,c.jsx(t.code,{children:`OPTIONS`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

CmsNitroCsrf.isSafeMethod('get') // true
CmsNitroCsrf.isSafeMethod('POST') // false
`})}),`
`,c.jsx(t.h4,{id:`cmsnitrocsrfisvalid`,children:c.jsx(t.code,{children:`CmsNitroCsrf.isValid`})}),`
`,c.jsxs(t.p,{children:[`Đánh giá xem `,c.jsx(t.code,{children:`HTTPEvent`}),` của Nitro hoặc `,c.jsx(t.code,{children:`Request`}),` có vượt qua kiểm tra CSRF mà không ném lỗi hay không.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: HTTPEvent | Request`}),` — Sự kiện Nitro / H3 hoặc Web `,c.jsx(t.code,{children:`Request`}),` đến.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroCsrfOptions`}),` — Quy tắc kiểm tra CSRF tùy chọn (`,c.jsx(t.code,{children:`allowedOrigins`}),`, `,c.jsx(t.code,{children:`allowSameHost`}),`, `,c.jsx(t.code,{children:`checkSecFetchSite`}),`, `,c.jsx(t.code,{children:`includePaths`}),`, `,c.jsx(t.code,{children:`excludePaths`}),`, `,c.jsx(t.code,{children:`message`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu phương thức an toàn, đường dẫn được loại trừ hoặc đến từ nguồn tin cậy.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

const allowed = CmsNitroCsrf.isValid(event, {
  allowedOrigins: ['https://admin.example.com'],
  excludePaths: ['/api/webhooks']
})
`})}),`
`,c.jsx(t.h4,{id:`cmsnitrocsrfverify`,children:c.jsx(t.code,{children:`CmsNitroCsrf.verify`})}),`
`,c.jsxs(t.p,{children:[`Thực thi kiểm tra CSRF nghiêm ngặt trên `,c.jsx(t.code,{children:`HTTPEvent`}),` của Nitro hoặc `,c.jsx(t.code,{children:`Request`}),`. Ghi lỗi vào `,c.jsx(t.code,{children:`ErrorCenter`}),` và ném ra HTTP `,c.jsx(t.code,{children:`403 Forbidden`}),` `,c.jsx(t.code,{children:`HTTPError`}),` khi không hợp lệ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: HTTPEvent | Request`}),` — Sự kiện Nitro / H3 hoặc Web `,c.jsx(t.code,{children:`Request`}),` đến.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroCsrfOptions`}),` — Quy tắc kiểm tra CSRF tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

CmsNitroCsrf.verify(event, {
  includePaths: ['/api/cms'],
  message: 'Cross-origin request denied'
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};