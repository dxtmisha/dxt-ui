import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbUserRoleAbstract - User Roles Management (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsdbuserroleabstract-class`,children:`CmsDbUserRoleAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbUserRoleAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` that provides user-role relation loading and caching through `,c.jsx(n.code,{children:`userRoles`}),`, role membership checks (`,c.jsx(n.code,{children:`hasRole`}),`), cloned `,c.jsx(n.code,{children:`CmsRole`}),` snapshot access (`,c.jsx(n.code,{children:`getRoleData`}),`), and enriched JSON serialization including assigned `,c.jsx(n.code,{children:`roles`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Cached User Role Resolution (`,c.jsx(n.code,{children:`getRoleItems`}),`)`]}),` — queries roles linked via `,c.jsx(n.code,{children:`userRoles`}),` using `,c.jsx(n.code,{children:`this.getRelation().getItems()`}),` with key `,c.jsx(n.code,{children:`'roles'`}),`, returning `,c.jsx(n.code,{children:`CmsRoleItem[]`}),` and caching per entity instance and ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Cloned Snapshot Access (`,c.jsx(n.code,{children:`getRoleData`}),`)`]}),` — maps cached `,c.jsx(n.code,{children:`CmsRoleItem`}),` wrappers into shallow-cloned `,c.jsx(n.code,{children:`CmsRole[]`}),` snapshots without additional queries.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Normalized Role Checks (`,c.jsx(n.code,{children:`hasRole`}),`)`]}),` — normalizes the requested role code via `,c.jsx(n.code,{children:`CmsVerification.normalizeCode(roleCode, false)`}),` and returns `,c.jsx(n.code,{children:`false`}),` immediately without hitting the database when invalid.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Enriched Async JSON Serialization (`,c.jsx(n.code,{children:`toJSON`}),`)`]}),` — extends `,c.jsx(n.code,{children:`super.toJSON()`}),` by attaching `,c.jsx(n.code,{children:`roles: CmsRoleJson[]`}),` (each resolved via `,c.jsx(n.code,{children:`roleItem.toJSON()`}),` including its permissions and optional `,c.jsx(n.code,{children:`createdOriginData`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(n.h4,{id:`hasrole`,children:c.jsx(n.code,{children:`hasRole`})}),`
`,c.jsx(n.p,{children:`Checks whether a role with the specified normalized code is assigned to the current user record.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`roleCode: string`}),` — Unique role code.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if the role is assigned, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const isAdmin = await userItem.hasRole('  admin  ')
`})}),`
`,c.jsx(n.h4,{id:`getroledata`,children:c.jsx(n.code,{children:`getRoleData`})}),`
`,c.jsxs(n.p,{children:[`Loads (or reads from cache) and returns shallow-cloned `,c.jsx(n.code,{children:`CmsRole`}),` record snapshots for all roles assigned to the user.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsRole[]>`}),` — Array of assigned role record snapshots.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const roles = await userItem.getRoleData()
`})}),`
`,c.jsx(n.h4,{id:`getroleitems`,children:c.jsx(n.code,{children:`getRoleItems`})}),`
`,c.jsxs(n.p,{children:[`Loads (or returns from cache) the list of `,c.jsx(n.code,{children:`CmsRoleItem`}),` instances linked to this user via `,c.jsx(n.code,{children:`userRoles`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsRoleItem[]>`}),` — Cached or newly loaded `,c.jsx(n.code,{children:`CmsRoleItem`}),` instances.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const roleItems = await userItem.getRoleItems()
`})}),`
`,c.jsx(n.h4,{id:`tojson`,children:c.jsx(n.code,{children:`toJSON`})}),`
`,c.jsxs(n.p,{children:[`Returns a plain object representation of the record (including optional `,c.jsx(n.code,{children:`createdOriginData`}),`) enriched with `,c.jsx(n.code,{children:`roles: CmsRoleJson[]`}),`, or `,c.jsx(n.code,{children:`undefined`}),` when no record snapshot is loaded.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<(CmsDbCreatedOriginJson<TData> & { roles: CmsRoleJson[] }) | undefined>`}),` — Enriched JSON snapshot or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const json = await userItem.toJSON()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};