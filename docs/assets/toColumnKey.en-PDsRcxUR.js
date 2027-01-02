import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/toColumnKey - Drizzle Table Column Key`}),`
`,c.jsx(t.h1,{id:`tocolumnkey`,children:c.jsx(t.code,{children:`toColumnKey`})}),`
`,c.jsxs(t.p,{children:[`Resolves the TypeScript property key of a `,c.jsx(t.code,{children:`PgColumn`}),` defined on a Drizzle PostgreSQL `,c.jsx(t.code,{children:`PgTable`}),` schema. Matches by direct column reference first and falls back to the SQL column `,c.jsx(t.code,{children:`name`}),`, enabling reliable lookups even for cloned descriptors and Drizzle `,c.jsx(t.code,{children:`alias()`}),` table proxies.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: PgTable`}),` — Drizzle PostgreSQL table schema to inspect.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetColumn: PgColumn`}),` — Column reference whose TypeScript property key should be resolved.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — TypeScript property key of the matching column on the table, or `,c.jsx(t.code,{children:`undefined`}),` if no matching column exists.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { alias, integer, pgTable } from 'drizzle-orm/pg-core'
import { toColumnKey } from '@dxtmisha/cms-api'

const rolePermissions = pgTable('role_permissions', {
  roleId: integer('role_id').notNull(),
  permissionId: integer('permission_id').notNull()
})

toColumnKey(rolePermissions, rolePermissions.roleId)
// 'roleId'

const aliasedRolePermissions = alias(rolePermissions, 'rp')
toColumnKey(aliasedRolePermissions, rolePermissions.permissionId)
// 'permissionId'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};