import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbListSelectAbstract - Chọn cột truy vấn (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdblistselectabstract`,children:`Lớp CmsDbListSelectAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbListSelectAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Lớp quản lý cấu hình chọn cột Drizzle `,c.jsx(n.code,{children:`SelectedFields`}),` (`,c.jsx(n.code,{children:`select`}),`) cho các truy vấn danh sách CSDL.`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSelect(): SelectedFields | undefined`}),` — Trả về bản đồ cột được chọn hiện tại, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi chọn tất cả cột của bảng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSelect(select?: SelectedFields): this`}),` — Thiết lập bản đồ chọn cột tùy chỉnh, hoặc đặt lại về `,c.jsx(n.code,{children:`undefined`}),` để chọn toàn bộ cột.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Đặt lại lựa chọn cột bằng cách gọi `,c.jsx(n.code,{children:`this.setSelect(undefined)`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), tiêm `,c.jsx(n.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — Cấu hình chọn cột (`,c.jsx(n.code,{children:`select`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Kế thừa `,c.jsx(n.code,{children:`CmsDbListSelectAbstract`}),` với phân trang (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};