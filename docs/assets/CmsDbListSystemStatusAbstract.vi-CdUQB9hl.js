import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbListSystemStatusAbstract - Bộ lọc trạng thái hệ thống cho danh sách (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdblistsystemstatusabstract`,children:`Lớp CmsDbListSystemStatusAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(t.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, bổ sung tính năng lọc theo `,c.jsx(t.code,{children:`systemStatus`}),` cho các trình quản lý danh sách có phần tử kế thừa `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái bộ lọc độc lập`}),` — lưu `,c.jsx(t.code,{children:`systemStatus`}),` tách biệt với `,c.jsx(t.code,{children:`whereConditions`}),`, giúp việc thay thế hoặc xóa điều kiện `,c.jsx(t.code,{children:`WHERE`}),` tùy chỉnh không làm mất bộ lọc trạng thái và việc đổi trạng thái không để lại biểu thức cũ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp truy vấn tự động`}),` — ghi đè `,c.jsx(t.code,{children:`getWhereCondition()`}),` bằng cách kết hợp `,c.jsx(t.code,{children:`super.getWhereCondition()`}),` với `,c.jsx(t.code,{children:`getSystemStatusCondition()`}),` qua `,c.jsx(t.code,{children:`and(...)`}),`, tự động áp dụng cho `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),` và `,c.jsx(t.code,{children:`hasMore()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Xác thực trạng thái không cấp phát thừa (`,c.jsx(t.code,{children:`isSystemStatus`}),`)`]}),` — kiểm tra giá trị với độ phức tạp `,c.jsx(t.code,{children:`O(1)`}),` qua `,c.jsx(t.code,{children:`Set`}),` dựng sẵn các giá trị `,c.jsx(t.code,{children:`CmsSystemStatus`}),` (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),`, `,c.jsx(t.code,{children:`'deleted'`}),`), đặt lại về `,c.jsx(t.code,{children:`undefined`}),` một cách an toàn khi đầu vào không hợp lệ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(t.h4,{id:`getsystemstatus`,children:c.jsx(t.code,{children:`getSystemStatus`})}),`
`,c.jsxs(t.p,{children:[`Trả về bộ lọc `,c.jsx(t.code,{children:`systemStatus`}),` đang áp dụng cho các truy vấn danh sách, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi không lọc theo trạng thái.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsSystemStatus | undefined`}),` — Bộ lọc trạng thái hệ thống hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const status = list.getSystemStatus()
`})}),`
`,c.jsx(t.h4,{id:`getwherecondition`,children:c.jsx(t.code,{children:`getWhereCondition`})}),`
`,c.jsxs(t.p,{children:[`Ghi đè `,c.jsx(t.code,{children:`CmsDbListAbstract.getWhereCondition()`}),` để kết hợp các `,c.jsx(t.code,{children:`whereConditions`}),` cơ sở với `,c.jsx(t.code,{children:`eq(this.getBaseTable().systemStatus, this.systemStatus)`}),` khi bộ lọc trạng thái được bật.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — Biểu thức SQL kết hợp hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const where = list.setSystemStatus(CmsSystemStatus.active).getWhereCondition()
`})}),`
`,c.jsx(t.h4,{id:`setsystemstatus`,children:c.jsx(t.code,{children:`setSystemStatus`})}),`
`,c.jsxs(t.p,{children:[`Thiết lập bộ lọc `,c.jsx(t.code,{children:`systemStatus`}),` khi giá trị thuộc `,c.jsx(t.code,{children:`CmsSystemStatus`}),` hợp lệ, hoặc xóa về `,c.jsx(t.code,{children:`undefined`}),` khi không truyền hoặc không hợp lệ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus?: CmsSystemStatus`}),` — Bộ lọc trạng thái hệ thống mục tiêu.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể danh sách hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const activeItems = await list
  .setSystemStatus(CmsSystemStatus.active)
  .setLimit(20)
  .getList()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Đặt lại bộ lọc `,c.jsx(t.code,{children:`systemStatus`}),` về `,c.jsx(t.code,{children:`undefined`}),` và gọi `,c.jsx(t.code,{children:`super.reset()`}),` để xóa từ khóa tìm kiếm, điều kiện `,c.jsx(t.code,{children:`WHERE`}),`, sắp xếp, phân trang và lựa chọn cột.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể danh sách hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(t.h3,{id:`các-hook-bảo-vệ-protected`,children:`Các hook bảo vệ (Protected)`}),`
`,c.jsx(t.h4,{id:`issystemstatus`,children:c.jsx(t.code,{children:`isSystemStatus`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem giá trị có thuộc `,c.jsx(t.code,{children:`CmsSystemStatus`}),` (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),` hoặc `,c.jsx(t.code,{children:`'deleted'`}),`) hay không. Hoạt động như một TypeScript type guard.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — Giá trị cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`value is CmsSystemStatus`}),` — `,c.jsx(t.code,{children:`true`}),` nếu hợp lệ, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (this.isSystemStatus(rawStatus)) {
  // rawStatus được thu hẹp thành CmsSystemStatus
}
`})}),`
`,c.jsx(t.h4,{id:`getsystemstatuscondition`,children:c.jsx(t.code,{children:`getSystemStatusCondition`})}),`
`,c.jsxs(t.p,{children:[`Tạo biểu thức Drizzle `,c.jsx(t.code,{children:`eq(this.getBaseTable().systemStatus, this.systemStatus)`}),` cho bộ lọc trạng thái hiện tại, hoặc trả về `,c.jsx(t.code,{children:`undefined`}),` khi chưa đặt bộ lọc.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — Biểu thức so sánh bằng SQL hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const statusPredicate = this.getSystemStatusCondition()
`})}),`
`,c.jsx(t.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), tiêm `,c.jsx(t.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — Chọn cột (`,c.jsx(t.code,{children:`select`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Phân trang (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`page`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — Sắp xếp SQL `,c.jsx(t.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — Bộ lọc SQL `,c.jsx(t.code,{children:`WHERE`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — Tìm kiếm văn bản SQL `,c.jsx(t.code,{children:`ILIKE`}),` (`,c.jsx(t.code,{children:`search`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — Thực thi truy vấn, bao bọc phần tử, định dạng `,c.jsx(t.code,{children:`toJSONList()`}),` và `,c.jsx(t.code,{children:`getByIds()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — Trạng thái lọc `,c.jsx(t.code,{children:`systemStatus`}),` (`,c.jsx(t.code,{children:`getSystemStatus`}),`, `,c.jsx(t.code,{children:`setSystemStatus`}),`, `,c.jsx(t.code,{children:`reset`}),`), xác thực (`,c.jsx(t.code,{children:`isSystemStatus`}),`) và tự động kết hợp `,c.jsx(t.code,{children:`WHERE`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};