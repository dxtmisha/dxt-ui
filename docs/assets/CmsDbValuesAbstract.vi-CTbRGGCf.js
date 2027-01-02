import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbValuesAbstract - Xác thực và lọc dữ liệu (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdbvaluesabstract`,children:`Lớp CmsDbValuesAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbValuesAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, đảm nhiệm việc xây dựng, lọc, xác thực và hậu xử lý dữ liệu chèn và cập nhật cho Drizzle PostgreSQL. Lớp cung cấp các hook có thể ghi đè cho danh sách cột bị cấm, bộ xác thực/chuẩn hóa theo từng cột và bước hậu xử lý payload.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lọc cột theo schema bảng`}),` — đối chiếu mọi khóa đầu vào với `,c.jsx(t.code,{children:`getTableColumns(this.table)`}),` qua `,c.jsx(t.code,{children:`hasKey()`}),`, tự động loại bỏ các trường không tồn tại, phương thức nội bộ của Drizzle (`,c.jsx(t.code,{children:`enableRLS`}),`, `,c.jsx(t.code,{children:`getSQL`}),`, `,c.jsx(t.code,{children:`$inferSelect`}),`) và các khóa kế thừa từ `,c.jsx(t.code,{children:`Object.prototype`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chống Prototype Pollution`}),` — luôn từ chối `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),` và `,c.jsx(t.code,{children:`prototype`}),` bằng `,c.jsx(t.code,{children:`isPrototypeKey()`}),`, kể cả khi truyền bản đồ `,c.jsx(t.code,{children:`tableColumns`}),` tùy chỉnh vào `,c.jsx(t.code,{children:`resolveValues()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quy tắc riêng cho tạo mới và cập nhật`}),` — hỗ trợ danh sách cột bị cấm, cột bắt buộc khi tạo mới, bộ xác thực và hậu xử lý độc lập cho `,c.jsx(t.code,{children:`create`}),` và `,c.jsx(t.code,{children:`update`}),`, với cơ chế kế thừa mặc định hợp lý (`,c.jsx(t.code,{children:`update`}),` kế thừa quy tắc `,c.jsx(t.code,{children:`create`}),` nếu không ghi đè).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn với giá trị falsy`}),` — bảo toàn các giá trị falsy hợp lệ (`,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`null`}),`) ở cả đầu vào thô lẫn giá trị trả về từ validator, đồng thời bỏ qua đầu vào `,c.jsx(t.code,{children:`undefined`}),` và loại bỏ cột khi validator trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quy trình bất biến`}),` — không bao giờ làm thay đổi đối tượng đầu vào do bên gọi truyền vào và luôn trả về một đối tượng payload Drizzle mới.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`trình-tạo-payload`,children:`Trình tạo payload`}),`
`,c.jsx(t.h4,{id:`buildcreatevalues`,children:c.jsx(t.code,{children:`buildCreateValues`})}),`
`,c.jsxs(t.p,{children:[`Xây dựng, xác thực và hậu xử lý payload chèn Drizzle từ dữ liệu đầu vào tùy chọn: kiểm tra cột của bảng đã gắn, loại bỏ `,c.jsx(t.code,{children:`getForbiddenCreateColumns()`}),`, áp dụng `,c.jsx(t.code,{children:`getCreateValidators()`}),`, kiểm tra `,c.jsx(t.code,{children:`getRequiredCreateColumns()`}),` và chạy qua `,c.jsx(t.code,{children:`processCreateValues()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input?: TInput`}),` — Dữ liệu tạo bản ghi tùy chọn (`,c.jsx(t.code,{children:`TInput extends object = Partial<TTable['$inferInsert']>`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload chèn Drizzle đã được xác thực và hậu xử lý.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = this.buildCreateValues({
  id: 99, // tự động bị loại bỏ (mặc định bị cấm)
  code: '  USERS:READ  ',
  name: '  Users Read  '
})
`})}),`
`,c.jsx(t.h4,{id:`buildupdatevalues`,children:c.jsx(t.code,{children:`buildUpdateValues`})}),`
`,c.jsxs(t.p,{children:[`Xây dựng, xác thực và hậu xử lý payload cập nhật từng phần Drizzle từ dữ liệu đầu vào tùy chọn: kiểm tra cột của bảng đã gắn, loại bỏ `,c.jsx(t.code,{children:`getForbiddenUpdateColumns()`}),`, áp dụng `,c.jsx(t.code,{children:`getUpdateValidators()`}),` và chạy qua `,c.jsx(t.code,{children:`processUpdateValues()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input?: TInput`}),` — Dữ liệu cập nhật từng phần tùy chọn (`,c.jsx(t.code,{children:`TInput extends object = Partial<TTable['$inferInsert']>`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload cập nhật Drizzle đã được xác thực và hậu xử lý.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = this.buildUpdateValues({
  id: 99, // tự động bị loại bỏ
  name: '  Updated Name  ',
  description: null
})
`})}),`
`,c.jsx(t.h3,{id:`các-hook-xác-thực-và-cột-bảo-vệ-protected`,children:`Các hook xác thực và cột bảo vệ (Protected)`}),`
`,c.jsx(t.h4,{id:`getcreatevalidators`,children:c.jsx(t.code,{children:`getCreateValidators`})}),`
`,c.jsxs(t.p,{children:[`Trả về bản đồ các hàm xác thực và chuẩn hóa giá trị theo tên cột dùng trong `,c.jsx(t.code,{children:`buildCreateValues()`}),`. Mặc định trả về `,c.jsx(t.code,{children:`{}`}),`. Validator có thể chuẩn hóa giá trị, trả về `,c.jsx(t.code,{children:`undefined`}),` để bỏ qua cột, hoặc ném lỗi xác thực nghiệp vụ (lỗi được truyền thẳng ra ngoài).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Bản đồ tên cột tới hàm xác thực/chuẩn hóa.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
  return {
    ...super.getCreateValidators(),
    code: value => CmsVerification.normalizeCode(value),
    name: value => CmsVerification.normalizeName(value)
  }
}
`})}),`
`,c.jsx(t.h4,{id:`getupdatevalidators`,children:c.jsx(t.code,{children:`getUpdateValidators`})}),`
`,c.jsxs(t.p,{children:[`Trả về bản đồ các hàm xác thực và chuẩn hóa giá trị theo tên cột dùng trong `,c.jsx(t.code,{children:`buildUpdateValues()`}),`. Mặc định ủy quyền cho `,c.jsx(t.code,{children:`this.getCreateValidators()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Bản đồ tên cột tới hàm xác thực/chuẩn hóa.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getUpdateValidators(): Record<string, CmsDbUpdateValidator> {
  return {
    ...super.getUpdateValidators(),
    name: value => CmsVerification.normalizeName(value, false)
  }
}
`})}),`
`,c.jsx(t.h4,{id:`getforbiddencreatecolumns`,children:c.jsx(t.code,{children:`getForbiddenCreateColumns`})}),`
`,c.jsxs(t.p,{children:[`Trả về danh sách tên cột bị cấm truyền thủ công khi tạo bản ghi. Mặc định trả về `,c.jsx(t.code,{children:`['id']`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — Danh sách tên cột bị cấm khi tạo mới.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getForbiddenCreateColumns(): readonly string[] {
  return [
    ...super.getForbiddenCreateColumns(),
    'createdAt',
    'updatedAt'
  ]
}
`})}),`
`,c.jsx(t.h4,{id:`getforbiddenupdatecolumns`,children:c.jsx(t.code,{children:`getForbiddenUpdateColumns`})}),`
`,c.jsxs(t.p,{children:[`Trả về danh sách tên cột bị cấm chỉnh sửa khi cập nhật bản ghi. Mặc định ủy quyền cho `,c.jsx(t.code,{children:`this.getForbiddenCreateColumns()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — Danh sách tên cột bị cấm khi cập nhật.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getForbiddenUpdateColumns(): readonly string[] {
  return [
    ...super.getForbiddenUpdateColumns(),
    'code'
  ]
}
`})}),`
`,c.jsx(t.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(t.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(t.p,{children:[`Trả về danh sách tên cột bắt buộc khi tạo bản ghi mới. Mặc định trả về `,c.jsx(t.code,{children:`[]`}),`. Được kiểm tra trong `,c.jsx(t.code,{children:`buildCreateValues()`}),` thông qua `,c.jsx(t.code,{children:`validateRequiredValues()`}),` và không ảnh hưởng tới `,c.jsx(t.code,{children:`buildUpdateValues()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — Danh sách tên cột bắt buộc khi tạo mới.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getRequiredCreateColumns(): readonly string[] {
  return [
    ...super.getRequiredCreateColumns(),
    'code',
    'name'
  ]
}
`})}),`
`,c.jsx(t.h3,{id:`các-hook-hậu-xử-lý-và-phân-giải-bảo-vệ-protected`,children:`Các hook hậu xử lý và phân giải bảo vệ (Protected)`}),`
`,c.jsx(t.h4,{id:`processcreatevalues`,children:c.jsx(t.code,{children:`processCreateValues`})}),`
`,c.jsxs(t.p,{children:[`Hậu xử lý các giá trị chèn đã xác thực trước khi `,c.jsx(t.code,{children:`buildCreateValues()`}),` trả về payload cuối cùng (ví dụ bổ sung dấu thời gian hoặc trạng thái mặc định). Luôn chạy kể cả khi `,c.jsx(t.code,{children:`input`}),` bị bỏ qua hoặc rỗng. Mặc định trả về `,c.jsx(t.code,{children:`values`}),` nguyên vẹn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Payload chèn Drizzle đã xác thực.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload chèn Drizzle cuối cùng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override processCreateValues(
  values: Partial<TTable['$inferInsert']>
): Partial<TTable['$inferInsert']> {
  return {
    ...super.processCreateValues(values),
    createdAt: new Date()
  }
}
`})}),`
`,c.jsx(t.h4,{id:`processupdatevalues`,children:c.jsx(t.code,{children:`processUpdateValues`})}),`
`,c.jsxs(t.p,{children:[`Hậu xử lý các giá trị cập nhật đã xác thực trước khi `,c.jsx(t.code,{children:`buildUpdateValues()`}),` trả về payload cuối cùng (ví dụ cập nhật `,c.jsx(t.code,{children:`updatedAt`}),`). Luôn chạy kể cả khi `,c.jsx(t.code,{children:`input`}),` bị bỏ qua hoặc rỗng. Mặc định trả về `,c.jsx(t.code,{children:`values`}),` nguyên vẹn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Payload cập nhật Drizzle đã xác thực.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload cập nhật Drizzle cuối cùng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override processUpdateValues(
  values: Partial<TTable['$inferInsert']>
): Partial<TTable['$inferInsert']> {
  return {
    ...super.processUpdateValues(values),
    updatedAt: new Date()
  }
}
`})}),`
`,c.jsx(t.h4,{id:`resolvevalues`,children:c.jsx(t.code,{children:`resolveValues`})}),`
`,c.jsxs(t.p,{children:[`Bộ máy lọc và xác thực cốt lõi được dùng chung bởi `,c.jsx(t.code,{children:`buildCreateValues()`}),` và `,c.jsx(t.code,{children:`buildUpdateValues()`}),`. Bỏ qua đầu vào không phải đối tượng hoặc là mảng, đối tượng rỗng, giá trị `,c.jsx(t.code,{children:`undefined`}),`, khóa prototype pollution, cột bị cấm (tra cứu `,c.jsx(t.code,{children:`O(1)`}),` qua `,c.jsx(t.code,{children:`Set`}),`) và khóa không có trong `,c.jsx(t.code,{children:`tableColumns`}),`. Áp dụng hàm validator tương ứng và ghi mọi kết quả khác `,c.jsx(t.code,{children:`undefined`}),` vào một đối tượng mới.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: TInput | undefined`}),` — Dữ liệu đầu vào thô tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tableColumns: Record<string, unknown>`}),` — Bản đồ định nghĩa cột bảng Drizzle.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`forbiddenColumns: readonly string[]`}),` — Danh sách tên cột bị cấm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validators: Record<string, CmsDbUpdateValidator>`}),` — Bản đồ bộ xác thực/chuẩn hóa theo cột.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Record<string, unknown>`}),` — Các giá trị cột đã được lọc và xác thực.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const resolved = this.resolveValues(
  input,
  getTableColumns(this.table),
  this.getForbiddenUpdateColumns(),
  this.getUpdateValidators()
)
`})}),`
`,c.jsx(t.h4,{id:`validaterequiredvalues`,children:c.jsx(t.code,{children:`validateRequiredValues`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra mọi cột bắt buộc hợp lệ trong `,c.jsx(t.code,{children:`requiredColumns`}),` đều có mặt trong payload tạo mới đã phân giải (`,c.jsx(t.code,{children:`values`}),`). Nếu thiếu cột bắt buộc, gọi validator đã đăng ký với `,c.jsx(t.code,{children:`undefined`}),` (điền giá trị mặc định trả về hoặc ném lỗi xác thực nghiệp vụ), hoặc ném `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` (`,c.jsx(t.code,{children:`cms-verification:invalid`}),`) nếu không có giá trị khác `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Record<string, unknown>`}),` — Các giá trị cột đã phân giải cho tạo mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requiredColumns: readonly string[]`}),` — Danh sách tên cột bắt buộc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validators: Record<string, CmsDbUpdateValidator>`}),` — Bản đồ bộ xác thực/chuẩn hóa theo cột.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`this.validateRequiredValues(
  values,
  this.getRequiredCreateColumns(),
  this.getCreateValidators()
)
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsdbupdatevalidator`,children:`CmsDbUpdateValidator`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(value: unknown) => unknown`}),` — Hàm xác thực và chuẩn hóa giá trị của một cột trước khi chèn hoặc cập nhật CSDL. Trả về `,c.jsx(t.code,{children:`undefined`}),` sẽ loại bỏ cột khỏi payload kết quả; ném ngoại lệ sẽ dừng quá trình tạo dữ liệu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-quy-trình-xác-thực`,children:`Kiến trúc quy trình xác thực`}),`
`,c.jsxs(t.p,{children:[`Mỗi lần gọi `,c.jsx(t.code,{children:`buildCreateValues()`}),` hoặc `,c.jsx(t.code,{children:`buildUpdateValues()`}),` đi qua quy trình chặt chẽ:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra đầu vào`}),`: Đầu vào không phải đối tượng, mảng hoặc rỗng trả về `,c.jsx(t.code,{children:`{}`}),` ngay lập tức.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lọc bảo mật & schema`}),`: Loại bỏ `,c.jsx(t.code,{children:`undefined`}),`, khóa prototype (`,c.jsx(t.code,{children:`isPrototypeKey`}),`), cột bị cấm (`,c.jsx(t.code,{children:`Set`}),`) và khóa không nằm trong `,c.jsx(t.code,{children:`getTableColumns(this.table)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa qua Validator`}),`: Gọi hàm validator tương ứng (nếu đã đăng ký và gọi được) và chỉ lưu kết quả khác `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra cột bắt buộc khi tạo mới`}),` `,c.jsxs(t.em,{children:[`(chỉ cho `,c.jsx(t.code,{children:`create`}),`)`]}),`: Gọi `,c.jsx(t.code,{children:`validateRequiredValues()`}),` theo `,c.jsx(t.code,{children:`getRequiredCreateColumns()`}),`, chạy validator cho cột bị thiếu với `,c.jsx(t.code,{children:`undefined`}),` hoặc ném `,c.jsx(t.code,{children:`cms-verification:invalid`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hậu xử lý`}),`: Gọi `,c.jsx(t.code,{children:`processCreateValues()`}),` hoặc `,c.jsx(t.code,{children:`processUpdateValues()`}),` để các lớp con (như `,c.jsx(t.code,{children:`CmsDbTimestampAbstract`}),`) bổ sung đồng bộ các cột do hệ thống quản lý.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};