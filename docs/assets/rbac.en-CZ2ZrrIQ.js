import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/4. Users, Roles & Permissions`}),`
`,c.jsx(t.h1,{id:`users-roles--permissions`,children:`Users, Roles & Permissions`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` structures role-based access control (RBAC) and entity management into paired `,c.jsx(t.strong,{children:`Item`}),` and `,c.jsx(t.strong,{children:`Manager`}),` classes.`]}),`
`,c.jsx(t.h2,{id:`entities--managers`,children:`Entities & Managers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Users`}),`: `,c.jsx(t.code,{children:`CmsUserItem`}),` / `,c.jsx(t.code,{children:`CmsUserManager`}),` — user records, role assignments, and public JSON serialization (omitting `,c.jsx(t.code,{children:`passwordHash`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Roles`}),`: `,c.jsx(t.code,{children:`CmsRoleItem`}),` / `,c.jsx(t.code,{children:`CmsRoleManager`}),` — role definitions and permission assignments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Permissions`}),`: `,c.jsx(t.code,{children:`CmsPermissionItem`}),` / `,c.jsx(t.code,{children:`CmsPermissionManager`}),` — granular permission codes and descriptions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Created Origins`}),`: `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(t.code,{children:`CmsCreatedOriginManager`}),` — origin tracking (`,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`admin`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sessions`}),`: `,c.jsx(t.code,{children:`CmsSessionItem`}),` / `,c.jsx(t.code,{children:`CmsSessionManager`}),` — server-side user session records.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`crud-api-endpoints`,children:`CRUD API Endpoints`}),`
`,c.jsx(t.p,{children:`Ready-to-use API functions for managing roles, permissions, and created origins:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Roles`}),`: `,c.jsx(t.code,{children:`apiCmsRoleList`}),`, `,c.jsx(t.code,{children:`apiCmsRoleGet`}),`, `,c.jsx(t.code,{children:`apiCmsRoleCreate`}),`, `,c.jsx(t.code,{children:`apiCmsRoleUpdate`}),`, `,c.jsx(t.code,{children:`apiCmsRoleDelete`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Permissions`}),`: `,c.jsx(t.code,{children:`apiCmsPermissionList`}),`, `,c.jsx(t.code,{children:`apiCmsPermissionGet`}),`, `,c.jsx(t.code,{children:`apiCmsPermissionCreate`}),`, `,c.jsx(t.code,{children:`apiCmsPermissionUpdate`}),`, `,c.jsx(t.code,{children:`apiCmsPermissionDelete`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Created Origins`}),`: `,c.jsx(t.code,{children:`apiCmsCreatedOriginList`}),`, `,c.jsx(t.code,{children:`apiCmsCreatedOriginGet`}),`, `,c.jsx(t.code,{children:`apiCmsCreatedOriginCreate`}),`, `,c.jsx(t.code,{children:`apiCmsCreatedOriginUpdate`}),`, `,c.jsx(t.code,{children:`apiCmsCreatedOriginDelete`})]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { apiCmsRoleList, apiCmsRoleCreate } from '@dxtmisha/cms-api'

const roles = await apiCmsRoleList({ page: 1, limit: 20 })
const created = await apiCmsRoleCreate({ code: 'editor', name: 'Editor' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};