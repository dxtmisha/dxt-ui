import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/getCmsSystemStatusColumn - Cột trạng thái hệ thống`}),`
`,c.jsx(t.h1,{id:`getcmssystemstatuscolumn`,children:c.jsx(t.code,{children:`getCmsSystemStatusColumn`})}),`
`,c.jsxs(t.p,{children:[`Trả về định nghĩa cột trạng thái hệ thống `,c.jsx(t.code,{children:`systemStatus`}),` tiêu chuẩn (`,c.jsx(t.code,{children:`text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active)`}),`) cho bảng PostgreSQL trong CMS hỗ trợ vòng đời trạng thái (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),`, `,c.jsx(t.code,{children:`'deleted'`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` Bản đồ cột Drizzle gồm:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus`}),` — Cột trạng thái bắt buộc có kiểu `,c.jsx(t.code,{children:`CmsSystemStatus`}),`, mặc định `,c.jsx(t.code,{children:`CmsSystemStatus.active`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsIdColumn, getCmsSystemStatusColumn } from '@dxtmisha/cms-api'

export const items = pgTable('items', {
  ...getCmsIdColumn(),
  ...getCmsSystemStatusColumn()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};