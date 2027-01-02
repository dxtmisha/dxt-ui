import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbListSearchAbstract - Tìm kiếm văn bản cho danh sách (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdblistsearchabstract`,children:`Lớp CmsDbListSearchAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbListSearchAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(t.code,{children:`CmsDbListWhereAbstract<TTable>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, bổ sung tính năng tìm kiếm văn bản không phân biệt chữ hoa/thường SQL `,c.jsx(t.code,{children:`ILIKE`}),` (`,c.jsx(t.code,{children:`search`}),`) trên các cột do lớp con khai báo.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái tìm kiếm được làm sạch`}),` — lưu `,c.jsx(t.code,{children:`search`}),` tách biệt với `,c.jsx(t.code,{children:`whereConditions`}),`, tự động cắt khoảng trắng đầu/cuối và đặt về `,c.jsx(t.code,{children:`undefined`}),` khi chuỗi rỗng hoặc không phải chuỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thoát ký tự đại diện an toàn`}),` — thoát `,c.jsx(t.code,{children:`%`}),`, `,c.jsx(t.code,{children:`_`}),`, `,c.jsx(t.code,{children:`\\`}),` qua `,c.jsx(t.code,{children:`escapeCmsSearchPattern()`}),` trước khi tạo biểu thức `,c.jsx(t.code,{children:`OR (col ILIKE '%pattern%')`}),` trên `,c.jsx(t.code,{children:`getSearchColumns()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kết hợp WHERE và đặt lại (`,c.jsx(t.code,{children:`reset`}),`)`]}),` — ghi đè `,c.jsx(t.code,{children:`getWhereCondition()`}),` qua `,c.jsx(t.code,{children:`combineWhereConditions()`}),` và `,c.jsx(t.code,{children:`reset()`}),` để xóa `,c.jsx(t.code,{children:`search`}),` cùng toàn bộ trạng thái truy vấn kế thừa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(t.h4,{id:`getsearch`,children:c.jsx(t.code,{children:`getSearch`})}),`
`,c.jsxs(t.p,{children:[`Trả về từ khóa tìm kiếm đã được làm sạch, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi chưa thiết lập.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Từ khóa tìm kiếm hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const query = list.getSearch()
`})}),`
`,c.jsx(t.h4,{id:`getwherecondition`,children:c.jsx(t.code,{children:`getWhereCondition`})}),`
`,c.jsxs(t.p,{children:[`Ghi đè `,c.jsx(t.code,{children:`CmsDbListWhereAbstract.getWhereCondition()`}),` để kết hợp `,c.jsx(t.code,{children:`whereConditions`}),` cơ sở với biểu thức `,c.jsx(t.code,{children:`ILIKE`}),` khi `,c.jsx(t.code,{children:`search`}),` và `,c.jsx(t.code,{children:`getSearchColumns()`}),` không rỗng.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — Biểu thức SQL kết hợp hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const where = list.setSearch('admin').getWhereCondition()
`})}),`
`,c.jsx(t.h4,{id:`setsearch`,children:c.jsx(t.code,{children:`setSearch`})}),`
`,c.jsxs(t.p,{children:[`Thiết lập từ khóa tìm kiếm (được cắt khoảng trắng), hoặc xóa về `,c.jsx(t.code,{children:`undefined`}),` khi rỗng, chỉ chứa khoảng trắng hoặc không phải chuỗi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: string`}),` — Chuỗi truy vấn tìm kiếm.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể danh sách hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const matches = await list
  .setSearch('operator')
  .setPage(1, 20)
  .getList()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Đặt lại từ khóa tìm kiếm về `,c.jsx(t.code,{children:`undefined`}),` và gọi `,c.jsx(t.code,{children:`super.reset()`}),` để xóa các bộ lọc, sắp xếp, phân trang và lựa chọn cột kế thừa.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể danh sách hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(t.h3,{id:`các-hook-bảo-vệ-protected`,children:`Các hook bảo vệ (Protected)`}),`
`,c.jsx(t.h4,{id:`getsearchcolumns`,children:c.jsx(t.code,{children:`getSearchColumns`})}),`
`,c.jsxs(t.p,{children:[`Trả về danh sách các cột văn bản Drizzle được tìm kiếm bằng `,c.jsx(t.code,{children:`ILIKE`}),` khi `,c.jsx(t.code,{children:`search`}),` đang bật. Mặc định trả về `,c.jsx(t.code,{children:`[]`}),` và được lớp quản lý bảng ghi đè.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`readonly PgColumn[]`}),` — Danh sách các cột tìm kiếm.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getSearchColumns(): readonly PgColumn[] {
  return [roles.code, roles.name, roles.description]
}
`})}),`
`,c.jsx(t.h4,{id:`getsearchcondition`,children:c.jsx(t.code,{children:`getSearchCondition`})}),`
`,c.jsxs(t.p,{children:[`Tạo biểu thức SQL `,c.jsx(t.code,{children:`OR (col ILIKE '%pattern%')`}),` không phân biệt hoa/thường cho `,c.jsx(t.code,{children:`search`}),` hiện tại trên `,c.jsx(t.code,{children:`getSearchColumns()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — Biểu thức tìm kiếm SQL hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const searchPredicate = this.getSearchCondition()
`})}),`
`,c.jsx(t.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng, tiêm `,c.jsx(t.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — Chọn cột (`,c.jsx(t.code,{children:`select`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Phân trang (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`page`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — Sắp xếp SQL `,c.jsx(t.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — Bộ lọc SQL `,c.jsx(t.code,{children:`WHERE`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — Tìm kiếm văn bản SQL `,c.jsx(t.code,{children:`ILIKE`}),` (`,c.jsx(t.code,{children:`search`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};