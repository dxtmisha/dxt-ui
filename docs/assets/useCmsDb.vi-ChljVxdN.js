import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Composables/useCmsDb - Thực thể CSDL dùng chung`}),`
`,c.jsx(t.h1,{id:`usecmsdb`,children:c.jsx(t.code,{children:`useCmsDb`})}),`
`,c.jsxs(t.p,{children:[`Composable cung cấp các hàm quản lý kết nối và vòng đời cơ sở dữ liệu dựa trên một singleton `,c.jsx(t.code,{children:`CmsDbInstance`}),` dùng chung được khởi tạo lười trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Mọi lời gọi `,c.jsx(t.code,{children:`useCmsDb()`}),` trong cùng tiến trình Node.js đều trả về các hàm gắn với cùng một thực thể `,c.jsx(t.code,{children:`CmsDbInstance`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Truy cập Singleton dùng chung`}),` — khởi tạo lười một `,c.jsx(t.code,{children:`CmsDbInstance`}),` duy nhất ở lần gọi đầu tiên và chia sẻ cho toàn bộ các lớp xử lý CSDL của CMS (bao gồm tham số mặc định `,c.jsx(t.code,{children:`databaseInstance`}),` trong `,c.jsx(t.code,{children:`CmsDbAbstract`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kết nối lười (Lazy Connection)`}),` — không mở kết nối PostgreSQL cho đến khi `,c.jsx(t.code,{children:`getCmsDb()`}),` hoặc `,c.jsx(t.code,{children:`cmsDbInstance.get()`}),` được gọi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Các hàm vòng đời thống nhất`}),` — cung cấp trực tiếp các hàm cấu hình chuỗi kết nối (`,c.jsx(t.code,{children:`setCmsDbConnectionString`}),`), lấy thực thể Drizzle (`,c.jsx(t.code,{children:`getCmsDb`}),`) và đóng client an toàn (`,c.jsx(t.code,{children:`closeCmsDb`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Trả về (`,c.jsx(t.code,{children:`UseCmsDbReturn`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cmsDbInstance: CmsDbInstance`}),` — Thực thể `,c.jsx(t.code,{children:`CmsDbInstance`}),` dùng chung đang được quản lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCmsDb: () => CmsDb`}),` — Trả về thực thể cơ sở dữ liệu Drizzle PostgreSQL, khởi tạo lười khi cần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCmsDbConnectionString: (connectionString?: string) => void`}),` — Cập nhật chuỗi kết nối PostgreSQL trên `,c.jsx(t.code,{children:`CmsDbInstance`}),` dùng chung, tự động đóng client cũ chạy nền khi URI thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`closeCmsDb: () => Promise<void>`}),` — Đóng kết nối client PostgreSQL nền một cách an toàn và chờ mọi tiến trình đóng đang chạy hoàn tất.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useCmsDb } from '@dxtmisha/cms-api'

const {
  cmsDbInstance,
  setCmsDbConnectionString,
  getCmsDb,
  closeCmsDb
} = useCmsDb()

// Cấu hình chuỗi kết nối PostgreSQL khi khởi động máy chủ
setCmsDbConnectionString(process.env.DATABASE_URL)

// Khởi tạo lười và lấy thực thể cơ sở dữ liệu Drizzle
const database = getCmsDb()

// Đóng kết nối an toàn khi tắt tiến trình
await closeCmsDb()
`})}),`
`,c.jsx(t.h2,{id:`kiến-trúc`,children:`Kiến trúc`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`useCmsDb`}),` lưu giữ một tham chiếu `,c.jsx(t.code,{children:`CmsDbInstance`}),` duy nhất ở phạm vi module và tạo ra ở lần gọi đầu tiên. Các lớp cơ sở như `,c.jsx(t.code,{children:`CmsDbAbstract`}),` dùng `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` làm giá trị mặc định cho tham số `,c.jsx(t.code,{children:`databaseInstance`}),`, đồng thời vẫn cho phép truyền riêng `,c.jsx(t.code,{children:`new CmsDbInstance(...)`}),` để cách ly hoàn toàn trong ứng dụng hoặc kiểm thử đơn vị.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};