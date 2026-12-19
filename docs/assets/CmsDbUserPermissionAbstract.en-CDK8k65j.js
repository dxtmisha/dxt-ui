import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbUserPermissionAbstract - User Permissions Management (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsdbuserpermissionabstract-class`,children:`CmsDbUserPermissionAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbUserPermissionAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(n.code,{children:`CmsDbUserRoleAbstract<TTable, TData, TFilled>`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` that aggregates, deduplicates, and sorts permissions granted across a user's assigned roles and provides normalized RBAC permission checks (`,c.jsx(n.code,{children:`hasPermission`}),`, `,c.jsx(n.code,{children:`hasAnyPermission`}),`, `,c.jsx(n.code,{children:`hasAllPermissions`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Role-Derived Permission Aggregation (`,c.jsx(n.code,{children:`getPermissionItems`}),`)`]}),` — reads `,c.jsx(n.code,{children:`getRoleItems()`}),`, loads each role's `,c.jsx(n.code,{children:`getPermissionItems()`}),` in parallel (reusing per-role `,c.jsx(n.code,{children:`CmsDbRelation`}),` caches), deduplicates by permission `,c.jsx(n.code,{children:`id`}),`, and sorts ascending by `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Cloned Snapshot Access (`,c.jsx(n.code,{children:`getPermissionData`}),`)`]}),` — maps aggregated `,c.jsx(n.code,{children:`CmsPermissionItem[]`}),` wrappers into shallow-cloned `,c.jsx(n.code,{children:`CmsPermission[]`}),` snapshots.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Complete RBAC Check Trio`}),` — implements `,c.jsx(n.code,{children:`hasPermission`}),`, `,c.jsx(n.code,{children:`hasAnyPermission`}),` (`,c.jsx(n.code,{children:`OR`}),`), and `,c.jsx(n.code,{children:`hasAllPermissions`}),` (`,c.jsx(n.code,{children:`AND`}),`) using `,c.jsx(n.code,{children:`CmsVerification.normalizeCode`}),` and `,c.jsx(n.code,{children:`CmsVerification.normalizeCodes`}),` with zero database queries on empty or invalid code inputs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Short-Circuit Validation Guards`}),` — `,c.jsx(n.code,{children:`hasAnyPermission([])`}),` returns `,c.jsx(n.code,{children:`false`}),` and `,c.jsx(n.code,{children:`hasAllPermissions([])`}),` returns `,c.jsx(n.code,{children:`true`}),`, while any invalid entry in `,c.jsx(n.code,{children:`hasAllPermissions`}),` immediately returns `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(n.h4,{id:`hasallpermissions`,children:c.jsx(n.code,{children:`hasAllPermissions`})}),`
`,c.jsxs(n.p,{children:[`Checks whether the user has all specified permission codes across assigned roles (`,c.jsx(n.code,{children:`AND`}),`). Returns `,c.jsx(n.code,{children:`true`}),` for an empty list and `,c.jsx(n.code,{children:`false`}),` immediately if any code fails normalization.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permissionCodes: readonly string[]`}),` — List of permission codes.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if all specified permissions are granted, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const canManage = await userItem.hasAllPermissions(['users:read', 'users:update'])
`})}),`
`,c.jsx(n.h4,{id:`hasanypermission`,children:c.jsx(n.code,{children:`hasAnyPermission`})}),`
`,c.jsxs(n.p,{children:[`Checks whether the user has at least one of the specified permission codes across assigned roles (`,c.jsx(n.code,{children:`OR`}),`). Blank or invalid entries are filtered out via `,c.jsx(n.code,{children:`CmsVerification.normalizeCodes(..., false, true)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permissionCodes: readonly string[]`}),` — List of permission codes.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if any valid permission is granted, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const canEdit = await userItem.hasAnyPermission(['posts:update', 'posts:publish'])
`})}),`
`,c.jsx(n.h4,{id:`haspermission`,children:c.jsx(n.code,{children:`hasPermission`})}),`
`,c.jsx(n.p,{children:`Checks whether the user has a single permission with the specified code through any assigned role.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permissionCode: string`}),` — Permission code.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if the permission is granted, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const canRead = await userItem.hasPermission('users:read')
`})}),`
`,c.jsx(n.h4,{id:`getpermissiondata`,children:c.jsx(n.code,{children:`getPermissionData`})}),`
`,c.jsxs(n.p,{children:[`Loads (or reads via cached role relations) and returns shallow-cloned `,c.jsx(n.code,{children:`CmsPermission`}),` record snapshots ordered by ID.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsPermission[]>`}),` — Deduplicated list of permission snapshots ordered by ID.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const permissions = await userItem.getPermissionData()
`})}),`
`,c.jsx(n.h4,{id:`getpermissionitems`,children:c.jsx(n.code,{children:`getPermissionItems`})}),`
`,c.jsxs(n.p,{children:[`Loads (or reads via cached role relations) a deduplicated list of `,c.jsx(n.code,{children:`CmsPermissionItem`}),` instances granted across all assigned roles, sorted ascending by ID.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsPermissionItem[]>`}),` — Deduplicated and sorted `,c.jsx(n.code,{children:`CmsPermissionItem`}),` instances.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const permissionItems = await userItem.getPermissionItems()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};