import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-nitro/Functions/initPluginCmsNitro - Trình khởi tạo plugin CMS Nitro`}),`
`,c.jsx(n.h1,{id:`initplugincmsnitro`,children:c.jsx(n.code,{children:`initPluginCmsNitro`})}),`
`,c.jsx(n.p,{children:`Khởi tạo plugin CMS cho Nitro bằng cách tùy chọn đăng ký bảo vệ CSRF ở cấp yêu cầu và chạy seed cơ sở dữ liệu khi máy chủ khởi động.`}),`
`,c.jsx(n.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ CSRF tùy chọn`}),`: Chuyển tiếp `,c.jsx(n.code,{children:`options`}),` tới `,c.jsx(n.code,{children:`const initOptions = initCmsCsrf(nitro, options)`}),` để đăng ký hook `,c.jsx(n.code,{children:`request`}),` gọi `,c.jsx(n.code,{children:`CmsNitroCsrf.verify(...)`}),` khi `,c.jsx(n.code,{children:`options.csrf`}),` là `,c.jsx(n.code,{children:`true`}),` hoặc đối tượng `,c.jsx(n.code,{children:`CmsNitroCsrfOptions`}),` (mặc định áp dụng cho các đường dẫn `,c.jsx(n.code,{children:`/api`}),`) và trả về `,c.jsx(n.code,{children:`CmsApiInitOptions`}),` đã bỏ `,c.jsx(n.code,{children:`csrf`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo & Seed CMS`}),`: Gọi `,c.jsx(n.code,{children:`await initCmsNitro(initOptions)`}),` để chuẩn hóa `,c.jsx(n.code,{children:`connectionString`}),` và chạy `,c.jsx(n.code,{children:`initCmsApi`}),` từ `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` nhằm đăng ký mã lỗi, cấu hình provider và seed bản ghi mặc định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Báo cáo lỗi`}),`: Bắt lỗi khởi tạo, ghi chi tiết có cấu trúc qua `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'cms'`}),`, `,c.jsx(n.code,{children:`code: 'initPlugin'`}),`) và ném lại lỗi để quá trình khởi động thất bại rõ ràng.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nitro: N`}),` (`,c.jsx(n.code,{children:`Pick<NitroApp, 'hooks'>`}),`) — Thực thể ứng dụng Nitro.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroOptions`}),` — Cấu hình plugin tùy chọn (các trường `,c.jsx(n.code,{children:`CmsApiInitOptions`}),` và `,c.jsx(n.code,{children:`csrf`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsNitroInitResult>`}),` — Danh sách quyền truy cập và vai trò đã seed.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { definePlugin } from 'nitro'
import { initPluginCmsNitro } from '@dxtmisha/cms-nitro'

export default definePlugin(async (nitroApp) => {
  await initPluginCmsNitro(nitroApp, {
    connectionString: process.env.DATABASE_URL,
    csrf: {
      allowedOrigins: ['https://admin.example.com']
    }
  })
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};