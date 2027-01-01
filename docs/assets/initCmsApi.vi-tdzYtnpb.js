import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/initCmsApi - Khởi tạo hạ tầng lõi CMS`}),`
`,c.jsx(t.h1,{id:`initcmsapi`,children:c.jsx(t.code,{children:`initCmsApi`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo hạ tầng vận hành cốt lõi của CMS theo đúng trình tự khởi động: đăng ký bảng mã lỗi CMS qua `,c.jsx(t.code,{children:`registerCmsErrorCauses`}),`, áp dụng cấu hình bộ xử lý mật khẩu tùy chỉnh (`,c.jsx(t.code,{children:`CmsPassword.init`}),`) và chuỗi kết nối CSDL (`,c.jsx(t.code,{children:`useCmsDb().setCmsDbConnectionString`}),`), sau đó khởi tạo bất biến các bản ghi mặc định bằng `,c.jsx(t.code,{children:`seedCmsDatabase`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Gọi `,c.jsx(t.code,{children:`registerCmsErrorCauses(options.errorCenter, options.causes)`}),` để các mô tả lỗi có cấu trúc sẵn sàng trước khi kiểm tra kết nối DB.`]}),`
`,c.jsxs(t.li,{children:[`Đăng ký bộ từ điển mặc định của `,c.jsx(t.code,{children:`cms-api`}),` (`,c.jsx(t.code,{children:`translateList`}),` + từ điển tiếng Anh) và các `,c.jsx(t.code,{children:`options.translateFiles`}),` / `,c.jsx(t.code,{children:`options.translateLocations`}),` tùy chọn qua `,c.jsx(t.code,{children:`Translate`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Áp dụng các provider và cấu hình tùy chọn (`,c.jsx(t.code,{children:`password`}),`, `,c.jsx(t.code,{children:`file`}),`, `,c.jsx(t.code,{children:`email`}),`, `,c.jsx(t.code,{children:`sms`}),`, `,c.jsx(t.code,{children:`storage`}),`, `,c.jsx(t.code,{children:`auth`}),`, `,c.jsx(t.code,{children:`passwordReset`}),`, `,c.jsx(t.code,{children:`connectionString`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Khi `,c.jsx(t.code,{children:`options.seed === false`}),`, bỏ qua kết nối DB và quá trình seed, trả về `,c.jsx(t.code,{children:`CmsSeedResult`}),` rỗng. Ngược lại lấy `,c.jsx(t.code,{children:`options.database`}),` hoặc `,c.jsx(t.code,{children:`useCmsDb().getCmsDb()`}),` và thực thi `,c.jsx(t.code,{children:`await seedCmsDatabase(database, seedOptions)`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsApiInitOptions`}),` — Cấu hình khởi tạo tùy chọn:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString?: string`}),` — Chuỗi kết nối PostgreSQL truyền cho `,c.jsx(t.code,{children:`useCmsDb().setCmsDbConnectionString()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database?: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động (mặc định `,c.jsx(t.code,{children:`useCmsDb().getCmsDb()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenter?: ErrorCenterInstance`}),` — Thực thể `,c.jsx(t.code,{children:`ErrorCenter`}),` đích để đăng ký các nguyên nhân lỗi CMS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`causes?: ErrorCenterCauseList`}),` — Danh sách mô tả lỗi tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password?: CmsPasswordInitOptions`}),` — Tùy chọn cấu hình bộ xử lý mật khẩu:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hash?: CmsPasswordHashListener`}),` — Hàm callback băm mật khẩu tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`verify?: CmsPasswordVerifyListener`}),` — Hàm callback xác thực mật khẩu tùy chỉnh.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateFiles?: TranslateDataFile`}),` — Bộ nạp tệp dịch lười bổ sung sau bộ từ điển mặc định của `,c.jsx(t.code,{children:`cms-api`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateLocations?: Record<string, Record<string, string>>`}),` — Từ điển dịch đồng bộ bổ sung theo ngôn ngữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seed?: boolean | CmsSeedOptions`}),` — Điều khiển seed CSDL: `,c.jsx(t.code,{children:`true`}),` (mặc định) seed dữ liệu chuẩn, `,c.jsx(t.code,{children:`false`}),` bỏ qua seed không truy cập DB, hoặc truyền `,c.jsx(t.code,{children:`CmsSeedOptions`}),` (`,c.jsx(t.code,{children:`createdOrigins`}),`, `,c.jsx(t.code,{children:`permissions`}),`, `,c.jsx(t.code,{children:`roles`}),`, `,c.jsx(t.code,{children:`adminUser`}),`) để bổ sung/ghi đè dữ liệu mặc định.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsSeedResult>`}),` — Đối tượng kết quả gồm `,c.jsx(t.code,{children:`createdOrigins`}),`, `,c.jsx(t.code,{children:`permissions`}),`, `,c.jsx(t.code,{children:`roles`}),` và `,c.jsx(t.code,{children:`adminUser`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import argon2 from 'argon2'
import { initCmsApi } from '@dxtmisha/cms-api'

// Khởi tạo với chuỗi kết nối và bộ băm mật khẩu Argon2 tùy chỉnh
const result = await initCmsApi({
  connectionString: process.env.DATABASE_URL,
  password: {
    hash: password => argon2.hash(password),
    verify: (password, hash) => argon2.verify(hash, password)
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};