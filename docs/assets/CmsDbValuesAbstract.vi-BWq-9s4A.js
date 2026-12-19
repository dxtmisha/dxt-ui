import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbValuesAbstract - Xác thực và lọc dữ liệu (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdbvaluesabstract`,children:`Lớp CmsDbValuesAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbValuesAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, đảm nhiệm việc xây dựng, lọc, xác thực và hậu xử lý dữ liệu chèn và cập nhật cho Drizzle PostgreSQL. Lớp cung cấp các hook có thể ghi đè cho danh sách cột bị cấm, bộ xác thực/chuẩn hóa theo từng cột và bước hậu xử lý payload.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lọc cột theo schema bảng`}),` — đối chiếu mọi khóa đầu vào với `,c.jsx(n.code,{children:`getTableColumns(this.table)`}),` qua `,c.jsx(n.code,{children:`hasKey()`}),`, tự động loại bỏ các trường không tồn tại, phương thức nội bộ của Drizzle (`,c.jsx(n.code,{children:`enableRLS`}),`, `,c.jsx(n.code,{children:`getSQL`}),`, `,c.jsx(n.code,{children:`$inferSelect`}),`) và các khóa kế thừa từ `,c.jsx(n.code,{children:`Object.prototype`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chống Prototype Pollution`}),` — luôn từ chối `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),` và `,c.jsx(n.code,{children:`prototype`}),` bằng `,c.jsx(n.code,{children:`isPrototypeKey()`}),`, kể cả khi truyền bản đồ `,c.jsx(n.code,{children:`tableColumns`}),` tùy chỉnh vào `,c.jsx(n.code,{children:`resolveValues()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quy tắc riêng cho tạo mới và cập nhật`}),` — hỗ trợ danh sách cột bị cấm, cột bắt buộc khi tạo mới, bộ xác thực và hậu xử lý độc lập cho `,c.jsx(n.code,{children:`create`}),` và `,c.jsx(n.code,{children:`update`}),`, với cơ chế kế thừa mặc định hợp lý (`,c.jsx(n.code,{children:`update`}),` kế thừa quy tắc `,c.jsx(n.code,{children:`create`}),` nếu không ghi đè).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn với giá trị falsy`}),` — bảo toàn các giá trị falsy hợp lệ (`,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`null`}),`) ở cả đầu vào thô lẫn giá trị trả về từ validator, đồng thời bỏ qua đầu vào `,c.jsx(n.code,{children:`undefined`}),` và loại bỏ cột khi validator trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quy trình bất biến`}),` — không bao giờ làm thay đổi đối tượng đầu vào do bên gọi truyền vào và luôn trả về một đối tượng payload Drizzle mới.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`trình-tạo-payload`,children:`Trình tạo payload`}),`
`,c.jsx(n.h4,{id:`buildcreatevalues`,children:c.jsx(n.code,{children:`buildCreateValues`})}),`
`,c.jsxs(n.p,{children:[`Xây dựng, xác thực và hậu xử lý payload chèn Drizzle từ dữ liệu đầu vào tùy chọn: kiểm tra cột của bảng đã gắn, loại bỏ `,c.jsx(n.code,{children:`getForbiddenCreateColumns()`}),`, áp dụng `,c.jsx(n.code,{children:`getCreateValidators()`}),`, kiểm tra `,c.jsx(n.code,{children:`getRequiredCreateColumns()`}),` và chạy qua `,c.jsx(n.code,{children:`processCreateValues()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input?: TInput`}),` — Dữ liệu tạo bản ghi tùy chọn (`,c.jsx(n.code,{children:`TInput extends object = Partial<TTable['$inferInsert']>`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload chèn Drizzle đã được xác thực và hậu xử lý.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = this.buildCreateValues({
  id: 99, // tự động bị loại bỏ (mặc định bị cấm)
  code: '  USERS:READ  ',
  name: '  Users Read  '
})
`})}),`
`,c.jsx(n.h4,{id:`buildupdatevalues`,children:c.jsx(n.code,{children:`buildUpdateValues`})}),`
`,c.jsxs(n.p,{children:[`Xây dựng, xác thực và hậu xử lý payload cập nhật từng phần Drizzle từ dữ liệu đầu vào tùy chọn: kiểm tra cột của bảng đã gắn, loại bỏ `,c.jsx(n.code,{children:`getForbiddenUpdateColumns()`}),`, áp dụng `,c.jsx(n.code,{children:`getUpdateValidators()`}),` và chạy qua `,c.jsx(n.code,{children:`processUpdateValues()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input?: TInput`}),` — Dữ liệu cập nhật từng phần tùy chọn (`,c.jsx(n.code,{children:`TInput extends object = Partial<TTable['$inferInsert']>`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload cập nhật Drizzle đã được xác thực và hậu xử lý.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = this.buildUpdateValues({
  id: 99, // tự động bị loại bỏ
  name: '  Updated Name  ',
  description: null
})
`})}),`
`,c.jsx(n.h3,{id:`các-hook-xác-thực-và-cột-bảo-vệ-protected`,children:`Các hook xác thực và cột bảo vệ (Protected)`}),`
`,c.jsx(n.h4,{id:`getcreatevalidators`,children:c.jsx(n.code,{children:`getCreateValidators`})}),`
`,c.jsxs(n.p,{children:[`Trả về bản đồ các hàm xác thực và chuẩn hóa giá trị theo tên cột dùng trong `,c.jsx(n.code,{children:`buildCreateValues()`}),`. Mặc định trả về `,c.jsx(n.code,{children:`{}`}),`. Validator có thể chuẩn hóa giá trị, trả về `,c.jsx(n.code,{children:`undefined`}),` để bỏ qua cột, hoặc ném lỗi xác thực nghiệp vụ (lỗi được truyền thẳng ra ngoài).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Bản đồ tên cột tới hàm xác thực/chuẩn hóa.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
  return {
    ...super.getCreateValidators(),
    code: value => CmsVerification.normalizeCode(value),
    name: value => CmsVerification.normalizeName(value)
  }
}
`})}),`
`,c.jsx(n.h4,{id:`getupdatevalidators`,children:c.jsx(n.code,{children:`getUpdateValidators`})}),`
`,c.jsxs(n.p,{children:[`Trả về bản đồ các hàm xác thực và chuẩn hóa giá trị theo tên cột dùng trong `,c.jsx(n.code,{children:`buildUpdateValues()`}),`. Mặc định ủy quyền cho `,c.jsx(n.code,{children:`this.getCreateValidators()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Bản đồ tên cột tới hàm xác thực/chuẩn hóa.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getUpdateValidators(): Record<string, CmsDbUpdateValidator> {
  return {
    ...super.getUpdateValidators(),
    name: value => CmsVerification.normalizeName(value, false)
  }
}
`})}),`
`,c.jsx(n.h4,{id:`getforbiddencreatecolumns`,children:c.jsx(n.code,{children:`getForbiddenCreateColumns`})}),`
`,c.jsxs(n.p,{children:[`Trả về danh sách tên cột bị cấm truyền thủ công khi tạo bản ghi. Mặc định trả về `,c.jsx(n.code,{children:`['id']`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — Danh sách tên cột bị cấm khi tạo mới.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getForbiddenCreateColumns(): readonly string[] {
  return [
    ...super.getForbiddenCreateColumns(),
    'createdAt',
    'updatedAt'
  ]
}
`})}),`
`,c.jsx(n.h4,{id:`getforbiddenupdatecolumns`,children:c.jsx(n.code,{children:`getForbiddenUpdateColumns`})}),`
`,c.jsxs(n.p,{children:[`Trả về danh sách tên cột bị cấm chỉnh sửa khi cập nhật bản ghi. Mặc định ủy quyền cho `,c.jsx(n.code,{children:`this.getForbiddenCreateColumns()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — Danh sách tên cột bị cấm khi cập nhật.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getForbiddenUpdateColumns(): readonly string[] {
  return [
    ...super.getForbiddenUpdateColumns(),
    'code'
  ]
}
`})}),`
`,c.jsx(n.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(n.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(n.p,{children:[`Trả về danh sách tên cột bắt buộc khi tạo bản ghi mới. Mặc định trả về `,c.jsx(n.code,{children:`[]`}),`. Được kiểm tra trong `,c.jsx(n.code,{children:`buildCreateValues()`}),` thông qua `,c.jsx(n.code,{children:`validateRequiredValues()`}),` và không ảnh hưởng tới `,c.jsx(n.code,{children:`buildUpdateValues()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — Danh sách tên cột bắt buộc khi tạo mới.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getRequiredCreateColumns(): readonly string[] {
  return [
    ...super.getRequiredCreateColumns(),
    'code',
    'name'
  ]
}
`})}),`
`,c.jsx(n.h3,{id:`các-hook-hậu-xử-lý-và-phân-giải-bảo-vệ-protected`,children:`Các hook hậu xử lý và phân giải bảo vệ (Protected)`}),`
`,c.jsx(n.h4,{id:`processcreatevalues`,children:c.jsx(n.code,{children:`processCreateValues`})}),`
`,c.jsxs(n.p,{children:[`Hậu xử lý các giá trị chèn đã xác thực trước khi `,c.jsx(n.code,{children:`buildCreateValues()`}),` trả về payload cuối cùng (ví dụ bổ sung dấu thời gian hoặc trạng thái mặc định). Luôn chạy kể cả khi `,c.jsx(n.code,{children:`input`}),` bị bỏ qua hoặc rỗng. Mặc định trả về `,c.jsx(n.code,{children:`values`}),` nguyên vẹn.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Payload chèn Drizzle đã xác thực.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload chèn Drizzle cuối cùng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override processCreateValues(
  values: Partial<TTable['$inferInsert']>
): Partial<TTable['$inferInsert']> {
  return {
    ...super.processCreateValues(values),
    createdAt: new Date()
  }
}
`})}),`
`,c.jsx(n.h4,{id:`processupdatevalues`,children:c.jsx(n.code,{children:`processUpdateValues`})}),`
`,c.jsxs(n.p,{children:[`Hậu xử lý các giá trị cập nhật đã xác thực trước khi `,c.jsx(n.code,{children:`buildUpdateValues()`}),` trả về payload cuối cùng (ví dụ cập nhật `,c.jsx(n.code,{children:`updatedAt`}),`). Luôn chạy kể cả khi `,c.jsx(n.code,{children:`input`}),` bị bỏ qua hoặc rỗng. Mặc định trả về `,c.jsx(n.code,{children:`values`}),` nguyên vẹn.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Payload cập nhật Drizzle đã xác thực.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload cập nhật Drizzle cuối cùng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override processUpdateValues(
  values: Partial<TTable['$inferInsert']>
): Partial<TTable['$inferInsert']> {
  return {
    ...super.processUpdateValues(values),
    updatedAt: new Date()
  }
}
`})}),`
`,c.jsx(n.h4,{id:`resolvevalues`,children:c.jsx(n.code,{children:`resolveValues`})}),`
`,c.jsxs(n.p,{children:[`Bộ máy lọc và xác thực cốt lõi được dùng chung bởi `,c.jsx(n.code,{children:`buildCreateValues()`}),` và `,c.jsx(n.code,{children:`buildUpdateValues()`}),`. Bỏ qua đầu vào không phải đối tượng hoặc là mảng, đối tượng rỗng, giá trị `,c.jsx(n.code,{children:`undefined`}),`, khóa prototype pollution, cột bị cấm (tra cứu `,c.jsx(n.code,{children:`O(1)`}),` qua `,c.jsx(n.code,{children:`Set`}),`) và khóa không có trong `,c.jsx(n.code,{children:`tableColumns`}),`. Áp dụng hàm validator tương ứng và ghi mọi kết quả khác `,c.jsx(n.code,{children:`undefined`}),` vào một đối tượng mới.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: TInput | undefined`}),` — Dữ liệu đầu vào thô tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tableColumns: Record<string, unknown>`}),` — Bản đồ định nghĩa cột bảng Drizzle.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`forbiddenColumns: readonly string[]`}),` — Danh sách tên cột bị cấm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validators: Record<string, CmsDbUpdateValidator>`}),` — Bản đồ bộ xác thực/chuẩn hóa theo cột.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Record<string, unknown>`}),` — Các giá trị cột đã được lọc và xác thực.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const resolved = this.resolveValues(
  input,
  getTableColumns(this.table),
  this.getForbiddenUpdateColumns(),
  this.getUpdateValidators()
)
`})}),`
`,c.jsx(n.h4,{id:`validaterequiredvalues`,children:c.jsx(n.code,{children:`validateRequiredValues`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra mọi cột bắt buộc hợp lệ trong `,c.jsx(n.code,{children:`requiredColumns`}),` đều có mặt trong payload tạo mới đã phân giải (`,c.jsx(n.code,{children:`values`}),`). Nếu thiếu cột bắt buộc, gọi validator đã đăng ký với `,c.jsx(n.code,{children:`undefined`}),` (điền giá trị mặc định trả về hoặc ném lỗi xác thực nghiệp vụ), hoặc ném `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` (`,c.jsx(n.code,{children:`cms-verification:invalid`}),`) nếu không có giá trị khác `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Record<string, unknown>`}),` — Các giá trị cột đã phân giải cho tạo mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requiredColumns: readonly string[]`}),` — Danh sách tên cột bắt buộc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validators: Record<string, CmsDbUpdateValidator>`}),` — Bản đồ bộ xác thực/chuẩn hóa theo cột.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`this.validateRequiredValues(
  values,
  this.getRequiredCreateColumns(),
  this.getCreateValidators()
)
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsdbupdatevalidator`,children:`CmsDbUpdateValidator`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(value: unknown) => unknown`}),` — Hàm xác thực và chuẩn hóa giá trị của một cột trước khi chèn hoặc cập nhật CSDL. Trả về `,c.jsx(n.code,{children:`undefined`}),` sẽ loại bỏ cột khỏi payload kết quả; ném ngoại lệ sẽ dừng quá trình tạo dữ liệu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-quy-trình-xác-thực`,children:`Kiến trúc quy trình xác thực`}),`
`,c.jsxs(n.p,{children:[`Mỗi lần gọi `,c.jsx(n.code,{children:`buildCreateValues()`}),` hoặc `,c.jsx(n.code,{children:`buildUpdateValues()`}),` đi qua quy trình chặt chẽ:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra đầu vào`}),`: Đầu vào không phải đối tượng, mảng hoặc rỗng trả về `,c.jsx(n.code,{children:`{}`}),` ngay lập tức.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lọc bảo mật & schema`}),`: Loại bỏ `,c.jsx(n.code,{children:`undefined`}),`, khóa prototype (`,c.jsx(n.code,{children:`isPrototypeKey`}),`), cột bị cấm (`,c.jsx(n.code,{children:`Set`}),`) và khóa không nằm trong `,c.jsx(n.code,{children:`getTableColumns(this.table)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa qua Validator`}),`: Gọi hàm validator tương ứng (nếu đã đăng ký và gọi được) và chỉ lưu kết quả khác `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra cột bắt buộc khi tạo mới`}),` `,c.jsxs(n.em,{children:[`(chỉ cho `,c.jsx(n.code,{children:`create`}),`)`]}),`: Gọi `,c.jsx(n.code,{children:`validateRequiredValues()`}),` theo `,c.jsx(n.code,{children:`getRequiredCreateColumns()`}),`, chạy validator cho cột bị thiếu với `,c.jsx(n.code,{children:`undefined`}),` hoặc ném `,c.jsx(n.code,{children:`cms-verification:invalid`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hậu xử lý`}),`: Gọi `,c.jsx(n.code,{children:`processCreateValues()`}),` hoặc `,c.jsx(n.code,{children:`processUpdateValues()`}),` để các lớp con (như `,c.jsx(n.code,{children:`CmsDbTimestampAbstract`}),`) bổ sung đồng bộ các cột do hệ thống quản lý.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};