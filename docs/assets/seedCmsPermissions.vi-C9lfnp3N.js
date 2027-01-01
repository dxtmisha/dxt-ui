import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/seedCmsPermissions - Khởi tạo quyền truy cập mặc định`}),`
`,c.jsx(n.h1,{id:`seedcmspermissions`,children:c.jsx(n.code,{children:`seedCmsPermissions`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo bất biến danh sách quyền truy cập mặc định của CMS (`,c.jsx(n.code,{children:`CMS_DEFAULT_PERMISSIONS`}),`) vào bảng `,c.jsx(n.code,{children:`permissions`}),` thông qua `,c.jsx(n.code,{children:`seedCmsByCode`}),` và trả về các bản ghi đã lưu.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`customPermissions?: readonly CmsNewPermission[]`}),` — Bản ghi tùy chỉnh để mở rộng hoặc ghi đè mặc định.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsPermission[]>`}),` — Danh sách các bản ghi quyền truy cập đã lưu.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsPermissions } from '@dxtmisha/cms-api'

const permissionRows = await seedCmsPermissions(db)
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};