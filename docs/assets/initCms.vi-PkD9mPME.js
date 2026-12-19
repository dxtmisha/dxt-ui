import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/initCms - Khởi tạo hạ tầng lõi CMS`}),`
`,c.jsx(n.h1,{id:`initcms`,children:c.jsx(n.code,{children:`initCms`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo hạ tầng vận hành cốt lõi của CMS theo đúng trình tự khởi động: đăng ký bảng mã lỗi CMS qua `,c.jsx(n.code,{children:`registerCmsErrorCauses`}),`, áp dụng cấu hình bộ xử lý mật khẩu tùy chỉnh (`,c.jsx(n.code,{children:`CmsPassword.init`}),`) và chuỗi kết nối CSDL (`,c.jsx(n.code,{children:`useCmsDb().setCmsDbConnectionString`}),`), sau đó khởi tạo bất biến các bản ghi mặc định bằng `,c.jsx(n.code,{children:`seedCmsDatabase`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Gọi `,c.jsx(n.code,{children:`registerCmsErrorCauses(options.errorCenter, options.causes)`}),` để các mô tả lỗi có cấu trúc sẵn sàng trước khi kiểm tra kết nối DB.`]}),`
`,c.jsxs(n.li,{children:[`Khi có `,c.jsx(n.code,{children:`options.password`}),`, cấu hình các hàm băm/xác thực mật khẩu tùy chỉnh qua `,c.jsx(n.code,{children:`CmsPassword.init(options.password.hash, options.password.verify)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Khi có `,c.jsx(n.code,{children:`options.connectionString`}),`, cập nhật URI kết nối dùng chung qua `,c.jsx(n.code,{children:`useCmsDb().setCmsDbConnectionString(options.connectionString)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Dùng `,c.jsx(n.code,{children:`options.database`}),` nếu được truyền hoặc lấy kết nối dùng chung qua `,c.jsx(n.code,{children:`useCmsDb().getCmsDb()`}),`, rồi thực thi `,c.jsx(n.code,{children:`await seedCmsDatabase(database)`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsInitOptions`}),` — Cấu hình khởi tạo tùy chọn:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string`}),` — Chuỗi kết nối PostgreSQL truyền cho `,c.jsx(n.code,{children:`useCmsDb().setCmsDbConnectionString()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database?: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động (mặc định `,c.jsx(n.code,{children:`useCmsDb().getCmsDb()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCenter?: ErrorCenterInstance`}),` — Thực thể `,c.jsx(n.code,{children:`ErrorCenter`}),` đích để đăng ký các nguyên nhân lỗi CMS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`causes?: ErrorCenterCauseList`}),` — Danh sách mô tả lỗi tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password?: CmsPasswordInitOptions`}),` — Tùy chọn cấu hình bộ xử lý mật khẩu:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hash?: CmsPasswordHashListener`}),` — Hàm callback băm mật khẩu tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`verify?: CmsPasswordVerifyListener`}),` — Hàm callback xác thực mật khẩu tùy chỉnh.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsSeedResult>`}),` — Đối tượng kết quả gồm `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),` và `,c.jsx(n.code,{children:`adminUser`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import argon2 from 'argon2'
import { initCms } from '@dxtmisha/cms-api'

// Khởi tạo với chuỗi kết nối và bộ băm mật khẩu Argon2 tùy chỉnh
const result = await initCms({
  connectionString: process.env.DATABASE_URL,
  password: {
    hash: password => argon2.hash(password),
    verify: (password, hash) => argon2.verify(hash, password)
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};