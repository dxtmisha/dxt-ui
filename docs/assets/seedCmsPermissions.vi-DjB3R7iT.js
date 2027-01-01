import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/seedCmsPermissions - Khởi tạo quyền truy cập mặc định`}),`
`,c.jsx(t.h1,{id:`seedcmspermissions`,children:c.jsx(t.code,{children:`seedCmsPermissions`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo bất biến danh sách quyền truy cập mặc định của CMS (`,c.jsx(t.code,{children:`CMS_DEFAULT_PERMISSIONS`}),`) vào bảng `,c.jsx(t.code,{children:`permissions`}),` thông qua `,c.jsx(t.code,{children:`seedCmsByCode`}),` và trả về các bản ghi đã lưu.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`customPermissions?: readonly CmsNewPermission[]`}),` — Bản ghi tùy chỉnh để mở rộng hoặc ghi đè mặc định.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsPermission[]>`}),` — Danh sách các bản ghi quyền truy cập đã lưu.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { seedCmsPermissions } from '@dxtmisha/cms-api'

const permissionRows = await seedCmsPermissions(db)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};