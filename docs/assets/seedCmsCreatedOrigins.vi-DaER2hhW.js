import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/seedCmsCreatedOrigins - Khởi tạo nguồn tạo bản ghi`}),`
`,c.jsx(n.h1,{id:`seedcmscreatedorigins`,children:c.jsx(n.code,{children:`seedCmsCreatedOrigins`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo bất biến các bản ghi nguồn tạo mặc định của CMS (`,c.jsx(n.code,{children:`CMS_DEFAULT_CREATED_ORIGINS`}),`: `,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`admin`}),`, `,c.jsx(n.code,{children:`user`}),`, `,c.jsx(n.code,{children:`web`}),`, `,c.jsx(n.code,{children:`api`}),`) vào bảng `,c.jsx(n.code,{children:`created_origins`}),` thông qua `,c.jsx(n.code,{children:`seedCmsByCode`}),` và trả về danh sách bản ghi đã lưu.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`customOrigins?: readonly CmsNewCreatedOrigin[]`}),` — Bản ghi tùy chỉnh để mở rộng hoặc ghi đè mặc định.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsCreatedOrigin[]>`}),` — Danh sách các bản ghi nguồn tạo đã được lưu.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsCreatedOrigins } from '@dxtmisha/cms-api'

const origins = await seedCmsCreatedOrigins(db)
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};