import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/1. Khởi tạo & Seeding`}),`
`,c.jsx(t.h1,{id:`khởi-tạo--seeding`,children:`Khởi tạo & Seeding`}),`
`,c.jsxs(t.p,{children:[`Trước khi xử lý các request, `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` đăng ký mã lỗi, thiết lập kết nối cơ sở dữ liệu, cấu hình băm mật khẩu và khởi tạo các bản ghi mặc định (nguồn tạo, quyền hạn, vai trò và tài khoản quản trị viên).`]}),`
`,c.jsxs(t.h2,{id:`khởi-động-nhanh-với-initcmsapi`,children:[`Khởi động nhanh với `,c.jsx(t.code,{children:`initCmsApi`})]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`initCmsApi`}),` là điểm khởi đầu chính để khởi tạo backend CMS khi máy chủ bắt đầu chạy:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { initCmsApi } from '@dxtmisha/cms-api'

const seeded = await initCmsApi({
  connectionString: process.env.DATABASE_URL
})
`})}),`
`,c.jsxs(t.h3,{id:`quy-trình-của-initcmsapi`,children:[`Quy trình của `,c.jsx(t.code,{children:`initCmsApi`})]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Đăng ký các mã lỗi CMS qua `,c.jsx(t.code,{children:`registerCmsErrorCauses()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Khởi tạo kết nối PostgreSQL qua `,c.jsx(t.code,{children:`CmsDbInstance`}),` (khi có `,c.jsx(t.code,{children:`connectionString`}),` hoặc cấu hình kết nối).`]}),`
`,c.jsxs(t.li,{children:[`Áp dụng cấu hình mặc định cho `,c.jsx(t.code,{children:`CmsAuth`}),` nếu truyền `,c.jsx(t.code,{children:`authConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Khởi tạo dữ liệu nền tảng qua `,c.jsx(t.code,{children:`seedCmsDatabase()`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsCreatedOrigins()`}),` — các nguồn tạo mặc định`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsPermissions()`}),` — các quyền truy cập cơ bản`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsRoles()`}),` — các vai trò mặc định và liên kết vai trò–quyền`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsAdminUser()`}),` — tài khoản quản trị viên ban đầu`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-tiện-ích-seeding`,children:`Các tiện ích Seeding`}),`
`,c.jsx(t.p,{children:`Bạn cũng có thể gọi riêng từng hàm khi viết script tùy chỉnh:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsByCode`}),` — thêm hoặc cập nhật bản ghi theo mã `,c.jsx(t.code,{children:`code`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsRelationByCode`}),` — liên kết các thực thể trong bảng trung gian theo `,c.jsx(t.code,{children:`code`})]}),`
`]}),`
`,c.jsx(t.h2,{id:`cấu-hình-băm-mật-khẩu`,children:`Cấu hình băm mật khẩu`}),`
`,c.jsxs(t.p,{children:[`Dùng `,c.jsx(t.code,{children:`CmsPassword.init(hashFn, verifyFn)`}),` để tích hợp thư viện băm mật khẩu (`,c.jsx(t.code,{children:`argon2`}),`, `,c.jsx(t.code,{children:`bcrypt`}),`, `,c.jsx(t.code,{children:`scrypt`}),`, v.v.):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.init(
  async (password) => await hashPassword(password),
  async (password, hash) => await verifyPassword(password, hash)
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};