import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/4. Users, Roles & Permissions`}),`
`,c.jsx(n.h1,{id:`users-roles--permissions`,children:`Users, Roles & Permissions`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` structures role-based access control (RBAC) and entity management into paired `,c.jsx(n.strong,{children:`Item`}),` and `,c.jsx(n.strong,{children:`Manager`}),` classes.`]}),`
`,c.jsx(n.h2,{id:`entities--managers`,children:`Entities & Managers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Users`}),`: `,c.jsx(n.code,{children:`CmsUserItem`}),` / `,c.jsx(n.code,{children:`CmsUserManager`}),` — user records, role assignments, and public JSON serialization (omitting `,c.jsx(n.code,{children:`passwordHash`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Roles`}),`: `,c.jsx(n.code,{children:`CmsRoleItem`}),` / `,c.jsx(n.code,{children:`CmsRoleManager`}),` — role definitions and permission assignments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Permissions`}),`: `,c.jsx(n.code,{children:`CmsPermissionItem`}),` / `,c.jsx(n.code,{children:`CmsPermissionManager`}),` — granular permission codes and descriptions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Created Origins`}),`: `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(n.code,{children:`CmsCreatedOriginManager`}),` — origin tracking (`,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`admin`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sessions`}),`: `,c.jsx(n.code,{children:`CmsSessionItem`}),` / `,c.jsx(n.code,{children:`CmsSessionManager`}),` — server-side user session records.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`crud-api-endpoints`,children:`CRUD API Endpoints`}),`
`,c.jsx(n.p,{children:`Ready-to-use API functions for managing roles, permissions, and created origins:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Roles`}),`: `,c.jsx(n.code,{children:`apiCmsRoleList`}),`, `,c.jsx(n.code,{children:`apiCmsRoleGet`}),`, `,c.jsx(n.code,{children:`apiCmsRoleCreate`}),`, `,c.jsx(n.code,{children:`apiCmsRoleUpdate`}),`, `,c.jsx(n.code,{children:`apiCmsRoleDelete`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Permissions`}),`: `,c.jsx(n.code,{children:`apiCmsPermissionList`}),`, `,c.jsx(n.code,{children:`apiCmsPermissionGet`}),`, `,c.jsx(n.code,{children:`apiCmsPermissionCreate`}),`, `,c.jsx(n.code,{children:`apiCmsPermissionUpdate`}),`, `,c.jsx(n.code,{children:`apiCmsPermissionDelete`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Created Origins`}),`: `,c.jsx(n.code,{children:`apiCmsCreatedOriginList`}),`, `,c.jsx(n.code,{children:`apiCmsCreatedOriginGet`}),`, `,c.jsx(n.code,{children:`apiCmsCreatedOriginCreate`}),`, `,c.jsx(n.code,{children:`apiCmsCreatedOriginUpdate`}),`, `,c.jsx(n.code,{children:`apiCmsCreatedOriginDelete`})]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { apiCmsRoleList, apiCmsRoleCreate } from '@dxtmisha/cms-api'

const roles = await apiCmsRoleList({ page: 1, limit: 20 })
const created = await apiCmsRoleCreate({ code: 'editor', name: 'Editor' })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};