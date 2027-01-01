import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/seedCmsAdminUser - Khởi tạo quản trị viên mặc định`}),`
`,c.jsx(t.h1,{id:`seedcmsadminuser`,children:c.jsx(t.code,{children:`seedCmsAdminUser`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo bất biến tài khoản quản trị viên mặc định của CMS (`,c.jsx(t.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`) vào bảng `,c.jsx(t.code,{children:`users`}),` bằng `,c.jsx(t.code,{children:`onConflictDoNothing({ target: users.email })`}),`, truy vấn bản ghi công khai không chứa `,c.jsx(t.code,{children:`passwordHash`}),` và gán các vai trò mặc định (`,c.jsx(t.code,{children:`super_admin`}),`) thông qua `,c.jsx(t.code,{children:`seedCmsRelationByCode`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Tách danh sách vai trò `,c.jsx(t.code,{children:`roles`}),` (`,c.jsx(t.code,{children:`roleCodes`}),`) và các trường dữ liệu người dùng từ `,c.jsx(t.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Chèn quản trị viên mặc định vào bảng `,c.jsx(t.code,{children:`users`}),` với `,c.jsx(t.code,{children:`.onConflictDoNothing({ target: users.email })`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Truy vấn các cột công khai (`,c.jsx(t.code,{children:`USER_PUBLIC_COLUMNS`}),`, loại trừ `,c.jsx(t.code,{children:`passwordHash`}),`) theo `,c.jsx(t.code,{children:`email`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Liên kết người dùng tìm được với bảng `,c.jsx(t.code,{children:`roles`}),` qua `,c.jsx(t.code,{children:`userRoles`}),` bằng `,c.jsx(t.code,{children:`seedCmsRelationByCode`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`customAdminUser?: CmsAdminUserSeed | false`}),` — Tài khoản quản trị tùy chỉnh thay cho `,c.jsx(t.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`; truyền `,c.jsx(t.code,{children:`false`}),` để bỏ qua.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsUserPublic | undefined>`}),` — Bản ghi quản trị viên công khai không có `,c.jsx(t.code,{children:`passwordHash`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { seedCmsAdminUser } from '@dxtmisha/cms-api'

const adminUser = await db.transaction(async (tx) => {
  return await seedCmsAdminUser(tx)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};