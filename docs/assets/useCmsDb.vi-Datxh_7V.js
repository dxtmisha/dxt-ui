import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Composables/useCmsDb - Thực thể CSDL dùng chung`}),`
`,c.jsx(n.h1,{id:`usecmsdb`,children:c.jsx(n.code,{children:`useCmsDb`})}),`
`,c.jsxs(n.p,{children:[`Composable cung cấp các hàm quản lý kết nối và vòng đời cơ sở dữ liệu dựa trên một singleton `,c.jsx(n.code,{children:`CmsDbInstance`}),` dùng chung được khởi tạo lười trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Mọi lời gọi `,c.jsx(n.code,{children:`useCmsDb()`}),` trong cùng tiến trình Node.js đều trả về các hàm gắn với cùng một thực thể `,c.jsx(n.code,{children:`CmsDbInstance`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Truy cập Singleton dùng chung`}),` — khởi tạo lười một `,c.jsx(n.code,{children:`CmsDbInstance`}),` duy nhất ở lần gọi đầu tiên và chia sẻ cho toàn bộ các lớp xử lý CSDL của CMS (bao gồm tham số mặc định `,c.jsx(n.code,{children:`databaseInstance`}),` trong `,c.jsx(n.code,{children:`CmsDbAbstract`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết nối lười (Lazy Connection)`}),` — không mở kết nối PostgreSQL cho đến khi `,c.jsx(n.code,{children:`getCmsDb()`}),` hoặc `,c.jsx(n.code,{children:`cmsDbInstance.get()`}),` được gọi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Các hàm vòng đời thống nhất`}),` — cung cấp trực tiếp các hàm cấu hình chuỗi kết nối (`,c.jsx(n.code,{children:`setCmsDbConnectionString`}),`), lấy thực thể Drizzle (`,c.jsx(n.code,{children:`getCmsDb`}),`) và đóng client an toàn (`,c.jsx(n.code,{children:`closeCmsDb`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Trả về (`,c.jsx(n.code,{children:`UseCmsDbReturn`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cmsDbInstance: CmsDbInstance`}),` — Thực thể `,c.jsx(n.code,{children:`CmsDbInstance`}),` dùng chung đang được quản lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCmsDb: () => CmsDb`}),` — Trả về thực thể cơ sở dữ liệu Drizzle PostgreSQL, khởi tạo lười khi cần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCmsDbConnectionString: (connectionString?: string) => void`}),` — Cập nhật chuỗi kết nối PostgreSQL trên `,c.jsx(n.code,{children:`CmsDbInstance`}),` dùng chung, tự động đóng client cũ chạy nền khi URI thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`closeCmsDb: () => Promise<void>`}),` — Đóng kết nối client PostgreSQL nền một cách an toàn và chờ mọi tiến trình đóng đang chạy hoàn tất.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useCmsDb } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h2,{id:`kiến-trúc`,children:`Kiến trúc`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useCmsDb`}),` lưu giữ một tham chiếu `,c.jsx(n.code,{children:`CmsDbInstance`}),` duy nhất ở phạm vi module và tạo ra ở lần gọi đầu tiên. Các lớp cơ sở như `,c.jsx(n.code,{children:`CmsDbAbstract`}),` dùng `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` làm giá trị mặc định cho tham số `,c.jsx(n.code,{children:`databaseInstance`}),`, đồng thời vẫn cho phép truyền riêng `,c.jsx(n.code,{children:`new CmsDbInstance(...)`}),` để cách ly hoàn toàn trong ứng dụng hoặc kiểm thử đơn vị.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};