import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/toColumnKey - Khóa thuộc tính cột bảng Drizzle`}),`
`,c.jsx(n.h1,{id:`tocolumnkey`,children:c.jsx(n.code,{children:`toColumnKey`})}),`
`,c.jsxs(n.p,{children:[`Trả về tên thuộc tính TypeScript của một `,c.jsx(n.code,{children:`PgColumn`}),` được định nghĩa trên schema bảng Drizzle PostgreSQL `,c.jsx(n.code,{children:`PgTable`}),`. Hàm ưu tiên khớp theo tham chiếu cột trực tiếp và dự phòng theo tên cột SQL (`,c.jsx(n.code,{children:`name`}),`), giúp tra cứu ổn định cả với các bản sao cột và proxy bảng `,c.jsx(n.code,{children:`alias()`}),` của Drizzle.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: PgTable`}),` — Schema bảng Drizzle PostgreSQL cần kiểm tra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetColumn: PgColumn`}),` — Tham chiếu cột cần tìm tên thuộc tính TypeScript.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Tên thuộc tính TypeScript của cột tương ứng trong bảng, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};