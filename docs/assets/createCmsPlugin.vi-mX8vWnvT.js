import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-nitro/Functions/createCmsPlugin - Plugin runtime CMS tự động cho Nitro`}),`
`,c.jsx(t.h1,{id:`createcmsplugin`,children:c.jsx(t.code,{children:`createCmsPlugin`})}),`
`,c.jsxs(t.p,{children:[`Tạo runtime plugin của Nitro bằng `,c.jsx(t.code,{children:`definePlugin(...)`}),` để khởi tạo cơ sở dữ liệu CMS, seed các bản ghi mặc định và tùy chọn bật bảo vệ CSRF dựa trên `,c.jsx(t.code,{children:`useRuntimeConfig().cms`}),` và `,c.jsx(t.code,{children:`process.env.DATABASE_URL`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đọc cấu hình runtime`}),`: Kiểm tra an toàn `,c.jsx(t.code,{children:`useRuntimeConfig().cms`}),` bằng `,c.jsx(t.code,{children:`isObjectNotArray(...)`}),` bên trong callback plugin khi runtime config của Nitro đã sẵn sàng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuỗi kết nối dự phòng`}),`: Sử dụng `,c.jsx(t.code,{children:`runtimeConfig.cms.connectionString`}),` nếu là chuỗi khác rỗng sau khi `,c.jsx(t.code,{children:`trim()`}),`; ngược lại tự động lùi về `,c.jsx(t.code,{children:`process.env.DATABASE_URL`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ủy quyền khởi tạo`}),`: Gọi `,c.jsx(t.code,{children:`await initPluginCmsNitro(nitroApp, { connectionString, csrf })`}),` để đăng ký bảo vệ CSRF (nếu bật) và chạy seed cơ sở dữ liệu khi máy chủ khởi động.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`NitroAppPlugin`}),` — Runtime plugin Nitro tương thích với `,c.jsx(t.code,{children:`server/plugins/*.ts`}),` và `,c.jsx(t.code,{children:`nitro.plugins`}),` (`,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/plugin`}),`).`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createCmsPlugin } from '@dxtmisha/cms-nitro'

// Xuất làm server plugin của Nitro
export default /* #__PURE__ */ createCmsPlugin()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};