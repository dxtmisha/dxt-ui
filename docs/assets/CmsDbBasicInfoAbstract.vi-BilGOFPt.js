import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbBasicInfoAbstract - Quản lý thông tin cơ bản (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdbbasicinfoabstract`,children:`Lớp CmsDbBasicInfoAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbBasicInfoAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(n.code,{children:`CmsDbCodeAbstract<TTable, TData, ...>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, bổ sung các getter `,c.jsx(n.code,{children:`name`}),` và `,c.jsx(n.code,{children:`description`}),`, thu hẹp kiểu qua `,c.jsx(n.code,{children:`TFilled`}),` và chuẩn hóa/xác thực dữ liệu cho các thao tác tạo mới và cập nhật.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Getter thông tin cơ bản có thu hẹp kiểu`}),` — cung cấp `,c.jsx(n.code,{children:`getName()`}),` và `,c.jsx(n.code,{children:`getDescription()`}),`, tự động thu hẹp kiểu trả về thành `,c.jsx(n.code,{children:`string`}),` và `,c.jsx(n.code,{children:`string | null`}),` bên trong khối `,c.jsx(n.code,{children:`if (item.hasId())`}),` qua `,c.jsx(n.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tự động chuẩn hóa và bắt buộc `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`description`})]}),` — đăng ký `,c.jsx(n.code,{children:`CmsVerification.normalizeName`}),` và `,c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`}),` trong `,c.jsx(n.code,{children:`getCreateValidators()`}),` đồng thời thêm `,c.jsx(n.code,{children:`'name'`}),` vào `,c.jsx(n.code,{children:`getRequiredCreateColumns()`}),`, tự động xác thực và chuẩn hóa trong cả `,c.jsx(n.code,{children:`buildCreateValues()`}),` lẫn `,c.jsx(n.code,{children:`buildUpdateValues()`}),` và yêu cầu cả `,c.jsx(n.code,{children:`'code'`}),` lẫn `,c.jsx(n.code,{children:`'name'`}),` khi tạo mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xóa mô tả tường minh`}),` — chấp nhận chuỗi rỗng/khoảng trắng hoặc `,c.jsx(n.code,{children:`null`}),` cho `,c.jsx(n.code,{children:`description`}),` và chuẩn hóa thành `,c.jsx(n.code,{children:`null`}),`, cho phép xóa mô tả hiện có khi cập nhật trong khi từ chối `,c.jsx(n.code,{children:`name`}),` rỗng hoặc không phải chuỗi trước khi truy vấn CSDL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kế thừa trọn vẹn hệ thống phân cấp`}),` — giữ nguyên toàn bộ quy tắc của `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`systemStatus`}),` và dấu thời gian `,c.jsx(n.code,{children:`createdAt`}),` / `,c.jsx(n.code,{children:`updatedAt`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(n.h4,{id:`getname`,children:c.jsx(n.code,{children:`getName`})}),`
`,c.jsxs(n.p,{children:[`Trả về tên hiển thị hoặc khóa dịch của bản ghi thực thể từ bản chụp cục bộ. Được thu hẹp về `,c.jsx(n.code,{children:`string`}),` khi `,c.jsx(n.code,{children:`hasId()`}),` là `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Tên hiển thị của bản ghi hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const name: string = item.getName()
}
`})}),`
`,c.jsx(n.h4,{id:`getdescription`,children:c.jsx(n.code,{children:`getDescription`})}),`
`,c.jsxs(n.p,{children:[`Trả về mô tả tùy chọn hoặc `,c.jsx(n.code,{children:`null`}),` của bản ghi từ bản chụp cục bộ. Được thu hẹp về `,c.jsx(n.code,{children:`string | null`}),` khi `,c.jsx(n.code,{children:`hasId()`}),` là `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | null | undefined`}),` — Mô tả bản ghi, `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const description: string | null = item.getDescription()
}
`})}),`
`,c.jsx(n.h3,{id:`các-hook-bảo-vệ-protected`,children:`Các hook bảo vệ (Protected)`}),`
`,c.jsx(n.h4,{id:`getcreatevalidators`,children:c.jsx(n.code,{children:`getCreateValidators`})}),`
`,c.jsxs(n.p,{children:[`Mở rộng `,c.jsx(n.code,{children:`super.getCreateValidators()`}),` với bộ xác thực `,c.jsx(n.code,{children:`name`}),` (`,c.jsx(n.code,{children:`CmsVerification.normalizeName`}),`) và `,c.jsx(n.code,{children:`description`}),` (`,c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`}),`). Do `,c.jsx(n.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` kế thừa từ `,c.jsx(n.code,{children:`getCreateValidators()`}),`, cả hai bộ xác thực đều tự động áp dụng cho payload tạo mới và cập nhật cùng với các quy tắc `,c.jsx(n.code,{children:`code`}),` và `,c.jsx(n.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Bản đồ bộ xác thực cột bao gồm chuẩn hóa `,c.jsx(n.code,{children:`name`}),` và `,c.jsx(n.code,{children:`description`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  code: '  origin:api  ',
  name: '  API Origin  ',
  description: '   '
})
// values.code === 'origin:api'
// values.name === 'API Origin'
// values.description === null
`})}),`
`,c.jsx(n.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(n.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(n.p,{children:[`Mở rộng `,c.jsx(n.code,{children:`super.getRequiredCreateColumns()`}),` với cột `,c.jsx(n.code,{children:`'name'`}),`, đảm bảo `,c.jsx(n.code,{children:`buildCreateValues()`}),` yêu cầu cả `,c.jsx(n.code,{children:`'code'`}),` kế thừa lẫn `,c.jsx(n.code,{children:`'name'`}),` khi tạo bản ghi mới.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — Danh sách tên cột bắt buộc khi tạo mới (`,c.jsx(n.code,{children:`['code', 'name']`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.buildCreateValues({ code: 'origin:api' }) // ném ErrorCenterError (cms-verification:invalidName)
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmscodetable`,children:`CmsCodeTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Kế thừa `,c.jsx(n.code,{children:`CmsDbCodeTable`}),` (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`createdAt?`}),`, `,c.jsx(n.code,{children:`updatedAt?`}),`, `,c.jsx(n.code,{children:`code`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: PgColumn`}),` — Cột tên hiển thị hoặc khóa dịch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description: PgColumn`}),` — Cột mô tả tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbcodeitemdata`,children:`CmsDbCodeItemData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Kế thừa `,c.jsx(n.code,{children:`CmsDbCodeData`}),` (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`updatedAt`}),`, `,c.jsx(n.code,{children:`code`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên hiển thị hoặc khóa dịch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description: string | null`}),` — Mô tả tùy chọn hoặc `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), tiêm `,c.jsx(n.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Lọc, xác thực và hậu xử lý payload theo schema bảng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Bản chụp cục bộ, theo dõi thay đổi và các thao tác CRUD.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Quản lý tự động `,c.jsx(n.code,{children:`createdAt`}),` và `,c.jsx(n.code,{children:`updatedAt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — Getter `,c.jsx(n.code,{children:`systemStatus`}),`, setter đồng bộ (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`) và xác thực enum.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — Kiểm tra `,c.jsx(n.code,{children:`isSystem()`}),`, getter `,c.jsx(n.code,{children:`createdOrigin`}),`, truy xuất có đệm `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),`, `,c.jsx(n.code,{children:`toJSON()`}),` bất đồng bộ và chuẩn hóa payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbCodeAbstract<TTable, TData, TFilled>`}),` — Getter mã `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`loadByCode()`}),`, `,c.jsx(n.code,{children:`getWhereCode()`}),`, ràng buộc bắt buộc `,c.jsx(n.code,{children:`'code'`}),` khi tạo mới và chuẩn hóa/xác thực `,c.jsx(n.code,{children:`code`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbBasicInfoAbstract<TTable, TData, TFilled>`}),` — Getter `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`description`}),`, ràng buộc bắt buộc `,c.jsx(n.code,{children:`'name'`}),` khi tạo mới và chuẩn hóa/xác thực.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};