import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/toColumnKey - Ключ колонки таблицы Drizzle`}),`
`,c.jsx(n.h1,{id:`tocolumnkey`,children:c.jsx(n.code,{children:`toColumnKey`})}),`
`,c.jsxs(n.p,{children:[`Возвращает имя TypeScript-свойства колонки `,c.jsx(n.code,{children:`PgColumn`}),` в схеме таблицы PostgreSQL `,c.jsx(n.code,{children:`PgTable`}),` (Drizzle ORM). Сначала сопоставляет колонку по прямой ссылке, а затем по её SQL-имени (`,c.jsx(n.code,{children:`name`}),`), благодаря чему корректно работает также с клонированными описаниями колонок и алиасами таблиц Drizzle `,c.jsx(n.code,{children:`alias()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: PgTable`}),` — схема таблицы Drizzle PostgreSQL, в которой выполняется поиск.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetColumn: PgColumn`}),` — ссылка на колонку, ключ свойства которой нужно определить.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — имя TypeScript-свойства найденной колонки в таблице или `,c.jsx(n.code,{children:`undefined`}),`, если колонка не найдена.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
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