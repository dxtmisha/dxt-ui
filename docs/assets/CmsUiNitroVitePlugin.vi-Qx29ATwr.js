import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-nitro/Classes/CmsUiNitroVitePlugin - Plugin Vite CMS cho Nitro`}),`
`,c.jsx(t.h1,{id:`lớp-cmsuinitroviteplugin`,children:`Lớp CmsUiNitroVitePlugin`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsUiNitroVitePlugin`}),` là `,c.jsx(t.strong,{children:`lớp tích hợp build Vite / Nitro`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro`}),`, kế thừa `,c.jsx(t.code,{children:`CmsNitroBasePathAbstract`}),`. Lớp tạo đối tượng plugin Vite kèm hook `,c.jsx(t.code,{children:`nitro.setup`}),` để cấu hình `,c.jsx(t.code,{children:`runtimeConfig.cms`}),`, đăng ký trình xử lý catch-all duy nhất `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/handler`}),` và đăng ký runtime plugin `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/plugin`}),` mà không cần sinh mã dạng chuỗi.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kế thừa `,c.jsx(t.code,{children:`CmsNitroBasePathAbstract`})]}),` — thừa hưởng chuẩn hóa và các getter `,c.jsx(t.code,{children:`getBasePath()`}),` và `,c.jsx(t.code,{children:`getDisplayBasePath()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không sinh mã chuỗi`}),` — gắn trực tiếp đường dẫn xuất `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/handler`}),` vào route `,c.jsx(t.code,{children:"${basePath}/**"}),` và thêm `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/plugin`}),` vào `,c.jsx(t.code,{children:`nitro.options.plugins`}),` (tắt bằng `,c.jsx(t.code,{children:`plugin: false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hợp nhất an toàn `,c.jsx(t.code,{children:`runtimeConfig.cms`})]}),` — giữ nguyên các trường hiện có trong `,c.jsx(t.code,{children:`runtimeConfig.cms`}),` khi cập nhật `,c.jsx(t.code,{children:`basePath`}),` và tùy chọn `,c.jsx(t.code,{children:`csrf`}),` / `,c.jsx(t.code,{children:`connectionString`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đăng ký lũy đẳng`}),` — tránh thêm trùng lặp handler và runtime plugin nếu `,c.jsx(t.code,{children:`setup(nitro)`}),` được gọi nhiều lần.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsUiNitroVitePlugin(options?: CmsNitroVitePluginOptions)
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroVitePluginOptions`}),` — Cấu hình plugin:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`basePath?: string | null`}),` — Tiền tố đường dẫn URL tùy chọn (mặc định là `,c.jsx(t.code,{children:`'/api/cms'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`csrf?: boolean | CmsNitroCsrfOptions`}),` — Cấu hình bảo vệ CSRF tùy chọn truyền qua `,c.jsx(t.code,{children:`runtimeConfig.cms`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString?: string`}),` — Chuỗi kết nối PostgreSQL tùy chọn (nên dùng `,c.jsx(t.code,{children:`DATABASE_URL`}),` hoặc `,c.jsx(t.code,{children:`NITRO_CMS_CONNECTION_STRING`}),` khi chạy).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`plugin?: boolean`}),` — Tự động đăng ký `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/plugin`}),` (mặc định là `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`getter`,children:`Getter`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBasePath(): string`}),` — Trả về tiền tố đường dẫn URL đã chuẩn hóa (`,c.jsx(t.code,{children:`''`}),` cho gốc `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDisplayBasePath(): string`}),` — Trả về đường dẫn hiển thị (`,c.jsx(t.code,{children:`'/'`}),` cho gốc `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`vòng-đời-plugin`,children:`Vòng đời Plugin`}),`
`,c.jsx(t.h4,{id:`init`,children:c.jsx(t.code,{children:`init`})}),`
`,c.jsxs(t.p,{children:[`Tạo và trả về đối tượng mô tả plugin Vite (`,c.jsx(t.code,{children:`name: 'cms-ui-nitro-vite-plugin'`}),`) kèm hook `,c.jsx(t.code,{children:`nitro.setup`}),` tích hợp.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsNitroVitePlugin`}),` — Đối tượng plugin Vite sẵn sàng cho `,c.jsx(t.code,{children:`vite.config.ts`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsUiNitroVitePlugin } from '@dxtmisha/cms-nitro'

const vitePlugin = new CmsUiNitroVitePlugin({ basePath: '/api/cms' }).init()
`})}),`
`,c.jsx(t.h4,{id:`setup`,children:c.jsx(t.code,{children:`setup`})}),`
`,c.jsxs(t.p,{children:[`Cấu hình `,c.jsx(t.code,{children:`nitro.options.runtimeConfig.cms`}),`, đăng ký `,c.jsx(t.code,{children:"{ route: `${basePath}/**`, handler: '@dxtmisha/cms-nitro/handler' }"}),` vào `,c.jsx(t.code,{children:`nitro.options.handlers`}),` và thêm `,c.jsx(t.code,{children:`'@dxtmisha/cms-nitro/plugin'`}),` vào `,c.jsx(t.code,{children:`nitro.options.plugins`}),` (trừ khi `,c.jsx(t.code,{children:`plugin: false`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nitro: Nitro`}),` — Thực thể build Nitro.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`CmsUiNitroVitePlugin`}),` hiện tại để nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsUiNitroVitePlugin } from '@dxtmisha/cms-nitro'

const plugin = new CmsUiNitroVitePlugin({ basePath: '/cms' })
plugin.setup(nitro)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};