import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/getCmsTimestampColumns - Các cột dấu thời gian`}),`
`,c.jsx(n.h1,{id:`getcmstimestampcolumns`,children:c.jsx(n.code,{children:`getCmsTimestampColumns`})}),`
`,c.jsxs(n.p,{children:[`Tổng hợp và trả về định nghĩa hai cột dấu thời gian tiêu chuẩn `,c.jsx(n.code,{children:`createdAt`}),` và `,c.jsx(n.code,{children:`updatedAt`}),` cho bảng PostgreSQL trong CMS bằng cách kết hợp `,c.jsx(n.code,{children:`getCmsCreatedAtColumn()`}),` và `,c.jsx(n.code,{children:`getCmsUpdatedAtColumn()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` Bản đồ cột Drizzle gồm:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt`}),` — `,c.jsx(n.code,{children:`timestamp('created_at').defaultNow().notNull()`}),` từ `,c.jsx(n.code,{children:`getCmsCreatedAtColumn()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt`}),` — `,c.jsx(n.code,{children:`timestamp('updated_at').defaultNow().notNull()`}),` từ `,c.jsx(n.code,{children:`getCmsUpdatedAtColumn()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsIdColumn, getCmsTimestampColumns } from '@dxtmisha/cms-api'

export const sessions = pgTable('sessions', {
  ...getCmsIdColumn(),
  ...getCmsTimestampColumns()
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};