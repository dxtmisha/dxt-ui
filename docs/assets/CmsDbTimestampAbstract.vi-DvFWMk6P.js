import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbTimestampAbstract - Quản lý dấu thời gian (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdbtimestampabstract`,children:`Lớp CmsDbTimestampAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbTimestampAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, ...>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, bổ sung các getter dấu thời gian `,c.jsx(n.code,{children:`createdAt`}),` và `,c.jsx(n.code,{children:`updatedAt`}),`, thu hẹp kiểu, bảo vệ cột bị cấm và tự động điền giá trị khi tạo hoặc cập nhật bản ghi.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Getter dấu thời gian có thu hẹp kiểu`}),` — cung cấp `,c.jsx(n.code,{children:`getCreatedAt()`}),` và `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, tự động thu hẹp cả hai về `,c.jsx(n.code,{children:`Date`}),` bên trong khối `,c.jsx(n.code,{children:`if (item.hasId())`}),` thông qua `,c.jsx(n.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chống giả mạo dấu thời gian`}),` — thêm `,c.jsx(n.code,{children:`'createdAt'`}),` và `,c.jsx(n.code,{children:`'updatedAt'`}),` vào `,c.jsx(n.code,{children:`getForbiddenCreateColumns()`}),` (được kế thừa bởi `,c.jsx(n.code,{children:`getForbiddenUpdateColumns()`}),`), ngăn dữ liệu từ client hoặc `,c.jsx(n.code,{children:`setData()`}),` ghi đè thủ công dấu thời gian kiểm toán.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ dấu thời gian khi tạo mới`}),` — `,c.jsx(n.code,{children:`processCreateValues()`}),` dùng một thực thể `,c.jsx(n.code,{children:`currentDate`}),` duy nhất giúp `,c.jsx(n.code,{children:`createdAt`}),` và `,c.jsx(n.code,{children:`updatedAt`}),` khớp chính xác đến từng mili-giây khi tạo bản ghi, và bỏ qua chèn dấu thời gian khi payload rỗng (`,c.jsx(n.code,{children:`!hasKeys(processedValues)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`An toàn với `,c.jsx(n.code,{children:`UPDATE`}),` rỗng`]}),` — `,c.jsx(n.code,{children:`processUpdateValues()`}),` chỉ bổ sung `,c.jsx(n.code,{children:`updatedAt`}),` khi có ít nhất một trường hợp lệ được cập nhật (`,c.jsx(n.code,{children:`hasKeys(processedValues)`}),`), tránh phát sinh truy vấn `,c.jsx(n.code,{children:`UPDATE`}),` thừa khi dữ liệu rỗng hoặc bị validator từ chối.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thích ứng theo schema bảng`}),` — kiểm tra cột qua `,c.jsx(n.code,{children:`this.hasColumn('createdAt')`}),` và `,c.jsx(n.code,{children:`this.hasColumn('updatedAt')`}),`, hoạt động trơn tru ngay cả khi bảng chỉ có một hoặc không có cột dấu thời gian nào.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`các-getter-công-khai`,children:`Các getter công khai`}),`
`,c.jsx(n.h4,{id:`getcreatedat`,children:c.jsx(n.code,{children:`getCreatedAt`})}),`
`,c.jsxs(n.p,{children:[`Trả về thời điểm tạo bản ghi từ bản chụp cục bộ. Được thu hẹp về `,c.jsx(n.code,{children:`Date`}),` khi `,c.jsx(n.code,{children:`hasId()`}),` là `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Date | undefined`}),` — Dấu thời gian tạo hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const createdAt: Date = item.getCreatedAt()
}
`})}),`
`,c.jsx(n.h4,{id:`getupdatedat`,children:c.jsx(n.code,{children:`getUpdatedAt`})}),`
`,c.jsxs(n.p,{children:[`Trả về thời điểm cập nhật gần nhất của bản ghi từ bản chụp cục bộ. Được thu hẹp về `,c.jsx(n.code,{children:`Date`}),` khi `,c.jsx(n.code,{children:`hasId()`}),` là `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Date | undefined`}),` — Dấu thời gian cập nhật gần nhất hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const updatedAt: Date = item.getUpdatedAt()
}
`})}),`
`,c.jsx(n.h3,{id:`các-hook-dấu-thời-gian-và-quy-trình-bảo-vệ-protected`,children:`Các hook dấu thời gian và quy trình bảo vệ (Protected)`}),`
`,c.jsx(n.h4,{id:`getcreatedatvalue`,children:c.jsx(n.code,{children:`getCreatedAtValue`})}),`
`,c.jsxs(n.p,{children:[`Trả về `,c.jsx(n.code,{children:`{ createdAt: date }`}),` nếu bảng đã gắn định nghĩa cột `,c.jsx(n.code,{children:`createdAt`}),` (`,c.jsx(n.code,{children:`this.hasColumn('createdAt')`}),`), ngược lại trả về `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date: Date = new Date()`}),` — Dấu thời gian tạo mục tiêu.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload từng phần chứa `,c.jsx(n.code,{children:`createdAt`}),` hoặc đối tượng rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const createdAtPatch = this.getCreatedAtValue(new Date())
`})}),`
`,c.jsx(n.h4,{id:`getupdatedatvalue`,children:c.jsx(n.code,{children:`getUpdatedAtValue`})}),`
`,c.jsxs(n.p,{children:[`Trả về `,c.jsx(n.code,{children:`{ updatedAt: date }`}),` nếu bảng đã gắn định nghĩa cột `,c.jsx(n.code,{children:`updatedAt`}),` (`,c.jsx(n.code,{children:`this.hasColumn('updatedAt')`}),`), ngược lại trả về `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date: Date = new Date()`}),` — Dấu thời gian cập nhật mục tiêu.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload từng phần chứa `,c.jsx(n.code,{children:`updatedAt`}),` hoặc đối tượng rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const updatedAtPatch = this.getUpdatedAtValue(new Date())
`})}),`
`,c.jsx(n.h4,{id:`getforbiddencreatecolumns`,children:c.jsx(n.code,{children:`getForbiddenCreateColumns`})}),`
`,c.jsxs(n.p,{children:[`Mở rộng `,c.jsx(n.code,{children:`super.getForbiddenCreateColumns()`}),` với `,c.jsx(n.code,{children:`'createdAt'`}),` và `,c.jsx(n.code,{children:`'updatedAt'`}),`. Vì `,c.jsx(n.code,{children:`getForbiddenUpdateColumns()`}),` mặc định kế thừa `,c.jsx(n.code,{children:`getForbiddenCreateColumns()`}),`, cả hai cột đều được bảo vệ khi tạo mới, cập nhật và trong `,c.jsx(n.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — Danh sách tên cột bị cấm (mặc định `,c.jsx(n.code,{children:`['id', 'createdAt', 'updatedAt']`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getForbiddenCreateColumns(): readonly string[] {
  return [
    ...super.getForbiddenCreateColumns(),
    'createdOrigin'
  ]
}
`})}),`
`,c.jsx(n.h4,{id:`processcreatevalues`,children:c.jsx(n.code,{children:`processCreateValues`})}),`
`,c.jsxs(n.p,{children:[`Hậu xử lý các giá trị chèn đã xác thực bằng cách hợp nhất `,c.jsx(n.code,{children:`super.processCreateValues(values)`}),` với `,c.jsx(n.code,{children:`getCreatedAtValue(currentDate)`}),` và `,c.jsx(n.code,{children:`getUpdatedAtValue(currentDate)`}),` từ cùng một đối tượng `,c.jsx(n.code,{children:`Date`}),`, chỉ khi `,c.jsx(n.code,{children:`super.processCreateValues(values)`}),` chứa ít nhất một khóa riêng (`,c.jsx(n.code,{children:`hasKeys(processedValues)`}),`). Trả về `,c.jsx(n.code,{children:`{}`}),` nguyên vẹn khi không có trường hợp lệ nào cần chèn.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Payload chèn Drizzle đã xác thực.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload chèn cuối cùng kèm `,c.jsx(n.code,{children:`createdAt`}),` và `,c.jsx(n.code,{children:`updatedAt`}),` đồng bộ khi bảng có các cột này, hoặc `,c.jsx(n.code,{children:`{}`}),` khi rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const insertValues = item.buildCreateValues({ name: 'New Record' })
`})}),`
`,c.jsx(n.h4,{id:`processupdatevalues`,children:c.jsx(n.code,{children:`processUpdateValues`})}),`
`,c.jsxs(n.p,{children:[`Hậu xử lý các giá trị cập nhật đã xác thực bằng cách bổ sung `,c.jsx(n.code,{children:`getUpdatedAtValue()`}),` chỉ khi bảng có cột `,c.jsx(n.code,{children:`updatedAt`}),` và `,c.jsx(n.code,{children:`super.processUpdateValues(values)`}),` có ít nhất một khóa riêng (`,c.jsx(n.code,{children:`hasKeys(processedValues)`}),`). Trả về `,c.jsx(n.code,{children:`{}`}),` nguyên vẹn khi không có trường hợp lệ nào cần cập nhật.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Payload cập nhật Drizzle đã xác thực.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Payload cập nhật cuối cùng kèm `,c.jsx(n.code,{children:`updatedAt`}),`, hoặc `,c.jsx(n.code,{children:`{}`}),` khi rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const updateValues = item.buildUpdateValues({ name: 'Renamed' })
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsdbtimestampdata`,children:`CmsDbTimestampData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Định danh chính của bản ghi (kế thừa từ `,c.jsx(n.code,{children:`CmsDbIdData`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt: Date`}),` — Thời điểm tạo bản ghi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt: Date`}),` — Thời điểm cập nhật gần nhất của bản ghi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Bản chụp cục bộ, theo dõi thay đổi và các thao tác CRUD.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Bổ sung getter `,c.jsx(n.code,{children:`createdAt`}),` / `,c.jsx(n.code,{children:`updatedAt`}),`, thu hẹp kiểu, bảo vệ cột và các hook hậu xử lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — Kế thừa `,c.jsx(n.code,{children:`CmsDbTimestampAbstract`}),` với các chuyển đổi trạng thái vòng đời `,c.jsx(n.code,{children:`systemStatus`}),` (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};