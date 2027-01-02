import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbTimestampAbstract - Quản lý dấu thời gian (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdbtimestampabstract`,children:`Lớp CmsDbTimestampAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbTimestampAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, ...>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, bổ sung các getter dấu thời gian `,c.jsx(t.code,{children:`createdAt`}),` và `,c.jsx(t.code,{children:`updatedAt`}),`, thu hẹp kiểu, bảo vệ cột bị cấm và tự động điền giá trị khi tạo hoặc cập nhật bản ghi.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Getter dấu thời gian có thu hẹp kiểu`}),` — cung cấp `,c.jsx(t.code,{children:`getCreatedAt()`}),` và `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, tự động thu hẹp cả hai về `,c.jsx(t.code,{children:`Date`}),` bên trong khối `,c.jsx(t.code,{children:`if (item.hasId())`}),` thông qua `,c.jsx(t.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chống giả mạo dấu thời gian`}),` — thêm `,c.jsx(t.code,{children:`'createdAt'`}),` và `,c.jsx(t.code,{children:`'updatedAt'`}),` vào `,c.jsx(t.code,{children:`getForbiddenCreateColumns()`}),` (được kế thừa bởi `,c.jsx(t.code,{children:`getForbiddenUpdateColumns()`}),`), ngăn dữ liệu từ client hoặc `,c.jsx(t.code,{children:`setData()`}),` ghi đè thủ công dấu thời gian kiểm toán.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đồng bộ dấu thời gian khi tạo mới`}),` — `,c.jsx(t.code,{children:`processCreateValues()`}),` dùng một thực thể `,c.jsx(t.code,{children:`currentDate`}),` duy nhất giúp `,c.jsx(t.code,{children:`createdAt`}),` và `,c.jsx(t.code,{children:`updatedAt`}),` khớp chính xác đến từng mili-giây khi tạo bản ghi, và bỏ qua chèn dấu thời gian khi payload rỗng (`,c.jsx(t.code,{children:`!hasKeys(processedValues)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`An toàn với `,c.jsx(t.code,{children:`UPDATE`}),` rỗng`]}),` — `,c.jsx(t.code,{children:`processUpdateValues()`}),` chỉ bổ sung `,c.jsx(t.code,{children:`updatedAt`}),` khi có ít nhất một trường hợp lệ được cập nhật (`,c.jsx(t.code,{children:`hasKeys(processedValues)`}),`), tránh phát sinh truy vấn `,c.jsx(t.code,{children:`UPDATE`}),` thừa khi dữ liệu rỗng hoặc bị validator từ chối.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thích ứng theo schema bảng`}),` — kiểm tra cột qua `,c.jsx(t.code,{children:`this.hasColumn('createdAt')`}),` và `,c.jsx(t.code,{children:`this.hasColumn('updatedAt')`}),`, hoạt động trơn tru ngay cả khi bảng chỉ có một hoặc không có cột dấu thời gian nào.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`các-getter-công-khai`,children:`Các getter công khai`}),`
`,c.jsx(t.h4,{id:`getcreatedat`,children:c.jsx(t.code,{children:`getCreatedAt`})}),`
`,c.jsxs(t.p,{children:[`Trả về thời điểm tạo bản ghi từ bản chụp cục bộ. Được thu hẹp về `,c.jsx(t.code,{children:`Date`}),` khi `,c.jsx(t.code,{children:`hasId()`}),` là `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Date | undefined`}),` — Dấu thời gian tạo hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const createdAt: Date = item.getCreatedAt()
}
`})}),`
`,c.jsx(t.h4,{id:`getupdatedat`,children:c.jsx(t.code,{children:`getUpdatedAt`})}),`
`,c.jsxs(t.p,{children:[`Trả về thời điểm cập nhật gần nhất của bản ghi từ bản chụp cục bộ. Được thu hẹp về `,c.jsx(t.code,{children:`Date`}),` khi `,c.jsx(t.code,{children:`hasId()`}),` là `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Date | undefined`}),` — Dấu thời gian cập nhật gần nhất hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const updatedAt: Date = item.getUpdatedAt()
}
`})}),`
`,c.jsx(t.h3,{id:`các-hook-dấu-thời-gian-và-quy-trình-bảo-vệ-protected`,children:`Các hook dấu thời gian và quy trình bảo vệ (Protected)`}),`
`,c.jsx(t.h4,{id:`getcreatedatvalue`,children:c.jsx(t.code,{children:`getCreatedAtValue`})}),`
`,c.jsxs(t.p,{children:[`Trả về `,c.jsx(t.code,{children:`{ createdAt: date }`}),` nếu bảng đã gắn định nghĩa cột `,c.jsx(t.code,{children:`createdAt`}),` (`,c.jsx(t.code,{children:`this.hasColumn('createdAt')`}),`), ngược lại trả về `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date: Date = new Date()`}),` — Dấu thời gian tạo mục tiêu.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload từng phần chứa `,c.jsx(t.code,{children:`createdAt`}),` hoặc đối tượng rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const createdAtPatch = this.getCreatedAtValue(new Date())
`})}),`
`,c.jsx(t.h4,{id:`getupdatedatvalue`,children:c.jsx(t.code,{children:`getUpdatedAtValue`})}),`
`,c.jsxs(t.p,{children:[`Trả về `,c.jsx(t.code,{children:`{ updatedAt: date }`}),` nếu bảng đã gắn định nghĩa cột `,c.jsx(t.code,{children:`updatedAt`}),` (`,c.jsx(t.code,{children:`this.hasColumn('updatedAt')`}),`), ngược lại trả về `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date: Date = new Date()`}),` — Dấu thời gian cập nhật mục tiêu.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload từng phần chứa `,c.jsx(t.code,{children:`updatedAt`}),` hoặc đối tượng rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const updatedAtPatch = this.getUpdatedAtValue(new Date())
`})}),`
`,c.jsx(t.h4,{id:`getforbiddencreatecolumns`,children:c.jsx(t.code,{children:`getForbiddenCreateColumns`})}),`
`,c.jsxs(t.p,{children:[`Mở rộng `,c.jsx(t.code,{children:`super.getForbiddenCreateColumns()`}),` với `,c.jsx(t.code,{children:`'createdAt'`}),` và `,c.jsx(t.code,{children:`'updatedAt'`}),`. Vì `,c.jsx(t.code,{children:`getForbiddenUpdateColumns()`}),` mặc định kế thừa `,c.jsx(t.code,{children:`getForbiddenCreateColumns()`}),`, cả hai cột đều được bảo vệ khi tạo mới, cập nhật và trong `,c.jsx(t.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — Danh sách tên cột bị cấm (mặc định `,c.jsx(t.code,{children:`['id', 'createdAt', 'updatedAt']`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getForbiddenCreateColumns(): readonly string[] {
  return [
    ...super.getForbiddenCreateColumns(),
    'createdOrigin'
  ]
}
`})}),`
`,c.jsx(t.h4,{id:`processcreatevalues`,children:c.jsx(t.code,{children:`processCreateValues`})}),`
`,c.jsxs(t.p,{children:[`Hậu xử lý các giá trị chèn đã xác thực bằng cách hợp nhất `,c.jsx(t.code,{children:`super.processCreateValues(values)`}),` với `,c.jsx(t.code,{children:`getCreatedAtValue(currentDate)`}),` và `,c.jsx(t.code,{children:`getUpdatedAtValue(currentDate)`}),` từ cùng một đối tượng `,c.jsx(t.code,{children:`Date`}),`, chỉ khi `,c.jsx(t.code,{children:`super.processCreateValues(values)`}),` chứa ít nhất một khóa riêng (`,c.jsx(t.code,{children:`hasKeys(processedValues)`}),`). Trả về `,c.jsx(t.code,{children:`{}`}),` nguyên vẹn khi không có trường hợp lệ nào cần chèn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Payload chèn Drizzle đã xác thực.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload chèn cuối cùng kèm `,c.jsx(t.code,{children:`createdAt`}),` và `,c.jsx(t.code,{children:`updatedAt`}),` đồng bộ khi bảng có các cột này, hoặc `,c.jsx(t.code,{children:`{}`}),` khi rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const insertValues = item.buildCreateValues({ name: 'New Record' })
`})}),`
`,c.jsx(t.h4,{id:`processupdatevalues`,children:c.jsx(t.code,{children:`processUpdateValues`})}),`
`,c.jsxs(t.p,{children:[`Hậu xử lý các giá trị cập nhật đã xác thực bằng cách bổ sung `,c.jsx(t.code,{children:`getUpdatedAtValue()`}),` chỉ khi bảng có cột `,c.jsx(t.code,{children:`updatedAt`}),` và `,c.jsx(t.code,{children:`super.processUpdateValues(values)`}),` có ít nhất một khóa riêng (`,c.jsx(t.code,{children:`hasKeys(processedValues)`}),`). Trả về `,c.jsx(t.code,{children:`{}`}),` nguyên vẹn khi không có trường hợp lệ nào cần cập nhật.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Payload cập nhật Drizzle đã xác thực.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload cập nhật cuối cùng kèm `,c.jsx(t.code,{children:`updatedAt`}),`, hoặc `,c.jsx(t.code,{children:`{}`}),` khi rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const updateValues = item.buildUpdateValues({ name: 'Renamed' })
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsdbtimestampdata`,children:`CmsDbTimestampData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Định danh chính của bản ghi (kế thừa từ `,c.jsx(t.code,{children:`CmsDbIdData`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt: Date`}),` — Thời điểm tạo bản ghi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt: Date`}),` — Thời điểm cập nhật gần nhất của bản ghi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Bản chụp cục bộ, theo dõi thay đổi và các thao tác CRUD.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Bổ sung getter `,c.jsx(t.code,{children:`createdAt`}),` / `,c.jsx(t.code,{children:`updatedAt`}),`, thu hẹp kiểu, bảo vệ cột và các hook hậu xử lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — Kế thừa `,c.jsx(t.code,{children:`CmsDbTimestampAbstract`}),` với các chuyển đổi trạng thái vòng đời `,c.jsx(t.code,{children:`systemStatus`}),` (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};