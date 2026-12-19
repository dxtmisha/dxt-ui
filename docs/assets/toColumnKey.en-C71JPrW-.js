import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/toColumnKey - Drizzle Table Column Key`}),`
`,c.jsx(n.h1,{id:`tocolumnkey`,children:c.jsx(n.code,{children:`toColumnKey`})}),`
`,c.jsxs(n.p,{children:[`Resolves the TypeScript property key of a `,c.jsx(n.code,{children:`PgColumn`}),` defined on a Drizzle PostgreSQL `,c.jsx(n.code,{children:`PgTable`}),` schema. Matches by direct column reference first and falls back to the SQL column `,c.jsx(n.code,{children:`name`}),`, enabling reliable lookups even for cloned descriptors and Drizzle `,c.jsx(n.code,{children:`alias()`}),` table proxies.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: PgTable`}),` — Drizzle PostgreSQL table schema to inspect.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetColumn: PgColumn`}),` — Column reference whose TypeScript property key should be resolved.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — TypeScript property key of the matching column on the table, or `,c.jsx(n.code,{children:`undefined`}),` if no matching column exists.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { alias, integer, pgTable } from 'drizzle-orm/pg-core'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};