import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/getCmsSystemStatusColumn - Cột trạng thái hệ thống`}),`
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};