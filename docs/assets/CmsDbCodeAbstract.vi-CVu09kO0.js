import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbCodeAbstract - Quản lý mã định danh duy nhất (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdbcodeabstract`,children:`Lớp CmsDbCodeAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbCodeAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, ...>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, bổ sung việc đọc mã định danh duy nhất `,c.jsx(n.code,{children:`code`}),`, thu hẹp kiểu, tải bản ghi theo mã (`,c.jsx(n.code,{children:`loadByCode`}),`), tạo biểu thức so sánh SQL (`,c.jsx(n.code,{children:`getWhereCode`}),`) và chuẩn hóa/xác thực `,c.jsx(n.code,{children:`code`}),` cho dữ liệu tạo mới và cập nhật.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Getter mã định danh có thu hẹp kiểu`}),` — cung cấp `,c.jsx(n.code,{children:`getCode()`}),` và tự động thu hẹp kiểu trả về thành `,c.jsx(n.code,{children:`string`}),` bên trong khối `,c.jsx(n.code,{children:`if (item.hasId())`}),` qua `,c.jsx(n.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tải bản ghi theo mã (`,c.jsx(n.code,{children:`loadByCode`}),`)`]}),` — tải bản ghi từ bảng đã gắn theo mã duy nhất `,c.jsx(n.code,{children:`code`}),` vào bản chụp cục bộ tương tự `,c.jsx(n.code,{children:`load(id)`}),` (đặt lại bản chụp mà không truy vấn CSDL khi mã không hợp lệ và giữ nguyên trạng thái cục bộ nếu truy vấn CSDL gặp lỗi).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tự động chuẩn hóa, xác thực và bắt buộc `,c.jsx(n.code,{children:`code`})]}),` — đăng ký `,c.jsx(n.code,{children:`CmsVerification.normalizeCode`}),` trong `,c.jsx(n.code,{children:`getCreateValidators()`}),` và khai báo `,c.jsx(n.code,{children:`'code'`}),` trong `,c.jsx(n.code,{children:`getRequiredCreateColumns()`}),`, giúp `,c.jsx(n.code,{children:`code`}),` tự động được loại bỏ khoảng trắng thừa, kiểm tra trong cả `,c.jsx(n.code,{children:`buildCreateValues()`}),` lẫn `,c.jsx(n.code,{children:`buildUpdateValues()`}),` và từ chối khi thiếu `,c.jsx(n.code,{children:`code`}),` lúc tạo mới mà vẫn giữ nguyên quy tắc `,c.jsx(n.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ràng buộc schema tối giản`}),` — chỉ yêu cầu cột `,c.jsx(n.code,{children:`code`}),` (`,c.jsx(n.code,{children:`CmsDbCodeTable`}),` / `,c.jsx(n.code,{children:`CmsDbCodeData`}),`) mà không phụ thuộc vào cột `,c.jsx(n.code,{children:`name`}),` hay `,c.jsx(n.code,{children:`description`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(n.h4,{id:`getcode`,children:c.jsx(n.code,{children:`getCode`})}),`
`,c.jsxs(n.p,{children:[`Trả về mã định danh duy nhất `,c.jsx(n.code,{children:`code`}),` của bản ghi thực thể từ bản chụp cục bộ. Được thu hẹp về `,c.jsx(n.code,{children:`string`}),` khi `,c.jsx(n.code,{children:`hasId()`}),` là `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Mã định danh duy nhất của bản ghi hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const code: string = item.getCode()
}
`})}),`
`,c.jsx(n.h4,{id:`loadbycode`,children:c.jsx(n.code,{children:`loadByCode`})}),`
`,c.jsxs(n.p,{children:[`Tải bản ghi thực thể theo mã duy nhất `,c.jsx(n.code,{children:`code`}),` từ CSDL vào bản chụp cục bộ, xóa danh sách thay đổi chưa lưu (`,c.jsx(n.code,{children:`changedData`}),`) và đặt lại bộ nhớ đệm danh sách liên kết (`,c.jsx(n.code,{children:`this.relation?.reset()`}),`). Nếu mã truyền vào rỗng hoặc chứa ký tự khoảng trắng, ném lỗi `,c.jsx(n.code,{children:`cms-verification:invalidCode`}),` khi `,c.jsx(n.code,{children:`isError = true`}),`, hoặc đặt lại bản chụp cục bộ mà không gọi truy vấn CSDL theo mặc định (`,c.jsx(n.code,{children:`isError = false`}),`). Nếu truy vấn CSDL gặp lỗi, trạng thái cục bộ và bộ nhớ đệm liên kết vẫn được giữ nguyên.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — Mã định danh duy nhất của bản ghi (tự động cắt khoảng trắng đầu/cuối).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError?: boolean`}),` — Có ném lỗi `,c.jsx(n.code,{children:`cms-verification:invalidCode`}),` khi `,c.jsx(n.code,{children:`code`}),` không hợp lệ hay không (mặc định `,c.jsx(n.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Thực thể hiện tại với bản chụp đã cập nhật hoặc đã đặt lại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.loadByCode('  origin:system  ')
if (item.hasId()) {
  console.log(item.getCode()) // 'origin:system'
}
`})}),`
`,c.jsx(n.h3,{id:`các-hook-bảo-vệ-protected`,children:`Các hook bảo vệ (Protected)`}),`
`,c.jsx(n.h4,{id:`getcreatevalidators`,children:c.jsx(n.code,{children:`getCreateValidators`})}),`
`,c.jsxs(n.p,{children:[`Mở rộng `,c.jsx(n.code,{children:`super.getCreateValidators()`}),` với bộ xác thực `,c.jsx(n.code,{children:`code`}),` ủy quyền cho `,c.jsx(n.code,{children:`CmsVerification.normalizeCode(value)`}),`. Do `,c.jsx(n.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` kế thừa từ `,c.jsx(n.code,{children:`getCreateValidators()`}),`, bộ xác thực này tự động áp dụng cho cả payload tạo mới và cập nhật trong khi vẫn bảo toàn các quy tắc `,c.jsx(n.code,{children:`systemStatus`}),` riêng của `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Bản đồ bộ xác thực cột bao gồm chuẩn hóa `,c.jsx(n.code,{children:`code`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  code: '  users:read  '
})
// values.code === 'users:read'
`})}),`
`,c.jsx(n.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(n.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(n.p,{children:[`Mở rộng `,c.jsx(n.code,{children:`super.getRequiredCreateColumns()`}),` với cột `,c.jsx(n.code,{children:`'code'`}),`, đảm bảo `,c.jsx(n.code,{children:`buildCreateValues()`}),` luôn kiểm tra và yêu cầu mã `,c.jsx(n.code,{children:`code`}),` hợp lệ ngay cả khi trường này bị bỏ sót trong đối tượng đầu vào.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — Danh sách tên cột bắt buộc khi tạo mới bao gồm `,c.jsx(n.code,{children:`'code'`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.buildCreateValues({}) // ném ErrorCenterError (cms-verification:invalidCode)
`})}),`
`,c.jsx(n.h4,{id:`getwherecode`,children:c.jsx(n.code,{children:`getWhereCode`})}),`
`,c.jsxs(n.p,{children:[`Tạo biểu thức Drizzle `,c.jsx(n.code,{children:`eq(this.getBaseTable().code, normalizedCode)`}),` khớp với mã chỉ định hoặc mã hiện tại của thực thể. Ném `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`cms-verification:invalidCode`}),`) nếu mã rỗng hoặc chứa khoảng trắng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string = this.getCode() ?? ''`}),` — Mã định danh duy nhất; mặc định là mã của bản chụp hiện tại.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`SQL`}),` — Biểu thức so sánh bằng SQL của Drizzle cho cột `,c.jsx(n.code,{children:`code`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const whereClause = this.getWhereCode('users:read')
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsdbcodetable`,children:`CmsDbCodeTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Kế thừa `,c.jsx(n.code,{children:`CmsIdTable`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: PgColumn`}),` — Cột mã định danh duy nhất của bản ghi.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbcodedata`,children:`CmsDbCodeData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Kế thừa `,c.jsx(n.code,{children:`CmsDbCreatedOriginData`}),` (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`updatedAt`}),`, `,c.jsx(n.code,{children:`createdOrigin?`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — Mã định danh duy nhất của bản ghi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), tiêm `,c.jsx(n.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Lọc, xác thực và hậu xử lý payload theo schema bảng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Bản chụp cục bộ, theo dõi thay đổi, `,c.jsx(n.code,{children:`CmsDbRelation`}),` khởi tạo lười và các thao tác CRUD.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Quản lý tự động `,c.jsx(n.code,{children:`createdAt`}),` và `,c.jsx(n.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — Getter `,c.jsx(n.code,{children:`systemStatus`}),`, setter đồng bộ (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`) và xác thực enum.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — Kiểm tra `,c.jsx(n.code,{children:`isSystem()`}),`, getter `,c.jsx(n.code,{children:`createdOrigin`}),`, truy xuất có đệm `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),`, `,c.jsx(n.code,{children:`toJSON()`}),` bất đồng bộ và chuẩn hóa payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbCodeAbstract<TTable, TData, TFilled>`}),` — Getter mã `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`loadByCode()`}),`, `,c.jsx(n.code,{children:`getWhereCode()`}),`, ràng buộc bắt buộc `,c.jsx(n.code,{children:`'code'`}),` khi tạo mới và chuẩn hóa/xác thực `,c.jsx(n.code,{children:`code`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};