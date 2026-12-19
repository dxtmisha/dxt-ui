import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbCreatedOriginAbstract - Quản lý nguồn tạo (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdbcreatedoriginabstract`,children:`Lớp CmsDbCreatedOriginAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, ...>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, bổ sung khả năng đọc trường `,c.jsx(n.code,{children:`createdOrigin`}),`, kiểm tra nguồn hệ thống (`,c.jsx(n.code,{children:`isSystem`}),`), thu hẹp kiểu có điều kiện qua `,c.jsx(n.code,{children:`TFilled`}),`, truy xuất có bộ nhớ đệm đối tượng `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` và bản chụp `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),` liên quan, cùng chuẩn hóa dữ liệu khi tạo mới và cập nhật.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Getter nguồn tạo có thu hẹp kiểu & bảo vệ bản ghi hệ thống`}),` — cung cấp `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, tự động thu hẹp kiểu trả về bên trong khối `,c.jsx(n.code,{children:`if (item.hasId())`}),` thành `,c.jsx(n.code,{children:`string | null`}),` cho các thực thể có cột `,c.jsx(n.code,{children:`createdOrigin`}),` (và `,c.jsx(n.code,{children:`undefined`}),` với bảng không có cột này), `,c.jsx(n.code,{children:`isSystem()`}),` để kiểm tra bản ghi đã lưu (`,c.jsx(n.code,{children:`hasId()`}),`) có mã nguồn chuẩn hóa bằng `,c.jsx(n.code,{children:`'system'`}),` hay không, cùng cơ chế chặn chỉnh sửa và xóa bản ghi hệ thống (`,c.jsx(n.code,{children:`isSystem()`}),`) qua `,c.jsx(n.code,{children:`setData()`}),`, `,c.jsx(n.code,{children:`update()`}),` và `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ đệm nguồn tạo theo từng thực thể`}),` — nhập động và lưu đệm `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` đã tải trên từng thực thể (tránh vòng lặp khởi tạo ESM), đồng thời tự động hủy đệm và chống ghi đè bởi kết quả đang chờ khi `,c.jsx(n.code,{children:`createdOrigin`}),` thay đổi, rỗng/không hợp lệ, không tồn tại trong CSDL hoặc khi gọi `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phương thức tách biệt cho lớp và bản ghi`}),` — cung cấp `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),` để thao tác với thực thể `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` đầy đủ và `,c.jsx(n.code,{children:`getCreatedOriginData()`}),` để lấy bản sao bản ghi `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tuần tự hóa JSON bất đồng bộ mở rộng`}),` — ghi đè `,c.jsx(n.code,{children:`toJSON()`}),` để tải `,c.jsx(n.code,{children:`getCreatedOriginData()`}),` và gắn thêm thuộc tính `,c.jsx(n.code,{children:`createdOriginData`}),` vào bản sao bản ghi khi tồn tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động chuẩn hóa payload`}),` — đăng ký `,c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`}),` cho `,c.jsx(n.code,{children:`createdOrigin`}),` trong `,c.jsx(n.code,{children:`getCreateValidators()`}),`, chuẩn hóa chuỗi chỉ gồm khoảng trắng hoặc không phải chuỗi thành `,c.jsx(n.code,{children:`null`}),` trong cả `,c.jsx(n.code,{children:`buildCreateValues()`}),` và `,c.jsx(n.code,{children:`buildUpdateValues()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(n.h4,{id:`issystem`,children:c.jsx(n.code,{children:`isSystem`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem bản ghi đã lưu có được tạo bởi nguồn hệ thống hay không (`,c.jsx(n.code,{children:`this.hasId() && this.getCreatedOriginCode() === 'system'`}),`). Loại bỏ khoảng trắng ở hai đầu thông qua `,c.jsx(n.code,{children:`getCreatedOriginCode()`}),` và trả về `,c.jsx(n.code,{children:`false`}),` khi `,c.jsx(n.code,{children:`!hasId()`}),` (ví dụ bản nháp chưa lưu) hoặc khi `,c.jsx(n.code,{children:`createdOrigin`}),` rỗng, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, không hợp lệ hoặc khác `,c.jsx(n.code,{children:`'system'`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu `,c.jsx(n.code,{children:`hasId()`}),` đúng và mã nguồn tạo sau chuẩn hóa bằng `,c.jsx(n.code,{children:`'system'`}),`, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.isSystem()) {
  // Ngăn chặn xóa bản ghi do hệ thống tạo
}
`})}),`
`,c.jsx(n.h4,{id:`getcreatedorigin`,children:c.jsx(n.code,{children:`getCreatedOrigin`})}),`
`,c.jsxs(n.p,{children:[`Trả về mã nguồn tạo bản ghi hoặc `,c.jsx(n.code,{children:`null`}),` từ bản chụp cục bộ. Được thu hẹp về `,c.jsx(n.code,{children:`string | null`}),` khi `,c.jsx(n.code,{children:`hasId()`}),` là `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | null | undefined`}),` — Mã nguồn tạo, `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const originCode: string | null = item.getCreatedOrigin()
}
`})}),`
`,c.jsx(n.h4,{id:`getcreatedorigindata`,children:c.jsx(n.code,{children:`getCreatedOriginData`})}),`
`,c.jsxs(n.p,{children:[`Tải (hoặc đọc từ bộ nhớ đệm) và trả về bản sao nông của bản ghi `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),` tương ứng với mã `,c.jsx(n.code,{children:`createdOrigin`}),` của thực thể, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi chưa thiết lập, không hợp lệ hoặc không tìm thấy trong CSDL.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsCreatedOrigin | undefined>`}),` — Bản sao bản ghi nguồn tạo hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const originData = await item.getCreatedOriginData()
if (originData) {
  console.log(originData.name)
}
`})}),`
`,c.jsx(n.h4,{id:`getcreatedoriginitem`,children:c.jsx(n.code,{children:`getCreatedOriginItem`})}),`
`,c.jsxs(n.p,{children:[`Tải (hoặc trả về từ bộ nhớ đệm) thực thể `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` liên quan khớp với mã `,c.jsx(n.code,{children:`createdOrigin`}),` đã chuẩn hóa. Trả về `,c.jsx(n.code,{children:`undefined`}),` mà không truy vấn CSDL khi mã rỗng, chỉ chứa khoảng trắng hoặc không hợp lệ, và xóa bộ nhớ đệm nếu bản ghi không tồn tại.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsCreatedOriginItem | undefined>`}),` — Thực thể `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` từ bộ nhớ đệm hoặc vừa tải, hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const originItem = await item.getCreatedOriginItem()
if (originItem?.hasId()) {
  console.log(originItem.getCode(), originItem.getName())
}
`})}),`
`,c.jsx(n.h4,{id:`setdata`,children:c.jsx(n.code,{children:`setData`})}),`
`,c.jsxs(n.p,{children:[`Ủy quyền cho `,c.jsx(n.code,{children:`super.setData(data)`}),`, nhưng bỏ qua mọi thay đổi đối với bản ghi hệ thống đã lưu (`,c.jsx(n.code,{children:`isSystem()`}),`) để bảo toàn tính toàn vẹn của bản ghi hệ thống.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<TData>`}),` — Dữ liệu bản ghi từng phần hoặc đầy đủ tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.setData({ createdOrigin: 'admin' })
`})}),`
`,c.jsx(n.h4,{id:`update`,children:c.jsx(n.code,{children:`update`})}),`
`,c.jsxs(n.p,{children:[`Lưu các thay đổi chưa lưu qua `,c.jsx(n.code,{children:`super.update()`}),`, nhưng ném lỗi `,c.jsx(n.code,{children:`this.errorGroup:update`}),` ngay trước khi chạm tới CSDL nếu thực thể là bản ghi hệ thống đã lưu (`,c.jsx(n.code,{children:`isSystem()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.update()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Xóa thực thể `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` đang được lưu đệm và gọi `,c.jsx(n.code,{children:`super.reset()`}),` để đặt lại bản chụp cục bộ cùng các thay đổi chưa lưu.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.reset()
`})}),`
`,c.jsx(n.h4,{id:`delete`,children:c.jsx(n.code,{children:`delete`})}),`
`,c.jsxs(n.p,{children:[`Xóa vĩnh viễn bản ghi qua `,c.jsx(n.code,{children:`super.delete()`}),`, nhưng ném lỗi `,c.jsx(n.code,{children:`this.errorGroup:delete`}),` ngay trước khi chạm tới CSDL nếu thực thể là bản ghi hệ thống đã lưu (`,c.jsx(n.code,{children:`isSystem()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.delete()
`})}),`
`,c.jsx(n.h4,{id:`tojson`,children:c.jsx(n.code,{children:`toJSON`})}),`
`,c.jsxs(n.p,{children:[`Trả về bản sao nông của bản ghi thực thể kèm theo thuộc tính `,c.jsx(n.code,{children:`createdOriginData`}),` (`,c.jsx(n.code,{children:`CmsCreatedOrigin`}),`) khi tìm thấy nguồn tạo liên quan, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi bản chụp cục bộ rỗng.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsDbCreatedOriginJson<TData> | undefined>`}),` — Bản sao bản ghi thực thể kèm `,c.jsx(n.code,{children:`createdOriginData`}),` tùy chọn hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const json = await item.toJSON()
// { ...record, createdOriginData?: CmsCreatedOrigin }
`})}),`
`,c.jsx(n.h3,{id:`các-hook-bảo-vệ-protected`,children:`Các hook bảo vệ (Protected)`}),`
`,c.jsx(n.h4,{id:`getcreatedorigincode`,children:c.jsx(n.code,{children:`getCreatedOriginCode`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa giá trị `,c.jsx(n.code,{children:`createdOrigin`}),` hiện tại qua `,c.jsx(n.code,{children:`CmsVerification.normalizeCode(..., false)`}),` mà không ném lỗi, trả về `,c.jsx(n.code,{children:`undefined`}),` nếu giá trị rỗng, không phải chuỗi hoặc có chứa khoảng trắng.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Mã nguồn tạo đã chuẩn hóa hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected hasValidOriginCode(): boolean {
  return this.getCreatedOriginCode() !== undefined
}
`})}),`
`,c.jsx(n.h4,{id:`getcreatevalidators`,children:c.jsx(n.code,{children:`getCreateValidators`})}),`
`,c.jsxs(n.p,{children:[`Mở rộng `,c.jsx(n.code,{children:`super.getCreateValidators()`}),` với bộ xác thực `,c.jsx(n.code,{children:`createdOrigin`}),` (`,c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`}),`). Do `,c.jsx(n.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` kế thừa từ `,c.jsx(n.code,{children:`getCreateValidators()`}),`, trường `,c.jsx(n.code,{children:`createdOrigin`}),` tự động được chuẩn hóa cho cả payload tạo mới và cập nhật.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Bản đồ bộ xác thực cột bao gồm chuẩn hóa `,c.jsx(n.code,{children:`createdOrigin`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  createdOrigin: '  admin  '
})
// values.createdOrigin === 'admin'
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: PgColumn`}),` — Cột định danh khóa chính bắt buộc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus: PgColumn`}),` — Cột trạng thái hệ thống bắt buộc của bản ghi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt?: PgColumn`}),` — Cột thời gian tạo tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt?: PgColumn`}),` — Cột thời gian cập nhật gần nhất tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: PgColumn`}),` — Cột mã nguồn tạo tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbcreatedorigindata`,children:`CmsDbCreatedOriginData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Kế thừa `,c.jsx(n.code,{children:`CmsDbItemData`}),` (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`updatedAt`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string | null`}),` — Mã nguồn tạo tùy chọn hoặc `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbcreatedoriginjson`,children:`CmsDbCreatedOriginJson`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Kế thừa `,c.jsx(n.code,{children:`TData`}),` (mặc định `,c.jsx(n.code,{children:`CmsDbCreatedOriginData`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOriginData?: CmsCreatedOrigin`}),` — Bản chụp bản ghi nguồn tạo liên quan tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), tiêm `,c.jsx(n.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Lọc, xác thực và hậu xử lý payload theo schema bảng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Bản chụp cục bộ, theo dõi thay đổi, `,c.jsx(n.code,{children:`CmsDbRelation`}),` khởi tạo lười và các thao tác CRUD.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Quản lý tự động `,c.jsx(n.code,{children:`createdAt`}),` và `,c.jsx(n.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — Getter `,c.jsx(n.code,{children:`systemStatus`}),`, setter đồng bộ (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`) và xác thực enum.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — Kiểm tra `,c.jsx(n.code,{children:`isSystem()`}),`, bảo vệ bản ghi hệ thống trong `,c.jsx(n.code,{children:`setData()`}),`/`,c.jsx(n.code,{children:`update()`}),`/`,c.jsx(n.code,{children:`delete()`}),`, getter `,c.jsx(n.code,{children:`createdOrigin`}),`, truy xuất có đệm `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),`, `,c.jsx(n.code,{children:`toJSON()`}),` bất đồng bộ và chuẩn hóa payload.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};