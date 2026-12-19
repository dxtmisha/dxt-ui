import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/seedCmsDatabase - Khởi tạo toàn bộ cơ sở dữ liệu CMS`}),`
`,c.jsx(n.h1,{id:`seedcmsdatabase`,children:c.jsx(n.code,{children:`seedCmsDatabase`})}),`
`,c.jsxs(n.p,{children:[`Điều phối quá trình khởi tạo bất biến cho toàn bộ dữ liệu nền tảng của CMS theo đúng thứ tự phụ thuộc: nguồn tạo (`,c.jsx(n.code,{children:`seedCmsCreatedOrigins`}),`), quyền truy cập (`,c.jsx(n.code,{children:`seedCmsPermissions`}),`), vai trò cùng liên kết quyền (`,c.jsx(n.code,{children:`seedCmsRoles`}),`) và quản trị viên mặc định cùng liên kết vai trò (`,c.jsx(n.code,{children:`seedCmsAdminUser`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsSeedResult>`}),` — Đối tượng chứa các bản ghi đã lưu: `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),` và `,c.jsx(n.code,{children:`adminUser`}),` (không có `,c.jsx(n.code,{children:`passwordHash`}),`).`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsDatabase } from '@dxtmisha/cms-api'

const result = await db.transaction(async (tx) => {
  return await seedCmsDatabase(tx)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};