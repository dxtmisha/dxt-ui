import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-nitro/Functions/initCmsNitro - Khởi tạo lõi CMS cho Nitro`}),`
`,c.jsx(n.h1,{id:`initcmsnitro`,children:c.jsx(n.code,{children:`initCmsNitro`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa tùy chọn plugin CMS cho Nitro và ủy quyền khởi tạo hạ tầng cùng seed cơ sở dữ liệu cho `,c.jsx(n.code,{children:`initCms`}),` từ `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa tùy chọn`}),`: Ủy quyền chuẩn hóa `,c.jsx(n.code,{children:`connectionString`}),` cho `,c.jsx(n.code,{children:`resolveCmsConnection(connectionString)`}),`, bỏ qua chuỗi rỗng hoặc chỉ chứa khoảng trắng để giữ nguyên cấu hình kết nối mặc định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo lõi`}),`: Gọi `,c.jsx(n.code,{children:`await initCms(...)`}),` để đăng ký bảng mã lỗi CMS, cấu hình provider (`,c.jsx(n.code,{children:`password`}),`, `,c.jsx(n.code,{children:`file`}),`, `,c.jsx(n.code,{children:`storage`}),`, `,c.jsx(n.code,{children:`auth`}),`, `,c.jsx(n.code,{children:`database`}),`) và seed bất biến các bản ghi mặc định.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsInitOptions`}),` — Cấu hình khởi tạo CMS tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsNitroInitResult>`}),` — Kết quả khởi tạo nguồn tạo, quyền truy cập, vai trò và tài khoản quản trị viên.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { initCmsNitro } from '@dxtmisha/cms-nitro'

const result = await initCmsNitro({
  connectionString: process.env.DATABASE_URL,
  auth: {
    cookieOptions: { secure: false }
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};