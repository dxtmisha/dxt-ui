import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-nitro/Classes/CmsNitroRouter - Trình dựng H3 Router CMS`}),`
`,c.jsx(t.h1,{id:`lớp-cmsnitrorouter`,children:`Lớp CmsNitroRouter`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsNitroRouter`}),` là `,c.jsx(t.strong,{children:`Trình dựng Router phía máy chủ`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro`}),`, kế thừa `,c.jsx(t.code,{children:`CmsNitroBasePathAbstract`}),`. Lớp đăng ký các trình xử lý API CMS trên ứng dụng con `,c.jsx(t.code,{children:`H3`}),` nội bộ (`,c.jsx(t.code,{children:`app`}),`), gắn nó vào router gốc `,c.jsx(t.code,{children:`H3`}),` (`,c.jsx(t.code,{children:`router`}),`) theo `,c.jsx(t.code,{children:`basePath`}),` đã chuẩn hóa và cung cấp vòng đời `,c.jsx(t.code,{children:`init()`}),` lũy đẳng.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kế thừa `,c.jsx(t.code,{children:`CmsNitroBasePathAbstract`})]}),` — thừa hưởng `,c.jsx(t.code,{children:`getBasePath()`}),` và `,c.jsx(t.code,{children:`getDisplayBasePath()`}),` với logic chuẩn hóa dấu gạch chéo đồng nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Gắn ứng dụng con`}),` — đăng ký các route tương đối (`,c.jsx(t.code,{children:`/test`}),`) trên `,c.jsx(t.code,{children:`app`}),` và gắn vào `,c.jsx(t.code,{children:`router`}),` tại `,c.jsx(t.code,{children:`basePath`}),` thông qua `,c.jsx(t.code,{children:`H3.mount(...)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo lũy đẳng`}),` — gọi `,c.jsx(t.code,{children:`init()`}),` nhiều lần vẫn trả về router `,c.jsx(t.code,{children:`H3`}),` đã cấu hình mà không nhân đôi route.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hook protected dễ mở rộng`}),` — lớp con có thể ghi đè `,c.jsx(t.code,{children:`registerRoutes()`}),` và `,c.jsx(t.code,{children:`mountRouter()`}),` với chuỗi `,c.jsx(t.code,{children:`return this`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsNitroRouter(options?: CmsNitroRuntimeConfig)
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroRuntimeConfig`}),` — Cấu hình router với tiền tố `,c.jsx(t.code,{children:`basePath?: string | null`}),` tùy chọn (mặc định là `,c.jsx(t.code,{children:`'/api/cms'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`trạng-thái-và-getter`,children:`Trạng thái và Getter`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isInitialized(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu `,c.jsx(t.code,{children:`init()`}),` đã đăng ký route và gắn ứng dụng con.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getApp(): H3`}),` — Trả về ứng dụng con `,c.jsx(t.code,{children:`H3`}),` nội bộ của CMS trước khi gắn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBasePath(): string`}),` — Trả về tiền tố đường dẫn URL đã chuẩn hóa (`,c.jsx(t.code,{children:`''`}),` cho gốc `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDisplayBasePath(): string`}),` — Trả về đường dẫn hiển thị (`,c.jsx(t.code,{children:`'/'`}),` cho gốc `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRouter(): H3`}),` — Trả về thực thể router gốc `,c.jsx(t.code,{children:`H3`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`init`,children:c.jsx(t.code,{children:`init`})}),`
`,c.jsxs(t.p,{children:[`Đăng ký các route API CMS trên `,c.jsx(t.code,{children:`app`}),`, gắn `,c.jsx(t.code,{children:`app`}),` vào `,c.jsx(t.code,{children:`router`}),` theo `,c.jsx(t.code,{children:`basePath`}),` và trả về router gốc `,c.jsx(t.code,{children:`H3`}),`. Các lần gọi tiếp theo trả về router đã khởi tạo mà không gắn lại route.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`H3`}),` — Thực thể router gốc `,c.jsx(t.code,{children:`H3`}),` đã cấu hình.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsNitroRouter } from '@dxtmisha/cms-nitro'

const router = new CmsNitroRouter({ basePath: '/api/cms' }).init()
const response = await router.request('/api/cms/test', { method: 'GET' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};