import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/4. Người dùng, Vai trò & Quyền hạn`}),`
`,c.jsx(t.h1,{id:`người-dùng-vai-trò--quyền-hạn`,children:`Người dùng, Vai trò & Quyền hạn`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` tổ chức hệ thống phân quyền theo vai trò (RBAC) và quản lý thực thể theo cặp lớp `,c.jsx(t.strong,{children:`Item`}),` và `,c.jsx(t.strong,{children:`Manager`}),`.`]}),`
`,c.jsx(t.h2,{id:`thực-thể--trình-quản-lý`,children:`Thực thể & Trình quản lý`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Người dùng`}),`: `,c.jsx(t.code,{children:`CmsUserItem`}),` / `,c.jsx(t.code,{children:`CmsUserManager`}),` — hồ sơ người dùng, gán vai trò và tuần tự hóa JSON công khai (loại bỏ `,c.jsx(t.code,{children:`passwordHash`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vai trò`}),`: `,c.jsx(t.code,{children:`CmsRoleItem`}),` / `,c.jsx(t.code,{children:`CmsRoleManager`}),` — định nghĩa vai trò và gán quyền hạn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quyền hạn`}),`: `,c.jsx(t.code,{children:`CmsPermissionItem`}),` / `,c.jsx(t.code,{children:`CmsPermissionManager`}),` — mã quyền chi tiết và mô tả.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nguồn tạo`}),`: `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(t.code,{children:`CmsCreatedOriginManager`}),` — theo dõi nguồn tạo (`,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`admin`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phiên`}),`: `,c.jsx(t.code,{children:`CmsSessionItem`}),` / `,c.jsx(t.code,{children:`CmsSessionManager`}),` — bản ghi phiên người dùng phía máy chủ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-hàm-crud-api-dựng-sẵn`,children:`Các hàm CRUD API dựng sẵn`}),`
`,c.jsx(t.p,{children:`Các hàm API quản lý vai trò, quyền hạn và nguồn tạo:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vai trò`}),`: `,c.jsx(t.code,{children:`apiCmsRoleList`}),`, `,c.jsx(t.code,{children:`apiCmsRoleGet`}),`, `,c.jsx(t.code,{children:`apiCmsRoleCreate`}),`, `,c.jsx(t.code,{children:`apiCmsRoleUpdate`}),`, `,c.jsx(t.code,{children:`apiCmsRoleDelete`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quyền hạn`}),`: `,c.jsx(t.code,{children:`apiCmsPermissionList`}),`, `,c.jsx(t.code,{children:`apiCmsPermissionGet`}),`, `,c.jsx(t.code,{children:`apiCmsPermissionCreate`}),`, `,c.jsx(t.code,{children:`apiCmsPermissionUpdate`}),`, `,c.jsx(t.code,{children:`apiCmsPermissionDelete`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nguồn tạo`}),`: `,c.jsx(t.code,{children:`apiCmsCreatedOriginList`}),`, `,c.jsx(t.code,{children:`apiCmsCreatedOriginGet`}),`, `,c.jsx(t.code,{children:`apiCmsCreatedOriginCreate`}),`, `,c.jsx(t.code,{children:`apiCmsCreatedOriginUpdate`}),`, `,c.jsx(t.code,{children:`apiCmsCreatedOriginDelete`})]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { apiCmsRoleList, apiCmsRoleCreate } from '@dxtmisha/cms-api'

const roles = await apiCmsRoleList({ page: 1, limit: 20 })
const created = await apiCmsRoleCreate({ code: 'editor', name: 'Editor' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};