import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/getCmsIdColumn - Колонка первичного ключа ID`}),`
`,c.jsx(t.h1,{id:`getcmsidcolumn`,children:c.jsx(t.code,{children:`getCmsIdColumn`})}),`
`,c.jsxs(t.p,{children:[`Возвращает стандартное определение автоинкрементной колонки первичного ключа `,c.jsx(t.code,{children:`id`}),` (`,c.jsx(t.code,{children:`serial('id').primaryKey()`}),`) для таблиц CMS в PostgreSQL.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` объект определений колонок Drizzle со свойством:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id`}),` — первичный ключ `,c.jsx(t.code,{children:`serial('id').primaryKey()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable, text } from 'drizzle-orm/pg-core'
import { getCmsIdColumn } from '@dxtmisha/cms-api'

export const logs = pgTable('logs', {
  ...getCmsIdColumn(),
  message: text('message').notNull()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};