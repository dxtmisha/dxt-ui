import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-nitro/Classes/CmsNitroRouter - Trình dựng H3 Router CMS`}),`
`,c.jsx(n.h1,{id:`lớp-cmsnitrorouter`,children:`Lớp CmsNitroRouter`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsNitroRouter`}),` là `,c.jsx(n.strong,{children:`Trình dựng Router phía máy chủ`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro`}),`, kế thừa `,c.jsx(n.code,{children:`CmsNitroBasePathAbstract`}),`. Lớp đăng ký các trình xử lý API CMS trên ứng dụng con `,c.jsx(n.code,{children:`H3`}),` nội bộ (`,c.jsx(n.code,{children:`app`}),`), gắn nó vào router gốc `,c.jsx(n.code,{children:`H3`}),` (`,c.jsx(n.code,{children:`router`}),`) theo `,c.jsx(n.code,{children:`basePath`}),` đã chuẩn hóa và cung cấp vòng đời `,c.jsx(n.code,{children:`init()`}),` lũy đẳng.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kế thừa `,c.jsx(n.code,{children:`CmsNitroBasePathAbstract`})]}),` — thừa hưởng `,c.jsx(n.code,{children:`getBasePath()`}),` và `,c.jsx(n.code,{children:`getDisplayBasePath()`}),` với logic chuẩn hóa dấu gạch chéo đồng nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gắn ứng dụng con`}),` — đăng ký các route tương đối (`,c.jsx(n.code,{children:`/test`}),`) trên `,c.jsx(n.code,{children:`app`}),` và gắn vào `,c.jsx(n.code,{children:`router`}),` tại `,c.jsx(n.code,{children:`basePath`}),` thông qua `,c.jsx(n.code,{children:`H3.mount(...)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo lũy đẳng`}),` — gọi `,c.jsx(n.code,{children:`init()`}),` nhiều lần vẫn trả về router `,c.jsx(n.code,{children:`H3`}),` đã cấu hình mà không nhân đôi route.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hook protected dễ mở rộng`}),` — lớp con có thể ghi đè `,c.jsx(n.code,{children:`registerRoutes()`}),` và `,c.jsx(n.code,{children:`mountRouter()`}),` với chuỗi `,c.jsx(n.code,{children:`return this`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsNitroRouter(options?: CmsNitroRuntimeConfig)
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroRuntimeConfig`}),` — Cấu hình router với tiền tố `,c.jsx(n.code,{children:`basePath?: string | null`}),` tùy chọn (mặc định là `,c.jsx(n.code,{children:`'/api/cms'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`trạng-thái-và-getter`,children:`Trạng thái và Getter`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isInitialized(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu `,c.jsx(n.code,{children:`init()`}),` đã đăng ký route và gắn ứng dụng con.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getApp(): H3`}),` — Trả về ứng dụng con `,c.jsx(n.code,{children:`H3`}),` nội bộ của CMS trước khi gắn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBasePath(): string`}),` — Trả về tiền tố đường dẫn URL đã chuẩn hóa (`,c.jsx(n.code,{children:`''`}),` cho gốc `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDisplayBasePath(): string`}),` — Trả về đường dẫn hiển thị (`,c.jsx(n.code,{children:`'/'`}),` cho gốc `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRouter(): H3`}),` — Trả về thực thể router gốc `,c.jsx(n.code,{children:`H3`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`init`,children:c.jsx(n.code,{children:`init`})}),`
`,c.jsxs(n.p,{children:[`Đăng ký các route API CMS trên `,c.jsx(n.code,{children:`app`}),`, gắn `,c.jsx(n.code,{children:`app`}),` vào `,c.jsx(n.code,{children:`router`}),` theo `,c.jsx(n.code,{children:`basePath`}),` và trả về router gốc `,c.jsx(n.code,{children:`H3`}),`. Các lần gọi tiếp theo trả về router đã khởi tạo mà không gắn lại route.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`H3`}),` — Thực thể router gốc `,c.jsx(n.code,{children:`H3`}),` đã cấu hình.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsNitroRouter } from '@dxtmisha/cms-nitro'

const router = new CmsNitroRouter({ basePath: '/api/cms' }).init()
const response = await router.request('/api/cms/test', { method: 'GET' })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};