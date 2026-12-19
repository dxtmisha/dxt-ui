import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-nitro/Classes/CmsUiNitroVitePlugin - Plugin Vite CMS cho Nitro`}),`
`,c.jsx(n.h1,{id:`lớp-cmsuinitroviteplugin`,children:`Lớp CmsUiNitroVitePlugin`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsUiNitroVitePlugin`}),` là `,c.jsx(n.strong,{children:`lớp tích hợp build Vite / Nitro`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro`}),`, kế thừa `,c.jsx(n.code,{children:`CmsNitroBasePathAbstract`}),`. Lớp tạo đối tượng plugin Vite kèm hook `,c.jsx(n.code,{children:`nitro.setup`}),` để cấu hình `,c.jsx(n.code,{children:`runtimeConfig.cms`}),`, đăng ký trình xử lý catch-all duy nhất `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/handler`}),` và đăng ký runtime plugin `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/plugin`}),` mà không cần sinh mã dạng chuỗi.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kế thừa `,c.jsx(n.code,{children:`CmsNitroBasePathAbstract`})]}),` — thừa hưởng chuẩn hóa và các getter `,c.jsx(n.code,{children:`getBasePath()`}),` và `,c.jsx(n.code,{children:`getDisplayBasePath()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không sinh mã chuỗi`}),` — gắn trực tiếp đường dẫn xuất `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/handler`}),` vào route `,c.jsx(n.code,{children:"${basePath}/**"}),` và thêm `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/plugin`}),` vào `,c.jsx(n.code,{children:`nitro.options.plugins`}),` (tắt bằng `,c.jsx(n.code,{children:`plugin: false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hợp nhất an toàn `,c.jsx(n.code,{children:`runtimeConfig.cms`})]}),` — giữ nguyên các trường hiện có trong `,c.jsx(n.code,{children:`runtimeConfig.cms`}),` khi cập nhật `,c.jsx(n.code,{children:`basePath`}),` và tùy chọn `,c.jsx(n.code,{children:`csrf`}),` / `,c.jsx(n.code,{children:`connectionString`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đăng ký lũy đẳng`}),` — tránh thêm trùng lặp handler và runtime plugin nếu `,c.jsx(n.code,{children:`setup(nitro)`}),` được gọi nhiều lần.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsUiNitroVitePlugin(options?: CmsNitroVitePluginOptions)
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroVitePluginOptions`}),` — Cấu hình plugin:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`basePath?: string | null`}),` — Tiền tố đường dẫn URL tùy chọn (mặc định là `,c.jsx(n.code,{children:`'/api/cms'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`csrf?: boolean | CmsNitroCsrfOptions`}),` — Cấu hình bảo vệ CSRF tùy chọn truyền qua `,c.jsx(n.code,{children:`runtimeConfig.cms`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string`}),` — Chuỗi kết nối PostgreSQL tùy chọn (nên dùng `,c.jsx(n.code,{children:`DATABASE_URL`}),` hoặc `,c.jsx(n.code,{children:`NITRO_CMS_CONNECTION_STRING`}),` khi chạy).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`plugin?: boolean`}),` — Tự động đăng ký `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/plugin`}),` (mặc định là `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`getter`,children:`Getter`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBasePath(): string`}),` — Trả về tiền tố đường dẫn URL đã chuẩn hóa (`,c.jsx(n.code,{children:`''`}),` cho gốc `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDisplayBasePath(): string`}),` — Trả về đường dẫn hiển thị (`,c.jsx(n.code,{children:`'/'`}),` cho gốc `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`vòng-đời-plugin`,children:`Vòng đời Plugin`}),`
`,c.jsx(n.h4,{id:`init`,children:c.jsx(n.code,{children:`init`})}),`
`,c.jsxs(n.p,{children:[`Tạo và trả về đối tượng mô tả plugin Vite (`,c.jsx(n.code,{children:`name: 'cms-ui-nitro-vite-plugin'`}),`) kèm hook `,c.jsx(n.code,{children:`nitro.setup`}),` tích hợp.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsNitroVitePlugin`}),` — Đối tượng plugin Vite sẵn sàng cho `,c.jsx(n.code,{children:`vite.config.ts`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsUiNitroVitePlugin } from '@dxtmisha/cms-nitro'

const vitePlugin = new CmsUiNitroVitePlugin({ basePath: '/api/cms' }).init()
`})}),`
`,c.jsx(n.h4,{id:`setup`,children:c.jsx(n.code,{children:`setup`})}),`
`,c.jsxs(n.p,{children:[`Cấu hình `,c.jsx(n.code,{children:`nitro.options.runtimeConfig.cms`}),`, đăng ký `,c.jsx(n.code,{children:`{ route: `}),`$`,basePath,`/**`,c.jsx(n.code,{children:`, handler: '@dxtmisha/cms-nitro/handler' }`}),` vào `,c.jsx(n.code,{children:`nitro.options.handlers`}),` và thêm `,c.jsx(n.code,{children:`'@dxtmisha/cms-nitro/plugin'`}),` vào `,c.jsx(n.code,{children:`nitro.options.plugins`}),` (trừ khi `,c.jsx(n.code,{children:`plugin: false`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nitro: Nitro`}),` — Thực thể build Nitro.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể `,c.jsx(n.code,{children:`CmsUiNitroVitePlugin`}),` hiện tại để nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsUiNitroVitePlugin } from '@dxtmisha/cms-nitro'

const plugin = new CmsUiNitroVitePlugin({ basePath: '/cms' })
plugin.setup(nitro)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};