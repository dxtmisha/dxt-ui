import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-nitro/Functions/initPluginCmsNitro - Trình khởi tạo plugin CMS Nitro`}),`
`,c.jsx(t.h1,{id:`initplugincmsnitro`,children:c.jsx(t.code,{children:`initPluginCmsNitro`})}),`
`,c.jsx(t.p,{children:`Khởi tạo plugin CMS cho Nitro bằng cách tùy chọn đăng ký bảo vệ CSRF ở cấp yêu cầu và chạy seed cơ sở dữ liệu khi máy chủ khởi động.`}),`
`,c.jsx(t.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ CSRF tùy chọn`}),`: Chuyển tiếp `,c.jsx(t.code,{children:`options`}),` tới `,c.jsx(t.code,{children:`const initOptions = initCmsCsrf(nitro, options)`}),` để đăng ký hook `,c.jsx(t.code,{children:`request`}),` gọi `,c.jsx(t.code,{children:`CmsNitroCsrf.verify(...)`}),` khi `,c.jsx(t.code,{children:`options.csrf`}),` là `,c.jsx(t.code,{children:`true`}),` hoặc đối tượng `,c.jsx(t.code,{children:`CmsNitroCsrfOptions`}),` (mặc định áp dụng cho các đường dẫn `,c.jsx(t.code,{children:`/api`}),`) và trả về `,c.jsx(t.code,{children:`CmsApiInitOptions`}),` đã bỏ `,c.jsx(t.code,{children:`csrf`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo & Seed CMS`}),`: Gọi `,c.jsx(t.code,{children:`await initCmsNitro(initOptions)`}),` để chuẩn hóa `,c.jsx(t.code,{children:`connectionString`}),` và chạy `,c.jsx(t.code,{children:`initCmsApi`}),` từ `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` nhằm đăng ký mã lỗi, cấu hình provider và seed bản ghi mặc định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Báo cáo lỗi`}),`: Bắt lỗi khởi tạo, ghi chi tiết có cấu trúc qua `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'cms'`}),`, `,c.jsx(t.code,{children:`code: 'initPlugin'`}),`) và ném lại lỗi để quá trình khởi động thất bại rõ ràng.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nitro: N`}),` (`,c.jsx(t.code,{children:`Pick<NitroApp, 'hooks'>`}),`) — Thực thể ứng dụng Nitro.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroOptions`}),` — Cấu hình plugin tùy chọn (các trường `,c.jsx(t.code,{children:`CmsApiInitOptions`}),` và `,c.jsx(t.code,{children:`csrf`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsNitroInitResult>`}),` — Danh sách quyền truy cập và vai trò đã seed.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { definePlugin } from 'nitro'
import { initPluginCmsNitro } from '@dxtmisha/cms-nitro'

export default definePlugin(async (nitroApp) => {
  await initPluginCmsNitro(nitroApp, {
    connectionString: process.env.DATABASE_URL,
    csrf: {
      allowedOrigins: ['https://admin.example.com']
    }
  })
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};