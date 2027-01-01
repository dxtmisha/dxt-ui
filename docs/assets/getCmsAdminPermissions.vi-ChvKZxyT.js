import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/getCmsAdminPermissions - Danh sách mã quyền quản trị API`}),`
`,c.jsx(r.h1,{id:`getcmsadminpermissions`,children:c.jsx(r.code,{children:`getCmsAdminPermissions`})}),`
`,c.jsxs(r.p,{children:[`Trả về danh sách bất biến các mã quyền cấp quyền truy cập quản trị đầy đủ vào API (`,c.jsx(r.code,{children:`['admin:all', 'admin:super']`}),`). Dùng để truyền trực tiếp vào `,c.jsx(r.code,{children:`executeCmsApiPermission()`}),` tại các endpoint quản trị như `,c.jsx(r.code,{children:`roles`}),`, `,c.jsx(r.code,{children:`permissions`}),` và `,c.jsx(r.code,{children:`created-origins`}),`.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),` `,c.jsx(r.code,{children:`readonly string[]`}),` — danh sách chỉ đọc `,c.jsx(r.code,{children:`['admin:all', 'admin:super']`}),`.`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import {
  CmsRoleItem,
  executeCmsApiDelete,
  executeCmsApiPermission,
  getCmsAdminPermissions
} from '@dxtmisha/cms-api'

const result = await executeCmsApiPermission(
  getCmsAdminPermissions(),
  () => executeCmsApiDelete(database => new CmsRoleItem(undefined, database), { id: 5 })
)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};