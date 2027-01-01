import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbListSelectAbstract - Chọn cột truy vấn (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdblistselectabstract`,children:`Lớp CmsDbListSelectAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbListSelectAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Lớp quản lý cấu hình chọn cột Drizzle `,c.jsx(t.code,{children:`SelectedFields`}),` (`,c.jsx(t.code,{children:`select`}),`) cho các truy vấn danh sách CSDL.`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSelect(): SelectedFields | undefined`}),` — Trả về bản đồ cột được chọn hiện tại, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi chọn tất cả cột của bảng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSelect(select?: SelectedFields): this`}),` — Thiết lập bản đồ chọn cột tùy chỉnh, hoặc đặt lại về `,c.jsx(t.code,{children:`undefined`}),` để chọn toàn bộ cột.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Đặt lại lựa chọn cột bằng cách gọi `,c.jsx(t.code,{children:`this.setSelect(undefined)`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), tiêm `,c.jsx(t.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — Cấu hình chọn cột (`,c.jsx(t.code,{children:`select`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Kế thừa `,c.jsx(t.code,{children:`CmsDbListSelectAbstract`}),` với phân trang (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};