import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbCodeAbstract - Quản lý mã định danh duy nhất (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdbcodeabstract`,children:`Lớp CmsDbCodeAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbCodeAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, ...>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, bổ sung việc đọc mã định danh duy nhất `,c.jsx(t.code,{children:`code`}),`, thu hẹp kiểu, tải bản ghi theo mã (`,c.jsx(t.code,{children:`loadByCode`}),`), tạo biểu thức so sánh SQL (`,c.jsx(t.code,{children:`getWhereCode`}),`) và chuẩn hóa/xác thực `,c.jsx(t.code,{children:`code`}),` cho dữ liệu tạo mới và cập nhật.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Getter mã định danh có thu hẹp kiểu`}),` — cung cấp `,c.jsx(t.code,{children:`getCode()`}),` và tự động thu hẹp kiểu trả về thành `,c.jsx(t.code,{children:`string`}),` bên trong khối `,c.jsx(t.code,{children:`if (item.hasId())`}),` qua `,c.jsx(t.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tải bản ghi theo mã (`,c.jsx(t.code,{children:`loadByCode`}),`)`]}),` — tải bản ghi từ bảng đã gắn theo mã duy nhất `,c.jsx(t.code,{children:`code`}),` vào bản chụp cục bộ tương tự `,c.jsx(t.code,{children:`load(id)`}),` (đặt lại bản chụp mà không truy vấn CSDL khi mã không hợp lệ và giữ nguyên trạng thái cục bộ nếu truy vấn CSDL gặp lỗi).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tự động chuẩn hóa, xác thực và bắt buộc `,c.jsx(t.code,{children:`code`})]}),` — đăng ký `,c.jsx(t.code,{children:`CmsVerification.normalizeCode`}),` trong `,c.jsx(t.code,{children:`getCreateValidators()`}),` và khai báo `,c.jsx(t.code,{children:`'code'`}),` trong `,c.jsx(t.code,{children:`getRequiredCreateColumns()`}),`, giúp `,c.jsx(t.code,{children:`code`}),` tự động được loại bỏ khoảng trắng thừa, kiểm tra trong cả `,c.jsx(t.code,{children:`buildCreateValues()`}),` lẫn `,c.jsx(t.code,{children:`buildUpdateValues()`}),` và từ chối khi thiếu `,c.jsx(t.code,{children:`code`}),` lúc tạo mới mà vẫn giữ nguyên quy tắc `,c.jsx(t.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ràng buộc schema tối giản`}),` — chỉ yêu cầu cột `,c.jsx(t.code,{children:`code`}),` (`,c.jsx(t.code,{children:`CmsDbCodeTable`}),` / `,c.jsx(t.code,{children:`CmsDbCodeData`}),`) mà không phụ thuộc vào cột `,c.jsx(t.code,{children:`name`}),` hay `,c.jsx(t.code,{children:`description`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(t.h4,{id:`getcode`,children:c.jsx(t.code,{children:`getCode`})}),`
`,c.jsxs(t.p,{children:[`Trả về mã định danh duy nhất `,c.jsx(t.code,{children:`code`}),` của bản ghi thực thể từ bản chụp cục bộ. Được thu hẹp về `,c.jsx(t.code,{children:`string`}),` khi `,c.jsx(t.code,{children:`hasId()`}),` là `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Mã định danh duy nhất của bản ghi hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const code: string = item.getCode()
}
`})}),`
`,c.jsx(t.h4,{id:`loadbycode`,children:c.jsx(t.code,{children:`loadByCode`})}),`
`,c.jsxs(t.p,{children:[`Tải bản ghi thực thể theo mã duy nhất `,c.jsx(t.code,{children:`code`}),` từ CSDL vào bản chụp cục bộ, xóa danh sách thay đổi chưa lưu (`,c.jsx(t.code,{children:`changedData`}),`) và đặt lại bộ nhớ đệm danh sách liên kết (`,c.jsx(t.code,{children:`this.relation?.reset()`}),`). Nếu mã truyền vào rỗng hoặc chứa ký tự khoảng trắng, ném lỗi `,c.jsx(t.code,{children:`cms-verification:invalidCode`}),` khi `,c.jsx(t.code,{children:`isError = true`}),`, hoặc đặt lại bản chụp cục bộ mà không gọi truy vấn CSDL theo mặc định (`,c.jsx(t.code,{children:`isError = false`}),`). Nếu truy vấn CSDL gặp lỗi, trạng thái cục bộ và bộ nhớ đệm liên kết vẫn được giữ nguyên.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — Mã định danh duy nhất của bản ghi (tự động cắt khoảng trắng đầu/cuối).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isError?: boolean`}),` — Có ném lỗi `,c.jsx(t.code,{children:`cms-verification:invalidCode`}),` khi `,c.jsx(t.code,{children:`code`}),` không hợp lệ hay không (mặc định `,c.jsx(t.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Thực thể hiện tại với bản chụp đã cập nhật hoặc đã đặt lại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.loadByCode('  origin:system  ')
if (item.hasId()) {
  console.log(item.getCode()) // 'origin:system'
}
`})}),`
`,c.jsx(t.h3,{id:`các-hook-bảo-vệ-protected`,children:`Các hook bảo vệ (Protected)`}),`
`,c.jsx(t.h4,{id:`getcreatevalidators`,children:c.jsx(t.code,{children:`getCreateValidators`})}),`
`,c.jsxs(t.p,{children:[`Mở rộng `,c.jsx(t.code,{children:`super.getCreateValidators()`}),` với bộ xác thực `,c.jsx(t.code,{children:`code`}),` ủy quyền cho `,c.jsx(t.code,{children:`CmsVerification.normalizeCode(value)`}),`. Do `,c.jsx(t.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` kế thừa từ `,c.jsx(t.code,{children:`getCreateValidators()`}),`, bộ xác thực này tự động áp dụng cho cả payload tạo mới và cập nhật trong khi vẫn bảo toàn các quy tắc `,c.jsx(t.code,{children:`systemStatus`}),` riêng của `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Bản đồ bộ xác thực cột bao gồm chuẩn hóa `,c.jsx(t.code,{children:`code`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  code: '  users:read  '
})
// values.code === 'users:read'
`})}),`
`,c.jsx(t.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(t.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(t.p,{children:[`Mở rộng `,c.jsx(t.code,{children:`super.getRequiredCreateColumns()`}),` với cột `,c.jsx(t.code,{children:`'code'`}),`, đảm bảo `,c.jsx(t.code,{children:`buildCreateValues()`}),` luôn kiểm tra và yêu cầu mã `,c.jsx(t.code,{children:`code`}),` hợp lệ ngay cả khi trường này bị bỏ sót trong đối tượng đầu vào.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — Danh sách tên cột bắt buộc khi tạo mới bao gồm `,c.jsx(t.code,{children:`'code'`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.buildCreateValues({}) // ném ErrorCenterError (cms-verification:invalidCode)
`})}),`
`,c.jsx(t.h4,{id:`getwherecode`,children:c.jsx(t.code,{children:`getWhereCode`})}),`
`,c.jsxs(t.p,{children:[`Tạo biểu thức Drizzle `,c.jsx(t.code,{children:`eq(this.getBaseTable().code, normalizedCode)`}),` khớp với mã chỉ định hoặc mã hiện tại của thực thể. Ném `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`cms-verification:invalidCode`}),`) nếu mã rỗng hoặc chứa khoảng trắng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string = this.getCode() ?? ''`}),` — Mã định danh duy nhất; mặc định là mã của bản chụp hiện tại.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`SQL`}),` — Biểu thức so sánh bằng SQL của Drizzle cho cột `,c.jsx(t.code,{children:`code`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const whereClause = this.getWhereCode('users:read')
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsdbcodetable`,children:`CmsDbCodeTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Kế thừa `,c.jsx(t.code,{children:`CmsIdTable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: PgColumn`}),` — Cột mã định danh duy nhất của bản ghi.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbcodedata`,children:`CmsDbCodeData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Kế thừa `,c.jsx(t.code,{children:`CmsDbCreatedOriginData`}),` (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`updatedAt`}),`, `,c.jsx(t.code,{children:`createdOrigin?`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — Mã định danh duy nhất của bản ghi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), tiêm `,c.jsx(t.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Lọc, xác thực và hậu xử lý payload theo schema bảng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Bản chụp cục bộ, theo dõi thay đổi, `,c.jsx(t.code,{children:`CmsDbRelation`}),` khởi tạo lười và các thao tác CRUD.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Quản lý tự động `,c.jsx(t.code,{children:`createdAt`}),` và `,c.jsx(t.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — Getter `,c.jsx(t.code,{children:`systemStatus`}),`, setter đồng bộ (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`) và xác thực enum.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — Kiểm tra `,c.jsx(t.code,{children:`isSystem()`}),`, getter `,c.jsx(t.code,{children:`createdOrigin`}),`, truy xuất có đệm `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),`, `,c.jsx(t.code,{children:`toJSON()`}),` bất đồng bộ và chuẩn hóa payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbCodeAbstract<TTable, TData, TFilled>`}),` — Getter mã `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`loadByCode()`}),`, `,c.jsx(t.code,{children:`getWhereCode()`}),`, ràng buộc bắt buộc `,c.jsx(t.code,{children:`'code'`}),` khi tạo mới và chuẩn hóa/xác thực `,c.jsx(t.code,{children:`code`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};