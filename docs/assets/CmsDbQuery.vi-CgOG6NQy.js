import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbQuery - Thực thi truy vấn CSDL (Static)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdbquery`,children:`Lớp CmsDbQuery`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbQuery`}),` là `,c.jsx(t.strong,{children:`Lớp tiện ích tĩnh chính`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` dùng để khởi tạo thực thể cơ sở dữ liệu Drizzle PostgreSQL và thực thi các truy vấn CRUD cũng như tổng hợp có kiểu dữ liệu chặt chẽ, tích hợp xử lý lỗi tập trung qua `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giao diện tĩnh thống nhất`}),` — thực thi các thao tác `,c.jsx(t.code,{children:`create`}),`, `,c.jsx(t.code,{children:`execute`}),`, `,c.jsx(t.code,{children:`has`}),`, `,c.jsx(t.code,{children:`findOne`}),`, `,c.jsx(t.code,{children:`find`}),`, `,c.jsx(t.code,{children:`findByRelation`}),`, `,c.jsx(t.code,{children:`count`}),`, `,c.jsx(t.code,{children:`insert`}),`, `,c.jsx(t.code,{children:`update`}),` và `,c.jsx(t.code,{children:`delete`}),` mà không cần khởi tạo đối tượng thủ công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ giao dịch (Transaction)`}),` — mọi phương thức truy vấn đều chấp nhận cả thực thể `,c.jsx(t.code,{children:`CmsDb`}),` gốc lẫn trình thực thi giao dịch Drizzle (`,c.jsx(t.code,{children:`CmsDbExecutor`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định tuyến lỗi tập trung`}),` — chuyển tiếp mọi ngoại lệ của CSDL và driver thông qua `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` với các mã lỗi theo nghiệp vụ (`,c.jsx(t.code,{children:`connection`}),`, `,c.jsx(t.code,{children:`query`}),`, `,c.jsx(t.code,{children:`read`}),`, `,c.jsx(t.code,{children:`count`}),`, `,c.jsx(t.code,{children:`create`}),`, `,c.jsx(t.code,{children:`update`}),`, `,c.jsx(t.code,{children:`delete`}),`) cùng nhóm lỗi `,c.jsx(t.code,{children:`errorGroup`}),` có thể tùy chỉnh (mặc định là `,c.jsx(t.code,{children:`CMS_DB_ERROR_GROUP`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Bảo vệ khi điều kiện `,c.jsx(t.code,{children:`WHERE`}),` trống`]}),` — `,c.jsx(t.code,{children:`has()`}),`, `,c.jsx(t.code,{children:`findOne()`}),`, `,c.jsx(t.code,{children:`update()`}),` và `,c.jsx(t.code,{children:`delete()`}),` tự động dừng sớm mà không truy vấn CSDL khi `,c.jsx(t.code,{children:`whereCondition`}),` là `,c.jsx(t.code,{children:`undefined`}),`, tránh quét hoặc thay đổi nhầm toàn bộ bảng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra dữ liệu cập nhật an toàn`}),` — `,c.jsx(t.code,{children:`update()`}),` bỏ qua truy vấn và trả về `,c.jsx(t.code,{children:`undefined`}),` khi `,c.jsx(t.code,{children:`values`}),` không phải đối tượng thuần hoặc không có thuộc tính riêng nào khác `,c.jsx(t.code,{children:`undefined`}),`, đồng thời vẫn giữ nguyên các giá trị falsy hợp lệ (`,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`null`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sắp xếp và phân trang nhất quán`}),` — `,c.jsx(t.code,{children:`find()`}),` chuẩn hóa `,c.jsx(t.code,{children:`orderBy`}),` qua `,c.jsx(t.code,{children:`toOrderBy(table, options.orderBy)`}),` (mặc định sắp xếp tăng dần theo `,c.jsx(t.code,{children:`table.id`}),`) và hỗ trợ các tùy chọn `,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, bao gồm cả giá trị `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`kết-nối-và-thực-thi`,children:`Kết nối và thực thi`}),`
`,c.jsx(t.h4,{id:`cmsdbquerycreate`,children:c.jsx(t.code,{children:`CmsDbQuery.create`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo client `,c.jsx(t.code,{children:`postgres`}),` từ chuỗi kết nối PostgreSQL và bọc bằng Drizzle ORM gắn với `,c.jsx(t.code,{children:`cmsSchema`}),`. Các lỗi khởi tạo đồng bộ được định tuyến qua `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` với `,c.jsx(t.code,{children:`group: 'cms-db'`}),` và `,c.jsx(t.code,{children:`code: 'connection'`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString: string`}),` — Chuỗi kết nối (URI) tới PostgreSQL.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsDb`}),` — Thực thể cơ sở dữ liệu Drizzle PostgreSQL đã gắn kiểu và schema CMS.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbQuery } from '@dxtmisha/cms-api'

const database = CmsDbQuery.create('postgres://user:password@localhost:5432/cms')
`})}),`
`,c.jsx(t.h4,{id:`cmsdbqueryexecute`,children:c.jsx(t.code,{children:`CmsDbQuery.execute`})}),`
`,c.jsxs(t.p,{children:[`Thực thi một callback thao tác CSDL bất đồng bộ (hoặc `,c.jsx(t.code,{children:`PromiseLike`}),`) và định tuyến mọi ngoại lệ phát sinh qua `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),`. Các thực thể `,c.jsx(t.code,{children:`ErrorCenterError`}),` sẵn có được ném lại mà không bọc trùng lặp.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => PromiseLike<TResult>`}),` — Callback thao tác CSDL bất đồng bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string = 'query'`}),` — Mã lỗi ErrorCenter khi xảy ra sự cố.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: string = CMS_DB_ERROR_GROUP`}),` — Nhóm lỗi ErrorCenter khi xảy ra sự cố (mặc định `,c.jsx(t.code,{children:`'cms-db'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TResult>`}),` — Kết quả trả về của callback.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbQuery } from '@dxtmisha/cms-api'

const result = await CmsDbQuery.execute(
  () => database.select().from(permissions),
  'read',
  'cms-permission'
)
`})}),`
`,c.jsx(t.h3,{id:`truy-vấn-đọc-và-đếm`,children:`Truy vấn đọc và đếm`}),`
`,c.jsx(t.h4,{id:`cmsdbqueryhas`,children:c.jsx(t.code,{children:`CmsDbQuery.has`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem có tồn tại ít nhất một bản ghi khớp với điều kiện SQL trong bảng được chỉ định hay không. Chỉ chọn cột `,c.jsx(t.code,{children:`{ id: table.id }`}),` thông qua `,c.jsx(t.code,{children:`findOne()`}),` và trả về `,c.jsx(t.code,{children:`false`}),` mà không truy vấn khi `,c.jsx(t.code,{children:`whereCondition`}),` là `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Trình thực thi CSDL hoặc giao dịch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — Schema bảng Drizzle PostgreSQL có cột `,c.jsx(t.code,{children:`id`}),` bắt buộc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition: SQL | undefined`}),` — Điều kiện lọc SQL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Nhóm lỗi ErrorCenter tùy chọn (mặc định `,c.jsx(t.code,{children:`'cms-db'`}),`, mã lỗi `,c.jsx(t.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu có bản ghi phù hợp, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery } from '@dxtmisha/cms-api'

const exists = await CmsDbQuery.has(
  database,
  permissions,
  eq(permissions.id, 10),
  'cms-permission'
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbqueryfindone`,children:c.jsx(t.code,{children:`CmsDbQuery.findOne`})}),`
`,c.jsxs(t.p,{children:[`Tìm một bản ghi duy nhất khớp với điều kiện SQL trong bảng được chỉ định bằng `,c.jsx(t.code,{children:`.limit(1)`}),`. Trả về `,c.jsx(t.code,{children:`undefined`}),` mà không truy vấn khi `,c.jsx(t.code,{children:`whereCondition`}),` là `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Trình thực thi CSDL hoặc giao dịch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — Schema bảng Drizzle PostgreSQL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition: SQL | undefined`}),` — Điều kiện lọc SQL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`select?: SelectedFields`}),` — Bản đồ chọn cột Drizzle tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Nhóm lỗi ErrorCenter tùy chọn (mặc định `,c.jsx(t.code,{children:`'cms-db'`}),`, mã lỗi `,c.jsx(t.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TRecord | undefined>`}),` — Bản ghi tìm thấy hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery, type CmsPermission } from '@dxtmisha/cms-api'

const record = await CmsDbQuery.findOne<CmsPermission>(
  database,
  permissions,
  eq(permissions.id, 10)
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbqueryfind`,children:c.jsx(t.code,{children:`CmsDbQuery.find`})}),`
`,c.jsxs(t.p,{children:[`Truy vấn danh sách bản ghi khớp với điều kiện SQL tùy chọn, hỗ trợ chọn cột (`,c.jsx(t.code,{children:`select`}),`), sắp xếp (`,c.jsx(t.code,{children:`toOrderBy`}),`) và phân trang (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Trình thực thi CSDL hoặc giao dịch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — Schema bảng Drizzle PostgreSQL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition?: SQL`}),` — Điều kiện lọc SQL tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsDbFindOptions = {}`}),` — Tùy chọn chọn cột (`,c.jsx(t.code,{children:`select`}),`), sắp xếp (`,c.jsx(t.code,{children:`orderBy`}),`) và phân trang (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Nhóm lỗi ErrorCenter tùy chọn (mặc định `,c.jsx(t.code,{children:`'cms-db'`}),`, mã lỗi `,c.jsx(t.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TRecord[]>`}),` — Danh sách các bản ghi phù hợp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { desc, eq } from 'drizzle-orm'
import { CmsDbQuery, CmsSystemStatus, type CmsPermission } from '@dxtmisha/cms-api'

const list = await CmsDbQuery.find<CmsPermission>(
  database,
  permissions,
  eq(permissions.systemStatus, CmsSystemStatus.active),
  {
    orderBy: desc(permissions.id),
    limit: 20,
    offset: 0
  }
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbqueryfindbyrelation`,children:c.jsx(t.code,{children:`CmsDbQuery.findByRelation`})}),`
`,c.jsxs(t.p,{children:[`Truy vấn các bản ghi của bảng đích liên kết với thực thể nguồn thông qua bảng trung gian (`,c.jsx(t.code,{children:`INNER JOIN`}),`), chuẩn hóa sắp xếp qua `,c.jsx(t.code,{children:`toOrderBy(options.targetTable, options.orderBy)`}),`. Trả về mảng rỗng mà không truy vấn CSDL khi `,c.jsx(t.code,{children:`options.sourceId`}),` không phải số nguyên dương hợp lệ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Trình thực thi CSDL hoặc giao dịch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsDbRelationFindOptions<TTargetTable>`}),` — Bảng trung gian, các cột nối nguồn/đích, `,c.jsx(t.code,{children:`sourceId`}),`, `,c.jsx(t.code,{children:`targetTable`}),` và `,c.jsx(t.code,{children:`orderBy`}),` tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Nhóm lỗi ErrorCenter tùy chọn (mặc định `,c.jsx(t.code,{children:`'cms-db'`}),`, mã lỗi `,c.jsx(t.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TRecord[]>`}),` — Danh sách các bản ghi liên quan của bảng đích (mặc định `,c.jsx(t.code,{children:`TTargetTable['$inferSelect']`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbQuery } from '@dxtmisha/cms-api'

const assignedPermissions = await CmsDbQuery.findByRelation(
  database,
  {
    relationTable: rolePermissions,
    sourceColumn: rolePermissions.roleId,
    sourceId: 2,
    targetColumn: rolePermissions.permissionId,
    targetTable: permissions
  },
  'cms-role'
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbquerycount`,children:c.jsx(t.code,{children:`CmsDbQuery.count`})}),`
`,c.jsxs(t.p,{children:[`Đếm số lượng bản ghi khớp với điều kiện SQL tùy chọn trong bảng được chỉ định. Trả về `,c.jsx(t.code,{children:`0`}),` khi không có dòng kết quả.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Trình thực thi CSDL hoặc giao dịch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — Schema bảng Drizzle PostgreSQL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition?: SQL`}),` — Điều kiện lọc SQL tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Nhóm lỗi ErrorCenter tùy chọn (mặc định `,c.jsx(t.code,{children:`'cms-db'`}),`, mã lỗi `,c.jsx(t.code,{children:`'count'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<number>`}),` — Số lượng bản ghi phù hợp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery, CmsSystemStatus } from '@dxtmisha/cms-api'

const total = await CmsDbQuery.count(
  database,
  permissions,
  eq(permissions.systemStatus, CmsSystemStatus.active)
)
`})}),`
`,c.jsx(t.h3,{id:`truy-vấn-ghi-và-xóa`,children:`Truy vấn ghi và xóa`}),`
`,c.jsx(t.h4,{id:`cmsdbqueryinsert`,children:c.jsx(t.code,{children:`CmsDbQuery.insert`})}),`
`,c.jsxs(t.p,{children:[`Chèn một bản ghi mới vào bảng được chỉ định và trả về dòng đầu tiên vừa chèn thông qua `,c.jsx(t.code,{children:`.returning()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Trình thực thi CSDL hoặc giao dịch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: TTable`}),` — Schema bảng Drizzle PostgreSQL (`,c.jsx(t.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Giá trị các cột cần chèn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Nhóm lỗi ErrorCenter tùy chọn (mặc định `,c.jsx(t.code,{children:`'cms-db'`}),`, mã lỗi `,c.jsx(t.code,{children:`'create'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TRecord | undefined>`}),` — Bản ghi vừa được chèn hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbQuery, type CmsPermission } from '@dxtmisha/cms-api'

const created = await CmsDbQuery.insert<CmsPermission, typeof permissions>(
  database,
  permissions,
  {
    code: 'posts:read',
    name: 'Read Posts'
  },
  'cms-permission'
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbqueryupdate`,children:c.jsx(t.code,{children:`CmsDbQuery.update`})}),`
`,c.jsxs(t.p,{children:[`Cập nhật các bản ghi khớp với điều kiện SQL và trả về dòng đầu tiên được cập nhật thông qua `,c.jsx(t.code,{children:`.returning()`}),`. Trả về `,c.jsx(t.code,{children:`undefined`}),` mà không thực thi truy vấn nếu `,c.jsx(t.code,{children:`whereCondition`}),` là `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`values`}),` không phải đối tượng thuần, hoặc `,c.jsx(t.code,{children:`values`}),` không có thuộc tính nào khác `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Trình thực thi CSDL hoặc giao dịch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: TTable`}),` — Schema bảng Drizzle PostgreSQL (`,c.jsx(t.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition: SQL | undefined`}),` — Điều kiện lọc SQL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Các giá trị cột cần cập nhật một phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Nhóm lỗi ErrorCenter tùy chọn (mặc định `,c.jsx(t.code,{children:`'cms-db'`}),`, mã lỗi `,c.jsx(t.code,{children:`'update'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TRecord | undefined>`}),` — Bản ghi đã được cập nhật hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery, type CmsPermission } from '@dxtmisha/cms-api'

const updated = await CmsDbQuery.update<CmsPermission, typeof permissions>(
  database,
  permissions,
  eq(permissions.id, 10),
  { name: 'Updated Permission Name' },
  'cms-permission'
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbquerydelete`,children:c.jsx(t.code,{children:`CmsDbQuery.delete`})}),`
`,c.jsxs(t.p,{children:[`Xóa các bản ghi khớp với điều kiện SQL trong bảng được chỉ định và trả về kết quả cho biết có ít nhất một dòng bị xóa hay không. Trả về `,c.jsx(t.code,{children:`false`}),` mà không truy vấn khi `,c.jsx(t.code,{children:`whereCondition`}),` là `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — Trình thực thi CSDL hoặc giao dịch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — Schema bảng Drizzle PostgreSQL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition: SQL | undefined`}),` — Điều kiện lọc SQL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Nhóm lỗi ErrorCenter tùy chọn (mặc định `,c.jsx(t.code,{children:`'cms-db'`}),`, mã lỗi `,c.jsx(t.code,{children:`'delete'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu có ít nhất một bản ghi bị xóa, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery } from '@dxtmisha/cms-api'

const deleted = await CmsDbQuery.delete(
  database,
  permissions,
  eq(permissions.id, 10),
  'cms-permission'
)
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsdbfindoptions`,children:`CmsDbFindOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`select?: SelectedFields`}),` — Bản đồ chọn cột tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — Biểu thức hoặc danh sách biểu thức sắp xếp SQL; mặc định sắp xếp tăng dần theo `,c.jsx(t.code,{children:`id`}),` khi bỏ qua hoặc rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — Số lượng bản ghi tối đa trả về.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`offset?: number`}),` — Số lượng bản ghi cần bỏ qua.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbrelationfindoptions`,children:`CmsDbRelationFindOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`relationTable: PgTable`}),` — Schema bảng trung gian.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sourceColumn: PgColumn`}),` — Cột định danh thực thể nguồn trong bảng trung gian.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sourceId: number`}),` — Giá trị định danh thực thể nguồn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetColumn: PgColumn`}),` — Cột định danh thực thể đích trong bảng trung gian.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetTable: TTargetTable`}),` — Schema bảng đích (`,c.jsx(t.code,{children:`TTargetTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — Biểu thức hoặc danh sách biểu thức sắp xếp SQL tùy chọn; mặc định sắp xếp tăng dần theo `,c.jsx(t.code,{children:`id`}),` bảng đích.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbexecutor`,children:`CmsDbExecutor`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDb | Parameters<Parameters<CmsDb['transaction']>[0]>[0]`}),` — Chấp nhận cả thực thể Drizzle `,c.jsx(t.code,{children:`CmsDb`}),` gốc lẫn trình thực thi giao dịch bên trong `,c.jsx(t.code,{children:`database.transaction(...)`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: PgColumn`}),` — Cột định danh khóa chính bắt buộc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus: PgColumn`}),` — Cột trạng thái hệ thống bắt buộc của bản ghi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt?: PgColumn`}),` — Cột thời gian tạo tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt?: PgColumn`}),` — Cột thời gian cập nhật gần nhất tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-xử-lý-lỗi`,children:`Kiến trúc xử lý lỗi`}),`
`,c.jsxs(t.p,{children:[`Mọi thao tác CSDL trong `,c.jsx(t.code,{children:`CmsDbQuery`}),` đều đi qua `,c.jsx(t.code,{children:`CmsDbQuery.execute()`}),` (hoặc `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` trong `,c.jsx(t.code,{children:`create()`}),`):`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nhóm lỗi mặc định`}),`: `,c.jsx(t.code,{children:`CMS_DB_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-db'`}),`), có thể ghi đè qua tham số `,c.jsx(t.code,{children:`errorGroup`}),` cho từng thực thể nghiệp vụ (ví dụ `,c.jsx(t.code,{children:`'cms-permission'`}),`, `,c.jsx(t.code,{children:`'cms-role'`}),`, `,c.jsx(t.code,{children:`'cms-user'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mã lỗi chuẩn`}),`: `,c.jsx(t.code,{children:`'connection'`}),` (`,c.jsx(t.code,{children:`create`}),`), `,c.jsx(t.code,{children:`'query'`}),` (mặc định trong `,c.jsx(t.code,{children:`execute`}),`), `,c.jsx(t.code,{children:`'read'`}),` (`,c.jsx(t.code,{children:`has`}),`, `,c.jsx(t.code,{children:`findOne`}),`, `,c.jsx(t.code,{children:`find`}),`, `,c.jsx(t.code,{children:`findByRelation`}),`), `,c.jsx(t.code,{children:`'count'`}),` (`,c.jsx(t.code,{children:`count`}),`), `,c.jsx(t.code,{children:`'create'`}),` (`,c.jsx(t.code,{children:`insert`}),`), `,c.jsx(t.code,{children:`'update'`}),` (`,c.jsx(t.code,{children:`update`}),`), `,c.jsx(t.code,{children:`'delete'`}),` (`,c.jsx(t.code,{children:`delete`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo toàn nguyên nhân gốc`}),`: Ngoại lệ gốc từ driver CSDL được gắn qua chuỗi `,c.jsx(t.code,{children:`Error.cause`}),`, trong khi các `,c.jsx(t.code,{children:`ErrorCenterError`}),` sẵn có được truyền thẳng mà không ghi nhận trùng lặp.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};