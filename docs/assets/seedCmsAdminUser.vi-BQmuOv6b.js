import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/seedCmsAdminUser - Khởi tạo quản trị viên mặc định`}),`
`,c.jsx(n.h1,{id:`seedcmsadminuser`,children:c.jsx(n.code,{children:`seedCmsAdminUser`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo bất biến tài khoản quản trị viên mặc định của CMS (`,c.jsx(n.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`) vào bảng `,c.jsx(n.code,{children:`users`}),` bằng `,c.jsx(n.code,{children:`onConflictDoNothing({ target: users.email })`}),`, truy vấn bản ghi công khai không chứa `,c.jsx(n.code,{children:`passwordHash`}),` và gán các vai trò mặc định (`,c.jsx(n.code,{children:`super_admin`}),`) thông qua `,c.jsx(n.code,{children:`seedCmsRelationByCode`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Tách danh sách vai trò `,c.jsx(n.code,{children:`roles`}),` (`,c.jsx(n.code,{children:`roleCodes`}),`) và các trường dữ liệu người dùng từ `,c.jsx(n.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Chèn quản trị viên mặc định vào bảng `,c.jsx(n.code,{children:`users`}),` với `,c.jsx(n.code,{children:`.onConflictDoNothing({ target: users.email })`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Truy vấn các cột công khai (`,c.jsx(n.code,{children:`USER_PUBLIC_COLUMNS`}),`, loại trừ `,c.jsx(n.code,{children:`passwordHash`}),`) theo `,c.jsx(n.code,{children:`email`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Liên kết người dùng tìm được với bảng `,c.jsx(n.code,{children:`roles`}),` qua `,c.jsx(n.code,{children:`userRoles`}),` bằng `,c.jsx(n.code,{children:`seedCmsRelationByCode`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`customAdminUser?: CmsAdminUserSeed | false`}),` — Tài khoản quản trị tùy chỉnh thay cho `,c.jsx(n.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`; truyền `,c.jsx(n.code,{children:`false`}),` để bỏ qua.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsUserPublic | undefined>`}),` — Bản ghi quản trị viên công khai không có `,c.jsx(n.code,{children:`passwordHash`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsAdminUser } from '@dxtmisha/cms-api'

const adminUser = await db.transaction(async (tx) => {
  return await seedCmsAdminUser(tx)
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};