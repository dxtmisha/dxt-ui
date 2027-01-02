import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApiPermission - API Permission Guard`}),`
`,c.jsx(t.h1,{id:`executecmsapipermission`,children:c.jsx(t.code,{children:`executeCmsApiPermission`})}),`
`,c.jsxs(t.p,{children:[`Authenticates the current caller via `,c.jsx(t.code,{children:`CmsAuth.authenticate()`}),`, evaluates the required permission(s) against the authenticated user, and executes `,c.jsx(t.code,{children:`callback(authResult)`}),` only when access is granted. Uses global `,c.jsx(t.code,{children:`CmsAuth.init()`}),` defaults (no per-call `,c.jsx(t.code,{children:`authConfig`}),` override).`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`When authentication fails, returns `,c.jsx(t.code,{children:`{ status: 'error', code: 'unauthorized', message }`}),`.`]}),`
`,c.jsxs(t.li,{children:[`When permission verification fails, throws `,c.jsx(t.code,{children:`cms-auth:forbidden`}),` and returns `,c.jsx(t.code,{children:`{ status: 'error', code: 'forbidden', message }`}),`.`]}),`
`,c.jsxs(t.li,{children:[`When access is granted, calls `,c.jsx(t.code,{children:`callback(authResult)`}),` and returns its `,c.jsx(t.code,{children:`CmsApiResponse<TResult>`}),` directly without double-wrapping.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permission: CmsPermissionRequirement`}),` — Access rule checked against the authenticated user:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string`}),` — single required permission code (`,c.jsx(t.code,{children:`user.hasPermission`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly string[]`}),` — list of allowed permission codes; at least one must match (`,c.jsx(t.code,{children:`user.hasAnyPermission`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(user: CmsUserItem, authResult: CmsAuthAuthenticateResult) => boolean | Promise<boolean>`}),` — custom sync or async predicate.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (authResult: CmsAuthAuthenticateResult) => Promise<CmsApiResponse<TResult>>`}),` — API operation executed after authorization succeeds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult`}),` — Data payload type returned inside `,c.jsx(t.code,{children:`CmsApiResponse<TResult>`}),` by `,c.jsx(t.code,{children:`callback`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Response returned by `,c.jsx(t.code,{children:`callback`}),` when authorized, or a standardized error response (`,c.jsx(t.code,{children:`unauthorized`}),` / `,c.jsx(t.code,{children:`forbidden`}),`).`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};