import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbAbstract - Lớp xử lý CSDL cơ sở (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdbabstract`,children:`Lớp CmsDbAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp trừu tượng cơ sở nền tảng`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` cho tất cả các lớp xử lý CSDL gắn với bảng của CMS (`,c.jsx(t.code,{children:`CmsDbValuesAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),` và các lớp thực thể kế thừa). Lớp thống nhất việc gắn schema bảng Drizzle PostgreSQL, tiêm `,c.jsx(t.code,{children:`CmsDbInstance`}),` với mặc định dùng chung từ `,c.jsx(t.code,{children:`useCmsDb()`}),`, kiểm tra cột bảng an toàn và định tuyến lỗi tập trung qua `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Gắn bảng có kiểu chặt chẽ`}),` — gắn bất kỳ bảng Drizzle PostgreSQL nào thỏa mãn `,c.jsx(t.code,{children:`CmsIdTable`}),` (`,c.jsx(t.code,{children:`TTable extends CmsIdTable`}),`) vào thuộc tính `,c.jsx(t.code,{children:`protected readonly table`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiêm thực thể CSDL linh hoạt`}),` — chấp nhận một `,c.jsx(t.code,{children:`CmsDbInstance`}),` riêng để cách ly kết nối/kiểm thử hoặc tự động dùng mặc định `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kiểm tra cột an toàn (`,c.jsx(t.code,{children:`hasColumn`}),` / `,c.jsx(t.code,{children:`getTableColumns`}),`)`]}),` — lấy các cột thực tế của bảng thông qua `,c.jsx(t.code,{children:`getTableColumns()`}),` và `,c.jsx(t.code,{children:`hasKey()`}),`, luôn trả về `,c.jsx(t.code,{children:`false`}),` cho các phương thức nội bộ của Drizzle (`,c.jsx(t.code,{children:`enableRLS`}),`, `,c.jsx(t.code,{children:`getSQL`}),`, `,c.jsx(t.code,{children:`$inferSelect`}),`) và các khóa `,c.jsx(t.code,{children:`Object.prototype`}),` (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`toString`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Định tuyến lỗi nghiệp vụ tập trung (`,c.jsx(t.code,{children:`handleError`}),`)`]}),` — yêu cầu mỗi lớp con khai báo `,c.jsx(t.code,{children:`errorGroup`}),` trừu tượng và chuyển tiếp ngoại lệ qua `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` mà không bọc trùng lặp `,c.jsx(t.code,{children:`ErrorCenterError`}),` sẵn có.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`thuộc-tính-bảo-vệ-protected-properties`,children:`Thuộc tính bảo vệ (Protected Properties)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract readonly errorGroup: string`}),` — Tên nhóm lỗi ErrorCenter được định nghĩa bởi từng lớp con cụ thể (ví dụ `,c.jsx(t.code,{children:`'cms-permission'`}),`, `,c.jsx(t.code,{children:`'cms-role'`}),`, `,c.jsx(t.code,{children:`'cms-user'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly table: TTable`}),` — Schema bảng Drizzle PostgreSQL đã gắn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly databaseInstance: CmsDbInstance`}),` — Trình quản lý thực thể CSDL CMS được tiêm vào hoặc dùng chung.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h4,{id:`new-cmsdbabstract`,children:c.jsx(t.code,{children:`new CmsDbAbstract`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo lớp xử lý CSDL CMS cơ sở với schema bảng Drizzle và `,c.jsx(t.code,{children:`CmsDbInstance`}),` tùy chọn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: TTable`}),` — Schema bảng Drizzle PostgreSQL có cột `,c.jsx(t.code,{children:`id`}),` bắt buộc (`,c.jsx(t.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance: CmsDbInstance = useCmsDb().cmsDbInstance`}),` — Trình quản lý thực thể CSDL CMS tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Thực thể lớp xử lý CSDL cơ sở (được gọi qua `,c.jsx(t.code,{children:`super(...)`}),` từ lớp con).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbAbstract, type CmsDbInstance, type CmsIdTable } from '@dxtmisha/cms-api'

export class CustomEntityHandler<TTable extends CmsIdTable> extends CmsDbAbstract<TTable> {
  protected readonly errorGroup = 'cms-custom'

  constructor(table: TTable, databaseInstance?: CmsDbInstance) {
    super(table, databaseInstance)
  }
}
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`phương-thức-hỗ-trợ-bảo-vệ-protected-helpers`,children:`Phương thức hỗ trợ bảo vệ (Protected Helpers)`}),`
`,c.jsx(t.h4,{id:`hascolumn`,children:c.jsx(t.code,{children:`hasColumn`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem bảng Drizzle đã gắn có định nghĩa cột với tên thuộc tính được chỉ định hay không. Sử dụng `,c.jsx(t.code,{children:`hasKey(this.getTableColumns(), name)`}),` để các thuộc tính nội bộ của bảng và khóa prototype luôn trả về `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên thuộc tính cột trong schema bảng Drizzle.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu cột tồn tại trong bảng đã gắn, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (this.hasColumn('updatedAt')) {
  // An toàn khi đưa updatedAt vào payload
}
`})}),`
`,c.jsx(t.h4,{id:`getbasetable`,children:c.jsx(t.code,{children:`getBaseTable`})}),`
`,c.jsxs(t.p,{children:[`Trả về bảng đã gắn với kiểu `,c.jsx(t.code,{children:`TTable`}),` cho các truy vấn dùng chung và truy vấn đặc thù của thực thể (`,c.jsx(t.code,{children:`CmsDbQuery.findOne`}),`, `,c.jsx(t.code,{children:`CmsDbQuery.has`}),`, `,c.jsx(t.code,{children:`CmsDbQuery.insert`}),`, `,c.jsx(t.code,{children:`CmsDbQuery.update`}),`, `,c.jsx(t.code,{children:`CmsDbQuery.delete`}),`, v.v.).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`TTable`}),` — Tham chiếu schema bảng CMS đã gắn.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const baseTable = this.getBaseTable()
`})}),`
`,c.jsx(t.h4,{id:`gettablecolumns`,children:c.jsx(t.code,{children:`getTableColumns`})}),`
`,c.jsxs(t.p,{children:[`Trả về bản đồ định nghĩa cột Drizzle của bảng đã gắn thông qua `,c.jsx(t.code,{children:`getTableColumns(this.getBaseTable())`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`TTable['_']['columns']`}),` — Bản đồ định nghĩa cột của bảng đã gắn.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const columns = this.getTableColumns()
`})}),`
`,c.jsx(t.h4,{id:`handleerror`,children:c.jsx(t.code,{children:`handleError`})}),`
`,c.jsxs(t.p,{children:[`Bọc và ném lỗi vận hành qua `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` với `,c.jsx(t.code,{children:`this.errorGroup`}),` của lớp con và mã lỗi `,c.jsx(t.code,{children:`code`}),`. Các `,c.jsx(t.code,{children:`ErrorCenterError`}),` sẵn có được ném lại mà không ghi nhận trùng lặp, còn lỗi gốc được lưu trong `,c.jsx(t.code,{children:`Error.cause`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — Mã lỗi nghiệp vụ thuộc nhóm `,c.jsx(t.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error: unknown`}),` — Ngoại lệ hoặc giá trị lỗi bắt được.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`never`}),` — Luôn ném ra `,c.jsx(t.code,{children:`ErrorCenterError`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`try {
  // thực thi thao tác với CSDL
} catch (error) {
  return this.handleError('read', error)
}
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: PgColumn`}),` — Cột định danh khóa chính bắt buộc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus: PgColumn`}),` — Cột trạng thái hệ thống bắt buộc của bản ghi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt?: PgColumn`}),` — Cột thời gian tạo tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt?: PgColumn`}),` — Cột thời gian cập nhật gần nhất tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` nằm ở gốc hệ thống phân cấp lớp CSDL của CMS:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng, tiêm `,c.jsx(t.code,{children:`CmsDbInstance`}),`, `,c.jsx(t.code,{children:`hasColumn()`}),`, `,c.jsx(t.code,{children:`getBaseTable()`}),` và `,c.jsx(t.code,{children:`handleError()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Kế thừa `,c.jsx(t.code,{children:`CmsDbAbstract`}),` với bộ xây dựng và xác thực dữ liệu tạo/cập nhật cùng lọc cột.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Kế thừa `,c.jsx(t.code,{children:`CmsDbValuesAbstract`}),` với quản lý bản chụp cục bộ, theo dõi thay đổi và các phương thức CRUD.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};