import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-nitro/Functions/initCmsCsrf - Hook kiểm tra CSRF có điều kiện cho Nitro`}),`
`,c.jsx(n.h1,{id:`initcmscsrf`,children:c.jsx(n.code,{children:`initCmsCsrf`})}),`
`,c.jsxs(n.p,{children:[`Đăng ký có điều kiện hook vòng đời `,c.jsx(n.code,{children:`request`}),` của Nitro để thực thi kiểm tra CSRF thông qua `,c.jsx(n.code,{children:`CmsNitroCsrf.verify()`}),` trên các yêu cầu HTTP làm thay đổi trạng thái và trả về `,c.jsx(n.code,{children:`CmsApiInitOptions`}),` còn lại đã loại bỏ `,c.jsx(n.code,{children:`csrf`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kích hoạt có điều kiện`}),`: Chỉ đăng ký hook khi `,c.jsx(n.code,{children:`options.csrf`}),` là `,c.jsx(n.code,{children:`true`}),` (quy tắc mặc định) hoặc đối tượng `,c.jsx(n.code,{children:`CmsNitroCsrfOptions`}),`; bỏ qua nếu không truyền hoặc là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đăng ký vòng đời`}),`: Gắn vào `,c.jsx(n.code,{children:`nitro.hooks?.hook('request', ...)`}),` an toàn bằng optional chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra yêu cầu`}),`: Gọi `,c.jsx(n.code,{children:`CmsNitroCsrf.verify(event, csrfOptions)`}),` trước khi trình xử lý route chạy (mặc định áp dụng cho các đường dẫn `,c.jsx(n.code,{children:`/api`}),` qua `,c.jsx(n.code,{children:`includePaths: ['/api']`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nitro: N`}),` (`,c.jsx(n.code,{children:`Pick<NitroApp, 'hooks'>`}),`) — Thực thể ứng dụng Nitro.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroOptions`}),` — Cấu hình plugin tùy chọn chứa `,c.jsx(n.code,{children:`csrf`}),` (`,c.jsx(n.code,{children:`true`}),` cho mặc định hoặc `,c.jsx(n.code,{children:`CmsNitroCsrfOptions`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsApiInitOptions`}),` — Các tùy chọn khởi tạo CMS còn lại đã loại bỏ `,c.jsx(n.code,{children:`csrf`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { definePlugin } from 'nitro'
import { initCmsCsrf } from '@dxtmisha/cms-nitro'

export default definePlugin((nitroApp) => {
  initCmsCsrf(nitroApp, {
    csrf: {
      allowedOrigins: ['https://admin.example.com'],
      excludePaths: ['/api/webhooks']
    }
  })
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};