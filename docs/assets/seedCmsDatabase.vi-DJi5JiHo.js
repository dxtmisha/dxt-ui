import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/seedCmsDatabase - Khởi tạo toàn bộ cơ sở dữ liệu CMS`}),`
`,c.jsx(t.h1,{id:`seedcmsdatabase`,children:c.jsx(t.code,{children:`seedCmsDatabase`})}),`
`,c.jsxs(t.p,{children:[`Điều phối quá trình khởi tạo bất biến cho toàn bộ dữ liệu nền tảng của CMS theo đúng thứ tự phụ thuộc: nguồn tạo (`,c.jsx(t.code,{children:`seedCmsCreatedOrigins`}),`), quyền truy cập (`,c.jsx(t.code,{children:`seedCmsPermissions`}),`), vai trò cùng liên kết quyền (`,c.jsx(t.code,{children:`seedCmsRoles`}),`) và quản trị viên mặc định cùng liên kết vai trò (`,c.jsx(t.code,{children:`seedCmsAdminUser`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsSeedOptions`}),` — Mở rộng hoặc ghi đè mặc định: `,c.jsx(t.code,{children:`createdOrigins`}),`, `,c.jsx(t.code,{children:`permissions`}),`, `,c.jsx(t.code,{children:`roles`}),`, `,c.jsx(t.code,{children:`adminUser`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsSeedResult>`}),` — Đối tượng chứa các bản ghi đã lưu: `,c.jsx(t.code,{children:`createdOrigins`}),`, `,c.jsx(t.code,{children:`permissions`}),`, `,c.jsx(t.code,{children:`roles`}),` và `,c.jsx(t.code,{children:`adminUser`}),` (không có `,c.jsx(t.code,{children:`passwordHash`}),`).`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { seedCmsDatabase } from '@dxtmisha/cms-api'

const result = await db.transaction(async (tx) => {
  return await seedCmsDatabase(tx)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};