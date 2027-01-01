import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/getCmsSystemStatusColumn - System Status Column`}),`
`,c.jsx(n.h1,{id:`getcmssystemstatuscolumn`,children:c.jsx(n.code,{children:`getCmsSystemStatusColumn`})}),`
`,c.jsxs(n.p,{children:[`Returns the standard `,c.jsx(n.code,{children:`systemStatus`}),` text column definition (`,c.jsx(n.code,{children:`text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active)`}),`) for CMS PostgreSQL tables supporting soft status lifecycle (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),`, `,c.jsx(n.code,{children:`'deleted'`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` Drizzle column map containing:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus`}),` — Typed non-null status column defaulting to `,c.jsx(n.code,{children:`CmsSystemStatus.active`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsIdColumn, getCmsSystemStatusColumn } from '@dxtmisha/cms-api'

export const items = pgTable('items', {
  ...getCmsIdColumn(),
  ...getCmsSystemStatusColumn()
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};