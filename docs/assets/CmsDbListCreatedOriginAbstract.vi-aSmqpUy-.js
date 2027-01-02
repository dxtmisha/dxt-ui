import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbListCreatedOriginAbstract - Bộ lọc nguồn tạo cho danh sách (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdblistcreatedoriginabstract`,children:`Lớp CmsDbListCreatedOriginAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbListCreatedOriginAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, bổ sung tính năng lọc theo mã nguồn tạo `,c.jsx(t.code,{children:`createdOrigin`}),` đã chuẩn hóa cho các trình quản lý danh sách thực thể CMS.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái bộ lọc nguồn tạo chuẩn hóa`}),` — chuẩn hóa mã đầu vào qua `,c.jsx(t.code,{children:`CmsVerification.normalizeCode(createdOrigin, false)`}),` và đặt về `,c.jsx(t.code,{children:`undefined`}),` khi giá trị rỗng hoặc không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ cột bảng an toàn`}),` — kiểm tra sự tồn tại của `,c.jsx(t.code,{children:`this.getBaseTable().createdOrigin`}),` trước khi tạo biểu thức so sánh bằng.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kết hợp WHERE và đặt lại (`,c.jsx(t.code,{children:`reset`}),`)`]}),` — ghi đè `,c.jsx(t.code,{children:`getWhereCondition()`}),` qua `,c.jsx(t.code,{children:`combineWhereConditions()`}),` để kết hợp `,c.jsx(t.code,{children:`super.getWhereCondition()`}),` (`,c.jsx(t.code,{children:`WHERE`}),`, `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`) với `,c.jsx(t.code,{children:`getCreatedOriginCondition()`}),`, đồng thời ghi đè `,c.jsx(t.code,{children:`reset()`}),` để xóa `,c.jsx(t.code,{children:`createdOrigin`}),` cùng trạng thái kế thừa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(t.h4,{id:`getcreatedorigin`,children:c.jsx(t.code,{children:`getCreatedOrigin`})}),`
`,c.jsxs(t.p,{children:[`Trả về mã bộ lọc `,c.jsx(t.code,{children:`createdOrigin`}),` đang bật, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi không lọc theo nguồn tạo.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Mã bộ lọc nguồn tạo hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const origin = list.getCreatedOrigin()
`})}),`
`,c.jsx(t.h4,{id:`getwherecondition`,children:c.jsx(t.code,{children:`getWhereCondition`})}),`
`,c.jsxs(t.p,{children:[`Ghi đè `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract.getWhereCondition()`}),` để kết hợp các điều kiện cơ sở, `,c.jsx(t.code,{children:`search`}),` và `,c.jsx(t.code,{children:`systemStatus`}),` với `,c.jsx(t.code,{children:`eq(this.getBaseTable().createdOrigin, this.createdOrigin)`}),` khi được bật.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — Biểu thức SQL kết hợp hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const where = list.setCreatedOrigin('seed-admin').getWhereCondition()
`})}),`
`,c.jsx(t.h4,{id:`setcreatedorigin`,children:c.jsx(t.code,{children:`setCreatedOrigin`})}),`
`,c.jsxs(t.p,{children:[`Thiết lập và chuẩn hóa mã bộ lọc `,c.jsx(t.code,{children:`createdOrigin`}),` qua `,c.jsx(t.code,{children:`CmsVerification.normalizeCode()`}),`, hoặc xóa về `,c.jsx(t.code,{children:`undefined`}),` khi rỗng hoặc không hợp lệ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string`}),` — Mã bộ lọc nguồn tạo mục tiêu.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể danh sách hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const seededItems = await list
  .setCreatedOrigin('seed-admin')
  .setSystemStatus(CmsSystemStatus.active)
  .setPage(1, 20)
  .getList()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Đặt lại bộ lọc `,c.jsx(t.code,{children:`createdOrigin`}),` về `,c.jsx(t.code,{children:`undefined`}),` và gọi `,c.jsx(t.code,{children:`super.reset()`}),` để xóa `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`whereConditions`}),`, `,c.jsx(t.code,{children:`orderBy`}),`, phân trang và lựa chọn cột.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể danh sách hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(t.h3,{id:`các-hook-bảo-vệ-protected`,children:`Các hook bảo vệ (Protected)`}),`
`,c.jsx(t.h4,{id:`getcreatedorigincondition`,children:c.jsx(t.code,{children:`getCreatedOriginCondition`})}),`
`,c.jsxs(t.p,{children:[`Tạo biểu thức Drizzle `,c.jsx(t.code,{children:`eq(...)`}),` cho `,c.jsx(t.code,{children:`this.createdOrigin`}),`, hoặc trả về `,c.jsx(t.code,{children:`undefined`}),` khi chưa đặt bộ lọc hoặc bảng không có cột `,c.jsx(t.code,{children:`createdOrigin`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — Biểu thức so sánh bằng SQL hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const originPredicate = this.getCreatedOriginCondition()
`})}),`
`,c.jsx(t.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — Kết hợp `,c.jsx(t.code,{children:`WHERE`}),` và tìm kiếm văn bản không phân biệt hoa/thường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — Thực thi truy vấn, bao bọc phần tử và định dạng `,c.jsx(t.code,{children:`toJSONList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — Lọc theo `,c.jsx(t.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListCreatedOriginAbstract<TTable, TData, TItem, TListRow>`}),` — Lọc theo `,c.jsx(t.code,{children:`createdOrigin`}),` (`,c.jsx(t.code,{children:`getCreatedOrigin`}),`, `,c.jsx(t.code,{children:`setCreatedOrigin`}),`, `,c.jsx(t.code,{children:`reset`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};