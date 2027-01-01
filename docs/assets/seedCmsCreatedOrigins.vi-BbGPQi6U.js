import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/seedCmsCreatedOrigins - Khởi tạo nguồn tạo bản ghi`}),`
`,c.jsx(t.h1,{id:`seedcmscreatedorigins`,children:c.jsx(t.code,{children:`seedCmsCreatedOrigins`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo bất biến các bản ghi nguồn tạo mặc định của CMS (`,c.jsx(t.code,{children:`CMS_DEFAULT_CREATED_ORIGINS`}),`: `,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`admin`}),`, `,c.jsx(t.code,{children:`user`}),`, `,c.jsx(t.code,{children:`web`}),`, `,c.jsx(t.code,{children:`api`}),`) vào bảng `,c.jsx(t.code,{children:`created_origins`}),` thông qua `,c.jsx(t.code,{children:`seedCmsByCode`}),` và trả về danh sách bản ghi đã lưu.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`customOrigins?: readonly CmsNewCreatedOrigin[]`}),` — Bản ghi tùy chỉnh để mở rộng hoặc ghi đè mặc định.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsCreatedOrigin[]>`}),` — Danh sách các bản ghi nguồn tạo đã được lưu.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { seedCmsCreatedOrigins } from '@dxtmisha/cms-api'

const origins = await seedCmsCreatedOrigins(db)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};