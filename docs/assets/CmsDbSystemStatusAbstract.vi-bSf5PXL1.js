import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbSystemStatusAbstract - Quản lý trạng thái hệ thống (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdbsystemstatusabstract`,children:`Lớp CmsDbSystemStatusAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, ...>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, bổ sung getter `,c.jsx(t.code,{children:`systemStatus`}),`, thu hẹp kiểu, các phương thức đặt trạng thái đồng bộ có thể nối chuỗi (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`) và xác thực trạng thái khi tạo mới hoặc cập nhật bản ghi.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Getter trạng thái có thu hẹp kiểu`}),` — cung cấp `,c.jsx(t.code,{children:`getSystemStatus()`}),` và tự động thu hẹp kiểu trả về thành `,c.jsx(t.code,{children:`CmsSystemStatus`}),` bên trong khối `,c.jsx(t.code,{children:`if (item.hasId())`}),` qua `,c.jsx(t.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển trạng thái đồng bộ nối chuỗi`}),` — `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),` và `,c.jsx(t.code,{children:`softDelete()`}),` cập nhật `,c.jsx(t.code,{children:`systemStatus`}),` cục bộ qua `,c.jsx(t.code,{children:`setData()`}),` mà không tự phát sinh truy vấn CSDL ngầm, cho phép gộp nhiều thay đổi vào một lần gọi `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`update()`}),` hoặc `,c.jsx(t.code,{children:`create()`}),` duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kiểm tra trạng thái không cấp phát thừa (`,c.jsx(t.code,{children:`isSystemStatus`}),`)`]}),` — xác thực giá trị với độ phức tạp `,c.jsx(t.code,{children:`O(1)`}),` qua `,c.jsx(t.code,{children:`Set`}),` dựng sẵn các giá trị `,c.jsx(t.code,{children:`CmsSystemStatus`}),` (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),`, `,c.jsx(t.code,{children:`'deleted'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Xác thực cho `,c.jsx(t.code,{children:`create`}),` và `,c.jsx(t.code,{children:`update`})]}),` — chuẩn hóa giá trị `,c.jsx(t.code,{children:`systemStatus`}),` không hợp lệ về `,c.jsx(t.code,{children:`CmsSystemStatus.active`}),` khi tạo mới và loại bỏ giá trị không hợp lệ khi cập nhật (phối hợp mượt mà với cơ chế chặn `,c.jsx(t.code,{children:`UPDATE`}),` rỗng).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`các-getter-và-setter-trạng-thái-công-khai`,children:`Các getter và setter trạng thái công khai`}),`
`,c.jsx(t.h4,{id:`getsystemstatus`,children:c.jsx(t.code,{children:`getSystemStatus`})}),`
`,c.jsxs(t.p,{children:[`Trả về `,c.jsx(t.code,{children:`systemStatus`}),` của bản ghi thực thể từ bản chụp cục bộ. Được thu hẹp về `,c.jsx(t.code,{children:`CmsSystemStatus`}),` khi `,c.jsx(t.code,{children:`hasId()`}),` là `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsSystemStatus | undefined`}),` — Trạng thái hệ thống hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const status: CmsSystemStatus = item.getSystemStatus()
}
`})}),`
`,c.jsx(t.h4,{id:`activate`,children:c.jsx(t.code,{children:`activate`})}),`
`,c.jsxs(t.p,{children:[`Đặt `,c.jsx(t.code,{children:`systemStatus = CmsSystemStatus.active`}),` trong bản chụp cục bộ qua `,c.jsx(t.code,{children:`setData()`}),`. Gọi `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`update()`}),` hoặc `,c.jsx(t.code,{children:`create()`}),` để lưu thay đổi xuống CSDL.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.activate().save()
`})}),`
`,c.jsx(t.h4,{id:`block`,children:c.jsx(t.code,{children:`block`})}),`
`,c.jsxs(t.p,{children:[`Đặt `,c.jsx(t.code,{children:`systemStatus = CmsSystemStatus.blocked`}),` trong bản chụp cục bộ qua `,c.jsx(t.code,{children:`setData()`}),`. Gọi `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`update()`}),` hoặc `,c.jsx(t.code,{children:`create()`}),` để lưu thay đổi xuống CSDL.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.setData({ name: 'Suspended Account' }).block().save()
`})}),`
`,c.jsx(t.h4,{id:`softdelete`,children:c.jsx(t.code,{children:`softDelete`})}),`
`,c.jsxs(t.p,{children:[`Đặt `,c.jsx(t.code,{children:`systemStatus = CmsSystemStatus.deleted`}),` trong bản chụp cục bộ qua `,c.jsx(t.code,{children:`setData()`}),`. Gọi `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`update()`}),` hoặc `,c.jsx(t.code,{children:`create()`}),` để lưu thay đổi xuống CSDL.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.softDelete().update()
`})}),`
`,c.jsx(t.h3,{id:`các-hook-xác-thực-bảo-vệ-protected`,children:`Các hook xác thực bảo vệ (Protected)`}),`
`,c.jsx(t.h4,{id:`issystemstatus`,children:c.jsx(t.code,{children:`isSystemStatus`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem một giá trị bất kỳ có thuộc `,c.jsx(t.code,{children:`CmsSystemStatus`}),` (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),` hoặc `,c.jsx(t.code,{children:`'deleted'`}),`) hay không. Hoạt động như một TypeScript type guard.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — Giá trị cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`value is CmsSystemStatus`}),` — `,c.jsx(t.code,{children:`true`}),` nếu là trạng thái hệ thống hợp lệ, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (this.isSystemStatus(rawStatus)) {
  // rawStatus được thu hẹp thành CmsSystemStatus
}
`})}),`
`,c.jsx(t.h4,{id:`getcreatevalidators`,children:c.jsx(t.code,{children:`getCreateValidators`})}),`
`,c.jsxs(t.p,{children:[`Mở rộng `,c.jsx(t.code,{children:`super.getCreateValidators()`}),` với bộ xác thực `,c.jsx(t.code,{children:`systemStatus`}),`, giữ nguyên các giá trị `,c.jsx(t.code,{children:`CmsSystemStatus`}),` hợp lệ và tự động chuyển về `,c.jsx(t.code,{children:`CmsSystemStatus.active`}),` khi truyền giá trị không hợp lệ.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Bản đồ bộ xác thực cột cho payload tạo mới.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  name: 'New Record',
  systemStatus: 'invalid' as CmsSystemStatus
})
// values.systemStatus === CmsSystemStatus.active
`})}),`
`,c.jsx(t.h4,{id:`getupdatevalidators`,children:c.jsx(t.code,{children:`getUpdateValidators`})}),`
`,c.jsxs(t.p,{children:[`Mở rộng `,c.jsx(t.code,{children:`super.getUpdateValidators()`}),` với bộ xác thực `,c.jsx(t.code,{children:`systemStatus`}),`, giữ nguyên giá trị `,c.jsx(t.code,{children:`CmsSystemStatus`}),` hợp lệ và trả về `,c.jsx(t.code,{children:`undefined`}),` (bỏ qua cột) khi truyền giá trị không hợp lệ.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Bản đồ bộ xác thực cột cho payload cập nhật.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = item.buildUpdateValues({
  systemStatus: 'invalid' as CmsSystemStatus
})
// values === {} (trạng thái không hợp lệ bị loại bỏ, không chèn updatedAt)
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmssystemstatus`,children:`CmsSystemStatus`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsSystemStatus.active = 'active'`}),` — Trạng thái bản ghi đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsSystemStatus.blocked = 'blocked'`}),` — Trạng thái bản ghi bị khóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsSystemStatus.deleted = 'deleted'`}),` — Trạng thái bản ghi đã xóa mềm.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbitemdata`,children:`CmsDbItemData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Khóa định danh chính của bản ghi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus: CmsSystemStatus`}),` — Trạng thái hệ thống của bản ghi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt: Date`}),` — Thời điểm tạo bản ghi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt: Date`}),` — Thời điểm cập nhật gần nhất.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng, tiêm `,c.jsx(t.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Lọc, xác thực và hậu xử lý payload theo schema bảng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Bản chụp cục bộ, theo dõi thay đổi và các thao tác CRUD.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Quản lý tự động `,c.jsx(t.code,{children:`createdAt`}),` và `,c.jsx(t.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — Getter `,c.jsx(t.code,{children:`systemStatus`}),`, setter đồng bộ (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`) và xác thực enum.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};