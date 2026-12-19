import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbListSearchAbstract - Tìm kiếm văn bản cho danh sách (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdblistsearchabstract`,children:`Lớp CmsDbListSearchAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbListSearchAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(n.code,{children:`CmsDbListWhereAbstract<TTable>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, bổ sung tính năng tìm kiếm văn bản không phân biệt chữ hoa/thường SQL `,c.jsx(n.code,{children:`ILIKE`}),` (`,c.jsx(n.code,{children:`search`}),`) trên các cột do lớp con khai báo.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trạng thái tìm kiếm được làm sạch`}),` — lưu `,c.jsx(n.code,{children:`search`}),` tách biệt với `,c.jsx(n.code,{children:`whereConditions`}),`, tự động cắt khoảng trắng đầu/cuối và đặt về `,c.jsx(n.code,{children:`undefined`}),` khi chuỗi rỗng hoặc không phải chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thoát ký tự đại diện an toàn`}),` — thoát `,c.jsx(n.code,{children:`%`}),`, `,c.jsx(n.code,{children:`_`}),`, `,c.jsx(n.code,{children:`\\`}),` qua `,c.jsx(n.code,{children:`escapeCmsSearchPattern()`}),` trước khi tạo biểu thức `,c.jsx(n.code,{children:`OR (col ILIKE '%pattern%')`}),` trên `,c.jsx(n.code,{children:`getSearchColumns()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kết hợp WHERE và đặt lại (`,c.jsx(n.code,{children:`reset`}),`)`]}),` — ghi đè `,c.jsx(n.code,{children:`getWhereCondition()`}),` qua `,c.jsx(n.code,{children:`combineWhereConditions()`}),` và `,c.jsx(n.code,{children:`reset()`}),` để xóa `,c.jsx(n.code,{children:`search`}),` cùng toàn bộ trạng thái truy vấn kế thừa.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(n.h4,{id:`getsearch`,children:c.jsx(n.code,{children:`getSearch`})}),`
`,c.jsxs(n.p,{children:[`Trả về từ khóa tìm kiếm đã được làm sạch, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi chưa thiết lập.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Từ khóa tìm kiếm hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const query = list.getSearch()
`})}),`
`,c.jsx(n.h4,{id:`getwherecondition`,children:c.jsx(n.code,{children:`getWhereCondition`})}),`
`,c.jsxs(n.p,{children:[`Ghi đè `,c.jsx(n.code,{children:`CmsDbListWhereAbstract.getWhereCondition()`}),` để kết hợp `,c.jsx(n.code,{children:`whereConditions`}),` cơ sở với biểu thức `,c.jsx(n.code,{children:`ILIKE`}),` khi `,c.jsx(n.code,{children:`search`}),` và `,c.jsx(n.code,{children:`getSearchColumns()`}),` không rỗng.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — Biểu thức SQL kết hợp hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const where = list.setSearch('admin').getWhereCondition()
`})}),`
`,c.jsx(n.h4,{id:`setsearch`,children:c.jsx(n.code,{children:`setSearch`})}),`
`,c.jsxs(n.p,{children:[`Thiết lập từ khóa tìm kiếm (được cắt khoảng trắng), hoặc xóa về `,c.jsx(n.code,{children:`undefined`}),` khi rỗng, chỉ chứa khoảng trắng hoặc không phải chuỗi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: string`}),` — Chuỗi truy vấn tìm kiếm.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể danh sách hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const matches = await list
  .setSearch('operator')
  .setPage(1, 20)
  .getList()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Đặt lại từ khóa tìm kiếm về `,c.jsx(n.code,{children:`undefined`}),` và gọi `,c.jsx(n.code,{children:`super.reset()`}),` để xóa các bộ lọc, sắp xếp, phân trang và lựa chọn cột kế thừa.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể danh sách hiện tại để hỗ trợ gọi nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(n.h3,{id:`các-hook-bảo-vệ-protected`,children:`Các hook bảo vệ (Protected)`}),`
`,c.jsx(n.h4,{id:`getsearchcolumns`,children:c.jsx(n.code,{children:`getSearchColumns`})}),`
`,c.jsxs(n.p,{children:[`Trả về danh sách các cột văn bản Drizzle được tìm kiếm bằng `,c.jsx(n.code,{children:`ILIKE`}),` khi `,c.jsx(n.code,{children:`search`}),` đang bật. Mặc định trả về `,c.jsx(n.code,{children:`[]`}),` và được lớp quản lý bảng ghi đè.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`readonly PgColumn[]`}),` — Danh sách các cột tìm kiếm.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getSearchColumns(): readonly PgColumn[] {
  return [roles.code, roles.name, roles.description]
}
`})}),`
`,c.jsx(n.h4,{id:`getsearchcondition`,children:c.jsx(n.code,{children:`getSearchCondition`})}),`
`,c.jsxs(n.p,{children:[`Tạo biểu thức SQL `,c.jsx(n.code,{children:`OR (col ILIKE '%pattern%')`}),` không phân biệt hoa/thường cho `,c.jsx(n.code,{children:`search`}),` hiện tại trên `,c.jsx(n.code,{children:`getSearchColumns()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — Biểu thức tìm kiếm SQL hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const searchPredicate = this.getSearchCondition()
`})}),`
`,c.jsx(n.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng, tiêm `,c.jsx(n.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — Chọn cột (`,c.jsx(n.code,{children:`select`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Phân trang (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`page`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — Sắp xếp SQL `,c.jsx(n.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — Bộ lọc SQL `,c.jsx(n.code,{children:`WHERE`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — Tìm kiếm văn bản SQL `,c.jsx(n.code,{children:`ILIKE`}),` (`,c.jsx(n.code,{children:`search`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};