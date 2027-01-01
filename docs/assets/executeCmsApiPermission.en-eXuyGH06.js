import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApiPermission - API Permission Guard`}),`
`,c.jsx(n.h1,{id:`executecmsapipermission`,children:c.jsx(n.code,{children:`executeCmsApiPermission`})}),`
`,c.jsxs(n.p,{children:[`Authenticates the current caller via `,c.jsx(n.code,{children:`CmsAuth.authenticate()`}),`, evaluates the required permission(s) against the authenticated user, and executes `,c.jsx(n.code,{children:`callback(authResult)`}),` only when access is granted. Uses global `,c.jsx(n.code,{children:`CmsAuth.init()`}),` defaults (no per-call `,c.jsx(n.code,{children:`authConfig`}),` override).`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`When authentication fails, returns `,c.jsx(n.code,{children:`{ status: 'error', code: 'unauthorized', message }`}),`.`]}),`
`,c.jsxs(n.li,{children:[`When permission verification fails, throws `,c.jsx(n.code,{children:`cms-auth:forbidden`}),` and returns `,c.jsx(n.code,{children:`{ status: 'error', code: 'forbidden', message }`}),`.`]}),`
`,c.jsxs(n.li,{children:[`When access is granted, calls `,c.jsx(n.code,{children:`callback(authResult)`}),` and returns its `,c.jsx(n.code,{children:`CmsApiResponse<TResult>`}),` directly without double-wrapping.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permission: CmsPermissionRequirement`}),` — Access rule checked against the authenticated user:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string`}),` — single required permission code (`,c.jsx(n.code,{children:`user.hasPermission`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly string[]`}),` — list of allowed permission codes; at least one must match (`,c.jsx(n.code,{children:`user.hasAnyPermission`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(user: CmsUserItem, authResult: CmsAuthAuthenticateResult) => boolean | Promise<boolean>`}),` — custom sync or async predicate.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (authResult: CmsAuthAuthenticateResult) => Promise<CmsApiResponse<TResult>>`}),` — API operation executed after authorization succeeds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult`}),` — Data payload type returned inside `,c.jsx(n.code,{children:`CmsApiResponse<TResult>`}),` by `,c.jsx(n.code,{children:`callback`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Response returned by `,c.jsx(n.code,{children:`callback`}),` when authorized, or a standardized error response (`,c.jsx(n.code,{children:`unauthorized`}),` / `,c.jsx(n.code,{children:`forbidden`}),`).`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  CmsRoleManager,
  executeCmsApiListCreatedOrigin,
  executeCmsApiPermission,
  getCmsAdminPermissions
} from '@dxtmisha/cms-api'

// 1. Admin permission list
const rolesResponse = await executeCmsApiPermission(
  getCmsAdminPermissions(),
  () => executeCmsApiListCreatedOrigin(database => new CmsRoleManager(database))
)

// 2. Single permission code
const singleResponse = await executeCmsApiPermission(
  'content:read',
  async authResult => ({
    status: 'success',
    data: { userId: authResult.data.user.id }
  })
)

// 3. Custom async predicate
const customResponse = await executeCmsApiPermission(
  async user => await user.hasRole('editor'),
  async () => ({ status: 'success', data: true })
)
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};