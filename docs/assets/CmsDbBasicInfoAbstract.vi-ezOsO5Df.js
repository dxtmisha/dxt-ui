import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbBasicInfoAbstract - Quản lý thông tin cơ bản (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdbbasicinfoabstract`,children:`Lớp CmsDbBasicInfoAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbBasicInfoAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(t.code,{children:`CmsDbCodeAbstract<TTable, TData, ...>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, bổ sung các getter `,c.jsx(t.code,{children:`name`}),` và `,c.jsx(t.code,{children:`description`}),`, thu hẹp kiểu qua `,c.jsx(t.code,{children:`TFilled`}),` và chuẩn hóa/xác thực dữ liệu cho các thao tác tạo mới và cập nhật.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Getter thông tin cơ bản có thu hẹp kiểu`}),` — cung cấp `,c.jsx(t.code,{children:`getName()`}),` và `,c.jsx(t.code,{children:`getDescription()`}),`, tự động thu hẹp kiểu trả về thành `,c.jsx(t.code,{children:`string`}),` và `,c.jsx(t.code,{children:`string | null`}),` bên trong khối `,c.jsx(t.code,{children:`if (item.hasId())`}),` qua `,c.jsx(t.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tự động chuẩn hóa và bắt buộc `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`description`})]}),` — đăng ký `,c.jsx(t.code,{children:`CmsVerification.normalizeName`}),` và `,c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`}),` trong `,c.jsx(t.code,{children:`getCreateValidators()`}),` đồng thời thêm `,c.jsx(t.code,{children:`'name'`}),` vào `,c.jsx(t.code,{children:`getRequiredCreateColumns()`}),`, tự động xác thực và chuẩn hóa trong cả `,c.jsx(t.code,{children:`buildCreateValues()`}),` lẫn `,c.jsx(t.code,{children:`buildUpdateValues()`}),` và yêu cầu cả `,c.jsx(t.code,{children:`'code'`}),` lẫn `,c.jsx(t.code,{children:`'name'`}),` khi tạo mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xóa mô tả tường minh`}),` — chấp nhận chuỗi rỗng/khoảng trắng hoặc `,c.jsx(t.code,{children:`null`}),` cho `,c.jsx(t.code,{children:`description`}),` và chuẩn hóa thành `,c.jsx(t.code,{children:`null`}),`, cho phép xóa mô tả hiện có khi cập nhật trong khi từ chối `,c.jsx(t.code,{children:`name`}),` rỗng hoặc không phải chuỗi trước khi truy vấn CSDL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kế thừa trọn vẹn hệ thống phân cấp`}),` — giữ nguyên toàn bộ quy tắc của `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`systemStatus`}),` và dấu thời gian `,c.jsx(t.code,{children:`createdAt`}),` / `,c.jsx(t.code,{children:`updatedAt`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(t.h4,{id:`getname`,children:c.jsx(t.code,{children:`getName`})}),`
`,c.jsxs(t.p,{children:[`Trả về tên hiển thị hoặc khóa dịch của bản ghi thực thể từ bản chụp cục bộ. Được thu hẹp về `,c.jsx(t.code,{children:`string`}),` khi `,c.jsx(t.code,{children:`hasId()`}),` là `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Tên hiển thị của bản ghi hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const name: string = item.getName()
}
`})}),`
`,c.jsx(t.h4,{id:`getdescription`,children:c.jsx(t.code,{children:`getDescription`})}),`
`,c.jsxs(t.p,{children:[`Trả về mô tả tùy chọn hoặc `,c.jsx(t.code,{children:`null`}),` của bản ghi từ bản chụp cục bộ. Được thu hẹp về `,c.jsx(t.code,{children:`string | null`}),` khi `,c.jsx(t.code,{children:`hasId()`}),` là `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string | null | undefined`}),` — Mô tả bản ghi, `,c.jsx(t.code,{children:`null`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const description: string | null = item.getDescription()
}
`})}),`
`,c.jsx(t.h3,{id:`các-hook-bảo-vệ-protected`,children:`Các hook bảo vệ (Protected)`}),`
`,c.jsx(t.h4,{id:`getcreatevalidators`,children:c.jsx(t.code,{children:`getCreateValidators`})}),`
`,c.jsxs(t.p,{children:[`Mở rộng `,c.jsx(t.code,{children:`super.getCreateValidators()`}),` với bộ xác thực `,c.jsx(t.code,{children:`name`}),` (`,c.jsx(t.code,{children:`CmsVerification.normalizeName`}),`) và `,c.jsx(t.code,{children:`description`}),` (`,c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`}),`). Do `,c.jsx(t.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` kế thừa từ `,c.jsx(t.code,{children:`getCreateValidators()`}),`, cả hai bộ xác thực đều tự động áp dụng cho payload tạo mới và cập nhật cùng với các quy tắc `,c.jsx(t.code,{children:`code`}),` và `,c.jsx(t.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Bản đồ bộ xác thực cột bao gồm chuẩn hóa `,c.jsx(t.code,{children:`name`}),` và `,c.jsx(t.code,{children:`description`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  code: '  origin:api  ',
  name: '  API Origin  ',
  description: '   '
})
// values.code === 'origin:api'
// values.name === 'API Origin'
// values.description === null
`})}),`
`,c.jsx(t.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(t.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(t.p,{children:[`Mở rộng `,c.jsx(t.code,{children:`super.getRequiredCreateColumns()`}),` với cột `,c.jsx(t.code,{children:`'name'`}),`, đảm bảo `,c.jsx(t.code,{children:`buildCreateValues()`}),` yêu cầu cả `,c.jsx(t.code,{children:`'code'`}),` kế thừa lẫn `,c.jsx(t.code,{children:`'name'`}),` khi tạo bản ghi mới.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — Danh sách tên cột bắt buộc khi tạo mới (`,c.jsx(t.code,{children:`['code', 'name']`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.buildCreateValues({ code: 'origin:api' }) // ném ErrorCenterError (cms-verification:invalidName)
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmscodetable`,children:`CmsCodeTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Kế thừa `,c.jsx(t.code,{children:`CmsDbCodeTable`}),` (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`createdAt?`}),`, `,c.jsx(t.code,{children:`updatedAt?`}),`, `,c.jsx(t.code,{children:`code`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: PgColumn`}),` — Cột tên hiển thị hoặc khóa dịch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description: PgColumn`}),` — Cột mô tả tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbcodeitemdata`,children:`CmsDbCodeItemData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Kế thừa `,c.jsx(t.code,{children:`CmsDbCodeData`}),` (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`updatedAt`}),`, `,c.jsx(t.code,{children:`code`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên hiển thị hoặc khóa dịch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description: string | null`}),` — Mô tả tùy chọn hoặc `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), tiêm `,c.jsx(t.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Lọc, xác thực và hậu xử lý payload theo schema bảng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Bản chụp cục bộ, theo dõi thay đổi và các thao tác CRUD.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Quản lý tự động `,c.jsx(t.code,{children:`createdAt`}),` và `,c.jsx(t.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — Getter `,c.jsx(t.code,{children:`systemStatus`}),`, setter đồng bộ (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`) và xác thực enum.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — Kiểm tra `,c.jsx(t.code,{children:`isSystem()`}),`, getter `,c.jsx(t.code,{children:`createdOrigin`}),`, truy xuất có đệm `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),`, `,c.jsx(t.code,{children:`toJSON()`}),` bất đồng bộ và chuẩn hóa payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbCodeAbstract<TTable, TData, TFilled>`}),` — Getter mã `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`loadByCode()`}),`, `,c.jsx(t.code,{children:`getWhereCode()`}),`, ràng buộc bắt buộc `,c.jsx(t.code,{children:`'code'`}),` khi tạo mới và chuẩn hóa/xác thực `,c.jsx(t.code,{children:`code`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbBasicInfoAbstract<TTable, TData, TFilled>`}),` — Getter `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`description`}),`, ràng buộc bắt buộc `,c.jsx(t.code,{children:`'name'`}),` khi tạo mới và chuẩn hóa/xác thực.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};