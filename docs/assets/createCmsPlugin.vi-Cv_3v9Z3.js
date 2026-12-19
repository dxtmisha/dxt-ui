import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-nitro/Functions/createCmsPlugin - Plugin runtime CMS tự động cho Nitro`}),`
`,c.jsx(n.h1,{id:`createcmsplugin`,children:c.jsx(n.code,{children:`createCmsPlugin`})}),`
`,c.jsxs(n.p,{children:[`Tạo runtime plugin của Nitro bằng `,c.jsx(n.code,{children:`definePlugin(...)`}),` để khởi tạo cơ sở dữ liệu CMS, seed các bản ghi mặc định và tùy chọn bật bảo vệ CSRF dựa trên `,c.jsx(n.code,{children:`useRuntimeConfig().cms`}),` và `,c.jsx(n.code,{children:`process.env.DATABASE_URL`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đọc cấu hình runtime`}),`: Kiểm tra an toàn `,c.jsx(n.code,{children:`useRuntimeConfig().cms`}),` bằng `,c.jsx(n.code,{children:`isObjectNotArray(...)`}),` bên trong callback plugin khi runtime config của Nitro đã sẵn sàng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuỗi kết nối dự phòng`}),`: Sử dụng `,c.jsx(n.code,{children:`runtimeConfig.cms.connectionString`}),` nếu là chuỗi khác rỗng sau khi `,c.jsx(n.code,{children:`trim()`}),`; ngược lại tự động lùi về `,c.jsx(n.code,{children:`process.env.DATABASE_URL`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ủy quyền khởi tạo`}),`: Gọi `,c.jsx(n.code,{children:`await initPluginCms(nitroApp, { connectionString, csrf })`}),` để đăng ký bảo vệ CSRF (nếu bật) và chạy seed cơ sở dữ liệu khi máy chủ khởi động.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`NitroAppPlugin`}),` — Runtime plugin Nitro tương thích với `,c.jsx(n.code,{children:`server/plugins/*.ts`}),` và `,c.jsx(n.code,{children:`nitro.plugins`}),` (`,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/plugin`}),`).`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createCmsPlugin } from '@dxtmisha/cms-nitro'

// Xuất làm server plugin của Nitro
export default /* #__PURE__ */ createCmsPlugin()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};