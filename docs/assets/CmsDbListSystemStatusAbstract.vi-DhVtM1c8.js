import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbListSystemStatusAbstract - Bộ lọc trạng thái hệ thống cho danh sách (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdblistsystemstatusabstract`,children:`Lớp CmsDbListSystemStatusAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(n.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, bổ sung tính năng lọc theo `,c.jsx(n.code,{children:`systemStatus`}),` cho các trình quản lý danh sách có phần tử kế thừa `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trạng thái bộ lọc độc lập`}),` — lưu `,c.jsx(n.code,{children:`systemStatus`}),` tách biệt với `,c.jsx(n.code,{children:`whereConditions`}),`, giúp việc thay thế hoặc xóa điều kiện `,c.jsx(n.code,{children:`WHERE`}),` tùy chỉnh không làm mất bộ lọc trạng thái và việc đổi trạng thái không để lại biểu thức cũ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp truy vấn tự động`}),` — ghi đè `,c.jsx(n.code,{children:`getWhereCondition()`}),` bằng cách kết hợp `,c.jsx(n.code,{children:`super.getWhereCondition()`}),` với `,c.jsx(n.code,{children:`getSystemStatusCondition()`}),` qua `,c.jsx(n.code,{children:`and(...)`}),`, tự động áp dụng cho `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),` và `,c.jsx(n.code,{children:`hasMore()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Xác thực trạng thái không cấp phát thừa (`,c.jsx(n.code,{children:`isSystemStatus`}),`)`]}),` — kiểm tra giá trị với độ phức tạp `,c.jsx(n.code,{children:`O(1)`}),` qua `,c.jsx(n.code,{children:`Set`}),` dựng sẵn các giá trị `,c.jsx(n.code,{children:`CmsSystemStatus`}),` (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),`, `,c.jsx(n.code,{children:`'deleted'`}),`), đặt lại về `,c.jsx(n.code,{children:`undefined`}),` một cách an toàn khi đầu vào không hợp lệ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(n.h4,{id:`getsystemstatus`,children:c.jsx(n.code,{children:`getSystemStatus`})}),`
`,c.jsxs(n.p,{children:[`Trả về bộ lọc `,c.jsx(n.code,{children:`systemStatus`}),` đang áp dụng cho các truy vấn danh sách, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi không lọc theo trạng thái.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsSystemStatus | undefined`}),` — Bộ lọc trạng thái hệ thống hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const status = list.getSystemStatus()
`})}),`
`,c.jsx(n.h4,{id:`getwherecondition`,children:c.jsx(n.code,{children:`getWhereCondition`})}),`
`,c.jsxs(n.p,{children:[`Ghi đè `,c.jsx(n.code,{children:`CmsDbListAbstract.getWhereCondition()`}),` để kết hợp các `,c.jsx(n.code,{children:`whereConditions`}),` cơ sở với `,c.jsx(n.code,{children:`eq(this.getBaseTable().systemStatus, this.systemStatus)`}),` khi bộ lọc trạng thái được bật.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — Biểu thức SQL kết hợp hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const where = list.setSystemStatus(CmsSystemStatus.active).getWhereCondition()
`})}),`
`,c.jsx(n.h4,{id:`setsystemstatus`,children:c.jsx(n.code,{children:`setSystemStatus`})}),`
`,c.jsxs(n.p,{children:[`Thiết lập bộ lọc `,c.jsx(n.code,{children:`systemStatus`}),` khi giá trị thuộc `,c.jsx(n.code,{children:`CmsSystemStatus`}),` hợp lệ, hoặc xóa về `,c.jsx(n.code,{children:`undefined`}),` khi không truyền hoặc không hợp lệ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus?: CmsSystemStatus`}),` — Bộ lọc trạng thái hệ thống mục tiêu.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể danh sách hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const activeItems = await list
  .setSystemStatus(CmsSystemStatus.active)
  .setLimit(20)
  .getList()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Đặt lại bộ lọc `,c.jsx(n.code,{children:`systemStatus`}),` về `,c.jsx(n.code,{children:`undefined`}),` và gọi `,c.jsx(n.code,{children:`super.reset()`}),` để xóa từ khóa tìm kiếm, điều kiện `,c.jsx(n.code,{children:`WHERE`}),`, sắp xếp, phân trang và lựa chọn cột.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể danh sách hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(n.h3,{id:`các-hook-bảo-vệ-protected`,children:`Các hook bảo vệ (Protected)`}),`
`,c.jsx(n.h4,{id:`issystemstatus`,children:c.jsx(n.code,{children:`isSystemStatus`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem giá trị có thuộc `,c.jsx(n.code,{children:`CmsSystemStatus`}),` (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),` hoặc `,c.jsx(n.code,{children:`'deleted'`}),`) hay không. Hoạt động như một TypeScript type guard.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — Giá trị cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`value is CmsSystemStatus`}),` — `,c.jsx(n.code,{children:`true`}),` nếu hợp lệ, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (this.isSystemStatus(rawStatus)) {
  // rawStatus được thu hẹp thành CmsSystemStatus
}
`})}),`
`,c.jsx(n.h4,{id:`getsystemstatuscondition`,children:c.jsx(n.code,{children:`getSystemStatusCondition`})}),`
`,c.jsxs(n.p,{children:[`Tạo biểu thức Drizzle `,c.jsx(n.code,{children:`eq(this.getBaseTable().systemStatus, this.systemStatus)`}),` cho bộ lọc trạng thái hiện tại, hoặc trả về `,c.jsx(n.code,{children:`undefined`}),` khi chưa đặt bộ lọc.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — Biểu thức so sánh bằng SQL hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const statusPredicate = this.getSystemStatusCondition()
`})}),`
`,c.jsx(n.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), tiêm `,c.jsx(n.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — Chọn cột (`,c.jsx(n.code,{children:`select`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Phân trang (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`page`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — Sắp xếp SQL `,c.jsx(n.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — Bộ lọc SQL `,c.jsx(n.code,{children:`WHERE`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — Tìm kiếm văn bản SQL `,c.jsx(n.code,{children:`ILIKE`}),` (`,c.jsx(n.code,{children:`search`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — Thực thi truy vấn, bao bọc phần tử, định dạng `,c.jsx(n.code,{children:`toJSONList()`}),` và `,c.jsx(n.code,{children:`getByIds()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — Trạng thái lọc `,c.jsx(n.code,{children:`systemStatus`}),` (`,c.jsx(n.code,{children:`getSystemStatus`}),`, `,c.jsx(n.code,{children:`setSystemStatus`}),`, `,c.jsx(n.code,{children:`reset`}),`), xác thực (`,c.jsx(n.code,{children:`isSystemStatus`}),`) và tự động kết hợp `,c.jsx(n.code,{children:`WHERE`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};