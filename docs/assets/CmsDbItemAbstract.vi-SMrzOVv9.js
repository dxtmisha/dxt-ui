import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbItemAbstract - Lớp bọc bản ghi thực thể (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdbitemabstract`,children:`Lớp CmsDbItemAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp bọc bản ghi thực thể trừu tượng`}),` kế thừa `,c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Lớp quản lý bản chụp bản ghi cục bộ (`,c.jsx(n.code,{children:`data`}),`), theo dõi các thay đổi từng phần chưa lưu (`,c.jsx(n.code,{children:`changedData`}),`), áp dụng bộ lọc cột bị cấm và chống prototype pollution trong `,c.jsx(n.code,{children:`setData()`}),`, cung cấp type guard (`,c.jsx(n.code,{children:`hasId()`}),`), và triển khai đầy đủ vòng đời CRUD (`,c.jsx(n.code,{children:`create`}),`, `,c.jsx(n.code,{children:`update`}),`, `,c.jsx(n.code,{children:`save`}),`, `,c.jsx(n.code,{children:`delete`}),`, `,c.jsx(n.code,{children:`load`}),`, `,c.jsx(n.code,{children:`reload`}),`, `,c.jsx(n.code,{children:`existsInDatabase`}),`) trên nền `,c.jsx(n.code,{children:`CmsDbQuery`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ranh giới tin cậy rõ ràng`}),` — `,c.jsx(n.code,{children:`constructor(table, data, databaseInstance)`}),` coi `,c.jsx(n.code,{children:`data`}),` ban đầu là bản chụp đáng tin cậy từ CSDL (sao chép nông trực tiếp mà không đánh dấu thay đổi), trong khi `,c.jsx(n.code,{children:`setData()`}),` lọc bỏ `,c.jsx(n.code,{children:`undefined`}),`, khóa prototype (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) và các cột bị cấm theo trạng thái hiện tại của bản ghi.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Theo dõi thay đổi (Dirty Tracking) cho `,c.jsx(n.code,{children:`UPDATE`}),` tối giản`]}),` — `,c.jsx(n.code,{children:`setData()`}),` tích lũy các trường bị thay đổi vào `,c.jsx(n.code,{children:`changedData`}),`, giúp `,c.jsx(n.code,{children:`update()`}),` ném `,c.jsx(n.code,{children:`errorGroup:notFound`}),` khi không có ID hợp lệ, bỏ qua truy vấn CSDL khi không có thay đổi và chỉ gửi các cột đã sửa qua `,c.jsx(n.code,{children:`buildUpdateValues()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Thu hẹp kiểu an toàn (`,c.jsx(n.code,{children:`TFilled`}),`)`]}),` — `,c.jsx(n.code,{children:`hasId()`}),` thu hẹp kiểu thực thể thành `,c.jsx(n.code,{children:`{ getId(): number; getData(): TData } & TFilled & this`}),`, cho phép các lớp con (`,c.jsx(n.code,{children:`CmsDbTimestampAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract`}),`) đảm bảo kiểu trả về không-`,c.jsx(n.code,{children:`undefined`}),` của các getter bên trong khối `,c.jsx(n.code,{children:`if (item.hasId())`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Toàn vẹn trạng thái cục bộ`}),` — `,c.jsx(n.code,{children:`data`}),` và `,c.jsx(n.code,{children:`changedData`}),` chỉ được cập nhật hoặc xóa sau khi thao tác CSDL thành công; khi truy vấn lỗi, bản chụp hiện tại và các thay đổi chưa lưu vẫn được giữ nguyên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tuần tự hóa JSON an toàn`}),` — cung cấp `,c.jsx(n.code,{children:`toJSON()`}),` (trả về bản sao nông hoặc `,c.jsx(n.code,{children:`undefined`}),`) và `,c.jsx(n.code,{children:`toJSONString()`}),` (luôn trả về chuỗi JSON hợp lệ, mặc định `,c.jsx(n.code,{children:`'{}'`}),` khi rỗng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định tuyến lỗi tập trung`}),` — báo lỗi vận hành (`,c.jsx(n.code,{children:`create`}),`, `,c.jsx(n.code,{children:`update`}),`, `,c.jsx(n.code,{children:`delete`}),`, `,c.jsx(n.code,{children:`notFound`}),`) qua `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` với `,c.jsx(n.code,{children:`this.errorGroup`}),` và xác thực ID qua `,c.jsx(n.code,{children:`CmsVerification.isPositiveInteger()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`thuộc-tính-bảo-vệ-protected-properties`,children:`Thuộc tính bảo vệ (Protected Properties)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected data?: TData`}),` — Bản chụp bản ghi thực thể cục bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected changedData?: Partial<TData>`}),` — Các thay đổi trường chưa lưu được ghi nhận qua `,c.jsx(n.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected relation?: CmsDbRelation`}),` — Trình hỗ trợ tải và lưu đệm liên kết được khởi tạo lười (lazy).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h4,{id:`new-cmsdbitemabstract`,children:c.jsx(n.code,{children:`new CmsDbItemAbstract`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo lớp bọc bản ghi thực thể với schema bảng, bản chụp đáng tin cậy tùy chọn và `,c.jsx(n.code,{children:`CmsDbInstance`}),` tùy chọn. Các giá trị không phải đối tượng, mảng hoặc `,c.jsx(n.code,{children:`{}`}),` rỗng được bỏ qua an toàn.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: TTable`}),` — Schema bảng Drizzle PostgreSQL (`,c.jsx(n.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<TData>`}),` — Bản chụp bản ghi đầy đủ hoặc từng phần đáng tin cậy tùy chọn (ví dụ tải từ CSDL).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý thực thể CSDL CMS tùy chọn (mặc định `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Thực thể lớp bọc bản ghi (được gọi qua `,c.jsx(n.code,{children:`super(...)`}),` trong lớp con).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbItemAbstract, type CmsDbInstance, type CmsDbIdData } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra-và-trạng-thái-cục-bộ`,children:`Kiểm tra và trạng thái cục bộ`}),`
`,c.jsx(n.h4,{id:`hasid`,children:c.jsx(n.code,{children:`hasId`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem bản chụp cục bộ có tồn tại và có `,c.jsx(n.code,{children:`id`}),` là số nguyên dương an toàn hợp lệ hay không. Đóng vai trò là TypeScript type guard thu hẹp `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getData()`}),` và các getter trong `,c.jsx(n.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this is { getId(): number; getData(): TData } & TFilled & this`}),` — `,c.jsx(n.code,{children:`true`}),` nếu có ID bản ghi hợp lệ.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const id: number = item.getId()
  const record = item.getData()
}
`})}),`
`,c.jsx(n.h4,{id:`getid`,children:c.jsx(n.code,{children:`getId`})}),`
`,c.jsx(n.p,{children:`Trả về định danh bản ghi từ bản chụp cục bộ.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`number | undefined`}),` — Định danh bản ghi hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const id = item.getId()
`})}),`
`,c.jsx(n.h4,{id:`getdata`,children:c.jsx(n.code,{children:`getData`})}),`
`,c.jsx(n.p,{children:`Trả về bản sao nông của bản chụp bản ghi cục bộ nhằm cách ly trạng thái nội bộ khỏi các thay đổi ở cấp cao nhất từ bên ngoài.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`TData | undefined`}),` — Bản sao nông của bản ghi thực thể, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const snapshot = item.getData()
`})}),`
`,c.jsx(n.h4,{id:`setdata`,children:c.jsx(n.code,{children:`setData`})}),`
`,c.jsxs(n.p,{children:[`Cập nhật bản chụp cục bộ bằng cách hợp nhất các trường hợp lệ (hoặc lưu mới khi chưa có bản chụp), bỏ qua giá trị `,c.jsx(n.code,{children:`undefined`}),`, khóa prototype pollution và các cột trả về từ `,c.jsx(n.code,{children:`getForbiddenColumns()`}),`. Đồng thời tích lũy các trường đã sửa vào `,c.jsx(n.code,{children:`changedData`}),` cho lệnh `,c.jsx(n.code,{children:`update()`}),` từng phần.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<TData>`}),` — Dữ liệu bản ghi từng phần hoặc đầy đủ tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.setData({
  name: 'Updated Name',
  description: null
})
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Đặt lại bản chụp bản ghi cục bộ (`,c.jsx(n.code,{children:`data`}),`), các thay đổi chưa lưu (`,c.jsx(n.code,{children:`changedData`}),`) và bộ nhớ đệm danh sách liên kết (`,c.jsx(n.code,{children:`this.relation?.reset()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.reset()
`})}),`
`,c.jsx(n.h3,{id:`thao-tác-crud-và-lưu-trữ-csdl`,children:`Thao tác CRUD và lưu trữ CSDL`}),`
`,c.jsx(n.h4,{id:`create`,children:c.jsx(n.code,{children:`create`})}),`
`,c.jsxs(n.p,{children:[`Tạo bản ghi mới trong CSDL từ bản chụp cục bộ. Kiểm tra bản ghi chưa tồn tại trong CSDL trước (ném `,c.jsx(n.code,{children:`this.errorGroup:create`}),` nếu đã tồn tại), xây dựng payload chèn hợp lệ qua `,c.jsx(n.code,{children:`buildCreateValues(this.getData())`}),`, kiểm tra `,c.jsx(n.code,{children:`hasKeys(values)`}),` trước khi gọi `,c.jsx(n.code,{children:`databaseInstance.get()`}),`, chèn qua `,c.jsx(n.code,{children:`CmsDbQuery.insert()`}),`, lưu bản ghi mới tạo và xóa `,c.jsx(n.code,{children:`changedData`}),`. Ném `,c.jsx(n.code,{children:`this.errorGroup:create`}),` nếu payload rỗng hoặc không có dòng nào được trả về.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Thực thể hiện tại với dữ liệu bản ghi vừa tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const item = new CustomItem()
item.setData({ code: 'posts:read', name: 'Read Posts' })
await item.create()
`})}),`
`,c.jsx(n.h4,{id:`update`,children:c.jsx(n.code,{children:`update`})}),`
`,c.jsxs(n.p,{children:[`Lưu các thay đổi chưa lưu được ghi nhận qua `,c.jsx(n.code,{children:`setData()`}),` xuống CSDL. Ném `,c.jsx(n.code,{children:`this.errorGroup:notFound`}),` nếu `,c.jsx(n.code,{children:`!hasId()`}),` và trả về ngay mà không chạm tới CSDL nếu `,c.jsx(n.code,{children:`!hasChanges()`}),`. Xây dựng payload cập nhật từ `,c.jsx(n.code,{children:`getChangedData()`}),`, kiểm tra `,c.jsx(n.code,{children:`hasKeys(values)`}),` trước khi gọi `,c.jsx(n.code,{children:`databaseInstance.get()`}),`, thực thi `,c.jsx(n.code,{children:`CmsDbQuery.update()`}),`, cập nhật bản chụp và xóa `,c.jsx(n.code,{children:`changedData`}),`. Ném `,c.jsx(n.code,{children:`this.errorGroup:update`}),` nếu không có dòng nào được cập nhật hoặc payload rỗng.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Thực thể hiện tại đã làm mới với dữ liệu từ CSDL.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.setData({ name: 'Renamed' })
await item.update()
`})}),`
`,c.jsx(n.h4,{id:`save`,children:c.jsx(n.code,{children:`save`})}),`
`,c.jsxs(n.p,{children:[`Lưu bản ghi hiện tại xuống CSDL bằng cách gọi `,c.jsx(n.code,{children:`update()`}),` khi `,c.jsx(n.code,{children:`hasId()`}),` là `,c.jsx(n.code,{children:`true`}),`, ngược lại gọi `,c.jsx(n.code,{children:`create()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.save()
`})}),`
`,c.jsx(n.h4,{id:`delete`,children:c.jsx(n.code,{children:`delete`})}),`
`,c.jsxs(n.p,{children:[`Xóa vĩnh viễn bản ghi khỏi CSDL thông qua `,c.jsx(n.code,{children:`CmsDbQuery.delete()`}),`. Khi `,c.jsx(n.code,{children:`!hasId()`}),`, trả về `,c.jsx(n.code,{children:`this`}),` ngay mà không truy vấn CSDL và không xóa bản nháp cục bộ. Ném `,c.jsx(n.code,{children:`this.errorGroup:delete`}),` nếu không có dòng nào bị xóa; ngược lại gọi `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Thực thể hiện tại (đã được reset sau khi xóa thành công).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.delete()
`})}),`
`,c.jsx(n.h4,{id:`existsindatabase`,children:c.jsx(n.code,{children:`existsInDatabase`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra bản ghi hiện tại có tồn tại trong CSDL hay không thông qua `,c.jsx(n.code,{children:`CmsDbQuery.has()`}),`. Trả về `,c.jsx(n.code,{children:`false`}),` mà không truy vấn khi `,c.jsx(n.code,{children:`!hasId()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu bản ghi tồn tại trong CSDL, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const exists = await item.existsInDatabase()
`})}),`
`,c.jsx(n.h4,{id:`load`,children:c.jsx(n.code,{children:`load`})}),`
`,c.jsxs(n.p,{children:[`Tải bản ghi thực thể theo `,c.jsx(n.code,{children:`id`}),` nguyên dương từ CSDL qua `,c.jsx(n.code,{children:`CmsDbQuery.findOne()`}),`, thay thế `,c.jsx(n.code,{children:`data`}),`, xóa `,c.jsx(n.code,{children:`changedData`}),` và đặt lại bộ nhớ đệm danh sách liên kết (`,c.jsx(n.code,{children:`this.relation?.reset()`}),`). Ném lỗi `,c.jsx(n.code,{children:`cms-verification:invalidId`}),` mà không truy vấn hay thay đổi trạng thái cục bộ khi `,c.jsx(n.code,{children:`id`}),` không hợp lệ. Khi truy vấn gặp lỗi, `,c.jsx(n.code,{children:`data`}),`, `,c.jsx(n.code,{children:`changedData`}),` và bộ nhớ đệm liên kết hiện tại vẫn được giữ nguyên.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Định danh bản ghi nguyên dương.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.load(42)
`})}),`
`,c.jsx(n.h4,{id:`reload`,children:c.jsx(n.code,{children:`reload`})}),`
`,c.jsxs(n.p,{children:[`Tải lại dữ liệu bản ghi hiện tại từ CSDL thông qua `,c.jsx(n.code,{children:`load(this.getId())`}),`, hủy bỏ mọi thay đổi cục bộ chưa lưu. Gọi `,c.jsx(n.code,{children:`reset()`}),` khi `,c.jsx(n.code,{children:`!hasId()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.reload()
`})}),`
`,c.jsx(n.h3,{id:`tuần-tự-hóa`,children:`Tuần tự hóa`}),`
`,c.jsx(n.h4,{id:`tojson`,children:c.jsx(n.code,{children:`toJSON`})}),`
`,c.jsxs(n.p,{children:[`Trả về đối tượng thuần (bản sao nông) cho việc tuần tự hóa JSON (ủy quyền cho `,c.jsx(n.code,{children:`getData()`}),`). Các lớp con có thể ghi đè phương thức bất đồng bộ này để đính kèm dữ liệu liên quan.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<TData | undefined>`}),` — Bản sao bản ghi thực thể hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const json = await item.toJSON()
`})}),`
`,c.jsx(n.h4,{id:`tojsonstring`,children:c.jsx(n.code,{children:`toJSONString`})}),`
`,c.jsxs(n.p,{children:[`Tuần tự hóa bản ghi thực thể thành chuỗi JSON thông qua `,c.jsx(n.code,{children:`await this.toJSON()`}),`, mặc định `,c.jsx(n.code,{children:`'{}'`}),` khi bản chụp rỗng.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),` — Chuỗi JSON đã tuần tự hóa.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const serialized = await item.toJSONString()
`})}),`
`,c.jsx(n.h3,{id:`các-phương-thức-hỗ-trợ-bảo-vệ-protected-helpers`,children:`Các phương thức hỗ trợ bảo vệ (Protected Helpers)`}),`
`,c.jsx(n.h4,{id:`haschanges`,children:c.jsx(n.code,{children:`hasChanges`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem có thay đổi trường chưa lưu nào trong `,c.jsx(n.code,{children:`this.changedData`}),` được ghi nhận qua `,c.jsx(n.code,{children:`setData()`}),` hay không.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu có thay đổi chưa lưu.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (this.hasChanges()) {
  // Có thay đổi đang chờ lưu
}
`})}),`
`,c.jsx(n.h4,{id:`hasdata`,children:c.jsx(n.code,{children:`hasData`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem bản chụp cục bộ `,c.jsx(n.code,{children:`this.data`}),` có tồn tại và chứa ít nhất một khóa riêng có thể liệt kê hay không. Dùng nội bộ trong lớp con như một type guard.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this is { getData(): TData } & TFilled & this`}),` — `,c.jsx(n.code,{children:`true`}),` nếu bản chụp cục bộ không rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (this.hasData()) {
  const snapshot = this.getData()
}
`})}),`
`,c.jsx(n.h4,{id:`getchangeddata`,children:c.jsx(n.code,{children:`getChangedData`})}),`
`,c.jsxs(n.p,{children:[`Trả về bản sao nông của các trường chưa lưu trong `,c.jsx(n.code,{children:`this.changedData`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi không có thay đổi.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Partial<TData> | undefined`}),` — Bản sao các trường đã sửa hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const diff = this.getChangedData()
`})}),`
`,c.jsx(n.h4,{id:`getforbiddencolumns`,children:c.jsx(n.code,{children:`getForbiddenColumns`})}),`
`,c.jsxs(n.p,{children:[`Trả về danh sách cột bị cấm hiện hành theo trạng thái bản ghi: `,c.jsx(n.code,{children:`getForbiddenUpdateColumns()`}),` khi `,c.jsx(n.code,{children:`hasId()`}),` là `,c.jsx(n.code,{children:`true`}),`, ngược lại là `,c.jsx(n.code,{children:`getForbiddenCreateColumns()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — Danh sách tên cột bị cấm cho trạng thái hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const forbidden = this.getForbiddenColumns()
`})}),`
`,c.jsx(n.h4,{id:`getrelation`,children:c.jsx(n.code,{children:`getRelation`})}),`
`,c.jsxs(n.p,{children:[`Trả về trình hỗ trợ `,c.jsx(n.code,{children:`CmsDbRelation`}),` được khởi tạo lười gắn với `,c.jsx(n.code,{children:`() => this.getId()`}),`, `,c.jsx(n.code,{children:`this.databaseInstance`}),` và `,c.jsx(n.code,{children:`this.errorGroup`}),` để tải và lưu đệm danh sách thực thể liên quan qua bảng trung gian.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsDbRelation`}),` — Thực thể trình hỗ trợ liên kết được khởi tạo lười.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const relatedItems = await this.getRelation().getItems({
  key: 'permissions',
  relationTable: rolePermissions,
  sourceColumn: rolePermissions.roleId,
  targetColumn: rolePermissions.permissionId,
  targetTable: permissions,
  ItemClass: CmsPermissionItem
})
`})}),`
`,c.jsx(n.h4,{id:`getwhereid`,children:c.jsx(n.code,{children:`getWhereId`})}),`
`,c.jsxs(n.p,{children:[`Xác thực `,c.jsx(n.code,{children:`id`}),` qua `,c.jsx(n.code,{children:`CmsVerification.isPositiveInteger(id)`}),` (ném `,c.jsx(n.code,{children:`cms-verification:invalidId`}),` nếu không hợp lệ) và tạo điều kiện so sánh SQL tham số hóa `,c.jsx(n.code,{children:`eq(this.getBaseTable().id, id)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number = this.getId() ?? 0`}),` — Định danh bản ghi mục tiêu; mặc định là ID hiện tại của thực thể.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`SQL`}),` — Điều kiện so sánh bằng SQL của Drizzle.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const condition = this.getWhereId()
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsdbiddata`,children:`CmsDbIdData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Cấu trúc bản ghi CMS cơ sở chứa khóa định danh chính.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: PgColumn`}),` — Cột định danh khóa chính bắt buộc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus: PgColumn`}),` — Cột trạng thái hệ thống bắt buộc của bản ghi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt?: PgColumn`}),` — Cột thời gian tạo tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt?: PgColumn`}),` — Cột thời gian cập nhật gần nhất tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-vòng-đời-và-theo-dõi-thay-đổi`,children:`Kiến trúc vòng đời và theo dõi thay đổi`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract`}),` tách bạch giữa nạp dữ liệu tin cậy và chỉnh sửa từ bên ngoài:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Nạp dữ liệu (`,c.jsx(n.code,{children:`constructor`}),` / `,c.jsx(n.code,{children:`load`}),`)`]}),`: Điền `,c.jsx(n.code,{children:`this.data`}),` như một bản chụp sạch (`,c.jsx(n.code,{children:`hasChanges() === false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Chỉnh sửa (`,c.jsx(n.code,{children:`setData`}),`)`]}),`: Lọc sạch các trường đầu vào (`,c.jsx(n.code,{children:`filterAllowedData`}),`) khỏi `,c.jsx(n.code,{children:`undefined`}),`, khóa prototype và các cột bị cấm theo giai đoạn, đồng thời cập nhật `,c.jsx(n.code,{children:`this.data`}),` và phần chênh lệch `,c.jsx(n.code,{children:`this.changedData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Lưu trữ (`,c.jsx(n.code,{children:`save`}),` / `,c.jsx(n.code,{children:`create`}),` / `,c.jsx(n.code,{children:`update`}),`)`]}),`: Định tuyến sang `,c.jsx(n.code,{children:`create()`}),` (toàn bộ bản chụp đã xác thực) khi `,c.jsx(n.code,{children:`!hasId()`}),` hoặc `,c.jsx(n.code,{children:`update()`}),` (chỉ phần chênh lệch `,c.jsx(n.code,{children:`changedData`}),` đã xác thực) khi `,c.jsx(n.code,{children:`hasId()`}),`, chỉ xóa `,c.jsx(n.code,{children:`changedData`}),` sau khi PostgreSQL xác nhận thành công.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};