import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/seedCmsRoles - Khởi tạo vai trò và quyền mặc định`}),`
`,c.jsx(t.h1,{id:`seedcmsroles`,children:c.jsx(t.code,{children:`seedCmsRoles`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo bất biến các vai trò mặc định của CMS (`,c.jsx(t.code,{children:`CMS_DEFAULT_ROLES`}),`) vào bảng `,c.jsx(t.code,{children:`roles`}),` qua `,c.jsx(t.code,{children:`seedCmsByCode`}),` và liên kết từng vai trò đã lưu với các mã quyền tương ứng trong `,c.jsx(t.code,{children:`role_permissions`}),` bằng `,c.jsx(t.code,{children:`seedCmsRelationByCode`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`customRoles?: readonly CmsRoleSeed[]`}),` — Bản ghi tùy chỉnh để mở rộng hoặc ghi đè mặc định.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsRole[]>`}),` — Danh sách các bản ghi vai trò đã được lưu.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { seedCmsRoles } from '@dxtmisha/cms-api'

const roleRows = await db.transaction(async (tx) => {
  return await seedCmsRoles(tx)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};