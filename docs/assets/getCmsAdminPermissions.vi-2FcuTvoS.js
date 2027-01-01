import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/getCmsAdminPermissions - Danh sách mã quyền quản trị API`}),`
`,c.jsx(t.h1,{id:`getcmsadminpermissions`,children:c.jsx(t.code,{children:`getCmsAdminPermissions`})}),`
`,c.jsxs(t.p,{children:[`Trả về danh sách bất biến các mã quyền cấp quyền truy cập quản trị đầy đủ vào API (`,c.jsx(t.code,{children:`['admin:all', 'admin:super']`}),`). Dùng để truyền trực tiếp vào `,c.jsx(t.code,{children:`executeCmsApiPermission()`}),` tại các endpoint quản trị như `,c.jsx(t.code,{children:`roles`}),`, `,c.jsx(t.code,{children:`permissions`}),` và `,c.jsx(t.code,{children:`created-origins`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — danh sách chỉ đọc `,c.jsx(t.code,{children:`['admin:all', 'admin:super']`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  CmsRoleItem,
  executeCmsApiDelete,
  executeCmsApiPermission,
  getCmsAdminPermissions
} from '@dxtmisha/cms-api'

const result = await executeCmsApiPermission(
  getCmsAdminPermissions(),
  () => executeCmsApiDelete(database => new CmsRoleItem(undefined, database), { id: 5 })
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};