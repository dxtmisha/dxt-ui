import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/1. Khởi tạo & Seeding`}),`
`,c.jsx(n.h1,{id:`khởi-tạo--seeding`,children:`Khởi tạo & Seeding`}),`
`,c.jsxs(n.p,{children:[`Trước khi xử lý các request, `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` đăng ký mã lỗi, thiết lập kết nối cơ sở dữ liệu, cấu hình băm mật khẩu và khởi tạo các bản ghi mặc định (nguồn tạo, quyền hạn, vai trò và tài khoản quản trị viên).`]}),`
`,c.jsxs(n.h2,{id:`khởi-động-nhanh-với-initcmsapi`,children:[`Khởi động nhanh với `,c.jsx(n.code,{children:`initCmsApi`})]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`initCmsApi`}),` là điểm khởi đầu chính để khởi tạo backend CMS khi máy chủ bắt đầu chạy:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { initCmsApi } from '@dxtmisha/cms-api'

const seeded = await initCmsApi({
  connectionString: process.env.DATABASE_URL
})
`})}),`
`,c.jsxs(n.h3,{id:`quy-trình-của-initcmsapi`,children:[`Quy trình của `,c.jsx(n.code,{children:`initCmsApi`})]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Đăng ký các mã lỗi CMS qua `,c.jsx(n.code,{children:`registerCmsErrorCauses()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Khởi tạo kết nối PostgreSQL qua `,c.jsx(n.code,{children:`CmsDbInstance`}),` (khi có `,c.jsx(n.code,{children:`connectionString`}),` hoặc cấu hình kết nối).`]}),`
`,c.jsxs(n.li,{children:[`Áp dụng cấu hình mặc định cho `,c.jsx(n.code,{children:`CmsAuth`}),` nếu truyền `,c.jsx(n.code,{children:`authConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Khởi tạo dữ liệu nền tảng qua `,c.jsx(n.code,{children:`seedCmsDatabase()`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsCreatedOrigins()`}),` — các nguồn tạo mặc định`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsPermissions()`}),` — các quyền truy cập cơ bản`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsRoles()`}),` — các vai trò mặc định và liên kết vai trò–quyền`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsAdminUser()`}),` — tài khoản quản trị viên ban đầu`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-tiện-ích-seeding`,children:`Các tiện ích Seeding`}),`
`,c.jsx(n.p,{children:`Bạn cũng có thể gọi riêng từng hàm khi viết script tùy chỉnh:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsByCode`}),` — thêm hoặc cập nhật bản ghi theo mã `,c.jsx(n.code,{children:`code`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsRelationByCode`}),` — liên kết các thực thể trong bảng trung gian theo `,c.jsx(n.code,{children:`code`})]}),`
`]}),`
`,c.jsx(n.h2,{id:`cấu-hình-băm-mật-khẩu`,children:`Cấu hình băm mật khẩu`}),`
`,c.jsxs(n.p,{children:[`Dùng `,c.jsx(n.code,{children:`CmsPassword.init(hashFn, verifyFn)`}),` để tích hợp thư viện băm mật khẩu (`,c.jsx(n.code,{children:`argon2`}),`, `,c.jsx(n.code,{children:`bcrypt`}),`, `,c.jsx(n.code,{children:`scrypt`}),`, v.v.):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.init(
  async (password) => await hashPassword(password),
  async (password, hash) => await verifyPassword(password, hash)
)
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};