import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/getCmsBaseColumns - Базовые колонки таблиц CMS`}),`
`,c.jsx(t.h1,{id:`getcmsbasecolumns`,children:c.jsx(t.code,{children:`getCmsBaseColumns`})}),`
`,c.jsxs(t.p,{children:[`Формирует и возвращает стандартный набор базовых колонок для PostgreSQL-таблиц сущностей CMS (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`updatedAt`}),`), объединяя `,c.jsx(t.code,{children:`getCmsIdColumn()`}),`, `,c.jsx(t.code,{children:`getCmsSystemStatusColumn()`}),` и `,c.jsx(t.code,{children:`getCmsTimestampColumns()`}),`. Обеспечивает соответствие контракту `,c.jsx(t.code,{children:`CmsIdTable`}),` и при каждом вызове возвращает свежие экземпляры колонок Drizzle.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` объект определений колонок Drizzle со свойствами:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id`}),` — первичный ключ `,c.jsx(t.code,{children:`serial('id').primaryKey()`}),` из `,c.jsx(t.code,{children:`getCmsIdColumn()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus`}),` — `,c.jsx(t.code,{children:`text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active)`}),` из `,c.jsx(t.code,{children:`getCmsSystemStatusColumn()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt`}),` — `,c.jsx(t.code,{children:`timestamp('created_at').defaultNow().notNull()`}),` из `,c.jsx(t.code,{children:`getCmsTimestampColumns()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt`}),` — `,c.jsx(t.code,{children:`timestamp('updated_at').defaultNow().notNull()`}),` из `,c.jsx(t.code,{children:`getCmsTimestampColumns()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable, text } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns } from '@dxtmisha/cms-api'

export const articles = pgTable('articles', {
  ...getCmsBaseColumns(),
  slug: text('slug').notNull()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};