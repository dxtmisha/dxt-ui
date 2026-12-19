import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/seedCmsRoles - Khởi tạo vai trò và quyền mặc định`}),`
`,c.jsx(n.h1,{id:`seedcmsroles`,children:c.jsx(n.code,{children:`seedCmsRoles`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo bất biến các vai trò mặc định của CMS (`,c.jsx(n.code,{children:`CMS_DEFAULT_ROLES`}),`) vào bảng `,c.jsx(n.code,{children:`roles`}),` qua `,c.jsx(n.code,{children:`seedCmsByCode`}),` và liên kết từng vai trò đã lưu với các mã quyền tương ứng trong `,c.jsx(n.code,{children:`role_permissions`}),` bằng `,c.jsx(n.code,{children:`seedCmsRelationByCode`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsRole[]>`}),` — Danh sách các bản ghi vai trò đã được lưu.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsRoles } from '@dxtmisha/cms-api'

const roleRows = await db.transaction(async (tx) => {
  return await seedCmsRoles(tx)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};