import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/4. Người dùng, Vai trò & Quyền hạn`}),`
`,c.jsx(n.h1,{id:`người-dùng-vai-trò--quyền-hạn`,children:`Người dùng, Vai trò & Quyền hạn`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` tổ chức hệ thống phân quyền theo vai trò (RBAC) và quản lý thực thể theo cặp lớp `,c.jsx(n.strong,{children:`Item`}),` và `,c.jsx(n.strong,{children:`Manager`}),`.`]}),`
`,c.jsx(n.h2,{id:`thực-thể--trình-quản-lý`,children:`Thực thể & Trình quản lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Người dùng`}),`: `,c.jsx(n.code,{children:`CmsUserItem`}),` / `,c.jsx(n.code,{children:`CmsUserManager`}),` — hồ sơ người dùng, gán vai trò và tuần tự hóa JSON công khai (loại bỏ `,c.jsx(n.code,{children:`passwordHash`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vai trò`}),`: `,c.jsx(n.code,{children:`CmsRoleItem`}),` / `,c.jsx(n.code,{children:`CmsRoleManager`}),` — định nghĩa vai trò và gán quyền hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quyền hạn`}),`: `,c.jsx(n.code,{children:`CmsPermissionItem`}),` / `,c.jsx(n.code,{children:`CmsPermissionManager`}),` — mã quyền chi tiết và mô tả.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nguồn tạo`}),`: `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(n.code,{children:`CmsCreatedOriginManager`}),` — theo dõi nguồn tạo (`,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`admin`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phiên`}),`: `,c.jsx(n.code,{children:`CmsSessionItem`}),` / `,c.jsx(n.code,{children:`CmsSessionManager`}),` — bản ghi phiên người dùng phía máy chủ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-hàm-crud-api-dựng-sẵn`,children:`Các hàm CRUD API dựng sẵn`}),`
`,c.jsx(n.p,{children:`Các hàm API quản lý vai trò, quyền hạn và nguồn tạo:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vai trò`}),`: `,c.jsx(n.code,{children:`apiCmsRoleList`}),`, `,c.jsx(n.code,{children:`apiCmsRoleGet`}),`, `,c.jsx(n.code,{children:`apiCmsRoleCreate`}),`, `,c.jsx(n.code,{children:`apiCmsRoleUpdate`}),`, `,c.jsx(n.code,{children:`apiCmsRoleDelete`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quyền hạn`}),`: `,c.jsx(n.code,{children:`apiCmsPermissionList`}),`, `,c.jsx(n.code,{children:`apiCmsPermissionGet`}),`, `,c.jsx(n.code,{children:`apiCmsPermissionCreate`}),`, `,c.jsx(n.code,{children:`apiCmsPermissionUpdate`}),`, `,c.jsx(n.code,{children:`apiCmsPermissionDelete`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nguồn tạo`}),`: `,c.jsx(n.code,{children:`apiCmsCreatedOriginList`}),`, `,c.jsx(n.code,{children:`apiCmsCreatedOriginGet`}),`, `,c.jsx(n.code,{children:`apiCmsCreatedOriginCreate`}),`, `,c.jsx(n.code,{children:`apiCmsCreatedOriginUpdate`}),`, `,c.jsx(n.code,{children:`apiCmsCreatedOriginDelete`})]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { apiCmsRoleList, apiCmsRoleCreate } from '@dxtmisha/cms-api'

const roles = await apiCmsRoleList({ page: 1, limit: 20 })
const created = await apiCmsRoleCreate({ code: 'editor', name: 'Editor' })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};