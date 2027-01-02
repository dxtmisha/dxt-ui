import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbUserPermissionAbstract - User Permissions Management (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsdbuserpermissionabstract-class`,children:`CmsDbUserPermissionAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbUserPermissionAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(t.code,{children:`CmsDbUserRoleAbstract<TTable, TData, TFilled>`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` that aggregates, deduplicates, and sorts permissions granted across a user's assigned roles and provides normalized RBAC permission checks (`,c.jsx(t.code,{children:`hasPermission`}),`, `,c.jsx(t.code,{children:`hasAnyPermission`}),`, `,c.jsx(t.code,{children:`hasAllPermissions`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Role-Derived Permission Aggregation (`,c.jsx(t.code,{children:`getPermissionItems`}),`)`]}),` — reads `,c.jsx(t.code,{children:`getRoleItems()`}),`, loads each role's `,c.jsx(t.code,{children:`getPermissionItems()`}),` in parallel (reusing per-role `,c.jsx(t.code,{children:`CmsDbRelation`}),` caches), deduplicates by permission `,c.jsx(t.code,{children:`id`}),`, and sorts ascending by `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Cloned Snapshot Access (`,c.jsx(t.code,{children:`getPermissionData`}),`)`]}),` — maps aggregated `,c.jsx(t.code,{children:`CmsPermissionItem[]`}),` wrappers into shallow-cloned `,c.jsx(t.code,{children:`CmsPermission[]`}),` snapshots.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Complete RBAC Check Trio`}),` — implements `,c.jsx(t.code,{children:`hasPermission`}),`, `,c.jsx(t.code,{children:`hasAnyPermission`}),` (`,c.jsx(t.code,{children:`OR`}),`), and `,c.jsx(t.code,{children:`hasAllPermissions`}),` (`,c.jsx(t.code,{children:`AND`}),`) using `,c.jsx(t.code,{children:`CmsVerification.normalizeCode`}),` and `,c.jsx(t.code,{children:`CmsVerification.normalizeCodes`}),` with zero database queries on empty or invalid code inputs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Short-Circuit Validation Guards`}),` — `,c.jsx(t.code,{children:`hasAnyPermission([])`}),` returns `,c.jsx(t.code,{children:`false`}),` and `,c.jsx(t.code,{children:`hasAllPermissions([])`}),` returns `,c.jsx(t.code,{children:`true`}),`, while any invalid entry in `,c.jsx(t.code,{children:`hasAllPermissions`}),` immediately returns `,c.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(t.h4,{id:`hasallpermissions`,children:c.jsx(t.code,{children:`hasAllPermissions`})}),`
`,c.jsxs(t.p,{children:[`Checks whether the user has all specified permission codes across assigned roles (`,c.jsx(t.code,{children:`AND`}),`). Returns `,c.jsx(t.code,{children:`true`}),` for an empty list and `,c.jsx(t.code,{children:`false`}),` immediately if any code fails normalization.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permissionCodes: readonly string[]`}),` — List of permission codes.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if all specified permissions are granted, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const canManage = await userItem.hasAllPermissions(['users:read', 'users:update'])
`})}),`
`,c.jsx(t.h4,{id:`hasanypermission`,children:c.jsx(t.code,{children:`hasAnyPermission`})}),`
`,c.jsxs(t.p,{children:[`Checks whether the user has at least one of the specified permission codes across assigned roles (`,c.jsx(t.code,{children:`OR`}),`). Blank or invalid entries are filtered out via `,c.jsx(t.code,{children:`CmsVerification.normalizeCodes(..., false, true)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permissionCodes: readonly string[]`}),` — List of permission codes.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if any valid permission is granted, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const canEdit = await userItem.hasAnyPermission(['posts:update', 'posts:publish'])
`})}),`
`,c.jsx(t.h4,{id:`haspermission`,children:c.jsx(t.code,{children:`hasPermission`})}),`
`,c.jsx(t.p,{children:`Checks whether the user has a single permission with the specified code through any assigned role.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permissionCode: string`}),` — Permission code.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if the permission is granted, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const canRead = await userItem.hasPermission('users:read')
`})}),`
`,c.jsx(t.h4,{id:`getpermissiondata`,children:c.jsx(t.code,{children:`getPermissionData`})}),`
`,c.jsxs(t.p,{children:[`Loads (or reads via cached role relations) and returns shallow-cloned `,c.jsx(t.code,{children:`CmsPermission`}),` record snapshots ordered by ID.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsPermission[]>`}),` — Deduplicated list of permission snapshots ordered by ID.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const permissions = await userItem.getPermissionData()
`})}),`
`,c.jsx(t.h4,{id:`getpermissionitems`,children:c.jsx(t.code,{children:`getPermissionItems`})}),`
`,c.jsxs(t.p,{children:[`Loads (or reads via cached role relations) a deduplicated list of `,c.jsx(t.code,{children:`CmsPermissionItem`}),` instances granted across all assigned roles, sorted ascending by ID.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsPermissionItem[]>`}),` — Deduplicated and sorted `,c.jsx(t.code,{children:`CmsPermissionItem`}),` instances.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const permissionItems = await userItem.getPermissionItems()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};