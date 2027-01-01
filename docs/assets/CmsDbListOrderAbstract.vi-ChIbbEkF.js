import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbListOrderAbstract - Sắp xếp danh sách (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdblistorderabstract`,children:`Lớp CmsDbListOrderAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbListOrderAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Lớp quản lý các biểu thức sắp xếp SQL `,c.jsx(t.code,{children:`ORDER BY`}),` (`,c.jsx(t.code,{children:`orderBy`}),`) có thể kết hợp và cung cấp hàm bảo vệ `,c.jsx(t.code,{children:`toSqlList()`}),` để lọc các biểu thức SQL tùy chọn.`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOrderBy(): readonly SQL[] | undefined`}),` — Trả về bản sao mảng các biểu thức `,c.jsx(t.code,{children:`ORDER BY`}),` đang hoạt động, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi dùng thứ tự mặc định của bảng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOrderBy(orderBy?: SQL | readonly (SQL | undefined)[]): this`}),` — Thay thế danh sách `,c.jsx(t.code,{children:`ORDER BY`}),` (bỏ qua phần tử `,c.jsx(t.code,{children:`undefined`}),`) hoặc xóa sạch khi truyền `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addOrderBy(orderBy?: SQL): this`}),` — Nối thêm một biểu thức SQL `,c.jsx(t.code,{children:`ORDER BY`}),` hợp lệ vào danh sách sắp xếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Xóa danh sách sắp xếp và đặt lại phân trang cùng lựa chọn cột qua `,c.jsx(t.code,{children:`super.reset()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-hỗ-trợ-bảo-vệ-protected`,children:`Hàm hỗ trợ bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toSqlList(value?: SQL | readonly (SQL | undefined)[]): SQL[]`}),` — Chuẩn hóa một biểu thức SQL hoặc mảng biểu thức tùy chọn thành mảng `,c.jsx(t.code,{children:`SQL[]`}),` dày đặc mà không làm biến đổi mảng đầu vào.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` -> `,c.jsx(t.code,{children:`CmsDbListSelectAbstract<TTable>`}),` -> `,c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Gắn bảng cơ sở, `,c.jsx(t.code,{children:`select`}),` và phân trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — Bổ sung sắp xếp SQL `,c.jsx(t.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — Kế thừa `,c.jsx(t.code,{children:`CmsDbListOrderAbstract`}),` với bộ lọc SQL `,c.jsx(t.code,{children:`WHERE`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};