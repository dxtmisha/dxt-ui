import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-nitro/Functions/initCmsNitro - Khởi tạo lõi CMS cho Nitro`}),`
`,c.jsx(t.h1,{id:`initcmsnitro`,children:c.jsx(t.code,{children:`initCmsNitro`})}),`
`,c.jsxs(t.p,{children:[`Chuẩn hóa tùy chọn plugin CMS cho Nitro và ủy quyền khởi tạo hạ tầng cùng seed cơ sở dữ liệu cho `,c.jsx(t.code,{children:`initCmsApi`}),` từ `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa tùy chọn`}),`: Ủy quyền chuẩn hóa `,c.jsx(t.code,{children:`connectionString`}),` cho `,c.jsx(t.code,{children:`resolveCmsConnection(connectionString)`}),`, bỏ qua chuỗi rỗng hoặc chỉ chứa khoảng trắng để giữ nguyên cấu hình kết nối mặc định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo lõi`}),`: Gọi `,c.jsx(t.code,{children:`await initCmsApi(...)`}),` để đăng ký bảng mã lỗi CMS, cấu hình provider (`,c.jsx(t.code,{children:`password`}),`, `,c.jsx(t.code,{children:`file`}),`, `,c.jsx(t.code,{children:`storage`}),`, `,c.jsx(t.code,{children:`auth`}),`, `,c.jsx(t.code,{children:`database`}),`) và seed bất biến các bản ghi mặc định.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsApiInitOptions`}),` — Cấu hình khởi tạo CMS tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsNitroInitResult>`}),` — Kết quả khởi tạo nguồn tạo, quyền truy cập, vai trò và tài khoản quản trị viên.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initCmsNitro } from '@dxtmisha/cms-nitro'

const result = await initCmsNitro({
  connectionString: process.env.DATABASE_URL,
  auth: {
    cookieOptions: { secure: false }
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};