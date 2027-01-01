import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/seedCmsDatabase - Khởi tạo toàn bộ cơ sở dữ liệu CMS`}),`
`,c.jsx(n.h1,{id:`seedcmsdatabase`,children:c.jsx(n.code,{children:`seedCmsDatabase`})}),`
`,c.jsxs(n.p,{children:[`Điều phối quá trình khởi tạo bất biến cho toàn bộ dữ liệu nền tảng của CMS theo đúng thứ tự phụ thuộc: nguồn tạo (`,c.jsx(n.code,{children:`seedCmsCreatedOrigins`}),`), quyền truy cập (`,c.jsx(n.code,{children:`seedCmsPermissions`}),`), vai trò cùng liên kết quyền (`,c.jsx(n.code,{children:`seedCmsRoles`}),`) và quản trị viên mặc định cùng liên kết vai trò (`,c.jsx(n.code,{children:`seedCmsAdminUser`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsSeedOptions`}),` — Mở rộng hoặc ghi đè mặc định: `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),`, `,c.jsx(n.code,{children:`adminUser`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsSeedResult>`}),` — Đối tượng chứa các bản ghi đã lưu: `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),` và `,c.jsx(n.code,{children:`adminUser`}),` (không có `,c.jsx(n.code,{children:`passwordHash`}),`).`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsDatabase } from '@dxtmisha/cms-api'

const result = await db.transaction(async (tx) => {
  return await seedCmsDatabase(tx)
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};