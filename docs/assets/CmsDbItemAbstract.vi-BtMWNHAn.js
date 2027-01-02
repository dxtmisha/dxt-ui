import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbItemAbstract - Lớp bọc bản ghi thực thể (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdbitemabstract`,children:`Lớp CmsDbItemAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp bọc bản ghi thực thể trừu tượng`}),` kế thừa `,c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Lớp quản lý bản chụp bản ghi cục bộ (`,c.jsx(t.code,{children:`data`}),`), theo dõi các thay đổi từng phần chưa lưu (`,c.jsx(t.code,{children:`changedData`}),`), áp dụng bộ lọc cột bị cấm và chống prototype pollution trong `,c.jsx(t.code,{children:`setData()`}),`, cung cấp type guard (`,c.jsx(t.code,{children:`hasId()`}),`), và triển khai đầy đủ vòng đời CRUD (`,c.jsx(t.code,{children:`create`}),`, `,c.jsx(t.code,{children:`update`}),`, `,c.jsx(t.code,{children:`save`}),`, `,c.jsx(t.code,{children:`delete`}),`, `,c.jsx(t.code,{children:`load`}),`, `,c.jsx(t.code,{children:`reload`}),`, `,c.jsx(t.code,{children:`existsInDatabase`}),`) trên nền `,c.jsx(t.code,{children:`CmsDbQuery`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ranh giới tin cậy rõ ràng`}),` — `,c.jsx(t.code,{children:`constructor(table, data, databaseInstance)`}),` coi `,c.jsx(t.code,{children:`data`}),` ban đầu là bản chụp đáng tin cậy từ CSDL (sao chép nông trực tiếp mà không đánh dấu thay đổi), trong khi `,c.jsx(t.code,{children:`setData()`}),` lọc bỏ `,c.jsx(t.code,{children:`undefined`}),`, khóa prototype (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) và các cột bị cấm theo trạng thái hiện tại của bản ghi.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Theo dõi thay đổi (Dirty Tracking) cho `,c.jsx(t.code,{children:`UPDATE`}),` tối giản`]}),` — `,c.jsx(t.code,{children:`setData()`}),` tích lũy các trường bị thay đổi vào `,c.jsx(t.code,{children:`changedData`}),`, giúp `,c.jsx(t.code,{children:`update()`}),` ném `,c.jsx(t.code,{children:`errorGroup:notFound`}),` khi không có ID hợp lệ, bỏ qua truy vấn CSDL khi không có thay đổi và chỉ gửi các cột đã sửa qua `,c.jsx(t.code,{children:`buildUpdateValues()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Thu hẹp kiểu an toàn (`,c.jsx(t.code,{children:`TFilled`}),`)`]}),` — `,c.jsx(t.code,{children:`hasId()`}),` thu hẹp kiểu thực thể thành `,c.jsx(t.code,{children:`{ getId(): number; getData(): TData } & TFilled & this`}),`, cho phép các lớp con (`,c.jsx(t.code,{children:`CmsDbTimestampAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract`}),`) đảm bảo kiểu trả về không-`,c.jsx(t.code,{children:`undefined`}),` của các getter bên trong khối `,c.jsx(t.code,{children:`if (item.hasId())`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Toàn vẹn trạng thái cục bộ`}),` — `,c.jsx(t.code,{children:`data`}),` và `,c.jsx(t.code,{children:`changedData`}),` chỉ được cập nhật hoặc xóa sau khi thao tác CSDL thành công; khi truy vấn lỗi, bản chụp hiện tại và các thay đổi chưa lưu vẫn được giữ nguyên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tuần tự hóa JSON an toàn`}),` — cung cấp `,c.jsx(t.code,{children:`toJSON()`}),` (trả về bản sao nông hoặc `,c.jsx(t.code,{children:`undefined`}),`) và `,c.jsx(t.code,{children:`toJSONString()`}),` (luôn trả về chuỗi JSON hợp lệ, mặc định `,c.jsx(t.code,{children:`'{}'`}),` khi rỗng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định tuyến lỗi tập trung`}),` — báo lỗi vận hành (`,c.jsx(t.code,{children:`create`}),`, `,c.jsx(t.code,{children:`update`}),`, `,c.jsx(t.code,{children:`delete`}),`, `,c.jsx(t.code,{children:`notFound`}),`) qua `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` với `,c.jsx(t.code,{children:`this.errorGroup`}),` và xác thực ID qua `,c.jsx(t.code,{children:`CmsVerification.isPositiveInteger()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`thuộc-tính-bảo-vệ-protected-properties`,children:`Thuộc tính bảo vệ (Protected Properties)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected data?: TData`}),` — Bản chụp bản ghi thực thể cục bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected changedData?: Partial<TData>`}),` — Các thay đổi trường chưa lưu được ghi nhận qua `,c.jsx(t.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected relation?: CmsDbRelation`}),` — Trình hỗ trợ tải và lưu đệm liên kết được khởi tạo lười (lazy).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h4,{id:`new-cmsdbitemabstract`,children:c.jsx(t.code,{children:`new CmsDbItemAbstract`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo lớp bọc bản ghi thực thể với schema bảng, bản chụp đáng tin cậy tùy chọn và `,c.jsx(t.code,{children:`CmsDbInstance`}),` tùy chọn. Các giá trị không phải đối tượng, mảng hoặc `,c.jsx(t.code,{children:`{}`}),` rỗng được bỏ qua an toàn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: TTable`}),` — Schema bảng Drizzle PostgreSQL (`,c.jsx(t.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<TData>`}),` — Bản chụp bản ghi đầy đủ hoặc từng phần đáng tin cậy tùy chọn (ví dụ tải từ CSDL).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý thực thể CSDL CMS tùy chọn (mặc định `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Thực thể lớp bọc bản ghi (được gọi qua `,c.jsx(t.code,{children:`super(...)`}),` trong lớp con).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbItemAbstract, type CmsDbInstance, type CmsDbIdData } from '@dxtmisha/cms-api'

interface ItemRecord extends CmsDbIdData {
  code: string
  name: string
}

export class CustomItem extends CmsDbItemAbstract<typeof itemsTable, ItemRecord, { getName(): string }> {
  protected readonly errorGroup = 'cms-custom'

  constructor(data?: Partial<ItemRecord>, databaseInstance?: CmsDbInstance) {
    super(itemsTable, data, databaseInstance)
  }

  getName(): string | undefined {
    return this.data?.name
  }
}
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra-và-trạng-thái-cục-bộ`,children:`Kiểm tra và trạng thái cục bộ`}),`
`,c.jsx(t.h4,{id:`hasid`,children:c.jsx(t.code,{children:`hasId`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem bản chụp cục bộ có tồn tại và có `,c.jsx(t.code,{children:`id`}),` là số nguyên dương an toàn hợp lệ hay không. Đóng vai trò là TypeScript type guard thu hẹp `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getData()`}),` và các getter trong `,c.jsx(t.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this is { getId(): number; getData(): TData } & TFilled & this`}),` — `,c.jsx(t.code,{children:`true`}),` nếu có ID bản ghi hợp lệ.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const id: number = item.getId()
  const record = item.getData()
}
`})}),`
`,c.jsx(t.h4,{id:`getid`,children:c.jsx(t.code,{children:`getId`})}),`
`,c.jsx(t.p,{children:`Trả về định danh bản ghi từ bản chụp cục bộ.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`number | undefined`}),` — Định danh bản ghi hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const id = item.getId()
`})}),`
`,c.jsx(t.h4,{id:`getdata`,children:c.jsx(t.code,{children:`getData`})}),`
`,c.jsx(t.p,{children:`Trả về bản sao nông của bản chụp bản ghi cục bộ nhằm cách ly trạng thái nội bộ khỏi các thay đổi ở cấp cao nhất từ bên ngoài.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`TData | undefined`}),` — Bản sao nông của bản ghi thực thể, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const snapshot = item.getData()
`})}),`
`,c.jsx(t.h4,{id:`setdata`,children:c.jsx(t.code,{children:`setData`})}),`
`,c.jsxs(t.p,{children:[`Cập nhật bản chụp cục bộ bằng cách hợp nhất các trường hợp lệ (hoặc lưu mới khi chưa có bản chụp), bỏ qua giá trị `,c.jsx(t.code,{children:`undefined`}),`, khóa prototype pollution và các cột trả về từ `,c.jsx(t.code,{children:`getForbiddenColumns()`}),`. Đồng thời tích lũy các trường đã sửa vào `,c.jsx(t.code,{children:`changedData`}),` cho lệnh `,c.jsx(t.code,{children:`update()`}),` từng phần.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<TData>`}),` — Dữ liệu bản ghi từng phần hoặc đầy đủ tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.setData({
  name: 'Updated Name',
  description: null
})
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Đặt lại bản chụp bản ghi cục bộ (`,c.jsx(t.code,{children:`data`}),`), các thay đổi chưa lưu (`,c.jsx(t.code,{children:`changedData`}),`) và bộ nhớ đệm danh sách liên kết (`,c.jsx(t.code,{children:`this.relation?.reset()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.reset()
`})}),`
`,c.jsx(t.h3,{id:`thao-tác-crud-và-lưu-trữ-csdl`,children:`Thao tác CRUD và lưu trữ CSDL`}),`
`,c.jsx(t.h4,{id:`create`,children:c.jsx(t.code,{children:`create`})}),`
`,c.jsxs(t.p,{children:[`Tạo bản ghi mới trong CSDL từ bản chụp cục bộ. Kiểm tra bản ghi chưa tồn tại trong CSDL trước (ném `,c.jsx(t.code,{children:`this.errorGroup:create`}),` nếu đã tồn tại), xây dựng payload chèn hợp lệ qua `,c.jsx(t.code,{children:`buildCreateValues(this.getData())`}),`, kiểm tra `,c.jsx(t.code,{children:`hasKeys(values)`}),` trước khi gọi `,c.jsx(t.code,{children:`databaseInstance.get()`}),`, chèn qua `,c.jsx(t.code,{children:`CmsDbQuery.insert()`}),`, lưu bản ghi mới tạo và xóa `,c.jsx(t.code,{children:`changedData`}),`. Ném `,c.jsx(t.code,{children:`this.errorGroup:create`}),` nếu payload rỗng hoặc không có dòng nào được trả về.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Thực thể hiện tại với dữ liệu bản ghi vừa tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const item = new CustomItem()
item.setData({ code: 'posts:read', name: 'Read Posts' })
await item.create()
`})}),`
`,c.jsx(t.h4,{id:`update`,children:c.jsx(t.code,{children:`update`})}),`
`,c.jsxs(t.p,{children:[`Lưu các thay đổi chưa lưu được ghi nhận qua `,c.jsx(t.code,{children:`setData()`}),` xuống CSDL. Ném `,c.jsx(t.code,{children:`this.errorGroup:notFound`}),` nếu `,c.jsx(t.code,{children:`!hasId()`}),` và trả về ngay mà không chạm tới CSDL nếu `,c.jsx(t.code,{children:`!hasChanges()`}),`. Xây dựng payload cập nhật từ `,c.jsx(t.code,{children:`getChangedData()`}),`, kiểm tra `,c.jsx(t.code,{children:`hasKeys(values)`}),` trước khi gọi `,c.jsx(t.code,{children:`databaseInstance.get()`}),`, thực thi `,c.jsx(t.code,{children:`CmsDbQuery.update()`}),`, cập nhật bản chụp và xóa `,c.jsx(t.code,{children:`changedData`}),`. Ném `,c.jsx(t.code,{children:`this.errorGroup:update`}),` nếu không có dòng nào được cập nhật hoặc payload rỗng.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Thực thể hiện tại đã làm mới với dữ liệu từ CSDL.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.setData({ name: 'Renamed' })
await item.update()
`})}),`
`,c.jsx(t.h4,{id:`save`,children:c.jsx(t.code,{children:`save`})}),`
`,c.jsxs(t.p,{children:[`Lưu bản ghi hiện tại xuống CSDL bằng cách gọi `,c.jsx(t.code,{children:`update()`}),` khi `,c.jsx(t.code,{children:`hasId()`}),` là `,c.jsx(t.code,{children:`true`}),`, ngược lại gọi `,c.jsx(t.code,{children:`create()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.save()
`})}),`
`,c.jsx(t.h4,{id:`delete`,children:c.jsx(t.code,{children:`delete`})}),`
`,c.jsxs(t.p,{children:[`Xóa vĩnh viễn bản ghi khỏi CSDL thông qua `,c.jsx(t.code,{children:`CmsDbQuery.delete()`}),`. Khi `,c.jsx(t.code,{children:`!hasId()`}),`, trả về `,c.jsx(t.code,{children:`this`}),` ngay mà không truy vấn CSDL và không xóa bản nháp cục bộ. Ném `,c.jsx(t.code,{children:`this.errorGroup:delete`}),` nếu không có dòng nào bị xóa; ngược lại gọi `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Thực thể hiện tại (đã được reset sau khi xóa thành công).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.delete()
`})}),`
`,c.jsx(t.h4,{id:`existsindatabase`,children:c.jsx(t.code,{children:`existsInDatabase`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra bản ghi hiện tại có tồn tại trong CSDL hay không thông qua `,c.jsx(t.code,{children:`CmsDbQuery.has()`}),`. Trả về `,c.jsx(t.code,{children:`false`}),` mà không truy vấn khi `,c.jsx(t.code,{children:`!hasId()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu bản ghi tồn tại trong CSDL, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const exists = await item.existsInDatabase()
`})}),`
`,c.jsx(t.h4,{id:`load`,children:c.jsx(t.code,{children:`load`})}),`
`,c.jsxs(t.p,{children:[`Tải bản ghi thực thể theo `,c.jsx(t.code,{children:`id`}),` nguyên dương từ CSDL qua `,c.jsx(t.code,{children:`CmsDbQuery.findOne()`}),`, thay thế `,c.jsx(t.code,{children:`data`}),`, xóa `,c.jsx(t.code,{children:`changedData`}),` và đặt lại bộ nhớ đệm danh sách liên kết (`,c.jsx(t.code,{children:`this.relation?.reset()`}),`). Ném lỗi `,c.jsx(t.code,{children:`cms-verification:invalidId`}),` mà không truy vấn hay thay đổi trạng thái cục bộ khi `,c.jsx(t.code,{children:`id`}),` không hợp lệ. Khi truy vấn gặp lỗi, `,c.jsx(t.code,{children:`data`}),`, `,c.jsx(t.code,{children:`changedData`}),` và bộ nhớ đệm liên kết hiện tại vẫn được giữ nguyên.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Định danh bản ghi nguyên dương.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.load(42)
`})}),`
`,c.jsx(t.h4,{id:`reload`,children:c.jsx(t.code,{children:`reload`})}),`
`,c.jsxs(t.p,{children:[`Tải lại dữ liệu bản ghi hiện tại từ CSDL thông qua `,c.jsx(t.code,{children:`load(this.getId())`}),`, hủy bỏ mọi thay đổi cục bộ chưa lưu. Gọi `,c.jsx(t.code,{children:`reset()`}),` khi `,c.jsx(t.code,{children:`!hasId()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.reload()
`})}),`
`,c.jsx(t.h3,{id:`tuần-tự-hóa`,children:`Tuần tự hóa`}),`
`,c.jsx(t.h4,{id:`tojson`,children:c.jsx(t.code,{children:`toJSON`})}),`
`,c.jsxs(t.p,{children:[`Trả về đối tượng thuần (bản sao nông) cho việc tuần tự hóa JSON (ủy quyền cho `,c.jsx(t.code,{children:`getData()`}),`). Các lớp con có thể ghi đè phương thức bất đồng bộ này để đính kèm dữ liệu liên quan.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TData | undefined>`}),` — Bản sao bản ghi thực thể hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const json = await item.toJSON()
`})}),`
`,c.jsx(t.h4,{id:`tojsonstring`,children:c.jsx(t.code,{children:`toJSONString`})}),`
`,c.jsxs(t.p,{children:[`Tuần tự hóa bản ghi thực thể thành chuỗi JSON thông qua `,c.jsx(t.code,{children:`await this.toJSON()`}),`, mặc định `,c.jsx(t.code,{children:`'{}'`}),` khi bản chụp rỗng.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),` — Chuỗi JSON đã tuần tự hóa.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const serialized = await item.toJSONString()
`})}),`
`,c.jsx(t.h3,{id:`các-phương-thức-hỗ-trợ-bảo-vệ-protected-helpers`,children:`Các phương thức hỗ trợ bảo vệ (Protected Helpers)`}),`
`,c.jsx(t.h4,{id:`haschanges`,children:c.jsx(t.code,{children:`hasChanges`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem có thay đổi trường chưa lưu nào trong `,c.jsx(t.code,{children:`this.changedData`}),` được ghi nhận qua `,c.jsx(t.code,{children:`setData()`}),` hay không.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu có thay đổi chưa lưu.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (this.hasChanges()) {
  // Có thay đổi đang chờ lưu
}
`})}),`
`,c.jsx(t.h4,{id:`hasdata`,children:c.jsx(t.code,{children:`hasData`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem bản chụp cục bộ `,c.jsx(t.code,{children:`this.data`}),` có tồn tại và chứa ít nhất một khóa riêng có thể liệt kê hay không. Dùng nội bộ trong lớp con như một type guard.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this is { getData(): TData } & TFilled & this`}),` — `,c.jsx(t.code,{children:`true`}),` nếu bản chụp cục bộ không rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (this.hasData()) {
  const snapshot = this.getData()
}
`})}),`
`,c.jsx(t.h4,{id:`getchangeddata`,children:c.jsx(t.code,{children:`getChangedData`})}),`
`,c.jsxs(t.p,{children:[`Trả về bản sao nông của các trường chưa lưu trong `,c.jsx(t.code,{children:`this.changedData`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi không có thay đổi.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Partial<TData> | undefined`}),` — Bản sao các trường đã sửa hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const diff = this.getChangedData()
`})}),`
`,c.jsx(t.h4,{id:`getforbiddencolumns`,children:c.jsx(t.code,{children:`getForbiddenColumns`})}),`
`,c.jsxs(t.p,{children:[`Trả về danh sách cột bị cấm hiện hành theo trạng thái bản ghi: `,c.jsx(t.code,{children:`getForbiddenUpdateColumns()`}),` khi `,c.jsx(t.code,{children:`hasId()`}),` là `,c.jsx(t.code,{children:`true`}),`, ngược lại là `,c.jsx(t.code,{children:`getForbiddenCreateColumns()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — Danh sách tên cột bị cấm cho trạng thái hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const forbidden = this.getForbiddenColumns()
`})}),`
`,c.jsx(t.h4,{id:`getrelation`,children:c.jsx(t.code,{children:`getRelation`})}),`
`,c.jsxs(t.p,{children:[`Trả về trình hỗ trợ `,c.jsx(t.code,{children:`CmsDbRelation`}),` được khởi tạo lười gắn với `,c.jsx(t.code,{children:`() => this.getId()`}),`, `,c.jsx(t.code,{children:`this.databaseInstance`}),` và `,c.jsx(t.code,{children:`this.errorGroup`}),` để tải và lưu đệm danh sách thực thể liên quan qua bảng trung gian.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsDbRelation`}),` — Thực thể trình hỗ trợ liên kết được khởi tạo lười.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const relatedItems = await this.getRelation().getItems({
  key: 'permissions',
  relationTable: rolePermissions,
  sourceColumn: rolePermissions.roleId,
  targetColumn: rolePermissions.permissionId,
  targetTable: permissions,
  ItemClass: CmsPermissionItem
})
`})}),`
`,c.jsx(t.h4,{id:`getwhereid`,children:c.jsx(t.code,{children:`getWhereId`})}),`
`,c.jsxs(t.p,{children:[`Xác thực `,c.jsx(t.code,{children:`id`}),` qua `,c.jsx(t.code,{children:`CmsVerification.isPositiveInteger(id)`}),` (ném `,c.jsx(t.code,{children:`cms-verification:invalidId`}),` nếu không hợp lệ) và tạo điều kiện so sánh SQL tham số hóa `,c.jsx(t.code,{children:`eq(this.getBaseTable().id, id)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number = this.getId() ?? 0`}),` — Định danh bản ghi mục tiêu; mặc định là ID hiện tại của thực thể.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`SQL`}),` — Điều kiện so sánh bằng SQL của Drizzle.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const condition = this.getWhereId()
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsdbiddata`,children:`CmsDbIdData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Cấu trúc bản ghi CMS cơ sở chứa khóa định danh chính.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: PgColumn`}),` — Cột định danh khóa chính bắt buộc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus: PgColumn`}),` — Cột trạng thái hệ thống bắt buộc của bản ghi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt?: PgColumn`}),` — Cột thời gian tạo tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt?: PgColumn`}),` — Cột thời gian cập nhật gần nhất tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-vòng-đời-và-theo-dõi-thay-đổi`,children:`Kiến trúc vòng đời và theo dõi thay đổi`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract`}),` tách bạch giữa nạp dữ liệu tin cậy và chỉnh sửa từ bên ngoài:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Nạp dữ liệu (`,c.jsx(t.code,{children:`constructor`}),` / `,c.jsx(t.code,{children:`load`}),`)`]}),`: Điền `,c.jsx(t.code,{children:`this.data`}),` như một bản chụp sạch (`,c.jsx(t.code,{children:`hasChanges() === false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Chỉnh sửa (`,c.jsx(t.code,{children:`setData`}),`)`]}),`: Lọc sạch các trường đầu vào (`,c.jsx(t.code,{children:`filterAllowedData`}),`) khỏi `,c.jsx(t.code,{children:`undefined`}),`, khóa prototype và các cột bị cấm theo giai đoạn, đồng thời cập nhật `,c.jsx(t.code,{children:`this.data`}),` và phần chênh lệch `,c.jsx(t.code,{children:`this.changedData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Lưu trữ (`,c.jsx(t.code,{children:`save`}),` / `,c.jsx(t.code,{children:`create`}),` / `,c.jsx(t.code,{children:`update`}),`)`]}),`: Định tuyến sang `,c.jsx(t.code,{children:`create()`}),` (toàn bộ bản chụp đã xác thực) khi `,c.jsx(t.code,{children:`!hasId()`}),` hoặc `,c.jsx(t.code,{children:`update()`}),` (chỉ phần chênh lệch `,c.jsx(t.code,{children:`changedData`}),` đã xác thực) khi `,c.jsx(t.code,{children:`hasId()`}),`, chỉ xóa `,c.jsx(t.code,{children:`changedData`}),` sau khi PostgreSQL xác nhận thành công.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};