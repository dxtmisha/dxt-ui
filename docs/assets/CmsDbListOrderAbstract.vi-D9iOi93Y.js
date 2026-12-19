import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbListOrderAbstract - Sắp xếp danh sách (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdblistorderabstract`,children:`Lớp CmsDbListOrderAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbListOrderAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Lớp quản lý các biểu thức sắp xếp SQL `,c.jsx(n.code,{children:`ORDER BY`}),` (`,c.jsx(n.code,{children:`orderBy`}),`) có thể kết hợp và cung cấp hàm bảo vệ `,c.jsx(n.code,{children:`toSqlList()`}),` để lọc các biểu thức SQL tùy chọn.`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOrderBy(): readonly SQL[] | undefined`}),` — Trả về bản sao mảng các biểu thức `,c.jsx(n.code,{children:`ORDER BY`}),` đang hoạt động, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi dùng thứ tự mặc định của bảng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOrderBy(orderBy?: SQL | readonly (SQL | undefined)[]): this`}),` — Thay thế danh sách `,c.jsx(n.code,{children:`ORDER BY`}),` (bỏ qua phần tử `,c.jsx(n.code,{children:`undefined`}),`) hoặc xóa sạch khi truyền `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addOrderBy(orderBy?: SQL): this`}),` — Nối thêm một biểu thức SQL `,c.jsx(n.code,{children:`ORDER BY`}),` hợp lệ vào danh sách sắp xếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Xóa danh sách sắp xếp và đặt lại phân trang cùng lựa chọn cột qua `,c.jsx(n.code,{children:`super.reset()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-hỗ-trợ-bảo-vệ-protected`,children:`Hàm hỗ trợ bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toSqlList(value?: SQL | readonly (SQL | undefined)[]): SQL[]`}),` — Chuẩn hóa một biểu thức SQL hoặc mảng biểu thức tùy chọn thành mảng `,c.jsx(n.code,{children:`SQL[]`}),` dày đặc mà không làm biến đổi mảng đầu vào.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` -> `,c.jsx(n.code,{children:`CmsDbListSelectAbstract<TTable>`}),` -> `,c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Gắn bảng cơ sở, `,c.jsx(n.code,{children:`select`}),` và phân trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — Bổ sung sắp xếp SQL `,c.jsx(n.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — Kế thừa `,c.jsx(n.code,{children:`CmsDbListOrderAbstract`}),` với bộ lọc SQL `,c.jsx(n.code,{children:`WHERE`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};