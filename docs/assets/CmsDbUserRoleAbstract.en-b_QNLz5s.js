import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbUserRoleAbstract - User Roles Management (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsdbuserroleabstract-class`,children:`CmsDbUserRoleAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbUserRoleAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` that provides user-role relation loading and caching through `,c.jsx(t.code,{children:`userRoles`}),`, role membership checks (`,c.jsx(t.code,{children:`hasRole`}),`), cloned `,c.jsx(t.code,{children:`CmsRole`}),` snapshot access (`,c.jsx(t.code,{children:`getRoleData`}),`), and enriched JSON serialization including assigned `,c.jsx(t.code,{children:`roles`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Cached User Role Resolution (`,c.jsx(t.code,{children:`getRoleItems`}),`)`]}),` — queries roles linked via `,c.jsx(t.code,{children:`userRoles`}),` using `,c.jsx(t.code,{children:`this.getRelation().getItems()`}),` with key `,c.jsx(t.code,{children:`'roles'`}),`, returning `,c.jsx(t.code,{children:`CmsRoleItem[]`}),` and caching per entity instance and ID.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Cloned Snapshot Access (`,c.jsx(t.code,{children:`getRoleData`}),`)`]}),` — maps cached `,c.jsx(t.code,{children:`CmsRoleItem`}),` wrappers into shallow-cloned `,c.jsx(t.code,{children:`CmsRole[]`}),` snapshots without additional queries.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Normalized Role Checks (`,c.jsx(t.code,{children:`hasRole`}),`)`]}),` — normalizes the requested role code via `,c.jsx(t.code,{children:`CmsVerification.normalizeCode(roleCode, false)`}),` and returns `,c.jsx(t.code,{children:`false`}),` immediately without hitting the database when invalid.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Enriched Async JSON Serialization (`,c.jsx(t.code,{children:`toJSON`}),`)`]}),` — extends `,c.jsx(t.code,{children:`super.toJSON()`}),` by attaching `,c.jsx(t.code,{children:`roles: CmsRoleJson[]`}),` (each resolved via `,c.jsx(t.code,{children:`roleItem.toJSON()`}),` including its permissions and optional `,c.jsx(t.code,{children:`createdOriginData`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(t.h4,{id:`hasrole`,children:c.jsx(t.code,{children:`hasRole`})}),`
`,c.jsx(t.p,{children:`Checks whether a role with the specified normalized code is assigned to the current user record.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`roleCode: string`}),` — Unique role code.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if the role is assigned, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const isAdmin = await userItem.hasRole('  admin  ')
`})}),`
`,c.jsx(t.h4,{id:`getroledata`,children:c.jsx(t.code,{children:`getRoleData`})}),`
`,c.jsxs(t.p,{children:[`Loads (or reads from cache) and returns shallow-cloned `,c.jsx(t.code,{children:`CmsRole`}),` record snapshots for all roles assigned to the user.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsRole[]>`}),` — Array of assigned role record snapshots.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const roles = await userItem.getRoleData()
`})}),`
`,c.jsx(t.h4,{id:`getroleitems`,children:c.jsx(t.code,{children:`getRoleItems`})}),`
`,c.jsxs(t.p,{children:[`Loads (or returns from cache) the list of `,c.jsx(t.code,{children:`CmsRoleItem`}),` instances linked to this user via `,c.jsx(t.code,{children:`userRoles`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsRoleItem[]>`}),` — Cached or newly loaded `,c.jsx(t.code,{children:`CmsRoleItem`}),` instances.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const roleItems = await userItem.getRoleItems()
`})}),`
`,c.jsx(t.h4,{id:`tojson`,children:c.jsx(t.code,{children:`toJSON`})}),`
`,c.jsxs(t.p,{children:[`Returns a plain object representation of the record (including optional `,c.jsx(t.code,{children:`createdOriginData`}),`) enriched with `,c.jsx(t.code,{children:`roles: CmsRoleJson[]`}),`, or `,c.jsx(t.code,{children:`undefined`}),` when no record snapshot is loaded.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<(CmsDbCreatedOriginJson<TData> & { roles: CmsRoleJson[] }) | undefined>`}),` — Enriched JSON snapshot or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const json = await userItem.toJSON()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};