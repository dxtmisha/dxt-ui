import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbListCreatedOriginAbstract - Bộ lọc nguồn tạo cho danh sách (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdblistcreatedoriginabstract`,children:`Lớp CmsDbListCreatedOriginAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbListCreatedOriginAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, bổ sung tính năng lọc theo mã nguồn tạo `,c.jsx(n.code,{children:`createdOrigin`}),` đã chuẩn hóa cho các trình quản lý danh sách thực thể CMS.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trạng thái bộ lọc nguồn tạo chuẩn hóa`}),` — chuẩn hóa mã đầu vào qua `,c.jsx(n.code,{children:`CmsVerification.normalizeCode(createdOrigin, false)`}),` và đặt về `,c.jsx(n.code,{children:`undefined`}),` khi giá trị rỗng hoặc không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ cột bảng an toàn`}),` — kiểm tra sự tồn tại của `,c.jsx(n.code,{children:`this.getBaseTable().createdOrigin`}),` trước khi tạo biểu thức so sánh bằng.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kết hợp WHERE và đặt lại (`,c.jsx(n.code,{children:`reset`}),`)`]}),` — ghi đè `,c.jsx(n.code,{children:`getWhereCondition()`}),` qua `,c.jsx(n.code,{children:`combineWhereConditions()`}),` để kết hợp `,c.jsx(n.code,{children:`super.getWhereCondition()`}),` (`,c.jsx(n.code,{children:`WHERE`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`) với `,c.jsx(n.code,{children:`getCreatedOriginCondition()`}),`, đồng thời ghi đè `,c.jsx(n.code,{children:`reset()`}),` để xóa `,c.jsx(n.code,{children:`createdOrigin`}),` cùng trạng thái kế thừa.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(n.h4,{id:`getcreatedorigin`,children:c.jsx(n.code,{children:`getCreatedOrigin`})}),`
`,c.jsxs(n.p,{children:[`Trả về mã bộ lọc `,c.jsx(n.code,{children:`createdOrigin`}),` đang bật, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi không lọc theo nguồn tạo.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Mã bộ lọc nguồn tạo hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const origin = list.getCreatedOrigin()
`})}),`
`,c.jsx(n.h4,{id:`getwherecondition`,children:c.jsx(n.code,{children:`getWhereCondition`})}),`
`,c.jsxs(n.p,{children:[`Ghi đè `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract.getWhereCondition()`}),` để kết hợp các điều kiện cơ sở, `,c.jsx(n.code,{children:`search`}),` và `,c.jsx(n.code,{children:`systemStatus`}),` với `,c.jsx(n.code,{children:`eq(this.getBaseTable().createdOrigin, this.createdOrigin)`}),` khi được bật.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — Biểu thức SQL kết hợp hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const where = list.setCreatedOrigin('seed-admin').getWhereCondition()
`})}),`
`,c.jsx(n.h4,{id:`setcreatedorigin`,children:c.jsx(n.code,{children:`setCreatedOrigin`})}),`
`,c.jsxs(n.p,{children:[`Thiết lập và chuẩn hóa mã bộ lọc `,c.jsx(n.code,{children:`createdOrigin`}),` qua `,c.jsx(n.code,{children:`CmsVerification.normalizeCode()`}),`, hoặc xóa về `,c.jsx(n.code,{children:`undefined`}),` khi rỗng hoặc không hợp lệ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string`}),` — Mã bộ lọc nguồn tạo mục tiêu.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể danh sách hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const seededItems = await list
  .setCreatedOrigin('seed-admin')
  .setSystemStatus(CmsSystemStatus.active)
  .setPage(1, 20)
  .getList()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Đặt lại bộ lọc `,c.jsx(n.code,{children:`createdOrigin`}),` về `,c.jsx(n.code,{children:`undefined`}),` và gọi `,c.jsx(n.code,{children:`super.reset()`}),` để xóa `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`whereConditions`}),`, `,c.jsx(n.code,{children:`orderBy`}),`, phân trang và lựa chọn cột.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể danh sách hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(n.h3,{id:`các-hook-bảo-vệ-protected`,children:`Các hook bảo vệ (Protected)`}),`
`,c.jsx(n.h4,{id:`getcreatedorigincondition`,children:c.jsx(n.code,{children:`getCreatedOriginCondition`})}),`
`,c.jsxs(n.p,{children:[`Tạo biểu thức Drizzle `,c.jsx(n.code,{children:`eq(...)`}),` cho `,c.jsx(n.code,{children:`this.createdOrigin`}),`, hoặc trả về `,c.jsx(n.code,{children:`undefined`}),` khi chưa đặt bộ lọc hoặc bảng không có cột `,c.jsx(n.code,{children:`createdOrigin`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — Biểu thức so sánh bằng SQL hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const originPredicate = this.getCreatedOriginCondition()
`})}),`
`,c.jsx(n.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — Kết hợp `,c.jsx(n.code,{children:`WHERE`}),` và tìm kiếm văn bản không phân biệt hoa/thường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — Thực thi truy vấn, bao bọc phần tử và định dạng `,c.jsx(n.code,{children:`toJSONList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — Lọc theo `,c.jsx(n.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListCreatedOriginAbstract<TTable, TData, TItem, TListRow>`}),` — Lọc theo `,c.jsx(n.code,{children:`createdOrigin`}),` (`,c.jsx(n.code,{children:`getCreatedOrigin`}),`, `,c.jsx(n.code,{children:`setCreatedOrigin`}),`, `,c.jsx(n.code,{children:`reset`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};