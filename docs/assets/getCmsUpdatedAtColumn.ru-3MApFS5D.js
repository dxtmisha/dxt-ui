import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/getCmsUpdatedAtColumn - Колонка даты обновления`}),`
`,c.jsx(r.h1,{id:`getcmsupdatedatcolumn`,children:c.jsx(r.code,{children:`getCmsUpdatedAtColumn`})}),`
`,c.jsxs(r.p,{children:[`Возвращает стандартное определение колонки последнего обновления `,c.jsx(r.code,{children:`updatedAt`}),` (`,c.jsx(r.code,{children:`timestamp('updated_at').defaultNow().notNull()`}),`) для таблиц CMS в PostgreSQL.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),` объект определений колонок Drizzle со свойством:`]}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`updatedAt`}),` — обязательная колонка времени `,c.jsx(r.code,{children:`timestamp('updated_at').defaultNow().notNull()`}),`.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsIdColumn, getCmsUpdatedAtColumn } from '@dxtmisha/cms-api'

export const cacheEntries = pgTable('cache_entries', {
  ...getCmsIdColumn(),
  ...getCmsUpdatedAtColumn()
})
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};