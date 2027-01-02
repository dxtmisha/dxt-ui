import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbRelation - Tải và lưu đệm liên kết (Junction)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdbrelation`,children:`Lớp CmsDbRelation`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbRelation`}),` quản lý việc `,c.jsx(t.strong,{children:`tải lười (lazy loading), bọc thực thể và lưu đệm theo từng thực thể`}),` cho danh sách thực thể CMS liên quan được truy vấn qua bảng trung gian PostgreSQL bằng `,c.jsx(t.code,{children:`CmsDbQuery.findByRelation()`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hủy bộ nhớ đệm theo ID thực thể nguồn`}),` — lưu định danh thực thể nguồn cho từng khóa liên kết và tự động tải lại khi `,c.jsx(t.code,{children:`getSourceId()`}),` thay đổi hoặc xóa khóa đệm khi `,c.jsx(t.code,{children:`getSourceId()`}),` không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ chống xung đột bất đồng bộ (Race Condition)`}),` — bỏ qua việc ghi đệm kết quả truy vấn cũ nếu `,c.jsx(t.code,{children:`getSourceId()`}),` đã thay đổi trong lúc truy vấn CSDL đang chờ phản hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cách ly mảng trả về`}),` — trả về bản sao nông (`,c.jsx(t.code,{children:`[...items]`}),`) ở mỗi lần gọi `,c.jsx(t.code,{children:`getItems()`}),` để thao tác thay đổi mảng bên ngoài không làm hỏng bộ nhớ đệm nội bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đặt lại bộ nhớ đệm cục bộ hoặc toàn bộ`}),` — hỗ trợ xóa một khóa liên kết cụ thể qua `,c.jsx(t.code,{children:`reset(key)`}),` (kể cả chuỗi rỗng `,c.jsx(t.code,{children:`''`}),`) hoặc xóa toàn bộ bộ nhớ đệm qua `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mặc định an toàn cho SSR`}),` — tự động dùng `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` (cách ly theo request qua `,c.jsx(t.code,{children:`ServerStorage`}),`) khi không truyền `,c.jsx(t.code,{children:`databaseInstance`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`new-cmsdbrelation`,children:c.jsx(t.code,{children:`new CmsDbRelation`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo trình hỗ trợ tải và lưu đệm liên kết gắn với callback lấy ID nguồn, trình quản lý thực thể CSDL và nhóm lỗi `,c.jsx(t.code,{children:`ErrorCenter`}),` tùy chọn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSourceId: () => number | undefined`}),` — Callback trả về định danh hiện tại của thực thể nguồn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance: CmsDbInstance = useCmsDb().cmsDbInstance`}),` — Trình quản lý thực thể CSDL CMS tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — Nhóm lỗi `,c.jsx(t.code,{children:`ErrorCenter`}),` tùy chọn được chuyển tiếp cho `,c.jsx(t.code,{children:`CmsDbQuery.findByRelation()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsDbRelation`}),` — Thực thể trình hỗ trợ tải và lưu đệm liên kết.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbRelation } from '@dxtmisha/cms-api'

const relation = new CmsDbRelation(
  () => role.getId(),
  databaseInstance,
  'cms-role'
)
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra-bộ-nhớ-đệm-và-tải-dữ-liệu`,children:`Kiểm tra bộ nhớ đệm và tải dữ liệu`}),`
`,c.jsx(t.h4,{id:`has`,children:c.jsx(t.code,{children:`has`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem đã có mục lưu đệm cho khóa liên kết được chỉ định hay chưa.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — Khóa bộ nhớ đệm của liên kết.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu khóa liên kết đang có trong bộ nhớ đệm, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (relation.has('permissions')) {
  // Danh sách liên kết đã được lưu đệm
}
`})}),`
`,c.jsx(t.h4,{id:`getitems`,children:c.jsx(t.code,{children:`getItems`})}),`
`,c.jsxs(t.p,{children:[`Tải (hoặc trả về từ bộ nhớ đệm) các thực thể liên quan gắn với thực thể nguồn hiện tại thông qua bảng trung gian. Trả về mảng rỗng mà không truy vấn CSDL và xóa khóa `,c.jsx(t.code,{children:`options.key`}),` khi `,c.jsx(t.code,{children:`getSourceId()`}),` không phải số nguyên dương hợp lệ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsDbRelationItemsOptions<TTargetTable, TItem>`}),` — Khóa liên kết, bảng trung gian, cột nối nguồn/đích, bảng đích, hàm khởi tạo `,c.jsx(t.code,{children:`ItemClass`}),` và `,c.jsx(t.code,{children:`orderBy`}),` tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TItem[]>`}),` — Bản sao nông danh sách các thực thể liên quan đã được bọc.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPermissionItem } from '@dxtmisha/cms-api'

const permissionItems = await relation.getItems({
  key: 'permissions',
  relationTable: rolePermissions,
  sourceColumn: rolePermissions.roleId,
  targetColumn: rolePermissions.permissionId,
  targetTable: permissions,
  ItemClass: CmsPermissionItem
})
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Xóa các mục liên kết đã lưu đệm cho một khóa cụ thể khi `,c.jsx(t.code,{children:`key !== undefined`}),`, hoặc xóa toàn bộ bộ nhớ đệm liên kết khi không truyền khóa.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Khóa bộ nhớ đệm tùy chọn cần xóa.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`relation.reset('permissions')
relation.reset()
`})}),`
`,c.jsx(t.h3,{id:`các-hook-bảo-vệ-protected`,children:`Các hook bảo vệ (Protected)`}),`
`,c.jsx(t.h4,{id:`getrecords`,children:c.jsx(t.code,{children:`getRecords`})}),`
`,c.jsxs(t.p,{children:[`Truy vấn các bản ghi thô của bảng đích từ PostgreSQL cho `,c.jsx(t.code,{children:`sourceId`}),` thông qua `,c.jsx(t.code,{children:`CmsDbQuery.findByRelation()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sourceId: number`}),` — Định danh số nguyên dương hợp lệ của thực thể nguồn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsDbRelationItemsOptions<TTargetTable, TItem>`}),` — Tùy chọn truy vấn bảng trung gian.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TTargetTable['$inferSelect'][]>`}),` — Danh sách bản ghi thô của bảng đích.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const records = await this.getRecords(2, options)
`})}),`
`,c.jsx(t.h4,{id:`wrapitems`,children:c.jsx(t.code,{children:`wrapItems`})}),`
`,c.jsxs(t.p,{children:[`Bọc các bản ghi thô của bảng đích thành các thực thể bằng `,c.jsx(t.code,{children:`options.ItemClass`}),` và `,c.jsx(t.code,{children:`databaseInstance`}),` hiện tại.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`records: readonly TTargetTable['$inferSelect'][]`}),` — Danh sách bản ghi của bảng đích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsDbRelationItemsOptions<TTargetTable, TItem>`}),` — Tùy chọn liên kết chứa hàm khởi tạo `,c.jsx(t.code,{children:`ItemClass`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`TItem[]`}),` — Danh sách các thực thể đã được bọc.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const items = this.wrapItems(records, options)
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsdbrelationitemsoptions`,children:`CmsDbRelationItemsOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — Khóa bộ nhớ đệm định danh mối liên kết.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`relationTable: PgTable`}),` — Schema bảng trung gian.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sourceColumn: PgColumn`}),` — Cột định danh thực thể nguồn trong bảng trung gian.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetColumn: PgColumn`}),` — Cột định danh thực thể đích trong bảng trung gian.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetTable: TTargetTable`}),` — Schema bảng đích (`,c.jsx(t.code,{children:`TTargetTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ItemClass: CmsDbItemConstructor<TTargetTable['$inferSelect'] & CmsDbIdData, TItem>`}),` — Hàm khởi tạo lớp bọc thực thể cho mỗi bản ghi đích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — Biểu thức hoặc danh sách biểu thức sắp xếp SQL tùy chọn; mặc định sắp xếp tăng dần theo `,c.jsx(t.code,{children:`id`}),` bảng đích.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbrelationcacheentry`,children:`CmsDbRelationCacheEntry`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Định danh thực thể nguồn mà liên kết đã được tải cho.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: TItem[]`}),` — Danh sách các thực thể liên quan đang được lưu đệm.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};