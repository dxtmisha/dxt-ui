import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/initCmsApi - Khởi tạo hạ tầng lõi CMS`}),`
`,c.jsx(n.h1,{id:`initcmsapi`,children:c.jsx(n.code,{children:`initCmsApi`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo hạ tầng vận hành cốt lõi của CMS theo đúng trình tự khởi động: đăng ký bảng mã lỗi CMS qua `,c.jsx(n.code,{children:`registerCmsErrorCauses`}),`, áp dụng cấu hình bộ xử lý mật khẩu tùy chỉnh (`,c.jsx(n.code,{children:`CmsPassword.init`}),`) và chuỗi kết nối CSDL (`,c.jsx(n.code,{children:`useCmsDb().setCmsDbConnectionString`}),`), sau đó khởi tạo bất biến các bản ghi mặc định bằng `,c.jsx(n.code,{children:`seedCmsDatabase`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Gọi `,c.jsx(n.code,{children:`registerCmsErrorCauses(options.errorCenter, options.causes)`}),` để các mô tả lỗi có cấu trúc sẵn sàng trước khi kiểm tra kết nối DB.`]}),`
`,c.jsxs(n.li,{children:[`Đăng ký bộ từ điển mặc định của `,c.jsx(n.code,{children:`cms-api`}),` (`,c.jsx(n.code,{children:`translateList`}),` + từ điển tiếng Anh) và các `,c.jsx(n.code,{children:`options.translateFiles`}),` / `,c.jsx(n.code,{children:`options.translateLocations`}),` tùy chọn qua `,c.jsx(n.code,{children:`Translate`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Áp dụng các provider và cấu hình tùy chọn (`,c.jsx(n.code,{children:`password`}),`, `,c.jsx(n.code,{children:`file`}),`, `,c.jsx(n.code,{children:`email`}),`, `,c.jsx(n.code,{children:`sms`}),`, `,c.jsx(n.code,{children:`storage`}),`, `,c.jsx(n.code,{children:`auth`}),`, `,c.jsx(n.code,{children:`passwordReset`}),`, `,c.jsx(n.code,{children:`connectionString`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Khi `,c.jsx(n.code,{children:`options.seed === false`}),`, bỏ qua kết nối DB và quá trình seed, trả về `,c.jsx(n.code,{children:`CmsSeedResult`}),` rỗng. Ngược lại lấy `,c.jsx(n.code,{children:`options.database`}),` hoặc `,c.jsx(n.code,{children:`useCmsDb().getCmsDb()`}),` và thực thi `,c.jsx(n.code,{children:`await seedCmsDatabase(database, seedOptions)`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsApiInitOptions`}),` — Cấu hình khởi tạo tùy chọn:`,`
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
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateFiles?: TranslateDataFile`}),` — Bộ nạp tệp dịch lười bổ sung sau bộ từ điển mặc định của `,c.jsx(n.code,{children:`cms-api`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateLocations?: Record<string, Record<string, string>>`}),` — Từ điển dịch đồng bộ bổ sung theo ngôn ngữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seed?: boolean | CmsSeedOptions`}),` — Điều khiển seed CSDL: `,c.jsx(n.code,{children:`true`}),` (mặc định) seed dữ liệu chuẩn, `,c.jsx(n.code,{children:`false`}),` bỏ qua seed không truy cập DB, hoặc truyền `,c.jsx(n.code,{children:`CmsSeedOptions`}),` (`,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),`, `,c.jsx(n.code,{children:`adminUser`}),`) để bổ sung/ghi đè dữ liệu mặc định.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsSeedResult>`}),` — Đối tượng kết quả gồm `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),` và `,c.jsx(n.code,{children:`adminUser`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import argon2 from 'argon2'
import { initCmsApi } from '@dxtmisha/cms-api'

// Khởi tạo với chuỗi kết nối và bộ băm mật khẩu Argon2 tùy chỉnh
const result = await initCmsApi({
  connectionString: process.env.DATABASE_URL,
  password: {
    hash: password => argon2.hash(password),
    verify: (password, hash) => argon2.verify(hash, password)
  }
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};