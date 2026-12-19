import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbAbstract - Lớp xử lý CSDL cơ sở (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdbabstract`,children:`Lớp CmsDbAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp trừu tượng cơ sở nền tảng`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` cho tất cả các lớp xử lý CSDL gắn với bảng của CMS (`,c.jsx(n.code,{children:`CmsDbValuesAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),` và các lớp thực thể kế thừa). Lớp thống nhất việc gắn schema bảng Drizzle PostgreSQL, tiêm `,c.jsx(n.code,{children:`CmsDbInstance`}),` với mặc định dùng chung từ `,c.jsx(n.code,{children:`useCmsDb()`}),`, kiểm tra cột bảng an toàn và định tuyến lỗi tập trung qua `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gắn bảng có kiểu chặt chẽ`}),` — gắn bất kỳ bảng Drizzle PostgreSQL nào thỏa mãn `,c.jsx(n.code,{children:`CmsIdTable`}),` (`,c.jsx(n.code,{children:`TTable extends CmsIdTable`}),`) vào thuộc tính `,c.jsx(n.code,{children:`protected readonly table`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiêm thực thể CSDL linh hoạt`}),` — chấp nhận một `,c.jsx(n.code,{children:`CmsDbInstance`}),` riêng để cách ly kết nối/kiểm thử hoặc tự động dùng mặc định `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kiểm tra cột an toàn (`,c.jsx(n.code,{children:`hasColumn`}),` / `,c.jsx(n.code,{children:`getTableColumns`}),`)`]}),` — lấy các cột thực tế của bảng thông qua `,c.jsx(n.code,{children:`getTableColumns()`}),` và `,c.jsx(n.code,{children:`hasKey()`}),`, luôn trả về `,c.jsx(n.code,{children:`false`}),` cho các phương thức nội bộ của Drizzle (`,c.jsx(n.code,{children:`enableRLS`}),`, `,c.jsx(n.code,{children:`getSQL`}),`, `,c.jsx(n.code,{children:`$inferSelect`}),`) và các khóa `,c.jsx(n.code,{children:`Object.prototype`}),` (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`toString`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Định tuyến lỗi nghiệp vụ tập trung (`,c.jsx(n.code,{children:`handleError`}),`)`]}),` — yêu cầu mỗi lớp con khai báo `,c.jsx(n.code,{children:`errorGroup`}),` trừu tượng và chuyển tiếp ngoại lệ qua `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` mà không bọc trùng lặp `,c.jsx(n.code,{children:`ErrorCenterError`}),` sẵn có.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`thuộc-tính-bảo-vệ-protected-properties`,children:`Thuộc tính bảo vệ (Protected Properties)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract readonly errorGroup: string`}),` — Tên nhóm lỗi ErrorCenter được định nghĩa bởi từng lớp con cụ thể (ví dụ `,c.jsx(n.code,{children:`'cms-permission'`}),`, `,c.jsx(n.code,{children:`'cms-role'`}),`, `,c.jsx(n.code,{children:`'cms-user'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly table: TTable`}),` — Schema bảng Drizzle PostgreSQL đã gắn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly databaseInstance: CmsDbInstance`}),` — Trình quản lý thực thể CSDL CMS được tiêm vào hoặc dùng chung.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h4,{id:`new-cmsdbabstract`,children:c.jsx(n.code,{children:`new CmsDbAbstract`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo lớp xử lý CSDL CMS cơ sở với schema bảng Drizzle và `,c.jsx(n.code,{children:`CmsDbInstance`}),` tùy chọn.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: TTable`}),` — Schema bảng Drizzle PostgreSQL có cột `,c.jsx(n.code,{children:`id`}),` bắt buộc (`,c.jsx(n.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance: CmsDbInstance = useCmsDb().cmsDbInstance`}),` — Trình quản lý thực thể CSDL CMS tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Thực thể lớp xử lý CSDL cơ sở (được gọi qua `,c.jsx(n.code,{children:`super(...)`}),` từ lớp con).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbAbstract, type CmsDbInstance, type CmsIdTable } from '@dxtmisha/cms-api'

export class CustomEntityHandler<TTable extends CmsIdTable> extends CmsDbAbstract<TTable> {
  protected readonly errorGroup = 'cms-custom'

  constructor(table: TTable, databaseInstance?: CmsDbInstance) {
    super(table, databaseInstance)
  }
}
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`phương-thức-hỗ-trợ-bảo-vệ-protected-helpers`,children:`Phương thức hỗ trợ bảo vệ (Protected Helpers)`}),`
`,c.jsx(n.h4,{id:`hascolumn`,children:c.jsx(n.code,{children:`hasColumn`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem bảng Drizzle đã gắn có định nghĩa cột với tên thuộc tính được chỉ định hay không. Sử dụng `,c.jsx(n.code,{children:`hasKey(this.getTableColumns(), name)`}),` để các thuộc tính nội bộ của bảng và khóa prototype luôn trả về `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên thuộc tính cột trong schema bảng Drizzle.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu cột tồn tại trong bảng đã gắn, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (this.hasColumn('updatedAt')) {
  // An toàn khi đưa updatedAt vào payload
}
`})}),`
`,c.jsx(n.h4,{id:`getbasetable`,children:c.jsx(n.code,{children:`getBaseTable`})}),`
`,c.jsxs(n.p,{children:[`Trả về bảng đã gắn với kiểu `,c.jsx(n.code,{children:`TTable`}),` cho các truy vấn dùng chung và truy vấn đặc thù của thực thể (`,c.jsx(n.code,{children:`CmsDbQuery.findOne`}),`, `,c.jsx(n.code,{children:`CmsDbQuery.has`}),`, `,c.jsx(n.code,{children:`CmsDbQuery.insert`}),`, `,c.jsx(n.code,{children:`CmsDbQuery.update`}),`, `,c.jsx(n.code,{children:`CmsDbQuery.delete`}),`, v.v.).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`TTable`}),` — Tham chiếu schema bảng CMS đã gắn.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const baseTable = this.getBaseTable()
`})}),`
`,c.jsx(n.h4,{id:`gettablecolumns`,children:c.jsx(n.code,{children:`getTableColumns`})}),`
`,c.jsxs(n.p,{children:[`Trả về bản đồ định nghĩa cột Drizzle của bảng đã gắn thông qua `,c.jsx(n.code,{children:`getTableColumns(this.getBaseTable())`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`TTable['_']['columns']`}),` — Bản đồ định nghĩa cột của bảng đã gắn.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const columns = this.getTableColumns()
`})}),`
`,c.jsx(n.h4,{id:`handleerror`,children:c.jsx(n.code,{children:`handleError`})}),`
`,c.jsxs(n.p,{children:[`Bọc và ném lỗi vận hành qua `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` với `,c.jsx(n.code,{children:`this.errorGroup`}),` của lớp con và mã lỗi `,c.jsx(n.code,{children:`code`}),`. Các `,c.jsx(n.code,{children:`ErrorCenterError`}),` sẵn có được ném lại mà không ghi nhận trùng lặp, còn lỗi gốc được lưu trong `,c.jsx(n.code,{children:`Error.cause`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — Mã lỗi nghiệp vụ thuộc nhóm `,c.jsx(n.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error: unknown`}),` — Ngoại lệ hoặc giá trị lỗi bắt được.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`never`}),` — Luôn ném ra `,c.jsx(n.code,{children:`ErrorCenterError`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`try {
  // thực thi thao tác với CSDL
} catch (error) {
  return this.handleError('read', error)
}
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: PgColumn`}),` — Cột định danh khóa chính bắt buộc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus: PgColumn`}),` — Cột trạng thái hệ thống bắt buộc của bản ghi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt?: PgColumn`}),` — Cột thời gian tạo tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt?: PgColumn`}),` — Cột thời gian cập nhật gần nhất tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` nằm ở gốc hệ thống phân cấp lớp CSDL của CMS:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng, tiêm `,c.jsx(n.code,{children:`CmsDbInstance`}),`, `,c.jsx(n.code,{children:`hasColumn()`}),`, `,c.jsx(n.code,{children:`getBaseTable()`}),` và `,c.jsx(n.code,{children:`handleError()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Kế thừa `,c.jsx(n.code,{children:`CmsDbAbstract`}),` với bộ xây dựng và xác thực dữ liệu tạo/cập nhật cùng lọc cột.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Kế thừa `,c.jsx(n.code,{children:`CmsDbValuesAbstract`}),` với quản lý bản chụp cục bộ, theo dõi thay đổi và các phương thức CRUD.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};