import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbInstance - Vòng đời thực thể CSDL`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdbinstance`,children:`Lớp CmsDbInstance`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbInstance`}),` quản lý thực thể cơ sở dữ liệu Drizzle PostgreSQL được khởi tạo lười (lazy) cho CMS cùng toàn bộ vòng đời kết nối trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Lớp sẽ tạo client `,c.jsx(n.code,{children:`postgres`}),` nền thông qua `,c.jsx(n.code,{children:`CmsDbQuery.create()`}),` ở lần truy cập đầu tiên, lưu vào bộ nhớ đệm cho các truy vấn tiếp theo và đóng kết nối an toàn khi chuỗi kết nối thay đổi hoặc khi gọi `,c.jsx(n.code,{children:`close()`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo lười (Lazy Initialization)`}),` — trì hoãn việc mở kết nối PostgreSQL cho đến lần gọi `,c.jsx(n.code,{children:`get()`}),` đầu tiên, tránh mở kết nối thừa khi nạp module.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cấu hình trì hoãn`}),` — chấp nhận `,c.jsx(n.code,{children:`connectionString`}),` tùy chọn trong hàm khởi tạo hoặc cập nhật sau thông qua phương thức nối chuỗi `,c.jsx(n.code,{children:`setConnectionString()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết nối lại an toàn khi đổi URI`}),` — khi thay đổi `,c.jsx(n.code,{children:`connectionString`}),`, client trước đó sẽ được tách ra và đóng chạy nền (không gây unhandled promise rejection) và một thực thể mới sẽ được tạo ở lần gọi `,c.jsx(n.code,{children:`get()`}),` kế tiếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Rào chắn đóng đồng thời (Close Barrier)`}),` — theo dõi các tiến trình đóng đang chạy thông qua promise nội bộ để các lần gọi `,c.jsx(n.code,{children:`close()`}),` đồng thời hoặc nối tiếp đều chờ toàn bộ client đã tách đóng hoàn tất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định tuyến lỗi an toàn, không rò rỉ thông tin đăng nhập`}),` — báo lỗi chuỗi kết nối thiếu/rỗng và lỗi đóng client qua `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` (`,c.jsx(n.code,{children:`group: 'cms-db'`}),`, `,c.jsx(n.code,{children:`code: 'connection'`}),`) mà không làm lộ mật khẩu trong URI vào dữ liệu lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cách ly giữa các thực thể`}),` — trạng thái được lưu hoàn toàn cục bộ trong từng thực thể, thuận tiện cho kiểm thử và môi trường đa cơ sở dữ liệu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h4,{id:`new-cmsdbinstance`,children:c.jsx(n.code,{children:`new CmsDbInstance`})}),`
`,c.jsxs(n.p,{children:[`Tạo một trình quản lý thực thể cơ sở dữ liệu CMS mới mà chưa mở kết nối mạng cho đến khi `,c.jsx(n.code,{children:`get()`}),` được gọi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string`}),` — Chuỗi kết nối (URI) PostgreSQL tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsDbInstance`}),` — Trình quản lý thực thể cơ sở dữ liệu mới.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbInstance } from '@dxtmisha/cms-api'

const dbInstance = new CmsDbInstance('postgres://user:password@localhost:5432/cms')
`})}),`
`,c.jsx(n.h3,{id:`trạng-thái-và-truy-cập`,children:`Trạng thái và truy cập`}),`
`,c.jsx(n.h4,{id:`has`,children:c.jsx(n.code,{children:`has`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem thực thể cơ sở dữ liệu Drizzle được quản lý đã được khởi tạo và lưu đệm hay chưa.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu đã được khởi tạo và đang được lưu đệm, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (!dbInstance.has()) {
  console.log('Kết nối cơ sở dữ liệu chưa được mở')
}
`})}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Trả về thực thể cơ sở dữ liệu Drizzle CMS đã lưu đệm, khởi tạo lười qua `,c.jsx(n.code,{children:`CmsDbQuery.create(connectionString)`}),` ở lần truy cập đầu tiên. Ném `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`group: 'cms-db'`}),`, `,c.jsx(n.code,{children:`code: 'connection'`}),`) khi `,c.jsx(n.code,{children:`connectionString`}),` bị thiếu hoặc rỗng (`,c.jsx(n.code,{children:`!isFilled(connectionString)`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsDb`}),` — Thực thể cơ sở dữ liệu Drizzle PostgreSQL đã gắn kiểu.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbInstance } from '@dxtmisha/cms-api'

const dbInstance = new CmsDbInstance(process.env.DATABASE_URL)
const database = dbInstance.get()
`})}),`
`,c.jsx(n.h3,{id:`cấu-hình-và-vòng-đời`,children:`Cấu hình và vòng đời`}),`
`,c.jsx(n.h4,{id:`setconnectionstring`,children:c.jsx(n.code,{children:`setConnectionString`})}),`
`,c.jsx(n.p,{children:`Cập nhật chuỗi kết nối PostgreSQL. Khi URI mới khác với giá trị hiện tại, thực thể đang lưu đệm sẽ được tách ra và đóng chạy nền mà không gây lỗi rejection chưa được xử lý. Gọi lại với cùng một URI sẽ giữ nguyên thực thể đang lưu đệm.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string`}),` — Chuỗi kết nối PostgreSQL mới, hoặc `,c.jsx(n.code,{children:`undefined`}),` để xóa cấu hình.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể `,c.jsx(n.code,{children:`CmsDbInstance`}),` hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const dbInstance = new CmsDbInstance()
  .setConnectionString('postgres://user:password@localhost:5432/cms')

const database = dbInstance.get()
`})}),`
`,c.jsx(n.h4,{id:`close`,children:c.jsx(n.code,{children:`close`})}),`
`,c.jsxs(n.p,{children:[`Đóng client PostgreSQL nền (`,c.jsx(n.code,{children:`$client.end()`}),`) của thực thể đang lưu đệm và chờ mọi tiến trình đóng chạy nền trước đó hoàn tất (ví dụ từ `,c.jsx(n.code,{children:`setConnectionString()`}),` hoặc các lần gọi `,c.jsx(n.code,{children:`close()`}),` đồng thời). Lỗi khi đóng client được định tuyến qua `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` với `,c.jsx(n.code,{children:`group: 'cms-db'`}),`, `,c.jsx(n.code,{children:`code: 'connection'`}),` và giữ nguyên `,c.jsx(n.code,{children:`Error.cause`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),` — Hoàn tất sau khi kết nối hiện tại và mọi kết nối client đã tách trước đó đều đã đóng xong.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await dbInstance.close()
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsdb`,children:`CmsDb`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`PostgresJsDatabase<typeof cmsSchema> & { $client?: Sql }`}),` — Thực thể cơ sở dữ liệu Drizzle PostgreSQL gắn với `,c.jsx(n.code,{children:`cmsSchema`}),`, tùy chọn cung cấp client `,c.jsx(n.code,{children:`postgres.js`}),` nền để đóng kết nối an toàn qua `,c.jsx(n.code,{children:`$client.end()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`vòng-đời-kết-nối-và-xử-lý-đồng-thời`,children:`Vòng đời kết nối và xử lý đồng thời`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsDbInstance`}),` đảm bảo cơ chế đóng kết nối nhất quán khi cấu hình lại nhanh hoặc tắt đồng thời:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tách thực thể tức thì`}),`: `,c.jsx(n.code,{children:`close()`}),` xóa `,c.jsx(n.code,{children:`this.instance = undefined`}),` một cách đồng bộ trước khi `,c.jsx(n.code,{children:`await $client.end()`}),`, đảm bảo các lệnh `,c.jsx(n.code,{children:`close()`}),` đồng thời không gọi `,c.jsx(n.code,{children:`end()`}),` hai lần trên cùng một client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đóng song song và rào chắn chờ`}),`: Nếu client trước đó vẫn đang đóng chạy nền sau `,c.jsx(n.code,{children:`setConnectionString()`}),`, lệnh `,c.jsx(n.code,{children:`close()`}),` mới sẽ bắt đầu đóng client mới song song ngay lập tức và giữ rào chắn nội bộ cho tới khi mọi client đóng xong.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khôi phục sau lỗi`}),`: Nếu `,c.jsx(n.code,{children:`CmsDbQuery.create()`}),` ném lỗi trong `,c.jsx(n.code,{children:`get()`}),`, trạng thái lỗi không bị lưu đệm, cho phép khôi phục ngay sau khi thiết lập lại URI hợp lệ.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};