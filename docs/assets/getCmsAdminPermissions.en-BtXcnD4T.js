import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/getCmsAdminPermissions - Administrative API Permission Codes`}),`
`,c.jsx(r.h1,{id:`getcmsadminpermissions`,children:c.jsx(r.code,{children:`getCmsAdminPermissions`})}),`
`,c.jsxs(r.p,{children:[`Returns the immutable list of permission codes granting full administrative API access (`,c.jsx(r.code,{children:`['admin:all', 'admin:super']`}),`). Designed to be passed directly to `,c.jsx(r.code,{children:`executeCmsApiPermission()`}),` across administrative endpoints such as `,c.jsx(r.code,{children:`roles`}),`, `,c.jsx(r.code,{children:`permissions`}),`, and `,c.jsx(r.code,{children:`created-origins`}),`.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),` `,c.jsx(r.code,{children:`readonly string[]`}),` — Read-only tuple `,c.jsx(r.code,{children:`['admin:all', 'admin:super']`}),`.`]}),`
`,c.jsx(r.h2,{id:`examples`,children:`Examples`}),`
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