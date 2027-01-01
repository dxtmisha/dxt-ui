import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/toColumnKey - Ключ колонки таблицы Drizzle`}),`
`,c.jsx(t.h1,{id:`tocolumnkey`,children:c.jsx(t.code,{children:`toColumnKey`})}),`
`,c.jsxs(t.p,{children:[`Возвращает имя TypeScript-свойства колонки `,c.jsx(t.code,{children:`PgColumn`}),` в схеме таблицы PostgreSQL `,c.jsx(t.code,{children:`PgTable`}),` (Drizzle ORM). Сначала сопоставляет колонку по прямой ссылке, а затем по её SQL-имени (`,c.jsx(t.code,{children:`name`}),`), благодаря чему корректно работает также с клонированными описаниями колонок и алиасами таблиц Drizzle `,c.jsx(t.code,{children:`alias()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: PgTable`}),` — схема таблицы Drizzle PostgreSQL, в которой выполняется поиск.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetColumn: PgColumn`}),` — ссылка на колонку, ключ свойства которой нужно определить.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — имя TypeScript-свойства найденной колонки в таблице или `,c.jsx(t.code,{children:`undefined`}),`, если колонка не найдена.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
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