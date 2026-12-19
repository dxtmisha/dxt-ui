import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbSystemStatusAbstract - Quản lý trạng thái hệ thống (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdbsystemstatusabstract`,children:`Lớp CmsDbSystemStatusAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, ...>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, bổ sung getter `,c.jsx(n.code,{children:`systemStatus`}),`, thu hẹp kiểu, các phương thức đặt trạng thái đồng bộ có thể nối chuỗi (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`) và xác thực trạng thái khi tạo mới hoặc cập nhật bản ghi.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Getter trạng thái có thu hẹp kiểu`}),` — cung cấp `,c.jsx(n.code,{children:`getSystemStatus()`}),` và tự động thu hẹp kiểu trả về thành `,c.jsx(n.code,{children:`CmsSystemStatus`}),` bên trong khối `,c.jsx(n.code,{children:`if (item.hasId())`}),` qua `,c.jsx(n.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển trạng thái đồng bộ nối chuỗi`}),` — `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),` và `,c.jsx(n.code,{children:`softDelete()`}),` cập nhật `,c.jsx(n.code,{children:`systemStatus`}),` cục bộ qua `,c.jsx(n.code,{children:`setData()`}),` mà không tự phát sinh truy vấn CSDL ngầm, cho phép gộp nhiều thay đổi vào một lần gọi `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`update()`}),` hoặc `,c.jsx(n.code,{children:`create()`}),` duy nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kiểm tra trạng thái không cấp phát thừa (`,c.jsx(n.code,{children:`isSystemStatus`}),`)`]}),` — xác thực giá trị với độ phức tạp `,c.jsx(n.code,{children:`O(1)`}),` qua `,c.jsx(n.code,{children:`Set`}),` dựng sẵn các giá trị `,c.jsx(n.code,{children:`CmsSystemStatus`}),` (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),`, `,c.jsx(n.code,{children:`'deleted'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Xác thực cho `,c.jsx(n.code,{children:`create`}),` và `,c.jsx(n.code,{children:`update`})]}),` — chuẩn hóa giá trị `,c.jsx(n.code,{children:`systemStatus`}),` không hợp lệ về `,c.jsx(n.code,{children:`CmsSystemStatus.active`}),` khi tạo mới và loại bỏ giá trị không hợp lệ khi cập nhật (phối hợp mượt mà với cơ chế chặn `,c.jsx(n.code,{children:`UPDATE`}),` rỗng).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`các-getter-và-setter-trạng-thái-công-khai`,children:`Các getter và setter trạng thái công khai`}),`
`,c.jsx(n.h4,{id:`getsystemstatus`,children:c.jsx(n.code,{children:`getSystemStatus`})}),`
`,c.jsxs(n.p,{children:[`Trả về `,c.jsx(n.code,{children:`systemStatus`}),` của bản ghi thực thể từ bản chụp cục bộ. Được thu hẹp về `,c.jsx(n.code,{children:`CmsSystemStatus`}),` khi `,c.jsx(n.code,{children:`hasId()`}),` là `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsSystemStatus | undefined`}),` — Trạng thái hệ thống hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const status: CmsSystemStatus = item.getSystemStatus()
}
`})}),`
`,c.jsx(n.h4,{id:`activate`,children:c.jsx(n.code,{children:`activate`})}),`
`,c.jsxs(n.p,{children:[`Đặt `,c.jsx(n.code,{children:`systemStatus = CmsSystemStatus.active`}),` trong bản chụp cục bộ qua `,c.jsx(n.code,{children:`setData()`}),`. Gọi `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`update()`}),` hoặc `,c.jsx(n.code,{children:`create()`}),` để lưu thay đổi xuống CSDL.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.activate().save()
`})}),`
`,c.jsx(n.h4,{id:`block`,children:c.jsx(n.code,{children:`block`})}),`
`,c.jsxs(n.p,{children:[`Đặt `,c.jsx(n.code,{children:`systemStatus = CmsSystemStatus.blocked`}),` trong bản chụp cục bộ qua `,c.jsx(n.code,{children:`setData()`}),`. Gọi `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`update()`}),` hoặc `,c.jsx(n.code,{children:`create()`}),` để lưu thay đổi xuống CSDL.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.setData({ name: 'Suspended Account' }).block().save()
`})}),`
`,c.jsx(n.h4,{id:`softdelete`,children:c.jsx(n.code,{children:`softDelete`})}),`
`,c.jsxs(n.p,{children:[`Đặt `,c.jsx(n.code,{children:`systemStatus = CmsSystemStatus.deleted`}),` trong bản chụp cục bộ qua `,c.jsx(n.code,{children:`setData()`}),`. Gọi `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`update()`}),` hoặc `,c.jsx(n.code,{children:`create()`}),` để lưu thay đổi xuống CSDL.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.softDelete().update()
`})}),`
`,c.jsx(n.h3,{id:`các-hook-xác-thực-bảo-vệ-protected`,children:`Các hook xác thực bảo vệ (Protected)`}),`
`,c.jsx(n.h4,{id:`issystemstatus`,children:c.jsx(n.code,{children:`isSystemStatus`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem một giá trị bất kỳ có thuộc `,c.jsx(n.code,{children:`CmsSystemStatus`}),` (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),` hoặc `,c.jsx(n.code,{children:`'deleted'`}),`) hay không. Hoạt động như một TypeScript type guard.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — Giá trị cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`value is CmsSystemStatus`}),` — `,c.jsx(n.code,{children:`true`}),` nếu là trạng thái hệ thống hợp lệ, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (this.isSystemStatus(rawStatus)) {
  // rawStatus được thu hẹp thành CmsSystemStatus
}
`})}),`
`,c.jsx(n.h4,{id:`getcreatevalidators`,children:c.jsx(n.code,{children:`getCreateValidators`})}),`
`,c.jsxs(n.p,{children:[`Mở rộng `,c.jsx(n.code,{children:`super.getCreateValidators()`}),` với bộ xác thực `,c.jsx(n.code,{children:`systemStatus`}),`, giữ nguyên các giá trị `,c.jsx(n.code,{children:`CmsSystemStatus`}),` hợp lệ và tự động chuyển về `,c.jsx(n.code,{children:`CmsSystemStatus.active`}),` khi truyền giá trị không hợp lệ.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Bản đồ bộ xác thực cột cho payload tạo mới.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  name: 'New Record',
  systemStatus: 'invalid' as CmsSystemStatus
})
// values.systemStatus === CmsSystemStatus.active
`})}),`
`,c.jsx(n.h4,{id:`getupdatevalidators`,children:c.jsx(n.code,{children:`getUpdateValidators`})}),`
`,c.jsxs(n.p,{children:[`Mở rộng `,c.jsx(n.code,{children:`super.getUpdateValidators()`}),` với bộ xác thực `,c.jsx(n.code,{children:`systemStatus`}),`, giữ nguyên giá trị `,c.jsx(n.code,{children:`CmsSystemStatus`}),` hợp lệ và trả về `,c.jsx(n.code,{children:`undefined`}),` (bỏ qua cột) khi truyền giá trị không hợp lệ.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Bản đồ bộ xác thực cột cho payload cập nhật.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = item.buildUpdateValues({
  systemStatus: 'invalid' as CmsSystemStatus
})
// values === {} (trạng thái không hợp lệ bị loại bỏ, không chèn updatedAt)
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmssystemstatus`,children:`CmsSystemStatus`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsSystemStatus.active = 'active'`}),` — Trạng thái bản ghi đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsSystemStatus.blocked = 'blocked'`}),` — Trạng thái bản ghi bị khóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsSystemStatus.deleted = 'deleted'`}),` — Trạng thái bản ghi đã xóa mềm.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbitemdata`,children:`CmsDbItemData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Khóa định danh chính của bản ghi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus: CmsSystemStatus`}),` — Trạng thái hệ thống của bản ghi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt: Date`}),` — Thời điểm tạo bản ghi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt: Date`}),` — Thời điểm cập nhật gần nhất.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng, tiêm `,c.jsx(n.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Lọc, xác thực và hậu xử lý payload theo schema bảng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Bản chụp cục bộ, theo dõi thay đổi và các thao tác CRUD.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Quản lý tự động `,c.jsx(n.code,{children:`createdAt`}),` và `,c.jsx(n.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — Getter `,c.jsx(n.code,{children:`systemStatus`}),`, setter đồng bộ (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`) và xác thực enum.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};