import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/getCmsSystemStatusColumn - Cột trạng thái hệ thống`}),`
`,c.jsx(n.h1,{id:`getcmssystemstatuscolumn`,children:c.jsx(n.code,{children:`getCmsSystemStatusColumn`})}),`
`,c.jsxs(n.p,{children:[`Trả về định nghĩa cột trạng thái hệ thống `,c.jsx(n.code,{children:`systemStatus`}),` tiêu chuẩn (`,c.jsx(n.code,{children:`text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active)`}),`) cho bảng PostgreSQL trong CMS hỗ trợ vòng đời trạng thái (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),`, `,c.jsx(n.code,{children:`'deleted'`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` Bản đồ cột Drizzle gồm:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus`}),` — Cột trạng thái bắt buộc có kiểu `,c.jsx(n.code,{children:`CmsSystemStatus`}),`, mặc định `,c.jsx(n.code,{children:`CmsSystemStatus.active`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsIdColumn, getCmsSystemStatusColumn } from '@dxtmisha/cms-api'

export const items = pgTable('items', {
  ...getCmsIdColumn(),
  ...getCmsSystemStatusColumn()
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};