import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-nitro/Classes/CmsNitroCsrf - Lớp bảo vệ CSRF cho Nitro`}),`
`,c.jsxs(n.h1,{id:`lớp-cmsnitrocsrf`,children:[`Lớp `,c.jsx(n.code,{children:`CmsNitroCsrf`})]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsNitroCsrf`}),` là bộ `,c.jsx(n.strong,{children:`bảo vệ bảo mật HTTP (Security Guard)`}),` dạng tĩnh trong `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro`}),`, bảo vệ các endpoint thay đổi trạng thái của Nitro / H3 (`,c.jsx(n.code,{children:`POST`}),`, `,c.jsx(n.code,{children:`PUT`}),`, `,c.jsx(n.code,{children:`PATCH`}),`, `,c.jsx(n.code,{children:`DELETE`}),`) bằng cách xác thực các header `,c.jsx(n.code,{children:`Origin`}),`, `,c.jsx(n.code,{children:`Referer`}),` và `,c.jsx(n.code,{children:`Sec-Fetch-Site`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bỏ qua phương thức an toàn`}),` — tự động cho phép các phương thức chỉ đọc (`,c.jsx(n.code,{children:`GET`}),`, `,c.jsx(n.code,{children:`HEAD`}),`, `,c.jsx(n.code,{children:`OPTIONS`}),`) qua `,c.jsx(n.code,{children:`isSafeMethod()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác thực nguồn linh hoạt`}),` — đối chiếu origin của yêu cầu với danh sách cho phép `,c.jsx(n.code,{children:`allowedOrigins`}),` hoặc header `,c.jsx(n.code,{children:`X-Forwarded-Host`}),` / `,c.jsx(n.code,{children:`Host`}),` đích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ qua metadata trình duyệt`}),` — chặn yêu cầu có `,c.jsx(n.code,{children:`Sec-Fetch-Site: cross-site`}),` khi được bật và từ chối schema không phải HTTP hoặc origin `,c.jsx(n.code,{children:`'null'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lọc theo đường dẫn`}),` — mặc định bảo vệ các đường dẫn `,c.jsx(n.code,{children:`/api`}),` và hỗ trợ quy tắc `,c.jsx(n.code,{children:`includePaths`}),` (`,c.jsx(n.code,{children:`[]`}),` cho mọi đường dẫn) và `,c.jsx(n.code,{children:`excludePaths`}),` bằng tiền tố chuỗi (chuẩn hóa dấu `,c.jsx(n.code,{children:`/`}),` cuối) hoặc `,c.jsx(n.code,{children:`RegExp`}),` (đặt lại `,c.jsx(n.code,{children:`lastIndex`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lỗi chuẩn hóa`}),` — ghi nhận vi phạm vào `,c.jsx(n.code,{children:`ErrorCenter`}),` theo nhóm `,c.jsx(n.code,{children:`CMS_NITRO_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-nitro'`}),`) và ném ra HTTP `,c.jsx(n.code,{children:`403`}),` `,c.jsx(n.code,{children:`HTTPError`}),` tương thích `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`phương-thức-xác-thực`,children:`Phương thức xác thực`}),`
`,c.jsx(n.h4,{id:`cmsnitrocsrfissafemethod`,children:c.jsx(n.code,{children:`CmsNitroCsrf.isSafeMethod`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem phương thức HTTP có an toàn (chỉ đọc) và được miễn kiểm tra CSRF hay không.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: string`}),` — Phương thức HTTP của yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` cho `,c.jsx(n.code,{children:`GET`}),`, `,c.jsx(n.code,{children:`HEAD`}),` hoặc `,c.jsx(n.code,{children:`OPTIONS`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

CmsNitroCsrf.isSafeMethod('get') // true
CmsNitroCsrf.isSafeMethod('POST') // false
`})}),`
`,c.jsx(n.h4,{id:`cmsnitrocsrfisvalid`,children:c.jsx(n.code,{children:`CmsNitroCsrf.isValid`})}),`
`,c.jsxs(n.p,{children:[`Đánh giá xem `,c.jsx(n.code,{children:`HTTPEvent`}),` của Nitro hoặc `,c.jsx(n.code,{children:`Request`}),` có vượt qua kiểm tra CSRF mà không ném lỗi hay không.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: HTTPEvent | Request`}),` — Sự kiện Nitro / H3 hoặc Web `,c.jsx(n.code,{children:`Request`}),` đến.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroCsrfOptions`}),` — Quy tắc kiểm tra CSRF tùy chọn (`,c.jsx(n.code,{children:`allowedOrigins`}),`, `,c.jsx(n.code,{children:`allowSameHost`}),`, `,c.jsx(n.code,{children:`checkSecFetchSite`}),`, `,c.jsx(n.code,{children:`includePaths`}),`, `,c.jsx(n.code,{children:`excludePaths`}),`, `,c.jsx(n.code,{children:`message`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu phương thức an toàn, đường dẫn được loại trừ hoặc đến từ nguồn tin cậy.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

const allowed = CmsNitroCsrf.isValid(event, {
  allowedOrigins: ['https://admin.example.com'],
  excludePaths: ['/api/webhooks']
})
`})}),`
`,c.jsx(n.h4,{id:`cmsnitrocsrfverify`,children:c.jsx(n.code,{children:`CmsNitroCsrf.verify`})}),`
`,c.jsxs(n.p,{children:[`Thực thi kiểm tra CSRF nghiêm ngặt trên `,c.jsx(n.code,{children:`HTTPEvent`}),` của Nitro hoặc `,c.jsx(n.code,{children:`Request`}),`. Ghi lỗi vào `,c.jsx(n.code,{children:`ErrorCenter`}),` và ném ra HTTP `,c.jsx(n.code,{children:`403 Forbidden`}),` `,c.jsx(n.code,{children:`HTTPError`}),` khi không hợp lệ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: HTTPEvent | Request`}),` — Sự kiện Nitro / H3 hoặc Web `,c.jsx(n.code,{children:`Request`}),` đến.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroCsrfOptions`}),` — Quy tắc kiểm tra CSRF tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

CmsNitroCsrf.verify(event, {
  includePaths: ['/api/cms'],
  message: 'Cross-origin request denied'
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};