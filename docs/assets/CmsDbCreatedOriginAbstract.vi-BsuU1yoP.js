import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbCreatedOriginAbstract - Quản lý nguồn tạo (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdbcreatedoriginabstract`,children:`Lớp CmsDbCreatedOriginAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, ...>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, bổ sung khả năng đọc trường `,c.jsx(t.code,{children:`createdOrigin`}),`, kiểm tra nguồn hệ thống (`,c.jsx(t.code,{children:`isSystem`}),`), thu hẹp kiểu có điều kiện qua `,c.jsx(t.code,{children:`TFilled`}),`, truy xuất có bộ nhớ đệm đối tượng `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` và bản chụp `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),` liên quan, cùng chuẩn hóa dữ liệu khi tạo mới và cập nhật.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Getter nguồn tạo có thu hẹp kiểu & bảo vệ bản ghi hệ thống`}),` — cung cấp `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, tự động thu hẹp kiểu trả về bên trong khối `,c.jsx(t.code,{children:`if (item.hasId())`}),` thành `,c.jsx(t.code,{children:`string | null`}),` cho các thực thể có cột `,c.jsx(t.code,{children:`createdOrigin`}),` (và `,c.jsx(t.code,{children:`undefined`}),` với bảng không có cột này), `,c.jsx(t.code,{children:`isSystem()`}),` để kiểm tra bản ghi đã lưu (`,c.jsx(t.code,{children:`hasId()`}),`) có mã nguồn chuẩn hóa bằng `,c.jsx(t.code,{children:`'system'`}),` hay không, cùng cơ chế chặn chỉnh sửa và xóa bản ghi hệ thống (`,c.jsx(t.code,{children:`isSystem()`}),`) qua `,c.jsx(t.code,{children:`setData()`}),`, `,c.jsx(t.code,{children:`update()`}),` và `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ đệm nguồn tạo theo từng thực thể`}),` — nhập động và lưu đệm `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` đã tải trên từng thực thể (tránh vòng lặp khởi tạo ESM), đồng thời tự động hủy đệm và chống ghi đè bởi kết quả đang chờ khi `,c.jsx(t.code,{children:`createdOrigin`}),` thay đổi, rỗng/không hợp lệ, không tồn tại trong CSDL hoặc khi gọi `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phương thức tách biệt cho lớp và bản ghi`}),` — cung cấp `,c.jsx(t.code,{children:`getCreatedOriginItem()`}),` để thao tác với thực thể `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` đầy đủ và `,c.jsx(t.code,{children:`getCreatedOriginData()`}),` để lấy bản sao bản ghi `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tuần tự hóa JSON bất đồng bộ mở rộng`}),` — ghi đè `,c.jsx(t.code,{children:`toJSON()`}),` để tải `,c.jsx(t.code,{children:`getCreatedOriginData()`}),` và gắn thêm thuộc tính `,c.jsx(t.code,{children:`createdOriginData`}),` vào bản sao bản ghi khi tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động chuẩn hóa payload`}),` — đăng ký `,c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`}),` cho `,c.jsx(t.code,{children:`createdOrigin`}),` trong `,c.jsx(t.code,{children:`getCreateValidators()`}),`, chuẩn hóa chuỗi chỉ gồm khoảng trắng hoặc không phải chuỗi thành `,c.jsx(t.code,{children:`null`}),` trong cả `,c.jsx(t.code,{children:`buildCreateValues()`}),` và `,c.jsx(t.code,{children:`buildUpdateValues()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(t.h4,{id:`issystem`,children:c.jsx(t.code,{children:`isSystem`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem bản ghi đã lưu có được tạo bởi nguồn hệ thống hay không (`,c.jsx(t.code,{children:`this.hasId() && this.getCreatedOriginCode() === 'system'`}),`). Loại bỏ khoảng trắng ở hai đầu thông qua `,c.jsx(t.code,{children:`getCreatedOriginCode()`}),` và trả về `,c.jsx(t.code,{children:`false`}),` khi `,c.jsx(t.code,{children:`!hasId()`}),` (ví dụ bản nháp chưa lưu) hoặc khi `,c.jsx(t.code,{children:`createdOrigin`}),` rỗng, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, không hợp lệ hoặc khác `,c.jsx(t.code,{children:`'system'`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu `,c.jsx(t.code,{children:`hasId()`}),` đúng và mã nguồn tạo sau chuẩn hóa bằng `,c.jsx(t.code,{children:`'system'`}),`, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.isSystem()) {
  // Ngăn chặn xóa bản ghi do hệ thống tạo
}
`})}),`
`,c.jsx(t.h4,{id:`getcreatedorigin`,children:c.jsx(t.code,{children:`getCreatedOrigin`})}),`
`,c.jsxs(t.p,{children:[`Trả về mã nguồn tạo bản ghi hoặc `,c.jsx(t.code,{children:`null`}),` từ bản chụp cục bộ. Được thu hẹp về `,c.jsx(t.code,{children:`string | null`}),` khi `,c.jsx(t.code,{children:`hasId()`}),` là `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string | null | undefined`}),` — Mã nguồn tạo, `,c.jsx(t.code,{children:`null`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const originCode: string | null = item.getCreatedOrigin()
}
`})}),`
`,c.jsx(t.h4,{id:`getcreatedorigindata`,children:c.jsx(t.code,{children:`getCreatedOriginData`})}),`
`,c.jsxs(t.p,{children:[`Tải (hoặc đọc từ bộ nhớ đệm) và trả về bản sao nông của bản ghi `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),` tương ứng với mã `,c.jsx(t.code,{children:`createdOrigin`}),` của thực thể, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi chưa thiết lập, không hợp lệ hoặc không tìm thấy trong CSDL.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsCreatedOrigin | undefined>`}),` — Bản sao bản ghi nguồn tạo hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const originData = await item.getCreatedOriginData()
if (originData) {
  console.log(originData.name)
}
`})}),`
`,c.jsx(t.h4,{id:`getcreatedoriginitem`,children:c.jsx(t.code,{children:`getCreatedOriginItem`})}),`
`,c.jsxs(t.p,{children:[`Tải (hoặc trả về từ bộ nhớ đệm) thực thể `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` liên quan khớp với mã `,c.jsx(t.code,{children:`createdOrigin`}),` đã chuẩn hóa. Trả về `,c.jsx(t.code,{children:`undefined`}),` mà không truy vấn CSDL khi mã rỗng, chỉ chứa khoảng trắng hoặc không hợp lệ, và xóa bộ nhớ đệm nếu bản ghi không tồn tại.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsCreatedOriginItem | undefined>`}),` — Thực thể `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` từ bộ nhớ đệm hoặc vừa tải, hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const originItem = await item.getCreatedOriginItem()
if (originItem?.hasId()) {
  console.log(originItem.getCode(), originItem.getName())
}
`})}),`
`,c.jsx(t.h4,{id:`setdata`,children:c.jsx(t.code,{children:`setData`})}),`
`,c.jsxs(t.p,{children:[`Ủy quyền cho `,c.jsx(t.code,{children:`super.setData(data)`}),`, nhưng bỏ qua mọi thay đổi đối với bản ghi hệ thống đã lưu (`,c.jsx(t.code,{children:`isSystem()`}),`) để bảo toàn tính toàn vẹn của bản ghi hệ thống.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<TData>`}),` — Dữ liệu bản ghi từng phần hoặc đầy đủ tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.setData({ createdOrigin: 'admin' })
`})}),`
`,c.jsx(t.h4,{id:`update`,children:c.jsx(t.code,{children:`update`})}),`
`,c.jsxs(t.p,{children:[`Lưu các thay đổi chưa lưu qua `,c.jsx(t.code,{children:`super.update()`}),`, nhưng ném lỗi `,c.jsx(t.code,{children:`this.errorGroup:update`}),` ngay trước khi chạm tới CSDL nếu thực thể là bản ghi hệ thống đã lưu (`,c.jsx(t.code,{children:`isSystem()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.update()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Xóa thực thể `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` đang được lưu đệm và gọi `,c.jsx(t.code,{children:`super.reset()`}),` để đặt lại bản chụp cục bộ cùng các thay đổi chưa lưu.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.reset()
`})}),`
`,c.jsx(t.h4,{id:`delete`,children:c.jsx(t.code,{children:`delete`})}),`
`,c.jsxs(t.p,{children:[`Xóa vĩnh viễn bản ghi qua `,c.jsx(t.code,{children:`super.delete()`}),`, nhưng ném lỗi `,c.jsx(t.code,{children:`this.errorGroup:delete`}),` ngay trước khi chạm tới CSDL nếu thực thể là bản ghi hệ thống đã lưu (`,c.jsx(t.code,{children:`isSystem()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.delete()
`})}),`
`,c.jsx(t.h4,{id:`tojson`,children:c.jsx(t.code,{children:`toJSON`})}),`
`,c.jsxs(t.p,{children:[`Trả về bản sao nông của bản ghi thực thể kèm theo thuộc tính `,c.jsx(t.code,{children:`createdOriginData`}),` (`,c.jsx(t.code,{children:`CmsCreatedOrigin`}),`) khi tìm thấy nguồn tạo liên quan, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi bản chụp cục bộ rỗng.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsDbCreatedOriginJson<TData> | undefined>`}),` — Bản sao bản ghi thực thể kèm `,c.jsx(t.code,{children:`createdOriginData`}),` tùy chọn hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const json = await item.toJSON()
// { ...record, createdOriginData?: CmsCreatedOrigin }
`})}),`
`,c.jsx(t.h3,{id:`các-hook-bảo-vệ-protected`,children:`Các hook bảo vệ (Protected)`}),`
`,c.jsx(t.h4,{id:`getcreatedorigincode`,children:c.jsx(t.code,{children:`getCreatedOriginCode`})}),`
`,c.jsxs(t.p,{children:[`Chuẩn hóa giá trị `,c.jsx(t.code,{children:`createdOrigin`}),` hiện tại qua `,c.jsx(t.code,{children:`CmsVerification.normalizeCode(..., false)`}),` mà không ném lỗi, trả về `,c.jsx(t.code,{children:`undefined`}),` nếu giá trị rỗng, không phải chuỗi hoặc có chứa khoảng trắng.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Mã nguồn tạo đã chuẩn hóa hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected hasValidOriginCode(): boolean {
  return this.getCreatedOriginCode() !== undefined
}
`})}),`
`,c.jsx(t.h4,{id:`getcreatevalidators`,children:c.jsx(t.code,{children:`getCreateValidators`})}),`
`,c.jsxs(t.p,{children:[`Mở rộng `,c.jsx(t.code,{children:`super.getCreateValidators()`}),` với bộ xác thực `,c.jsx(t.code,{children:`createdOrigin`}),` (`,c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`}),`). Do `,c.jsx(t.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` kế thừa từ `,c.jsx(t.code,{children:`getCreateValidators()`}),`, trường `,c.jsx(t.code,{children:`createdOrigin`}),` tự động được chuẩn hóa cho cả payload tạo mới và cập nhật.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Bản đồ bộ xác thực cột bao gồm chuẩn hóa `,c.jsx(t.code,{children:`createdOrigin`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  createdOrigin: '  admin  '
})
// values.createdOrigin === 'admin'
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: PgColumn`}),` — Cột định danh khóa chính bắt buộc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus: PgColumn`}),` — Cột trạng thái hệ thống bắt buộc của bản ghi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt?: PgColumn`}),` — Cột thời gian tạo tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt?: PgColumn`}),` — Cột thời gian cập nhật gần nhất tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: PgColumn`}),` — Cột mã nguồn tạo tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbcreatedorigindata`,children:`CmsDbCreatedOriginData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Kế thừa `,c.jsx(t.code,{children:`CmsDbItemData`}),` (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`updatedAt`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string | null`}),` — Mã nguồn tạo tùy chọn hoặc `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbcreatedoriginjson`,children:`CmsDbCreatedOriginJson`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Kế thừa `,c.jsx(t.code,{children:`TData`}),` (mặc định `,c.jsx(t.code,{children:`CmsDbCreatedOriginData`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOriginData?: CmsCreatedOrigin`}),` — Bản chụp bản ghi nguồn tạo liên quan tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), tiêm `,c.jsx(t.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Lọc, xác thực và hậu xử lý payload theo schema bảng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Bản chụp cục bộ, theo dõi thay đổi, `,c.jsx(t.code,{children:`CmsDbRelation`}),` khởi tạo lười và các thao tác CRUD.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Quản lý tự động `,c.jsx(t.code,{children:`createdAt`}),` và `,c.jsx(t.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — Getter `,c.jsx(t.code,{children:`systemStatus`}),`, setter đồng bộ (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`) và xác thực enum.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — Kiểm tra `,c.jsx(t.code,{children:`isSystem()`}),`, bảo vệ bản ghi hệ thống trong `,c.jsx(t.code,{children:`setData()`}),`/`,c.jsx(t.code,{children:`update()`}),`/`,c.jsx(t.code,{children:`delete()`}),`, getter `,c.jsx(t.code,{children:`createdOrigin`}),`, truy xuất có đệm `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),`, `,c.jsx(t.code,{children:`toJSON()`}),` bất đồng bộ và chuẩn hóa payload.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};