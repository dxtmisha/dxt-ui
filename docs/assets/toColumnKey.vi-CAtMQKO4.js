import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/toColumnKey - Khóa thuộc tính cột bảng Drizzle`}),`
`,c.jsx(t.h1,{id:`tocolumnkey`,children:c.jsx(t.code,{children:`toColumnKey`})}),`
`,c.jsxs(t.p,{children:[`Trả về tên thuộc tính TypeScript của một `,c.jsx(t.code,{children:`PgColumn`}),` được định nghĩa trên schema bảng Drizzle PostgreSQL `,c.jsx(t.code,{children:`PgTable`}),`. Hàm ưu tiên khớp theo tham chiếu cột trực tiếp và dự phòng theo tên cột SQL (`,c.jsx(t.code,{children:`name`}),`), giúp tra cứu ổn định cả với các bản sao cột và proxy bảng `,c.jsx(t.code,{children:`alias()`}),` của Drizzle.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: PgTable`}),` — Schema bảng Drizzle PostgreSQL cần kiểm tra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetColumn: PgColumn`}),` — Tham chiếu cột cần tìm tên thuộc tính TypeScript.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Tên thuộc tính TypeScript của cột tương ứng trong bảng, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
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